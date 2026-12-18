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
  const topProjects = data.projects.slice(0, 30);
  const topNew = newestProjects(data.projects, data.date).slice(0, 10);

  return `[![Awesome AI GitHub · Commerce AI Index](docs/cover.svg)](${REPOSITORY.pagesUrl})

Find GitHub projects for product photography, shopping assistants and store automation. Compare how many stars they gained this week.

**[Browse all ${data.projects.length} projects](${REPOSITORY.pagesUrl})** · [Start Here](START_HERE.md) · [Weekly digest](reports/weekly-digest.md) · [Methodology](METHODOLOGY.md) · [Data](data/projects.json) · [中文](README.zh-CN.md)

Updated ${formatDateTime(data.generatedAt)} UTC. A trailing + marks a lower bound.

## Today's Picks

${picksList(picks, "en")}

## Trending Now

${shortTable(topProjects, "en")}

## Rising New Projects

${shortTable(topNew, "en")}

## Categories

${data.categories
  .map((category) => `- [**${category.nameEn}**](${REPOSITORY.pagesUrl}${category.slug}.html) (${category.count}) - ${category.descriptionEn}`)
  .join("\n")}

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
  const topProjects = data.projects.slice(0, 30);
  const topNew = newestProjects(data.projects, data.date).slice(0, 10);

  return `[![Awesome AI GitHub · 电商开源项目索引](docs/cover.svg)](${REPOSITORY.pagesUrl}?lang=zh)

从商品图制作到店铺自动化，按运营任务查找 GitHub 项目，比较最近一周的关注度。

**[浏览全部 ${data.projects.length} 个项目](${REPOSITORY.pagesUrl}?lang=zh)** · [从这里开始](START_HERE.zh-CN.md) · [周报](reports/weekly-digest.zh-CN.md) · [排名方法](METHODOLOGY.zh-CN.md) · [数据](data/projects.json) · [English](README.md)

更新于 ${data.generatedAt.slice(0, 16).replace("T", " ")} UTC。数字末尾的 + 表示实际增星可能更高。

## 今日精选

${picksList(picks, "zh")}

## 当前热门

${shortTable(topProjects, "zh")}

## 新锐项目

${shortTable(topNew, "zh")}

## 分类

${data.categories
  .map((category) => `- [**${category.nameZh}**](${REPOSITORY.pagesUrl}${category.slug}.html) (${category.count}) - ${category.descriptionZh}`)
  .join("\n")}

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

- Building shopping assistants, customer-service chat, or product Q&A: start with [Commerce LLM & Shopping Chat](${REPOSITORY.pagesUrl}llm.html).
- Automating merchant operations, skills, listings, pricing, ads, SOPs, or CRM: start with [Commerce Agents & Ops Skills](${REPOSITORY.pagesUrl}agents.html).
- Building catalog search, FAQ, or product knowledge retrieval: start with [Product RAG & Knowledge Search](${REPOSITORY.pagesUrl}rag.html).
- Generating product images, ads, short videos, or listing copy: start with [Generative Commerce Content](${REPOSITORY.pagesUrl}generative-ai.html).
- Optimizing product titles and keyword-rich listing titles: start with [Listing Title Generation](${REPOSITORY.pagesUrl}title-generation.html).
- Writing Amazon five bullets and selling-point copy: start with [Five-Bullet Copy Generation](${REPOSITORY.pagesUrl}bullet-points.html).
- Creating marketplace main images and conversion-focused hero visuals: start with [Main Image Generation](${REPOSITORY.pagesUrl}main-image.html).
- Creating secondary images, lifestyle scenes, infographics, and carousel assets: start with [Secondary Image & Gallery Generation](${REPOSITORY.pagesUrl}secondary-images.html).
- Building Amazon A+ content, enhanced brand modules, and rich detail pages: start with [A+ Content Generation](${REPOSITORY.pagesUrl}a-plus.html).
- Generating product FAQs, buyer Q&A, objection handling, and support macros: start with [FAQ Generation](${REPOSITORY.pagesUrl}faq-generation.html).
- Deploying commerce AI systems, recommendation/search infra, or data pipelines: start with [Commerce AI Infrastructure](${REPOSITORY.pagesUrl}ai-infra.html).
- Measuring recommendation quality, conversion, attribution, or LLM behavior: start with [Commerce Evaluation & Growth Analytics](${REPOSITORY.pagesUrl}evaluation.html).
- Exploring warehouse, inventory, shelf, delivery, or retail robotics: start with [Retail Robotics & Fulfillment](${REPOSITORY.pagesUrl}robotics.html).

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

- 做导购助手、客服对话或商品问答：先看[电商 LLM 与导购客服](${REPOSITORY.pagesUrl}llm.html)。
- 做店铺运营、运营技能、上架、定价、投放、SOP 或 CRM 自动化：先看[电商智能体与运营技能](${REPOSITORY.pagesUrl}agents.html)。
- 做商品目录搜索、FAQ 或知识库检索：先看[商品 RAG 与知识检索](${REPOSITORY.pagesUrl}rag.html)。
- 做商品图、广告素材、短视频或详情文案：先看[电商生成式内容](${REPOSITORY.pagesUrl}generative-ai.html)。
- 做商品标题、关键词标题或标题优化：先看[标题生成](${REPOSITORY.pagesUrl}title-generation.html)。
- 做 Amazon 五点、商品卖点或利益点文案：先看[五点描述生成](${REPOSITORY.pagesUrl}bullet-points.html)。
- 做平台主图、首图、白底图或转化首图：先看[主图生成](${REPOSITORY.pagesUrl}main-image.html)。
- 做附图、场景图、信息图、对比图或轮播图：先看[附图与场景图生成](${REPOSITORY.pagesUrl}secondary-images.html)。
- 做 Amazon A+、品牌增强内容或富内容详情页：先看[A+ 页面生成](${REPOSITORY.pagesUrl}a-plus.html)。
- 做商品 FAQ、买家问答、异议处理或客服话术：先看[FAQ 生成](${REPOSITORY.pagesUrl}faq-generation.html)。
- 做推荐/搜索基础设施、模型服务或数据管线：先看[电商 AI 基础设施](${REPOSITORY.pagesUrl}ai-infra.html)。
- 关注推荐质量、转化、归因或 LLM 表现：先看[电商评测与增长分析](${REPOSITORY.pagesUrl}evaluation.html)。
- 探索仓储、库存、货架识别、配送或零售机器人：先看[零售机器人与履约自动化](${REPOSITORY.pagesUrl}robotics.html)。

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
  const safeJson = JSON.stringify(data).replaceAll("<", "\\u003c");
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
        <p data-i18n="heroText"></p>
      </div>
      ${illustration}
    </section>

    <section aria-label="Today's picks">
      <div class="section-title">
        <h2 data-i18n="todaysPicks">Today's Picks</h2>
        <span data-i18n="picksNote">Algorithmic picks with category diversity</span>
      </div>
      <div class="pick-grid" id="pickList"></div>
    </section>

    <section class="content-grid">
      <aside class="filters">
        <h2 data-i18n="categories"></h2>
        <div class="chips" id="categoryChips"></div>
        <select id="categorySelect"></select>
        <details>
          <summary data-i18n="guides"></summary>
          <div id="categoryList"></div>
        </details>
      </aside>
      <div class="panel">
        <div class="panel-header">
          <h2><span data-i18n="trending"></span> <span id="resultCount" aria-live="polite"></span></h2>
          <input class="search" id="search" type="search" autocomplete="off" data-placeholder-en="Search projects, topics, languages" data-placeholder-zh="搜索项目、主题、编程语言">
        </div>
        <div id="projectList"></div>
      </div>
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
        heroTitle: "Commerce AI Index",
        heroText: "Find tools to create product images, answer shopper questions and automate store tasks.",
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
        guides: "All category guides",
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
        heroTitle: "电商 AI 开源目录",
        heroText: "找一款工具，帮你做商品图、回答买家提问，或自动处理店铺日常任务。",
        startHere: "从这里开始",
        weeklyDigest: "周报",
        methodology: "排名方法",
        suggestProject: "推荐项目",
        openData: "开放数据",
        projects: "个项目",
        todaysPicks: "今日精选",
        picksNote: "近 7 天增星 · 末尾的 + 表示下限",
        trending: "项目目录",
        categories: "按场景筛选",
        guides: "全部分类指南",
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
    let activeCategory = "all";
    let query = "";

    const search = document.getElementById("search");
    const projectList = document.getElementById("projectList");
    const categorySelect = document.getElementById("categorySelect");
    const categoryChips = document.getElementById("categoryChips");
    const categoryList = document.getElementById("categoryList");
    const pickList = document.getElementById("pickList");
    const resultCount = document.getElementById("resultCount");
    const languageEn = document.getElementById("languageEn");
    const languageZh = document.getElementById("languageZh");

    function t(key) {
      return labels[language][key];
    }

    function categoryName(category) {
      return language === "zh" ? category.nameZh : category.nameEn;
    }

    function format(value) {
      return new Intl.NumberFormat(language === "zh" ? "zh-CN" : "en").format(value);
    }

    function setLanguage(nextLanguage) {
      language = nextLanguage;
      localStorage.setItem("language", language);
      syncUrlLanguage();
      render();
    }

    function render() {
      document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
      document.querySelectorAll("[data-i18n]").forEach((node) => {
        node.textContent = t(node.dataset.i18n);
      });
      search.placeholder = language === "zh" ? search.dataset.placeholderZh : search.dataset.placeholderEn;
      search.setAttribute("aria-label", search.placeholder);
      categorySelect.setAttribute("aria-label", t("categories"));
      languageEn.classList.toggle("active", language === "en");
      languageZh.classList.toggle("active", language === "zh");
      updateLocalizedLinks();
      renderCategoryChips();
      renderCategoryList();
      renderPicks();
      renderProjects();
    }

    function renderCategoryChips() {
      const chips = [
        { slug: "all", label: t("all"), count: data.projects.length },
        ...data.categories.map((category) => ({
          slug: category.slug,
          label: categoryName(category),
          count: data.projects.filter((p) => p.category === category.slug || p.categories.includes(category.slug)).length
        })).filter((item) => item.count)
      ];
      categorySelect.replaceChildren(...chips.map(c => new Option(c.label + " (" + c.count + ")", c.slug)));
      categorySelect.value = activeCategory;
      categoryChips.innerHTML = chips.map((chip) =>
        '<button class="chip ' + (activeCategory === chip.slug ? "active" : "") +
        '" aria-pressed="' + (activeCategory === chip.slug) + '" type="button" data-category="' + escapeHtml(chip.slug) + '">' +
        escapeHtml(chip.label) + '<span class="count">' + chip.count + '</span></button>'
      ).join("");
    }

    function renderCategoryList() {
      categoryList.innerHTML = data.categories
        .map((category) => (
          '<a class="category-row" href="' + escapeHtml(localizedHref(category.slug + '.html')) + '">' +
            escapeHtml(categoryName(category)) +
          '</a>'
        ))
        .join("");
    }

    function filteredProjects() {
      const normalizedQuery = query.trim().toLowerCase();
      return data.projects.filter((project) => {
        const matchesCategory = activeCategory === "all" || project.category === activeCategory || project.categories.includes(activeCategory);
        if (!matchesCategory) {
          return false;
        }
        if (!normalizedQuery) {
          return true;
        }
        const haystack = [project.fullName, project.description, project.language, project.license, project.topics.join(" ")].join(" ").toLowerCase();
        return haystack.includes(normalizedQuery);
      });
    }

    function renderProjects() {
      const projects = filteredProjects();
      resultCount.textContent = format(projects.length) + " " + t("results");
      if (projects.length === 0) {
        projectList.innerHTML = '<div class="empty">' + t("noResults") + '</div>';
        return;
      }

      projectList.innerHTML = projects
        .map((project, index) => {
          const category = data.categories.find((item) => item.slug === project.category);
          const categoryLabel = category ? categoryName(category) : project.category;
          const signals = signalBadges(project);
          return (
            '<article class="project">' +
              '<span class="position">' + String(index + 1).padStart(2, '0') + '</span>' +
              '<div class="project-main">' +
                '<div class="project-title"><a href="' + escapeHtml(project.url) + '">' + escapeHtml(project.fullName) + '</a><span class="badge">' + escapeHtml(categoryLabel) + '</span></div>' +
                '<p class="description">' + escapeHtml(project.description) + '</p>' +
                '<div class="meta">' +
                  '<span>' + escapeHtml(project.language) + '</span>' +
                  '<span>' + escapeHtml(project.license) + '</span>' +
                  '<span>' + t("pushed") + ' ' + escapeHtml(project.pushedAt.slice(0, 10)) + '</span>' +
                '</div>' +
                signals +
              '</div>' +
              '<div class="metrics">' +
                '<div class="metric"><strong>' + format(project.stars) + '</strong><span>' + t("starLabel") + '</span></div>' +
                '<div class="metric gain"><strong>' + growth(project.dailyStars, project.dailyStarsCapped) + '</strong><span>' + t("dailyLabel") + '</span></div>' +
                '<div class="metric gain"><strong>' + growth(project.weeklyStars, project.weeklyStarsCapped) + '</strong><span>' + t("weeklyLabel") + '</span></div>' +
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
          '<b>' + growth(project.weeklyStars, project.weeklyStarsCapped) + '</b></a>';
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
      window.history.replaceState(null, "", url);
    }

    search.addEventListener("input", (event) => {
      query = event.target.value;
      renderProjects();
    });

    categorySelect.addEventListener("change", () => {
      activeCategory = categorySelect.value;
      renderProjects();
      renderCategoryChips();
    });

    categoryChips.addEventListener("click", (event) => {
      const button = event.target.closest("[data-category]");
      if (!button) {
        return;
      }
      activeCategory = button.dataset.category;
      renderProjects();
      renderCategoryChips();
      categoryChips.querySelector(".active").focus({ preventScroll: true });
    });

    languageEn.addEventListener("click", () => setLanguage("en"));
    languageZh.addEventListener("click", () => setLanguage("zh"));

    render();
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
- When recent stargazer lookup is unavailable, the updater falls back to daily snapshots.
- These numbers are discovery signals, not financial, academic, or product-quality guarantees.

## Categories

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
- 如果最近 stargazer 查询失败，脚本会退回每日快照差值。
- 这些数字是发现信号，不代表质量保证、投资建议或学术排名。

## 分类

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
  const category = CATEGORIES.find((item) => item.slug === categorySlug);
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
  const category = CATEGORIES.find((item) => item.slug === categorySlug);
  if (!category) {
    throw new Error(`Unknown category: ${categorySlug}`);
  }

  const projects = data.projects
    .filter((project) => project.category === category.slug)
    .sort((a, b) => b.hotScore - a.hotScore || b.weeklyStars - a.weeklyStars || b.stars - a.stars);
  const topProjects = projects.slice(0, 25);
  const fastMovers = [...projects]
    .sort((a, b) => b.weeklyStars - a.weeklyStars || b.dailyStars - a.dailyStars || b.hotScore - a.hotScore || b.stars - a.stars)
    .slice(0, 10);
  const activeCount = projects.filter((project) => projectSignals(project).some((signal) => signal.slug === "active")).length;
  const docsCount = projects.filter((project) => projectSignals(project).some((signal) => signal.slug === "docs")).length;

  if (language === "zh") {
    return `# ${category.nameZh}

[返回在线榜单](${REPOSITORY.pagesUrl}) | [从这里开始](${REPOSITORY.pagesUrl}start-here.html) | [推荐项目](https://github.com/${REPOSITORY.owner}/${REPOSITORY.name}/issues/new?template=suggest-project.yml)

${category.descriptionZh}

## 分类快照

- 收录项目：${formatNumber(projects.length)}
- 近期活跃项目：${formatNumber(activeCount)}
- 有文档或主页信号：${formatNumber(docsCount)}
- 更新时间：${formatDateTime(data.generatedAt)} UTC

## 适合谁看

${categoryAudience(category.slug, "zh")}

## 当前热门

${projectTable(topProjects, "zh")}

## 本分类增长项目

${projectTable(fastMovers, "zh")}
`;
  }

  return `# ${category.nameEn}

[Back to dashboard](${REPOSITORY.pagesUrl}) | [Start Here](${REPOSITORY.pagesUrl}start-here.html) | [Suggest a project](https://github.com/${REPOSITORY.owner}/${REPOSITORY.name}/issues/new?template=suggest-project.yml)

${category.descriptionEn}

## Category Snapshot

- Projects tracked: ${formatNumber(projects.length)}
- Recently active projects: ${formatNumber(activeCount)}
- Docs or homepage signal: ${formatNumber(docsCount)}
- Updated: ${formatDateTime(data.generatedAt)} UTC

## Who This Helps

${categoryAudience(category.slug, "en")}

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
    " | " + formatGrowth(project.weeklyStars, project.weeklyStarsCapped) + " |"
  );
  return ["| " + heading + " |", "| --- | --- | ---: | ---: |", ...rows].join("\n");
}

function projectTable(projects: Project[], language: "en" | "zh"): string {
  const headings =
    language === "zh"
      ? ["#", "项目", "分类", "标签", "Stars", "+24h", "+7d", "语言", "描述"]
      : ["#", "Repository", "Category", "Signals", "Stars", "+24h", "+7d", "Language", "Description"];

  const rows = projects.map((project, index) => {
    const category = CATEGORIES.find((item) => item.slug === project.category);
    const categoryName = language === "zh" ? category?.nameZh : category?.nameEn;
    return [
      String(index + 1),
      `[${escapeMarkdown(project.fullName)}](${project.url})`,
      escapeMarkdown(categoryName ?? project.category),
      escapeMarkdown(projectSignalText(project, language)),
      formatNumber(project.stars),
      formatGrowth(project.dailyStars, project.dailyStarsCapped),
      formatGrowth(project.weeklyStars, project.weeklyStarsCapped),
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
    const category = CATEGORIES.find((item) => item.slug === project.category);
    const name = language === "zh" ? category?.nameZh : category?.nameEn;
    return "| [" + escapeMarkdown(project.fullName) + "](" + project.url + ") | " + escapeMarkdown(name ?? project.category) +
      " | " + formatGrowth(project.dailyStars, project.dailyStarsCapped) + " | " + formatGrowth(project.weeklyStars, project.weeklyStarsCapped) + " |";
  });
  return ["| " + heading + " |", "| --- | --- | ---: | ---: |", ...rows].join("\n");
}

function categoryAudience(slug: string, language: "en" | "zh"): string {
  const text = {
    en: {
      llm: "Useful for teams building shopping assistants, customer-service copilots, product Q&A, review summarization, and prompt workflows for merchants.",
      agents: "Useful for teams automating merchant operations, reusable operations skills, product listings, pricing, ads, SOPs, CRM, order handling, and cross-tool commerce workflows.",
      rag: "Useful for builders creating product catalog search, FAQ assistants, semantic retrieval, vector indexes, and knowledge systems for shoppers or operators.",
      "generative-ai": "Useful for creators and engineers generating product photos, backgrounds, ad creatives, listing copy, short videos, and campaign assets.",
      "title-generation": "Useful for operators and builders generating keyword-rich marketplace titles, SEO titles, and title optimization workflows.",
      "bullet-points": "Useful for Amazon sellers and listing teams writing five bullets, selling points, feature-benefit copy, and concise listing copy.",
      "main-image": "Useful for teams producing marketplace main images, product hero visuals, white-background shots, and conversion-focused primary images.",
      "secondary-images": "Useful for teams generating product gallery assets, lifestyle scenes, comparison images, infographics, detail images, and carousel creatives.",
      "a-plus": "Useful for Amazon and marketplace teams building A+ content, enhanced brand content, brand story modules, and rich product detail pages.",
      "faq-generation": "Useful for teams generating product FAQs, buyer Q&A, objection handling, pre-sales answers, support macros, and listing questions.",
      "ai-infra": "Useful for people deploying commerce AI, recommendation/search infrastructure, model serving, MLOps, feature stores, and data pipelines.",
      evaluation: "Useful for growth, data, and engineering teams measuring recommendation quality, ranking, conversion, attribution, LLM behavior, and observability.",
      robotics: "Useful for builders following warehouse automation, shelf scanning, inventory systems, fulfillment, delivery, and embodied AI in retail operations."
    },
    zh: {
      llm: "适合做导购助手、客服副驾、商品问答、评价总结和商家提示词工作流的团队。",
      agents: "适合自动化店铺运营、可复用运营技能、商品上架、定价、广告投放、SOP、CRM、订单处理和跨工具电商流程的团队。",
      rag: "适合构建商品目录搜索、FAQ 助手、语义检索、向量索引和面向消费者或运营人员的知识系统。",
      "generative-ai": "适合生成商品图、背景图、广告素材、详情文案、短视频和营销活动资产的创作者与工程师。",
      "title-generation": "适合生成关键词商品标题、平台标题、SEO 标题和标题优化工作流的运营者与开发者。",
      "bullet-points": "适合 Amazon 卖家和 Listing 团队生成五点描述、商品卖点、功能利益点和精炼列表文案。",
      "main-image": "适合制作平台主图、商品首图、白底图和转化导向主视觉的团队。",
      "secondary-images": "适合生成商品附图、场景图、对比图、信息图、详情图和轮播素材的团队。",
      "a-plus": "适合 Amazon 和跨境平台团队制作 A+ 内容、品牌增强内容、品牌故事模块和富内容详情页。",
      "faq-generation": "适合生成商品 FAQ、买家问答、异议处理、售前回答、客服话术和详情页问题的团队。",
      "ai-infra": "适合负责电商 AI 部署、推荐/搜索基础设施、模型服务、MLOps、特征平台和数据管线的人。",
      evaluation: "适合增长、数据和工程团队衡量推荐质量、排序、转化、归因、LLM 表现和可观测性。",
      robotics: "适合关注仓储自动化、货架识别、库存系统、履约配送和零售运营具身智能的开发者。"
    }
  } as const;

  return text[language][slug as keyof (typeof text)["en"]] ?? (language === "zh" ? "适合想快速了解该方向开源生态的人。" : "Useful for people who want a quick view of this open-source area.");
}

function newestProjects(projects: Project[], referenceDate: string): Project[] {
  const cutoff = new Date(`${referenceDate}T00:00:00.000Z`);
  cutoff.setUTCDate(cutoff.getUTCDate() - SETTINGS.newcomerDays);

  return projects
    .filter((project) => new Date(project.createdAt) >= cutoff)
    .sort((a, b) => b.hotScore - a.hotScore || b.stars - a.stars);
}

function escapeMarkdown(value: string): string {
  return value.replaceAll("|", "\\|").replaceAll("\n", " ").trim();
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
  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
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
