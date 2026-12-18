import { examples, projectNotes, exampleKey, guideExample } from "./use-cases.js";
import { navigation, taskLabels, roots } from "./directory.js";
import { facets, facetOptions } from "./facets.js";
import { catalogCategories } from "./workflows.js";
import { catalogStyles, illustration } from "./catalog.js";
import { CATEGORIES, REPOSITORY, SETTINGS } from "./config.js";
import { formatDateTime } from "./date.js";
import {
  categoryGrowthSummary,
  projectSignals,
  projectSignalText,
  todaysPicks,
  weeklyDigestProjects
} from "./insights.js";
import type { Project, ProjectsFile } from "./types.js";

export function renderEnglishReadme(data: ProjectsFile): string {
  const picks = todaysPicks(data.projects);
  const topProjects = data.projects.filter(p => p.category !== "other").slice(0, 30);
  const topNew = newestProjects(data.projects, data.date).slice(0, 10);

  return `[![Awesome AI GitHub · Commerce AI Tools](docs/cover.svg)](${REPOSITORY.pagesUrl})

Explore tools for sourcing, listings, product photography, video production and store operations. Filter by Agent, MCP, Skill or AI.

**[Browse all ${data.projects.length} projects](${REPOSITORY.pagesUrl})** · [Start Here](START_HERE.md) · [Weekly digest](reports/weekly-digest.md) · [Methodology](METHODOLOGY.md) · [Data](data/projects.json) · [中文](README.zh-CN.md)

Updated ${formatDateTime(data.generatedAt)} UTC. A trailing + marks a lower bound. A dash means data is unavailable.

## Today's Picks

${picksList(picks, "en")}

## Trending Now

${shortTable(topProjects, "en")}

## Rising New Projects

${shortTable(topNew, "en")}

## Categories

${paths(data,"en")}

## Contributing

Know a useful AI project that should be tracked? [Suggest it here](https://github.com/${REPOSITORY.owner}/${REPOSITORY.name}/issues/new?template=suggest-project.yml). Good submissions include a working repository URL, the category, and a short note about who benefits from it.

## Notes

- Ranking becomes more accurate after several daily snapshots exist.
- Missing repository metadata such as license, homepage, or topics is shown as \`Unknown\`.
- The dashboard and category pages provide an interactive browsing view.
`;
}

export function renderChineseReadme(data: ProjectsFile): string {
  const picks = todaysPicks(data.projects);
  const topProjects = data.projects.filter(p => p.category !== "other").slice(0, 30);
  const topNew = newestProjects(data.projects, data.date).slice(0, 10);

  return `[![Awesome AI GitHub · 电商开源项目索引](docs/cover.svg)](${REPOSITORY.pagesUrl}?lang=zh)

按选品、上架、商品图、视频制作和店铺运营等任务查找项目，可叠加 Agent、MCP、Skill 或 AI 筛选。

**[浏览全部 ${data.projects.length} 个项目](${REPOSITORY.pagesUrl}?lang=zh)** · [从这里开始](START_HERE.zh-CN.md) · [周报](reports/weekly-digest.zh-CN.md) · [排名方法](METHODOLOGY.zh-CN.md) · [数据](data/projects.json) · [English](README.md)

更新于 ${data.generatedAt.slice(0, 16).replace("T", " ")} UTC。数字末尾的 + 表示实际增星可能更高，— 表示暂无数据。

## 今日精选

${picksList(picks, "zh")}

## 当前热门

${shortTable(topProjects, "zh")}

## 新锐项目

${shortTable(topNew, "zh")}

## 分类

${paths(data,"zh")}

## 参与贡献

如果你知道值得追踪的 AI 开源项目，可以[在这里推荐](https://github.com/${REPOSITORY.owner}/${REPOSITORY.name}/issues/new?template=suggest-project.yml)。好的推荐应包含仓库链接、分类，以及这个项目能帮到哪类人的一句话说明。

## 说明

- 连续运行数天后，增星排名会更准确。
- 仓库缺少 license、homepage 或 topics 等信息时显示为 \`Unknown\`。
- 在线榜单和分类页提供更方便的交互式浏览视图。
`;
}

export function renderEnglishStartHere(data: ProjectsFile): string {
  const picks = todaysPicks(data.projects, 7);
  const rising = weeklyDigestProjects(data.projects, 10);

  return `# Start Here

[Back to README](${REPOSITORY.url}#readme) | [Live dashboard](${REPOSITORY.pagesUrl}) | [Weekly digest](reports/weekly-digest.md) | [Methodology](METHODOLOGY.md)

Awesome AI GitHub is designed for people building AI-powered commerce products, merchant tools, growth workflows, and retail operations without manually refreshing dozens of trending pages.

## Choose Your Path

${paths(data,"en")}

## How To Read The Signals

- Fast growing: recent 24h or 7d star movement is unusually strong.
- Recently active: the repository was pushed recently.
- Commerce skill: the project includes ecommerce operations skills, platform playbooks, SOPs, or merchant workflow hints.
- Docs available: homepage, docs topics, or documentation language exists.
- Good starting point: examples, tutorials, templates, or beginner-friendly wording appears.
- Production oriented: deploy, serving, workflow, scale, or strong active traction signals are present.
- Research signal: papers, benchmarks, evaluation, or leaderboard language appears.
- Self-host friendly: local, private, offline, or self-hosting language appears.

## Ten-Minute Workflow

1. Open the [live dashboard](${REPOSITORY.pagesUrl}) and scan Today's Picks.
2. Filter by the category closest to your current work.
3. Prioritize projects with useful signals for your context, not only the highest star count.
4. Open two or three repositories and check examples, docs, issues, and release activity.
5. Star, fork, or submit a suggestion when a project should be tracked here.

## Today's Best Entry Points

${picksList(picks, "en")}

## Fast Movers To Scan

${projectTable(rising, "en")}
`;
}

export function renderChineseStartHere(data: ProjectsFile): string {
  const picks = todaysPicks(data.projects, 7);
  const rising = weeklyDigestProjects(data.projects, 10);

  return `# 从这里开始

[返回 README](${REPOSITORY.url}/blob/main/README.zh-CN.md) | [在线榜单](${REPOSITORY.pagesUrl}) | [每周摘要](reports/weekly-digest.zh-CN.md) | [排名方法](METHODOLOGY.zh-CN.md)

Awesome AI GitHub 面向做 AI + 电商的人：不用每天手动刷多个榜单，也能看到正在增长、值得进一步了解的开源项目。

## 按你的目标进入

${paths(data,"zh")}

## 怎么看标签

- 增长快：24 小时或 7 天增星明显。
- 近期活跃：仓库最近有 push。
- 电商技能：项目包含电商运营技能、平台打法、SOP 或商家工作流线索。
- 有文档：存在 homepage、docs topic 或文档相关描述。
- 适合入门：出现 examples、tutorial、template、beginner 等信号。
- 偏生产可用：出现 deploy、serving、workflow、scale 等工程化信号，或项目活跃且基础热度较高。
- 研究/评测：出现 paper、benchmark、evaluation、leaderboard 等信号。
- 适合自托管：出现 local、private、offline、self-hosted 等信号。

## 十分钟使用流程

1. 打开[在线榜单](${REPOSITORY.pagesUrl})，先看今日精选。
2. 按你当前工作方向选择分类。
3. 按你的场景看标签，不要只看总 stars。
4. 打开两三个仓库，检查 examples、docs、issues 和 release 活跃度。
5. 如果发现值得追踪的新项目，可以提交推荐 issue。

## 今天最适合入手的项目

${picksList(picks, "zh")}

## 值得快速扫一眼的增长项目

${projectTable(rising, "zh")}
`;
}

export function renderPage(data: ProjectsFile): string {
  const featured = new Set(["xianyu110/ecommerce-image-skills","superjack2050/1688-cli","amzn/selling-partner-agentic-toolkit","AgriciDaniel/claude-ads","heygen-com/hyperframes","jianchang512/pyvideotrans","tesseract-ocr/tesseract","n8n-io/n8n","shopware/shopware","Bytedesk/bytedesk","CoderAndyLee/amz-review-analysis-skill","yapengl490-cmd/order-policy-assistant","imgly/background-removal-js","xianyu110/ecommerce-video-skills","GeLi2001/shopify-mcp","nexscope-ai/Amazon-Skills","nplszfl/OmniTradeERP","microsoft/playwright"]);
  const projects = data.projects.map(p => {
    const {id,fullName,description,url,language,license,category,stars,weeklyStars,dailyStars,dailyMissing,weeklyMissing,weeklyStarsCapped,dailyStarsCapped,pushedAt,topics} = p;
    return {example:exampleKey(p),id,fullName,description,url,language,license,category,stars,weeklyStars,dailyStars,dailyMissing,weeklyMissing,weeklyStarsCapped,dailyStarsCapped,pushedAt,topics,addedAt:p.addedAt ?? p.fetchedAt,...taskLabels(p),tags:facets(p),featured:featured.has(fullName)};
  });
  const safeJson = JSON.stringify({ ...data, projects }).replaceAll("<", "\\u003c");
  const safePickIds = JSON.stringify(todaysPicks(data.projects).map((project) => project.id));
  const safeProjectSignals = JSON.stringify(
    Object.fromEntries(data.projects.map((project) => [project.id, projectSignals(project)]))
  ).replaceAll("<", "\\u003c");
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Awesome AI GitHub</title>
  <meta name="description" content="Daily updated bilingual ranking of trending AI projects on GitHub.">
  <style>${catalogStyles}
  </style>
</head>
<body>
  <script>window.__PROJECTS__ = ${safeJson};</script>
  <script>window.__PICK_IDS__ = ${safePickIds};</script>
  <script>window.__PROJECT_SIGNALS__ = ${safeProjectSignals};</script>
  <header class="topbar">
    <div class="shell topbar-inner">
      <div class="brand">
        <strong>Awesome AI GitHub</strong>
      </div>
      <div class="top-actions">
        <button class="button active" id="languageEn" type="button">EN</button>
        <button class="button" id="languageZh" type="button">中文</button>
        <a class="button" href="workflows.html" data-localized-link="workflows.html" data-i18n="recipes">Workflows</a>
        <a class="button" href="https://github.com/dingminghbut/Awesome-AI-GitHub/issues/new?template=suggest-project.yml" data-i18n="suggestProject">Suggest project</a>
        <a class="button" href="start-here.html" data-localized-link="start-here.html" data-i18n="startHere">Start Here</a>
        <a class="button" href="weekly.html" data-localized-link="weekly.html" data-i18n="weeklyDigest">Weekly</a>
        <a class="button" href="methodology.html" data-localized-link="methodology.html" data-i18n="methodology">Methodology</a>
        <a class="button" href="${REPOSITORY.url}">GitHub</a>
      </div>
    </div>
  </header>

  <main class="shell dashboard">
    <section class="intro" aria-label="Introduction">
      <div>
        <div class="summary">
          <time datetime="${data.date}">${data.date}</time>
          <span>${formatNumber(data.summary.totalProjects)} <span data-i18n="projects"></span></span>
          <span>${formatNumber(data.summary.totalStars)} Stars</span>
        </div>
        <h1 data-i18n="heroTitle">Commerce AI Index</h1>
        <input class="search" id="search" type="search" autocomplete="off" data-placeholder-en="Search tools or platforms" data-placeholder-zh="搜索工具、场景或平台">
        <div class="quick"><button data-task="research" data-i18n="research"></button><button data-task="images" data-i18n="images"></button><button data-task="video" data-i18n="video"></button><button data-task="editing" data-i18n="editing"></button></div>
      </div>
      ${illustration}
    </section>

    <section class="content-grid">
      <aside class="filters">
        <h2 data-i18n="categories"></h2>
        <div class="chips" id="categoryChips"></div>
        <select id="categorySelect"></select>
      </aside>
      <div class="panel">
        <div class="panel-header">
          <h2><span tabindex="-1" id="listTitle"></span> <span id="resultCount" aria-live="polite"></span></h2>
          <select id="order">
            <option value="default" data-i18n="defaultOrder"></option>
            <option value="dailyStars" data-i18n="dayOrder"></option>
            <option value="addedAt" data-i18n="newOrder"></option>
            <option value="picks" data-i18n="editors"></option>
            <option value="weeklyStars" data-i18n="weekly"></option>
            <option value="stars" data-i18n="starOrder"></option>
            <option value="pushedAt" data-i18n="recent"></option>
          </select>
        </div>
        <div id="taskHelp" hidden><strong data-i18n="improve"></strong> <span></span> <a data-i18n="guides"></a></div>
        <div id="subnav" hidden></div>
        <div id="facets"></div>
        <div class="tools">
          <span data-i18n="missing"></span>
          <a href="workflows.html" data-localized-link="workflows.html" data-i18n="recipes"></a>
          <button type="button" id="clear" data-i18n="reset"></button>
        </div>
        <div id="projectList"></div>
        <div id="pager" hidden><button data-i18n="prev"></button><span></span><button data-i18n="next"></button></div>
      </div>
    </section>
    <section aria-label="Today's picks">
      <div class="section-title">
        <h2 data-i18n="todaysPicks">Today's Picks</h2>
        <span data-i18n="picksNote">Algorithmic picks with category diversity</span>
      </div>
      <div class="pick-grid" id="pickList"></div>
    </section>

      <div class="link-row">
        <a class="button" href="https://github.com/${REPOSITORY.owner}/${REPOSITORY.name}/issues/new?template=suggest-project.yml" data-i18n="suggestProject">Suggest project</a>
        <a class="button" href="${REPOSITORY.url}/blob/main/data/projects.json" data-i18n="openData">Open data</a>
      </div>
  </main>

  <script>
    const data = window.__PROJECTS__;
    const pickIds = window.__PICK_IDS__;
    const projectSignals = window.__PROJECT_SIGNALS__;
    const labels = {
      en: {
        idea:"Workflow idea", practical:"Store use", source:"Repository description", improve:"Save time",
        heroTitle: "Commerce AI Index",
        research:"Research", images:"Product images", video:"Generate video", editing:"Edit video",
        missing:"Tags reflect repo descriptions. A dash means growth is unknown.",
        recipes:"Workflows",multi:"Subtasks can overlap. Each repository is counted once in its main category.",prev:"Previous",next:"Next",dayOrder:"24h growth",newOrder:"Recently added",editors:"Editor’s picks",
        defaultOrder:"Recommended", weekly:"7-day growth", starOrder:"Most stars", recent:"Last updated", sort:"Sort by", allFormats:"All types", reset:"Clear filters",
        startHere: "Start Here",
        weeklyDigest: "Weekly",
        methodology: "Methodology",
        suggestProject: "Suggest project",
        openData: "Open data",
        projects: "Projects",
        todaysPicks: "Today's Picks",
        picksNote: "Stars gained in 7 days · + at the end means at least",
        trending: "Project directory",
        categories: "Categories",
        guides: "View guide ↗",
        all: "All projects",
        results: "results",
        noResults: "No matching projects.",
        starLabel: "Stars",
        dailyLabel: "24h",
        weeklyLabel: "7 days",
        capped: "at least",
        pushed: "Pushed",
      },
      zh: {
        idea:"场景参考", practical:"电商用法", source:"仓库原文", improve:"提效思路",
        heroTitle: "电商 AI 工具目录",
        research:"选品分析", images:"商品图", video:"视频生成", editing:"视频剪辑",
        missing:"标签按仓库资料识别，子类可重叠。增星栏的 — 表示暂无数据。",
        recipes:"运营工作流",multi:"每个项目只归入一个一级类目，可匹配多个子类。",prev:"上一页",next:"下一页",dayOrder:"今日增长",newOrder:"最新收录",editors:"编辑精选",
        defaultOrder:"综合排序", weekly:"近 7 天增星", starOrder:"累计 Stars", recent:"最近更新", sort:"排序", allFormats:"全部类型", reset:"清空筛选",
        startHere: "从这里开始",
        weeklyDigest: "周报",
        methodology: "排名方法",
        suggestProject: "推荐项目",
        openData: "开放数据",
        projects: "个项目",
        todaysPicks: "今日精选",
        picksNote: "近 7 天增星 · 末尾的 + 表示下限",
        trending: "项目目录",
        categories: "按任务查找",
        guides: "查看指南 ↗",
        all: "全部项目",
        results: "个结果",
        noResults: "没有匹配的项目。",
        starLabel: "Stars",
        dailyLabel: "24 小时",
        weeklyLabel: "7 天",
        capped: "至少",
        pushed: "更新",
      }
    };

    let language = initialLanguage();
    const roots = ${JSON.stringify(navigation)}.filter(r => data.projects.some(p => p.root === r.slug));
    const examples = ${JSON.stringify(examples)};
    const notes = ${JSON.stringify(projectNotes)};
    const topics = new Map(data.categories.map(c => [c.slug, c]));
    const params = new URLSearchParams(location.search);
    const requested = params.get("task");
    const root = roots.find(r => r.slug === requested || r.children.includes(requested));
    let activeCategory = root?.slug || "all";
    let sub = root?.sub.some(s => s.id === params.get("sub")) ? params.get("sub") :
      root && root.slug !== requested ? root.sub[root.children.indexOf(requested)].id : "all";
    let query = params.get("q") || "";
    const options = ${JSON.stringify(facetOptions)};
    options.license = ["known","unknown"];
    const fields = Object.keys(options);
    const names = {
      zh:{ platform:"平台",type:"工具类型",usage:"使用方式",env:"适配环境",license:"许可证",known:"常见开源许可",unknown:"其他或待核实",noCode:"无需编程",local:"本地 / 自托管",online:"在线 / 网页",api:"提及 API 密钥",API:"API / SDK",Desktop:"桌面应用",Web:"网页应用",Extension:"浏览器插件",Model:"模型",Dataset:"数据集",Workflow:"工作流",Prompt:"提示词",Awesome:"资源合集",Taobao:"淘宝",Tmall:"天猫",JD:"京东",Pinduoduo:"拼多多",Douyin:"抖音",Kuaishou:"快手",Xiaohongshu:"小红书",Lingxing:"领星",Jushuitan:"聚水潭",SellerSprite:"卖家精灵",Feishu:"飞书",TikTok:"TikTok",Amazon:"Amazon 亚马逊",Rakuten:"Rakuten 乐天"},
      en:{ platform:"Platform",type:"Tool type",usage:"Usage",env:"Environment",license:"License",known:"Common open licenses",unknown:"Other / unverified",noCode:"No code",local:"Local / self-hosted",online:"Online / web",api:"API key mentioned",API:"API / SDK",Desktop:"Desktop app",Web:"Web app",Extension:"Browser extension",Awesome:"Awesome list" }
    };
    function label(value) { return names[language][value] || value; }
    const filters = document.getElementById("facets");
    const choices = {};
    for (const key of fields) {
      const select = document.createElement("select");
      select.id = "filter-" + key;
      select.dataset.key = key;
      const wrapper = document.createElement("label");
      wrapper.append(document.createElement("span"),select);
      filters.append(wrapper);
      choices[key] = options[key].includes(params.get(key)) ? params.get(key) : "all";
    }
    const size = 24;
    let page = Math.max(1, Number.parseInt(params.get("page"),10)||1);
    const order = document.getElementById("order");
    if ([...order.options].some(o => o.value === params.get("sort"))) order.value = params.get("sort");
    const search = document.getElementById("search");
    search.value = query;
    const projectList = document.getElementById("projectList");
    const categorySelect = document.getElementById("categorySelect");
    const categoryChips = document.getElementById("categoryChips");
    const pickList = document.getElementById("pickList");
    const resultCount = document.getElementById("resultCount");
    const languageEn = document.getElementById("languageEn");
    const languageZh = document.getElementById("languageZh");
    const pager = document.getElementById("pager");
    const normalized = text => text.toLowerCase().replaceAll("亚马逊","amazon").replaceAll("卖家精灵","sellersprite").replaceAll("领星","lingxing").trim();
    const index = data.projects.map(p => {
      const c = topics.get(p.category);
      const parent = roots.find(r => r.slug === p.root);
      const use = notes[p.example] ?? examples[p.example];
      const related = parent.sub.filter(s => p.sub.includes(s.id)).flatMap(s => [s.zh,s.en]);
      const tags = fields.flatMap(k => p.tags[k]).flatMap(v => [v,names.zh[v] || "",names.en[v] || ""]);
      return normalized([p.fullName,use.zh,use.en,p.description,p.language,p.license,...p.topics,...tags,...related,parent.zh,parent.en,c.nameZh,c.nameEn].join(" "));
    });
    function refreshFacets(rows) {
      for (const key of fields) {
        const select = document.getElementById("filter-" + key);
        const subset = rows.filter(p => (activeCategory === "all" || p.root === activeCategory && (sub === "all" || p.sub.includes(sub))) && matchesFields(p,key));
        const counts = new Map();
        for (const p of subset) for (const item of p.tags[key]) counts.set(item,1+(counts.get(item)||0));
        select.parentElement.firstChild.textContent = label(key);
        select.setAttribute("aria-label",label(key));
        const all = new Option((language === "zh" ? "全部" : "All") + " (" + subset.length + ")","all");
        const entries = options[key].map(value => {
          const count = counts.get(value)||0;
          const option = new Option(label(value) + " (" + count + ")",value);
          option.disabled = !count && value !== choices[key];
          return option;
        });
        select.replaceChildren(all,...entries.sort((a,b) => Number(a.disabled)-Number(b.disabled)));
        select.value = choices[key];
        select.classList.toggle("selected", choices[key] !== "all");
      }
    }
    function matchesFields(p,skip) {
      return fields.every(key => key === skip || choices[key] === "all" || p.tags[key].includes(choices[key]));
    }


    function t(key) { return labels[language][key]; }
    function categoryName(category) { return language === "zh" ? category.nameZh : category.nameEn; }
    function format(value) { return new Intl.NumberFormat(language === "zh" ? "zh-CN" : "en").format(value); }

    function setLanguage(nextLanguage) {
      language = nextLanguage;
      localStorage.setItem("language", language);
      render();
    }

    function render() {
      document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
      document.querySelectorAll("[data-i18n]").forEach(node => node.textContent = t(node.dataset.i18n));
      search.placeholder = language === "zh" ? search.dataset.placeholderZh : search.dataset.placeholderEn;
      search.setAttribute("aria-label", search.placeholder);
      categorySelect.setAttribute("aria-label", t("categories"));
      order.setAttribute("aria-label", t("sort"));
      languageEn.classList.toggle("active", language === "en");
      languageZh.classList.toggle("active", language === "zh");
      updateLocalizedLinks();
      renderPicks();
      renderProjects();
    }

    function renderFilters(matches) {
      const counts = new Map([["all", matches.length]]);
      for (const p of matches) counts.set(p.root, (counts.get(p.root)||0)+1);
      const items = [{ slug:"all", zh:labels.zh.all, en:labels.en.all }, ...roots];
      categorySelect.replaceChildren(...items.map(c => new Option(c[language] + " (" + (counts.get(c.slug)||0) + ")", c.slug)));
      categorySelect.value = activeCategory;
      categoryChips.innerHTML = items.map(c => {
        const selected = activeCategory === c.slug;
        return '<button class="chip' + (selected ? ' active' : '') + '" aria-pressed="' + selected +
          '" type="button" data-category="' + c.slug + '">' + escapeHtml(c[language]) +
          '<span class="count">' + (counts.get(c.slug)||0) + '</span></button>';
      }).join("");
      const chosen = roots.find(r => r.slug === activeCategory);
      document.getElementById("listTitle").textContent = chosen ? chosen[language] : t("trending");
      const subnav = document.getElementById("subnav");
      subnav.hidden = !chosen?.sub.length;
      if (chosen) {
        const parts = [{id:"all",zh:"全部",en:"All"},...chosen.sub.filter(s => data.projects.some(p => p.sub.includes(s.id)))];
        subnav.innerHTML = parts.map(part => {
          const count = matches.filter(p => p.root === activeCategory && (part.id === "all" || p.sub.includes(part.id))).length;
          return '<button type="button" aria-pressed="' + (part.id === sub) + '" data-sub="' + part.id + '">' +
            escapeHtml(part[language]) + ' <small>' + count + '</small></button>';
        }).join("");
      }
      const help = document.getElementById("taskHelp");
      help.hidden = !chosen;
      if (chosen) {
        help.querySelector("span").textContent = (examples[sub] ?? examples[chosen.slug])[language];
        help.querySelector("a").href = localizedHref(chosen.slug + ".html");
      }
    }

    function filteredProjects() {
      const terms = normalized(query).split(/\\s+/);
      const key = order.value;
      const rows = data.projects.filter((p,i) =>
        (key !== "picks" || p.featured) && (key !== "weeklyStars" || !p.weeklyMissing) &&
        (key !== "dailyStars" || !p.dailyMissing) && terms.every(term => index[i].includes(term)));
      refreshFacets(rows);
      const matches = rows.filter(p => matchesFields(p));
      renderFilters(matches);
      const projects = matches.filter(p => activeCategory === "all" || p.root === activeCategory && (sub === "all" || p.sub.includes(sub)));
      if (key === "pushedAt" || key === "addedAt") projects.sort((a,b) => b[key].localeCompare(a[key]));
      else if (["stars","weeklyStars","dailyStars"].includes(key)) projects.sort((a,b) => b[key] - a[key]);
      else projects.sort((a,b) => Number(a.category === "other") - Number(b.category === "other") || Number(b.featured) - Number(a.featured));
      const pages = Math.max(1,Math.ceil(projects.length/size));
      page = Math.min(page,pages);
      pager.hidden = pages === 1;
      pager.querySelector("span").textContent = page + " / " + pages;
      pager.firstElementChild.disabled = page === 1;
      pager.lastElementChild.disabled = page === pages;
      syncUrlLanguage();
      return projects;
    }


    function chosenExample() { return sub === "all" ? activeCategory : sub; }

    function renderProjects() {
      const projects = filteredProjects();
      resultCount.textContent = format(projects.length) + " " + t("results");
      if (projects.length === 0) {
        projectList.innerHTML = '<div class="empty">' + t("noResults") + ' <button id="reset">' + t("reset") + '</button></div>';
        return;
      }

      const shownExamples = new Set([chosenExample()]);
      projectList.innerHTML = projects.slice((page-1)*size,page*size)
        .map((project, index) => {
          const category = roots.find(r => r.slug === project.root);
          const categoryLabel = category?.[language] ?? project.category;
          const signals = signalBadges(project);
          const specific = notes[project.example];
          const idea = specific ?? examples[project.example];
          const use = '<p class="use"><strong>' + t(specific ? "practical" : "idea") + '</strong> ' + escapeHtml(idea[language]) + '</p>';
          const repeat = shownExamples.has(project.example);
          shownExamples.add(project.example);
          const desc = '<p class="description">' + escapeHtml(project.description) + '</p>';
          const original = '<details class="original"><summary>' + t("source") + '</summary>' + desc + '</details>';
          const excerpt = '<p class="excerpt">' + escapeHtml([...project.description].slice(0,110).join("") + (project.description.length > 110 ? "…" : "")) + '</p>';
          const compact = '<details class="original"><summary>' + t("idea") + (project.description.length > 110 ? " · " + t("source") : "") +
            '</summary>' + use + (project.description.length > 110 ? desc : "") + '</details>';
          return (
            '<article class="project">' +
              '<span class="position">' + String((page-1)*size + index + 1).padStart(2, '0') + '</span>' +
              '<div class="project-main">' +
                '<div class="project-title"><a href="' + escapeHtml(project.url) + '">' + escapeHtml(project.fullName) + '</a><span class="badge">' + escapeHtml([categoryLabel, ...project.tags.platform.slice(0,3).map(label), ...project.tags.type.map(label), ...project.tags.usage.map(label), ...project.tags.env.map(label)].join(" · ")) + '</span></div>' +
                (specific ? use + original : excerpt + (repeat ? compact : use + (project.description.length > 110 ? original : ""))) +
                '<div class="meta">' +
                  '<span>' + escapeHtml(project.language) + '</span>' +
                  '<span>' + escapeHtml(project.tags.license[0] === "unknown" ? label("unknown") : project.license) + '</span>' +
                  '<span>' + t("pushed") + ' ' + escapeHtml(project.pushedAt.slice(0, 10)) + '</span>' +
                '</div>' +
                signals +
              '</div>' +
              '<div class="metrics">' +
                '<div class="metric"><strong>' + format(project.stars) + '</strong><span>' + t("starLabel") + '</span></div>' +
                '<div class="metric gain"><strong>' + (project.dailyMissing ? "—" : growth(project.dailyStars, project.dailyStarsCapped)) + '</strong><span>' + t("dailyLabel") + '</span></div>' +
                '<div class="metric gain"><strong>' + (project.weeklyMissing ? "—" : growth(project.weeklyStars, project.weeklyStarsCapped)) + '</strong><span>' + t("weeklyLabel") + '</span></div>' +
              '</div>' +
            '</article>'
          );
        })
        .join("");
    }

    function renderPicks() {
      const projects = pickIds
        .map((id) => data.projects.find((project) => project.id === id))
        .filter(Boolean);

      const max = Math.max(1, ...projects.map(p => p.weeklyStars));
      pickList.innerHTML = projects.map(project => {
        const category = data.categories.find(item => item.slug === project.category);
        return '<a class="pick" href="' + escapeHtml(project.url) + '">' +
          '<strong>' + escapeHtml(project.fullName) + '</strong>' +
          '<span class="badge">' + escapeHtml(category ? categoryName(category) : project.category) + '</span>' +
          '<i aria-hidden="true" style="--share:' + (100 * project.weeklyStars / max) + '%"></i>' +
          '<b>' + (project.weeklyMissing ? "—" : growth(project.weeklyStars, project.weeklyStarsCapped)) + '</b></a>';
      }).join("");
    }

    function signalBadges(project) {
      const signals = projectSignals[project.id] || [];
      if (signals.length === 0) {
        return "";
      }
      return '<div class="signal-list">' + signals.map((signal) => '<span class="signal">' + escapeHtml(language === "zh" ? signal.zh : signal.en) + '</span>').join("") + '</div>';
    }

    function escapeHtml(value) {
      return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
    }

    function growth(value, capped) {
      return '+' + format(value) + (capped ? '+' : '');
    }

    function initialLanguage() {
      const params = new URLSearchParams(window.location.search);
      return normalizeLanguage(params.get("lang")) ||
        normalizeLanguage(localStorage.getItem("language")) ||
        ((navigator.language || "").toLowerCase().startsWith("zh") ? "zh" : "en");
    }

    function normalizeLanguage(value) {
      if (!value) {
        return "";
      }
      return String(value).toLowerCase().startsWith("zh") ? "zh" : String(value).toLowerCase().startsWith("en") ? "en" : "";
    }

    function localizedHref(path) {
      const url = new URL(path, window.location.href);
      url.searchParams.set("lang", language);
      return url.href;
    }

    function updateLocalizedLinks() {
      document.querySelectorAll("[data-localized-link]").forEach((anchor) => {
        anchor.setAttribute("href", localizedHref(anchor.dataset.localizedLink));
      });
    }

    function syncUrlLanguage() {
      const url = new URL(window.location.href);
      url.searchParams.set("lang", language);
      for (const [key, value] of Object.entries({ task:activeCategory, sub, ...choices, page:page === 1 ? "" : page, q:query.trim(), sort:order.value })) {
        if (!value || (key !== "q" && (value === "all" || value === "default"))) url.searchParams.delete(key);
        else url.searchParams.set(key, value);
      }
      window.history.replaceState(null, "", url);
    }

    function change() { page = 1; renderProjects(); }
    function clearAll(task = "all") {
      search.value = query = "";
      for (const key of fields) choices[key] = "all";
      const parent = roots.find(r => r.slug === task || r.children.includes(task));
      activeCategory = parent?.slug || "all";
      sub = parent && parent.slug !== task ? parent.sub[parent.children.indexOf(task)].id : "all";
      order.value = "default";
      change();
    }
    function selectTask(task) {
      const parent = roots.find(r => r.slug === task || r.children.includes(task));
      activeCategory = parent?.slug || "all";
      sub = parent && parent.slug !== task ? parent.sub[parent.children.indexOf(task)].id : "all";
      change();
    }
    search.addEventListener("input", () => {query = search.value; change()});
    order.onchange = change;
    filters.onchange = event => {
      choices[event.target.dataset.key] = event.target.value;
      change();
    };
    document.getElementById("clear").onclick = () => clearAll();
    projectList.addEventListener("click", event => {
      if (event.target.id === "reset") clearAll();
    });
    pager.onclick = event => {
      if (event.target.tagName !== "BUTTON") return;
      page += event.target === pager.firstElementChild ? -1 : 1;
      renderProjects();
      document.querySelector(".panel-header").scrollIntoView();
      document.getElementById("listTitle").focus({preventScroll:true});
    };
    for (const shortcut of document.querySelectorAll("[data-task]")) {
      shortcut.hidden = !roots.some(r => r.slug === shortcut.dataset.task || r.children.includes(shortcut.dataset.task));
      shortcut.onclick = () => {
        clearAll(shortcut.dataset.task);
        document.querySelector(".content-grid").scrollIntoView({block:"start"});
      };
    }


    document.getElementById("subnav").onclick = event => {
      const target = event.target.closest("button");
      if (!target) return;
      sub = target.dataset.sub;
      change();
      document.querySelector('#subnav [aria-pressed="true"]').focus({preventScroll:true});
    };
    categorySelect.onchange = () => selectTask(categorySelect.value);
    categoryChips.addEventListener("click", event => {
      const button = event.target.closest("[data-category]");
      if (!button) return;
      selectTask(button.dataset.category);
      categoryChips.querySelector(".active").focus({ preventScroll:true });
      if (document.querySelector(".panel-header").getBoundingClientRect().top < 0)
        document.querySelector(".content-grid").scrollIntoView();
    });

    languageEn.addEventListener("click", () => setLanguage("en"));
    languageZh.addEventListener("click", () => setLanguage("zh"));

    render();
    if (activeCategory !== "all") document.querySelector(".content-grid").scrollIntoView();
  </script>
</body>
</html>
`;
}

export function renderEnglishMethodology(data: ProjectsFile): string {
  return `# Methodology

[Back to README](${REPOSITORY.url}#readme) | [Live dashboard](${REPOSITORY.pagesUrl}) | [Open data](${REPOSITORY.url}/blob/main/data/projects.json)

Awesome AI GitHub is a daily AI open-source radar. It is designed to help people discover useful projects that are gaining attention now, not only the biggest repositories of all time.

## Data Basis

- Public repository metadata, activity signals, and category keywords are used to build the list.
- Recent growth, freshness, and traction are used as discovery signals.
- Lightweight snapshots help compare trend changes over time.

## Ranking Signals

- Recent growth: 24h and 7d star movement have the strongest weight.
- Freshness: recently pushed repositories receive a small boost.
- Traction: total stars are used as a fallback, especially on early runs with limited snapshot history.
- Category diversity: Today's Picks avoid showing only one type of project when several categories have strong signals.

## Growth Numbers

- A value like \`+200+\` means GitHub returned at least 200 recent stars. The trailing \`+\` appears when the updater hits the configured recent-stargazer page limit.
- Daily refreshes compare public star counts with snapshots from one or seven days earlier. A dash means no comparable observation.
- These numbers are discovery signals, not financial, academic, or product-quality guarantees.

## Categories

Each project has one primary task. Subtasks, platforms, types and usage labels are inferred from public descriptions, topics and names. A mention does not confirm compatibility. New search entries require a recognized license identifier. Other licenses and missing metadata are listed separately. Automated daily searches rotate through the query list every three days. The oldest 180 records are rechecked each run when authenticated. The catalog limit is 3,000.

${data.categories.map((category) => `- **${category.nameEn}** - ${category.descriptionEn}`).join("\n")}

## Data Files

This project publishes Markdown, JSON, and HTML artifacts so the list remains easy to browse, fork, and audit.

## Suggest a Project

Open a [project suggestion issue](https://github.com/${REPOSITORY.owner}/${REPOSITORY.name}/issues/new?template=suggest-project.yml) with the repository URL, category, and why it helps builders, researchers, or founders.
`;
}

export function renderChineseMethodology(data: ProjectsFile): string {
  return `# 排名方法

[返回 README](${REPOSITORY.url}/blob/main/README.zh-CN.md) | [在线榜单](${REPOSITORY.pagesUrl}) | [开放数据](${REPOSITORY.url}/blob/main/data/projects.json)

Awesome AI GitHub 是一个每日 AI 开源雷达。目标不是只展示历史总星数最高的仓库，而是帮助大家更早发现正在获得关注、可能值得投入时间的项目。

## 数据依据

- 使用公开仓库元数据、活跃度信号和分类关键词构建榜单。
- 近期增长、新鲜度和基础热度作为发现信号。
- 轻量快照用于对比趋势变化。

## 排名信号

- 近期增长：24h 和 7d 增星权重最高。
- 新鲜度：最近 push 的仓库有少量加权。
- 基础热度：总 stars 作为兜底信号，尤其适合快照历史不足的早期阶段。
- 分类多样性：今日精选会避免只展示同一种项目。

## 增星数字说明

- \`+200+\` 表示 GitHub 至少返回了 200 个近期 stars；末尾 \`+\` 代表触达了当前抓取上限。
- 每日刷新时只对比前一天或七天前的星数快照。没有可比数据时显示 —。
- 这些数字是发现信号，不代表质量保证、投资建议或学术排名。

## 分类

每个项目只归入一个一级类目，子类可重叠。平台、使用方式和适配环境根据仓库名、主题和简介识别，表示资料中有相关线索，兼容性请以项目文档为准。新增项目须识别出常见开源许可证，旧项目的其他许可和缺失信息单独列出。每天轮换搜索，三天覆盖一轮，每次在授权可用时复查最久未更新的 180 个项目。目录上限为 3,000。

${data.categories.map((category) => `- **${category.nameZh}** - ${category.descriptionZh}`).join("\n")}

## 数据文件

项目发布 Markdown、JSON 和 HTML 产物，方便浏览、fork 和检查。

## 推荐项目

可以通过[项目推荐 issue](https://github.com/${REPOSITORY.owner}/${REPOSITORY.name}/issues/new?template=suggest-project.yml) 提交仓库链接、分类，以及它能帮到开发者、研究者或创业者的原因。
`;
}

export function renderEnglishWeeklyDigest(data: ProjectsFile): string {
  const digestProjects = weeklyDigestProjects(data.projects, 20);
  const categoryGrowth = categoryGrowthSummary(data).slice(0, 5);

  return `# Weekly AI Open-Source Digest

[Back to README](${REPOSITORY.url}#readme) | [Live dashboard](${REPOSITORY.pagesUrl}) | [Methodology](${REPOSITORY.url}/blob/main/METHODOLOGY.md)

Generated: ${formatDateTime(data.generatedAt)} UTC

## What Moved This Week

${categoryGrowth
  .map((category, index) => `${index + 1}. **${category.nameEn}** - ${formatGrowth(category.weeklyStars, false)} tracked 7d stars across ${category.count} projects.`)
  .join("\n")}

## Projects To Scan

${projectTable(digestProjects, "en")}

## How To Use This Digest

- Commerce builders: scan for libraries, frameworks, and examples worth trying this week.
- Operators: watch automation, operations skills, catalog, content, search, and growth tooling.
- Founders: look for fast-growing merchant pain points, categories, and workflows.

Growth values with a trailing \`+\` are lower bounds from GitHub stargazer pagination.
`;
}

export function renderChineseWeeklyDigest(data: ProjectsFile): string {
  const digestProjects = weeklyDigestProjects(data.projects, 20);
  const categoryGrowth = categoryGrowthSummary(data).slice(0, 5);

  return `# 每周 AI 开源摘要

[返回 README](${REPOSITORY.url}/blob/main/README.zh-CN.md) | [在线榜单](${REPOSITORY.pagesUrl}) | [排名方法](${REPOSITORY.url}/blob/main/METHODOLOGY.zh-CN.md)

生成时间：${formatDateTime(data.generatedAt)} UTC

## 本周变化

${categoryGrowth
  .map((category, index) => `${index + 1}. **${category.nameZh}** - 追踪项目 ${category.count} 个，7 日增星合计 ${formatGrowth(category.weeklyStars, false)}。`)
  .join("\n")}

## 值得快速浏览的项目

${projectTable(digestProjects, "zh")}

## 如何使用这份摘要

- 电商开发者：快速发现本周值得尝试的库、框架和示例。
- 运营者：观察自动化、运营技能、商品库、内容、搜索和增长工具。
- 创业者：发现正在变热的商家痛点、类别和工作流。

带 \`+\` 的增星值代表受 GitHub stargazer 分页限制影响，是下限值。
`;
}

export function renderMethodologyPage(data: ProjectsFile): string {
  return renderArticlePage({
    title: "Methodology",
    titleZh: "排名方法",
    bodyEn: renderEnglishMethodology(data),
    bodyZh: renderChineseMethodology(data)
  });
}

export function renderWeeklyPage(data: ProjectsFile): string {
  return renderArticlePage({
    title: "Weekly AI Open-Source Digest",
    titleZh: "每周 AI 开源摘要",
    bodyEn: renderEnglishWeeklyDigest(data),
    bodyZh: renderChineseWeeklyDigest(data)
  });
}

export function renderStartHerePage(data: ProjectsFile): string {
  return renderArticlePage({
    title: "Start Here",
    titleZh: "从这里开始",
    bodyEn: renderEnglishStartHere(data),
    bodyZh: renderChineseStartHere(data)
  });
}

export function renderCategoryPage(data: ProjectsFile, categorySlug: string): string {
  const category = [...catalogCategories, ...CATEGORIES].find((item) => item.slug === categorySlug);
  if (!category) {
    throw new Error(`Unknown category: ${categorySlug}`);
  }

  return renderArticlePage({
    title: category.nameEn,
    titleZh: category.nameZh,
    bodyEn: renderCategoryMarkdown(data, categorySlug, "en"),
    bodyZh: renderCategoryMarkdown(data, categorySlug, "zh")
  });
}

export function renderCategoryMarkdown(data: ProjectsFile, categorySlug: string, language: "en" | "zh"): string {
  const category = [...catalogCategories, ...CATEGORIES].find((item) => item.slug === categorySlug);
  if (!category) {
    throw new Error(`Unknown category: ${categorySlug}`);
  }

  const projects = data.projects
    .filter((project) => project.category === category.slug)
    .sort((a, b) => b.hotScore - a.hotScore || b.weeklyStars - a.weeklyStars || b.stars - a.stars);
  const topProjects = projects.slice(0,30);
  const fastMovers = projects.filter(p => !p.weeklyMissing)
    .sort((a, b) => b.weeklyStars - a.weeklyStars || b.dailyStars - a.dailyStars || b.hotScore - a.hotScore || b.stars - a.stars)
    .slice(0, 10);
  const activeCount = projects.filter((project) => projectSignals(project).some((signal) => signal.slug === "active")).length;
  const docsCount = projects.filter((project) => projectSignals(project).some((signal) => signal.slug === "docs")).length;

  if (language === "zh") {
    return `# ${category.nameZh}

[返回在线榜单](${REPOSITORY.pagesUrl}) | [从这里开始](${REPOSITORY.pagesUrl}start-here.html) | [推荐项目](https://github.com/${REPOSITORY.owner}/${REPOSITORY.name}/issues/new?template=suggest-project.yml)

${category.descriptionZh}

## 电商提效示例

${guideExample(category.slug,"zh")}

## 分类快照

- 收录项目：${formatNumber(projects.length)}
- 近期活跃项目：${formatNumber(activeCount)}
- 有文档或主页信号：${formatNumber(docsCount)}
- 更新时间：${formatDateTime(data.generatedAt)} UTC

[进入目录筛选项目](${REPOSITORY.pagesUrl}?lang=zh&task=${category.slug})

## 当前热门

${projectTable(topProjects, "zh")}

## 本分类增长项目

${projectTable(fastMovers, "zh")}
`;
  }

  return `# ${category.nameEn}

[Back to dashboard](${REPOSITORY.pagesUrl}) | [Start Here](${REPOSITORY.pagesUrl}start-here.html) | [Suggest a project](https://github.com/${REPOSITORY.owner}/${REPOSITORY.name}/issues/new?template=suggest-project.yml)

${category.descriptionEn}

## Store workflow example

${guideExample(category.slug,"en")}

## Category Snapshot

- Projects tracked: ${formatNumber(projects.length)}
- Recently active projects: ${formatNumber(activeCount)}
- Docs or homepage signal: ${formatNumber(docsCount)}
- Updated: ${formatDateTime(data.generatedAt)} UTC

[Filter this directory](${REPOSITORY.pagesUrl}?lang=en&task=${category.slug})

## Trending Now

${projectTable(topProjects, "en")}

## Fast Movers In This Category

${projectTable(fastMovers, "en")}
`;
}

function shortTable(projects: Project[], language: "en" | "zh"): string {
  const heading = language === "zh" ? "项目 | 标签 | Stars | 7 天增星" : "Repository | Signals | Stars | Stars in 7 days";
  const rows = projects.map((project) =>
    "| [" + escapeMarkdown(project.fullName) + "](" + project.url + ") | " +
    escapeMarkdown(projectSignalText(project, language)) + " | " + formatNumber(project.stars) +
    " | " + (project.weeklyMissing ? "—" : formatGrowth(project.weeklyStars, project.weeklyStarsCapped)) + " |"
  );
  return ["| " + heading + " |", "| --- | --- | ---: | ---: |", ...rows].join("\n");
}

function projectTable(projects: Project[], language: "en" | "zh"): string {
  const headings =
    language === "zh"
      ? ["#", "项目", "分类", "标签", "Stars", "+24h", "+7d", "语言", "描述"]
      : ["#", "Repository", "Category", "Signals", "Stars", "+24h", "+7d", "Language", "Description"];

  const rows = projects.map((project, index) => {
    const category = [...catalogCategories, ...CATEGORIES].find((item) => item.slug === project.category);
    const categoryName = language === "zh" ? category?.nameZh : category?.nameEn;
    return [
      String(index + 1),
      `[${escapeMarkdown(project.fullName)}](${project.url})`,
      escapeMarkdown(categoryName ?? project.category),
      escapeMarkdown(projectSignalText(project, language)),
      formatNumber(project.stars),
      (project.dailyMissing ? "—" : formatGrowth(project.dailyStars, project.dailyStarsCapped)),
      (project.weeklyMissing ? "—" : formatGrowth(project.weeklyStars, project.weeklyStarsCapped)),
      escapeMarkdown(project.language),
      escapeMarkdown(project.description)
    ];
  });

  return [
    `| ${headings.join(" | ")} |`,
    `| ${headings.map(() => "---").join(" | ")} |`,
    ...rows.map((row) => `| ${row.join(" | ")} |`)
  ].join("\n");
}

function picksList(projects: Project[], language: "en" | "zh"): string {
  const heading = language === "zh" ? "项目 | 分类 | 24 小时增星 | 7 天增星" : "Repository | Category | Stars in 24h | Stars in 7 days";
  const rows = projects.map((project) => {
    const category = [...catalogCategories, ...CATEGORIES].find((item) => item.slug === project.category);
    const name = language === "zh" ? category?.nameZh : category?.nameEn;
    return "| [" + escapeMarkdown(project.fullName) + "](" + project.url + ") | " + escapeMarkdown(name ?? project.category) +
      " | " + (project.dailyMissing ? "—" : formatGrowth(project.dailyStars, project.dailyStarsCapped)) + " | " + (project.weeklyMissing ? "—" : formatGrowth(project.weeklyStars, project.weeklyStarsCapped)) + " |";
  });
  return ["| " + heading + " |", "| --- | --- | ---: | ---: |", ...rows].join("\n");
}

function newestProjects(projects: Project[], referenceDate: string): Project[] {
  const cutoff = new Date(`${referenceDate}T00:00:00.000Z`);
  cutoff.setUTCDate(cutoff.getUTCDate() - SETTINGS.newcomerDays);

  return projects
    .filter((project) => new Date(project.createdAt) >= cutoff)
    .sort((a, b) => b.hotScore - a.hotScore || b.stars - a.stars);
}

function escapeMarkdown(value: string): string {
  return value.replaceAll("<", "‹").replaceAll(">", "›").replaceAll("[", "［").replaceAll("]", "］").replaceAll("|", "\\|").replaceAll("\n", " ").trim();
}

function formatNumber(value: number): string {
  return new Intl.NumberFormat("en").format(value);
}

function formatGrowth(value: number, capped: boolean): string {
  return `+${formatNumber(value)}${capped ? "+" : ""}`;
}

function renderArticlePage(input: {
  title: string;
  titleZh: string;
  bodyEn: string;
  bodyZh: string;
}): string {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(input.title)} - Awesome AI GitHub</title>
  <style>
    body {
      margin: 0;
      background: #f3f6ff;
      color: #17244a;
      font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      line-height: 1.6;
    }
    main {
      width: min(1120px, calc(100% - 32px));
      margin: 0 auto;
      padding: 32px 0 48px;
    }
    nav {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
      margin-bottom: 24px;
    }
    button,
    a.nav-link {
      border: 1px solid #d9dee7;
      background: #fff;
      color: #17244a;
      min-height: 34px;
      padding: 7px 11px;
      border-radius: 8px;
      font-size: 14px;
      text-decoration: none;
      cursor: pointer;
      line-height: 1.1;
    }
    button.active {
      border-color: #233eb4;
      color: #233eb4;
    }
    article {
      background: #fff;
      border: 1px solid #d9dee7;
      border-radius: 8px;
      padding: 32px;
      border-top: 4px solid #233eb4;
      overflow-x: auto;
    }
    h1, h2 {
      line-height: 1.2;
    }
    a {
      color: #233eb4;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 14px;
    }
    th, td {
      border-bottom: 1px solid #d9dee7;
      padding: 8px;
      text-align: left;
      vertical-align: top;
    }
    code {
      background: #eef2f7;
      border-radius: 4px;
      padding: 2px 4px;
    }
    .hidden {
      display: none;
    }
    @media (max-width: 560px) {
      main {
        width: min(100% - 20px, 920px);
        padding-top: 20px;
      }
      article {
        padding: 16px;
      }
      button,
      a.nav-link {
        min-height: 32px;
        padding: 7px 9px;
        font-size: 13px;
      }
    }
  </style>
</head>
<body>
  <main>
    <nav>
      <a class="nav-link" href="index.html" data-localized-link="index.html" data-label-en="Dashboard" data-label-zh="榜单首页">Dashboard</a>
      <a class="nav-link" href="${REPOSITORY.url}">GitHub</a>
      <button id="enButton" class="active" type="button">EN</button>
      <button id="zhButton" type="button">中文</button>
    </nav>
    <article id="contentEn">${markdownToHtml(input.bodyEn)}</article>
    <article id="contentZh" class="hidden">${markdownToHtml(input.bodyZh)}</article>
  </main>
  <script>
    const enButton = document.getElementById("enButton");
    const zhButton = document.getElementById("zhButton");
    const contentEn = document.getElementById("contentEn");
    const contentZh = document.getElementById("contentZh");
    const pageTitle = {
      en: ${JSON.stringify(input.title)},
      zh: ${JSON.stringify(input.titleZh)}
    };
    let currentLanguage = initialLanguage();

    function setLanguage(language) {
      currentLanguage = language;
      localStorage.setItem("language", language);
      document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
      document.title = (language === "zh" ? pageTitle.zh : pageTitle.en) + " - Awesome AI GitHub";
      enButton.classList.toggle("active", language === "en");
      zhButton.classList.toggle("active", language === "zh");
      contentEn.classList.toggle("hidden", language !== "en");
      contentZh.classList.toggle("hidden", language !== "zh");
      document.querySelectorAll("[data-label-en]").forEach((node) => {
        node.textContent = language === "zh" ? node.dataset.labelZh : node.dataset.labelEn;
      });
      syncUrlLanguage();
      updateLocalizedLinks();
    }

    function initialLanguage() {
      const params = new URLSearchParams(window.location.search);
      return normalizeLanguage(params.get("lang")) ||
        normalizeLanguage(localStorage.getItem("language")) ||
        ((navigator.language || "").toLowerCase().startsWith("zh") ? "zh" : "en");
    }

    function normalizeLanguage(value) {
      if (!value) {
        return "";
      }
      return String(value).toLowerCase().startsWith("zh") ? "zh" : String(value).toLowerCase().startsWith("en") ? "en" : "";
    }

    function localizedHref(path) {
      const url = new URL(path, window.location.href);
      url.searchParams.set("lang", currentLanguage);
      return url.href;
    }

    function updateLocalizedLinks() {
      const pagesUrl = new URL("${REPOSITORY.pagesUrl}");
      document.querySelectorAll("a").forEach((anchor) => {
        if (anchor.dataset.localizedLink) {
          anchor.setAttribute("href", localizedHref(anchor.dataset.localizedLink));
          return;
        }
        const rawHref = anchor.getAttribute("href");
        if (!rawHref) {
          return;
        }
        const url = new URL(rawHref, window.location.href);
        if (url.origin === pagesUrl.origin && url.pathname.startsWith(pagesUrl.pathname)) {
          url.searchParams.set("lang", currentLanguage);
          anchor.setAttribute("href", url.href);
        }
      });
    }

    function syncUrlLanguage() {
      const url = new URL(window.location.href);
      url.searchParams.set("lang", currentLanguage);
      window.history.replaceState(null, "", url);
    }

    enButton.addEventListener("click", () => setLanguage("en"));
    zhButton.addEventListener("click", () => setLanguage("zh"));
    setLanguage(currentLanguage);
  </script>
</body>
</html>
`;
}

function markdownToHtml(markdown: string): string {
  const lines = markdown.split("\n");
  const html: string[] = [];
  let inList = false;
  let inOrderedList = false;
  let inTable = false;

  for (const line of lines) {
    if (line.startsWith("| ")) {
      if (!inTable) {
        html.push("<table>");
        inTable = true;
      }
      if (/^\|[-:| ]+\|$/.test(line)) {
        continue;
      }
      const cells = line
        .slice(1, -1)
        .split("|")
        .map((cell) => cell.trim());
      const tag = html.at(-1) === "<table>" ? "th" : "td";
      html.push(`<tr>${cells.map((cell) => `<${tag}>${inlineMarkdown(cell)}</${tag}>`).join("")}</tr>`);
      continue;
    }

    if (inTable) {
      html.push("</table>");
      inTable = false;
    }

    if (line.startsWith("- ")) {
      if (!inList) {
        closeOrderedList();
        html.push("<ul>");
        inList = true;
      }
      html.push(`<li>${inlineMarkdown(line.slice(2))}</li>`);
      continue;
    }

    if (/^\d+\. /.test(line)) {
      if (!inOrderedList) {
        closeList();
        html.push("<ol>");
        inOrderedList = true;
      }
      html.push(`<li>${inlineMarkdown(line.replace(/^\d+\. /, ""))}</li>`);
      continue;
    }

    closeList();
    closeOrderedList();

    if (line.startsWith("# ")) {
      html.push(`<h1>${inlineMarkdown(line.slice(2))}</h1>`);
    } else if (line.startsWith("## ")) {
      html.push(`<h2>${inlineMarkdown(line.slice(3))}</h2>`);
    } else if (line.trim()) {
      html.push(`<p>${inlineMarkdown(line)}</p>`);
    }
  }

  if (inTable) {
    html.push("</table>");
  }
  closeList();
  closeOrderedList();

  return html.join("\n");

  function closeList(): void {
    if (inList) {
      html.push("</ul>");
      inList = false;
    }
  }

  function closeOrderedList(): void {
    if (inOrderedList) {
      html.push("</ol>");
      inOrderedList = false;
    }
  }
}

function inlineMarkdown(value: string): string {
  let html = escapeHtml(value);
  html = html.replace(/`([^`]+)`/g, "<code>$1</code>");
  html = html.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  html = html.replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, '<a href="$2">$1</a>');
  return html;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function paths(data: ProjectsFile, lang: "zh" | "en", only?: string) {
  const lines: string[] = [];
  for (const root of roots) {
    if (only && root.slug !== only) continue;
    const items = data.projects.filter(p => root.children.includes(p.category));
    if (!items.length) continue;
    const href = REPOSITORY.pagesUrl + "?lang=" + lang + "&task=" + root.slug;
    lines.push("- [" + root[lang] + " (" + items.length + ")](" + href + ") · " + root.sub.flatMap(item => {
      const count = items.filter(p => taskLabels(p).sub.includes(item.id)).length;
      return count ? ["[" + item[lang] + "](" + href + "&sub=" + item.id + ")"] : [];
    }).join(" / "));
  }
  return lines.join("\n");
}

const sequences = [
  ["上架新品", "Launch a product", "research", "sourcing", "listing", "visual", "growth"],
  ["制作跨境短视频", "Localize a video ad", "production&sub=production-1", "production&sub=production-2", "audio", "localize", "social"],
  ["从评论改进商品", "Improve a listing", "reviews", "service", "listing", "analytics"],
  ["运营直播间", "Plan a shopping stream", "creator", "production&sub=production-3", "live", "crm"],
  ["复盘店铺利润", "Review store margins", "integration", "analytics", "finance", "fulfillment"],
  ["搭建独立站", "Launch a storefront", "platform", "shopping", "crm", "compliance", "operations"]
];

export function renderWorkflows(data: ProjectsFile, only?: string) {
  const root = roots.find(r => r.slug === only);
  function body(lang: "zh" | "en") {
    const title = root?.[lang] ?? (lang === "zh" ? "电商运营工作流" : "Commerce workflows");
    const lines = ["# " + title,"",lang === "zh" ? "点击步骤查看对应工具。一级类目按主要用途计数，子类可以重叠。" : "Select a step to find tools. Main categories are exclusive. Subtasks may overlap.",""];
    if (root) lines.push(examples[root.slug]![lang], "");
    if (!root) for (const row of sequences) {
      lines.push("## " + row[lang === "zh" ? 0 : 1], "");
      lines.push(row.slice(2).map((query,index) => {
        const [slug,sub] = query.split("&sub=");
        const task = roots.find(r => r.slug === slug)!;
        const name = task.sub.find(s => s.id === sub)?.[lang] ?? task[lang];
        return "[" + (index+1) + ". " + name + "](" + REPOSITORY.pagesUrl + "?lang=" + lang + "&task=" + query + ")";
      }).join(" → "), "");
      for (const step of row.slice(2)) {
        const key = step.split("&sub=").at(-1)!;
        lines.push("- " + examples[key]![lang]);
      }
      lines.push("");
    }
    lines.push(lang==="zh"?"## 任务目录":"## Task directory","",paths(data,lang,only));
    if (root) for (const slug of root.children) {
      const c = catalogCategories.find(c => c.slug === slug)!;
      lines.push("- [" + (lang === "zh" ? c.nameZh : c.nameEn) + "](" + REPOSITORY.pagesUrl + c.slug + ".html?lang=" + lang + ")");
    }
    return lines.join("\n");
  }
  return renderArticlePage({title:root?.en ?? "Workflows",titleZh:root?.zh ?? "运营工作流",bodyEn:body("en"),bodyZh:body("zh")});
}
