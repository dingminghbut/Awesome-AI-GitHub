import { organize, catalogCategories } from "./workflows.js";
import { cover } from "./catalog.js";
import { fromRoot, readProjectsData, writeText } from "./fs.js";
import { CATEGORIES } from "./config.js";
import {
  renderWorkflows,
  renderCategoryMarkdown,
  renderCategoryPage,
  renderChineseMethodology,
  renderChineseReadme,
  renderChineseStartHere,
  renderChineseWeeklyDigest,
  renderEnglishMethodology,
  renderEnglishReadme,
  renderEnglishStartHere,
  renderEnglishWeeklyDigest,
  renderMethodologyPage,
  renderPage,
  renderStartHerePage,
  renderWeeklyPage
} from "./render.js";

async function main(): Promise<void> {
  const raw = await readProjectsData();
  const data = organize(raw);
  await writeText(fromRoot("docs", "cover.svg"), cover);
  await writeText(fromRoot("README.md"), renderEnglishReadme(data));
  await writeText(fromRoot("README.zh-CN.md"), renderChineseReadme(data));
  await writeText(fromRoot("START_HERE.md"), renderEnglishStartHere(data));
  await writeText(fromRoot("START_HERE.zh-CN.md"), renderChineseStartHere(data));
  await writeText(fromRoot("METHODOLOGY.md"), renderEnglishMethodology(data));
  await writeText(fromRoot("METHODOLOGY.zh-CN.md"), renderChineseMethodology(data));
  await writeText(fromRoot("reports", "weekly-digest.md"), renderEnglishWeeklyDigest(data));
  await writeText(fromRoot("reports", "weekly-digest.zh-CN.md"), renderChineseWeeklyDigest(data));
  await writeText(fromRoot("docs", "index.html"), renderPage(data));
  await writeText(fromRoot("docs", "start-here.html"), renderStartHerePage(data));
  await writeText(fromRoot("docs", "methodology.html"), renderMethodologyPage(data));
  await writeText(fromRoot("docs", "weekly.html"), renderWeeklyPage(data));
  await writeText(fromRoot("docs","workflows.html"),renderWorkflows(data));
  for (const slug of ["production","visual"]) {
    await writeText(fromRoot("docs",slug+".html"),renderWorkflows(data,slug));
  }
  const legacy: Record<string,string> = {
    llm:"shopping", agents:"operations", rag:"shopping", "generative-ai":"visual", "title-generation":"listing",
    "bullet-points":"listing", "main-image":"visual", "secondary-images":"visual", "a-plus":"visual",
    "faq-generation":"service", "ai-infra":"infra", evaluation:"analytics", robotics:"fulfillment"
  };
  for (const category of CATEGORIES) {
    const target = legacy[category.slug] ?? "operations";
    const link = "https://dingminghbut.github.io/Awesome-AI-GitHub/?task="+target;
    await writeText(fromRoot("docs",category.slug+".html"), '<!doctype html><meta charset="utf-8"><title>Awesome AI GitHub</title><a href="index.html?task='+target+'">Open directory</a><script>const url=new URL("index.html"+location.search,location.href);url.searchParams.set("task","'+target+'");location.replace(url.href);</script>');
    await writeText(fromRoot("categories",category.slug+".md"),"[Open the updated directory]("+link+")\n");
    await writeText(fromRoot("categories",category.slug+".zh-CN.md"),"[查看新版分类]("+link+"&lang=zh)\n");
  }
  for (const category of catalogCategories) {
    const source = data;
    await writeText(fromRoot("docs", `${category.slug}.html`), renderCategoryPage(source, category.slug));
    await writeText(fromRoot("categories", `${category.slug}.md`), renderCategoryMarkdown(source, category.slug, "en"));
    await writeText(fromRoot("categories", `${category.slug}.zh-CN.md`), renderCategoryMarkdown(source, category.slug, "zh"));
  }
  await writeText(fromRoot("docs", ".nojekyll"), "");
  console.log("Generated README, start-here, methodology, weekly digest, category pages, and Pages output.");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
