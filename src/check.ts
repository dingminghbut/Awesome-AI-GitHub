import { examples, projectNotes, exampleKey } from "./use-cases.js";
import { roots,taskLabels } from "./directory.js";
import { organize, workflowFor, formatsFor } from "./workflows.js";
import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { CATEGORIES } from "./config.js";
import { fromRoot, readProjectsData } from "./fs.js";
import { accept } from "./selection.js";
import type { GitHubSearchItem } from "./types.js";

async function main(): Promise<void> {
  const data = await readProjectsData();
  const errors: string[] = [];
  const candidate: GitHubSearchItem = {
    id:1, name:"studio", full_name:"demo/studio", html_url:"https://github.com/demo/studio",
    description:"Turn a post into a draft", topics:["video-generation","video-editing"],
    stargazers_count:20, forks_count:0, watchers_count:0, open_issues_count:0,
    archived:false, disabled:false, fork:false, license:null, language:null, homepage:null,
    owner:{login:"demo",avatar_url:""}, created_at:"", updated_at:"", pushed_at:null
  };
  for (const license of [null, ...["MIT","NOASSERTION"].map(spdx_id => ({key:"test", name:"test", spdx_id}))]) {
    for (const task of ["video","editing"]) {
      if (accept({...candidate,license},task) !== task) errors.push("Topic match lost for " + task);
    }
  }
  for (const override of [{archived:true},{disabled:true},{fork:true},{topics:[]},{stargazers_count:1}]) {
    if (accept({...candidate,...override},"video")) errors.push("Invalid discovery candidate accepted");
  }
  const catalog = organize(data);
  const ids = new Set(catalog.projects.map(p => p.id));
  if (ids.size !== catalog.projects.length) errors.push("Duplicate repository IDs");
  for (const root of roots) {
    for (const key of [root.slug,...root.sub.map(s=>s.id)]) {
      if (!examples[key]?.zh || !examples[key]?.en) errors.push("Missing workflow copy: " + key);
    }
  }
  for (const p of catalog.projects) {
    const key = exampleKey(p);
    if (!(projectNotes[key] ?? examples[key])) errors.push("Missing project use: " + p.fullName);
  }
  const mapped = catalog.projects.map(taskLabels);
  for (const r of roots.filter(r => r.slug !== "other")) {
    if (!mapped.some(m => m.root === r.slug)) errors.push("Empty category: " + r.slug);
    if (!existsSync(fromRoot("docs", r.slug + ".html"))) errors.push("Missing root guide: " + r.slug);
  }
  for (const category of catalog.categories) {
    const html = await readFile(fromRoot("docs", category.slug + ".html"), "utf8");
    if (!html.includes(category.nameZh) || !html.includes(category.nameEn)) errors.push("Missing guide: " + category.slug);
  }
  for (const [name, expected] of Object.entries({ "video-editor": "editing", "image-to-video": "video", "virtual-try-on": "tryon", "video-dubbing": "localize" })) {
    const result = workflowFor({ name, fullName: "example/" + name, description: "", topics: [] });
    if (result !== expected) errors.push("Wrong workflow for " + name);
  }
  const tags = formatsFor({name: "shopify-mcp", description: "AI agent skills", topics: []});
  if (tags.length !== 4) errors.push("Multiple tool formats should be recognized.");

  if (data.projects.length === 0) {
    errors.push("No projects found in data/projects.json.");
  }

  for (const project of data.projects) {
    if (!project.id || !project.fullName || !project.url) {
      errors.push(`Project is missing required identity fields: ${JSON.stringify(project)}`);
    }
    if (!Number.isFinite(project.stars) || project.stars < 0) {
      errors.push(`${project.fullName} has invalid stars.`);
    }
    if (!project.category || project.categories.length === 0) {
      errors.push(`${project.fullName} has no category.`);
    }
  }

  const readme = fromRoot("README.md");
  const chineseReadme = fromRoot("README.zh-CN.md");
  const startHere = fromRoot("START_HERE.md");
  const chineseStartHere = fromRoot("START_HERE.zh-CN.md");
  const methodology = fromRoot("METHODOLOGY.md");
  const weeklyDigest = fromRoot("reports", "weekly-digest.md");
  const page = fromRoot("docs", "index.html");
  const startHerePage = fromRoot("docs", "start-here.html");
  const methodologyPage = fromRoot("docs", "methodology.html");
  const weeklyPage = fromRoot("docs", "weekly.html");
  const firstCategoryPage = fromRoot("docs", `${CATEGORIES[0]?.slug ?? "llm"}.html`);
  const firstCategoryMarkdown = fromRoot("categories", `${CATEGORIES[0]?.slug ?? "llm"}.md`);

  for (const file of [
    readme,
    chineseReadme,
    startHere,
    chineseStartHere,
    methodology,
    weeklyDigest,
    page,
    startHerePage,
    methodologyPage,
    weeklyPage,
    firstCategoryPage,
    firstCategoryMarkdown
  ]) {
    if (!existsSync(file)) {
      errors.push(`${file} is missing.`);
    }
  }

  if (existsSync(readme)) {
    const text = await readFile(readme, "utf8");
    if (!text.includes("Trending Now") || !text.includes("Today's Picks") || !text.includes("Start Here") || !text.includes("Signals")) {
      errors.push("README.md does not look generated.");
    }
  }

  if (existsSync(chineseReadme)) {
    const text = await readFile(chineseReadme, "utf8");
    if (!text.includes("当前热门") || !text.includes("今日精选") || !text.includes("从这里开始") || !text.includes("标签")) {
      errors.push("README.zh-CN.md does not look generated.");
    }
  }

  if (existsSync(startHere)) {
    const text = await readFile(startHere, "utf8");
    if (!text.includes("Choose Your Path") || !text.includes("Ten-Minute Workflow")) {
      errors.push("START_HERE.md does not look generated.");
    }
  }

  if (existsSync(methodology)) {
    const text = await readFile(methodology, "utf8");
    if (!text.includes("Ranking Signals") || !text.includes("Data Files")) {
      errors.push("METHODOLOGY.md does not look generated.");
    }
  }

  if (existsSync(weeklyDigest)) {
    const text = await readFile(weeklyDigest, "utf8");
    if (!text.includes("Weekly Commerce AI Digest") || !text.includes("Projects To Scan")) {
      errors.push("reports/weekly-digest.md does not look generated.");
    }
  }

  if (existsSync(page)) {
    const text = await readFile(page, "utf8");
    if (
      !text.includes("window.__PROJECTS__") ||
      !text.includes("window.__PROJECT_SIGNALS__") ||
      !text.includes("data-localized-link") ||
      !text.includes("initialLanguage") ||
      !text.includes("categoryChips") ||
      !text.includes("pickList")
    ) {
      errors.push("docs/index.html does not include the expected dashboard payload.");
    }
  }

  if (existsSync(startHerePage)) {
    const text = await readFile(startHerePage, "utf8");
    if (!text.includes("Start Here") || !text.includes("Ten-Minute Workflow") || !text.includes("initialLanguage")) {
      errors.push("docs/start-here.html does not look generated.");
    }
  }

  if (errors.length > 0) {
    for (const error of errors) {
      console.error(`- ${error}`);
    }
    process.exitCode = 1;
    return;
  }

  console.log(`Check passed for ${data.projects.length} projects.`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
