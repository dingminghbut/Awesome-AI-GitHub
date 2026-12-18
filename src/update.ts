import { catalogCategories, organize, trackedRepos, workflowFor } from "./workflows.js";
import { searches } from "./discovery-plan.js";
import { accept } from "./selection.js";
import { SETTINGS } from "./config.js";
import { daysAgoUtc, todayUtc } from "./date.js";
import { fromRoot, readProjectsData, readSnapshots, writeJson } from "./fs.js";
import { GitHubClient } from "./github.js";
import { applyDeltas, toProjects, toSnapshot } from "./rank.js";
import type { GitHubSearchItem, Project, ProjectsFile } from "./types.js";

const args = new Set(process.argv.slice(2));
const dryRun = args.has("--dry-run");
const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
const generatedAt = new Date().toISOString();
const today = todayUtc();
const delayMs = Number(process.env.SEARCH_DELAY_MS ?? (token ? 2100 : 6500));
const repoDelayMs = Number(process.env.REPO_FETCH_DELAY_MS ?? (token ? 100 : 1200));

async function main(): Promise<void> {
  const client = new GitHubClient({ token });
  const previous = await readProjectsData();
  const old = new Map(previous.projects.map(p => [p.id,p]));
  const fetched = new Map<number, { item: GitHubSearchItem; matchedCategories: Set<string> }>();
  const assignments = new Map<number, string>();
  const allQueries = Object.entries(searches).flatMap(([task, queries]) => queries.map(query => ({ task, query })));
  const day = Math.floor(Date.parse(today) / 86400000);
  // Rotate through every search in three days and recheck existing entries independently.
  const jobs = allQueries.filter((_, index) => index % 3 === day % 3);
  let successes = 0;
  for (const {task, query} of jobs) {
    try {
      const result = await client.searchRepositories(query + " archived:false fork:false stars:>=3 pushed:>=" + daysAgoUtc(730), day % 2 ? "stars" : "updated", 65);
      successes++;
      for (const item of result.items) {
        const category = accept(item,task);
        if (!category || fetched.has(item.id)) continue;
        fetched.set(item.id, {item, matchedCategories:new Set()});
        assignments.set(item.id, old.get(item.id)?.category ?? category);
      }
    } catch {
      console.warn("Search unavailable: " + query);
    }
    await sleep(delayMs);
  }
  if (!successes) throw new Error("All GitHub searches failed. Preserving the last catalog.");
  if (token) {
    const oldest = previous.projects.filter(p => !fetched.has(p.id)).sort((a,b) => a.fetchedAt.localeCompare(b.fetchedAt));
    const daily = previous.projects.filter(p => trackedRepos.has(p.fullName.toLowerCase()) && !fetched.has(p.id));
    const queue = new Set([...daily, ...oldest.slice(0,180)]);
    for (const project of queue) {
      try {
        const item = await client.getRepository(project.fullName);
        if (item.archived || item.disabled || item.fork || item.id !== project.id) {
          old.delete(project.id);
          continue;
        }
        fetched.set(item.id,{item,matchedCategories:new Set()});
        assignments.set(item.id,project.category);
      } catch (error) {
        // Only remove a missing public repository on a confirmed 404/410, never on quota errors.
        if (error instanceof Error && /lookup failed \((404|410)\)/.test(error.message)) old.delete(project.id);
      }
      await sleep(repoDelayMs);
    }
  }
  if (old.size < previous.projects.length * 0.95) throw new Error("Unexpected removal volume. Preserving catalog.");
  const refreshed = toProjects(fetched.values(), generatedAt).map(p => {
    const category = assignments.get(p.id) ?? workflowFor(p);
    return { ...p, category, categories:[category], addedAt:old.get(p.id)?.addedAt ?? old.get(p.id)?.fetchedAt ?? generatedAt };
  });
  const unique = new Map<string,Project>();
  for (const p of [...old.values(), ...refreshed]) unique.set(p.fullName.toLowerCase(), p);
  const current = new Map([...unique.values()].map(p => [p.id,p]));
  const ranked = applyDeltas([...current.values()], await readSnapshots(), today);
  // Scores only use fresh measurements. Never carry a stale growth window forward.
  for (const p of ranked) {
    if (!fetched.has(p.id)) {
      p.dailyStars = p.weeklyStars = 0;
      p.dailyMissing = p.weeklyMissing = true;
      p.hotScore = Math.log10(1 + p.stars);
    }
  }
  ranked.sort((a,b) => b.hotScore-a.hotScore || b.stars-a.stars);
  const protectedIds = new Set(ranked.filter(p => trackedRepos.has(p.fullName.toLowerCase())).map(p=>p.id));
  for (const c of catalogCategories) {
    for (const p of ranked.filter(p => p.category === c.slug).slice(0, 15)) protectedIds.add(p.id);
  }
  const ids = new Set([...protectedIds, ...ranked.map(p=>p.id)].slice(0,SETTINGS.maxProjects));
  const projects = ranked.filter(p=>ids.has(p.id));
  const data = organize(buildProjectsFile(projects));
  const snapshot = toSnapshot(data.projects.filter(p=>p.fetchedAt.startsWith(today)),today,generatedAt);
  console.log("Catalog:",projects.length,"Fresh:",snapshot.projects.length);
  if (dryRun) return;
  await writeJson(fromRoot("data","projects.json"),data);
  await writeJson(fromRoot("data","snapshots",today+".json"),snapshot);
}


function buildProjectsFile(projects: ReturnType<typeof applyDeltas>): ProjectsFile {
  const totalStars = projects.reduce((sum, project) => sum + project.stars, 0);
  const totalForks = projects.reduce((sum, project) => sum + project.forks, 0);

  return {
    generatedAt,
    date: today,
    source: {
      name: "Curated public repository metadata",
      url: "https://github.com/",
      ranking: "Hot score based on recent growth, repository freshness, category relevance, and traction signals."
    },
    summary: {
      totalProjects: projects.length,
      totalStars,
      totalForks,
      categories: catalogCategories.length,
      topDailyGrowth: Math.max(0, ...projects.map((project) => project.dailyStars)),
      topWeeklyGrowth: Math.max(0, ...projects.map((project) => project.weeklyStars))
    },
    categories: catalogCategories.map((category) => ({
      slug: category.slug,
      nameEn: category.nameEn,
      nameZh: category.nameZh,
      descriptionEn: category.descriptionEn,
      descriptionZh: category.descriptionZh,
      count: projects.filter((project) => project.category === category.slug).length
    })),
    projects
  };
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
