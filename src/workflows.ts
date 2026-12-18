import type { Project, ProjectsFile } from "./types.js";

// Workflows are independent of the overlapping tags used to discover repositories.
export const sections = [
  { zh: "选品与上架", en: "Products", items: [
    { slug: "research", nameZh: "选品与竞品分析", nameEn: "Product research", pattern: /选品|竞品|评论分析|product research|competitor analysis|review analysis|market research/i },
    { slug: "listing", nameZh: "商品文案与上架", nameEn: "Listings & copy", pattern: /批量上架|商品文案|五点描述|商品标题|listing optimization|listing audit|product description|catalog enrichment/i },
  ] },
  { zh: "商品视觉", en: "Product visuals", items: [
    { slug: "images", nameZh: "商品图与 A+ 详情页", nameEn: "Product images & A+", pattern: /商品图|主图|详情页|电商出图|product image|product photo|image generation|a\+ content/i },
    { slug: "background", nameZh: "抠图与去背景", nameEn: "Background removal", pattern: /抠图|去背景|background remov|remove background|rmbg/i },
    { slug: "tryon", nameZh: "虚拟试穿", nameEn: "Virtual try-on", pattern: /虚拟试穿|虚拟试衣|virtual try on|vton/i }
  ] },
  { zh: "视频制作", en: "Video", items: [
    { slug: "localize", nameZh: "字幕翻译与配音", nameEn: "Subtitles & dubbing", pattern: /字幕翻译|视频翻译|配音|subtitl|dubbing|video translation/i },
    { slug: "avatar", nameZh: "数字人口播", nameEn: "Talking avatars", pattern: /数字人|口播|digital human|talking head|talking avatar|ai avatar/i },
    { slug: "editing", nameZh: "视频剪辑", nameEn: "Video editing", pattern: /剪辑|混剪|直播切片|自动字幕|video edit|video cut|auto captions|video montage/i },
    { slug: "video", nameZh: "视频生成", nameEn: "Video generation", pattern: /带货视频|短视频|图生视频|视频生成|video generat|product video|video ads|text to video|image to video/i }
  ] },
  { zh: "获客与转化", en: "Customers", items: [
    { slug: "growth", nameZh: "广告与引流", nameEn: "Ads & marketing", pattern: /广告投放|引流|marketing|advertising|\bseo\b/i },
    { slug: "shopping", nameZh: "站内搜索与导购", nameEn: "Search & shopping", pattern: /商品检索|导购|比价|shopping assistant|product search|recommendation system/i },
    { slug: "service", nameZh: "客服与售后", nameEn: "Customer support", pattern: /智能客服|售后|customer (service|support)|live chat|helpdesk/i }
  ] },
  { zh: "店铺管理", en: "Store management", items: [
    { slug: "analytics", nameZh: "销售与经营分析", nameEn: "Sales analytics", pattern: /经营分析|销售分析|店铺分析|sales analytics|sales report|business intelligence/i },
    { slug: "fulfillment", nameZh: "订单、库存与仓储", nameEn: "Orders & inventory", pattern: /库存管理|仓储|订单管理|warehouse|inventory management|order fulfillment|\berp\b/i },
    { slug: "operations", nameZh: "店铺运营与自动化", nameEn: "Store automation", pattern: /店铺运营|跨境电商|电商运营|amazon seller|seller tools|ecommerce skills|shopify admin/i }
  ] },
  { zh: "技术与资源", en: "Tools & resources", items: [
    { slug: "platform", nameZh: "建站与平台集成", nameEn: "Platforms & APIs", pattern: /建站|支付接口|电商平台|commerce platform|headless commerce|shopify|woocommerce|magento|\bmcp\b/i },
    { slug: "other", nameZh: "其他工具与资料", nameEn: "Other resources", pattern: /(?!)/i }
  ] }
];

const reviewed = new Map<string, string>();
function assign(slug: string, repos: string[]) {
  for (const repo of repos) {
    const key = repo.toLowerCase();
    if (reviewed.has(key)) throw new Error("Duplicate workflow for " + repo);
    reviewed.set(key, slug);
  }
}

assign("research", [
  "CoderAndyLee/amz-review-analysis-skill",
  "DannylydST/sorftime-seller-agent",
  "Jakeschincariol/ecom-skill",
  "SerendipityOneInc/ZooData-Skills",
  "Vladimir-Human/ru-marketplace-mcp",
  "apiguru-app/amazon-scraper-v2",
  "joomcode/joompulse-skills",
  "liangdabiao/amazon-sorftime-research-MCP-skill",
  "liangdabiao/sellersprite-rpa-skills",
  "nexscope-ai/Amazon-Skills",
  "nexscope-ai/amazon-data-api",
  "rxpelle/kdp-scout",
  "superjack2050/1688-cli",
  "zach22-1999/amazon-skills"
]);

assign("listing", [
  "ArtJack/sales-agent-showcase",
  "JianFeiGan/agent_part",
  "NVIDIA-AI-Blueprints/Retail-Catalog-Enrichment",
  "XXm222/ecommerce-batch-listing",
  "buluslan/amazon-listing-doctor",
  "feichanggege/ecommerce-visual-copywriting-skill",
  "moiz-za/etsy-seller-seo-system"
]);

assign("images", [
  "AJbeckliy/detail-flow-V2-Ajie",
  "Anil-matcha/Open-AI-Design-Agent",
  "BENZEMA216/ai-ecommerce-agent-skills",
  "CoderLim/awesome-ai-image-prompts",
  "HamxaBoustani/PixelForge",
  "SamurAIGPT/amazon-product-studio",
  "autoagc/linkpix-skills",
  "beatra-ai/ai-product-photography-skill",
  "buluslan/gpt-image2-ecommerce",
  "china-luo/ImageStudioRemasteredVersion",
  "coolqoo/1click-ecom-detailpage",
  "devanshug2307/Awesome-AI-Image-Prompts",
  "dlazy-ai/ecommerce-skills",
  "liangdabiao/dsh-amazon-image-studio",
  "liangdabiao/ecom-details-image",
  "linbei0/EcomGen",
  "mkhsu2002/EC-Designer",
  "motiful/product-shots",
  "pixgt-ai/awesome-ecommerce-ai-tools",
  "wzj177/ecommerce-image-suite",
  "xianyu110/ecommerce-image-skills",
  "yuqie6/ProductFlow",
  "zachshallbetter/adobe-mcp"
]);

assign("video", [
  "ATH-MaaS/Pixelle-Video",
  "AtlasCloudAI/atlas-marketing-studio",
  "Clipcat-ai/clipcat-skill",
  "HBAI-Ltd/Toonflow-app",
  "HiAPIAI/awesome-ai-video-workflows",
  "Jingyi-Wu-Richael/replicate-video-ad",
  "Kianzzz/book-sales-video",
  "Vanszs/Tiktok-Agentic-Video",
  "Vincentwei1021/video-shotcraft",
  "WANGLEVY9/VidForge",
  "hypit-ai/hypit",
  "iart-ai/ecommerce-video-skills",
  "kakawaa/Shopro-AI",
  "kritikmodi/product-video-as-code",
  "lujiaheng-artpivot/openclaw-ecommerce-ad-skills",
  "nexscope-ai/ecommerce-ai-tools",
  "orylite/lindyson-ai",
  "xixihhhh/clipforge",
  "zhengzhentao86/reverse-video-prompt"
]);

assign("growth", [
  "AgriciDaniel/claude-ads",
  "CosmoBlk/email-marketing-bible",
  "Gingiris-1031/gingiris-skills",
  "Kitful/seo-skills",
  "Ryze-AI-Adgent/shopify-ads-skills",
  "SupercmoHQ/superCMO-skills",
  "backtrue/thinkwithblack-skill",
  "bhottu/cultiv-tiktok-ai-affiliate-platform",
  "coupler-io/skills",
  "dalroot/agentic-seo",
  "dgtldept/claude-marketing",
  "email-marketing-skills-hub/email-marketing-skills",
  "gomarble-ai/marketing-agent",
  "groundhoggwp/groundhogg",
  "growthack88/growth-marketing-os",
  "hazelhu644-collab/tiktok-creator-sop-tool",
  "hculap/awesome-ai-gtm",
  "itallstartedwithaidea/advertising-hub",
  "jshorwitz/awesome-agentic-advertising",
  "toffu-ai/playbooks",
  "vivy-yi/xiaohongshu-skills",
  "zhtyyx/codex-seo"
]);

assign("shopping", [
  "NVIDIA-AI-Blueprints/retail-shopping-assistant",
  "andredelgado/continente-mcp",
  "bcefghj/multi-agent-ecommerce-system",
  "biheto/ValuSee",
  "d3d0n/better-lavka-mcp",
  "doofinder/doofinder-magento2",
  "filtalgo/Filtmall-Shopping-Skill",
  "liangjianshu/multimodal-image-retrieval",
  "tensorpass/aiconnect"
]);

assign("service", [
  "Autobricks-AI/Arlo-AI-Desktop",
  "Bytedesk/bytedesk",
  "Chatway-app/n8n-nodes-chatway",
  "KaelLee335/enterprise-support-agent-v2",
  "chattermate/chattermate.chat",
  "openilink/openilink-hub",
  "tgoai/tgo",
  "venomapi/venom",
  "whichmen/dxl-commerce-agent",
  "yapengl490-cmd/order-policy-assistant"
]);

assign("analytics", [
  "AhmadHassan-BTed/Ledgerify",
  "Deltologic/datadoe-mcp",
  "MerlinStacks/overseek",
  "Ryze-AI-Adgent/shopify-mcp",
  "rakei076/sycm-cli",
  "takechanman1228/claude-ecom",
  "workmagicio/workmagic-agent-plugin",
  "zach22-1999/lingxing-mcp",
  "zhengzhentao86/doubao-video-comparison"
]);

assign("fulfillment", [
  "MakeSomeFakeNews/lemon-ecom",
  "RobotecAI/agentic-mobile-manipulator",
  "WayneChou-bot/WareTwin",
  "nplszfl/OmniTradeERP"
]);

assign("operations", [
  "40RTY-ai/shopify-admin-skills",
  "EbrahimElbagory/claude-fba",
  "MarceauSolutions/amazon-seller-mcp",
  "Shopify/Shopify-AI-Toolkit",
  "Shopify/agent-skills",
  "Shoplazza/shoplazza-cli",
  "WOHUPA/Amazon-Skills",
  "YosefHayim/ebay-mcp",
  "agentcentral-to/agent-central-mcp",
  "amzn/selling-partner-agentic-toolkit",
  "asgard-ai-platform/mcp-shopline",
  "bailinghub/bailinghub",
  "bhavykhatri/amazon-seller-mcp",
  "finsilabs/awesome-ecommerce-skills",
  "heqiangdiao-wq/AI-Cross-Border-Ecommerce-Agent-Toolkit",
  "hikari0511/awesome-amazon-ec-skills",
  "kangise/ecommerce-ai-skills",
  "liangdabiao/claudesdk-amazon-skills-chat",
  "lien0219/trademind-ai",
  "mansournorouzi/amazon-sp-mcp",
  "nexscope-ai/eCommerce-Skills",
  "nexscope-ai/nexscope-ecommerce-skills",
  "noique/cross-border-ecommerce-skills",
  "openlup/openlup",
  "qwqess121/ecommerce-ai-skills",
  "xjli360/sealeap-amazon-skills",
  "xjli360/sealeap-ecommerce-skills",
  "zarockfat/zgg-find-ecommerce-skills",
  "zpoint/vibe-seller"
]);

assign("platform", [
  "Azure-Samples/eShopLite",
  "GeLi2001/shopify-mcp",
  "Moksa1123/taiwan-ecommerce-toolkit",
  "OrcaQubits/agentic-commerce-skills-plugins",
  "Shopify/dev-mcp-gemini-cli",
  "adobe-rnd/aem-commerce-prerender",
  "aexol-studio/deenruv",
  "apify/apify-mcp-server",
  "beikeshop/beikeshop",
  "bighadj22/Wocart",
  "bolvein-firex/scraping-skills",
  "contentful/apps",
  "ddyy/minshop",
  "gitstore-dev/GitStore",
  "gnuboard/g7",
  "hookdeck/webhook-skills",
  "jtrilles/shopify-docs-portal",
  "lele123-yao/distributed-ecommerce-backend-client-ai-agent",
  "maton-ai/api-gateway-skill",
  "medusajs/medusa",
  "medusajs/medusa-agent-skills",
  "mixocreative/ecommerce-cia",
  "phannho1232/bct-compliance",
  "spree/spree",
  "store-craft/storecraft",
  "vulpy-io/vulpy-commerce-core"
]);

assign("other", [
  "Ascotbe/Medusa",
  "Danielopol/Claude-Code-Playbooks",
  "JiRaska/open-bank-oss",
  "Lukaswnd/liquid-scam-check-section",
  "MarchelloBruckman875170/virtual-card-usdt-cross-border-ai-ecommerce-saas-applepay",
  "Maxwelldacat/host-check-liquid",
  "NatLabRockies/COMPASS",
  "PromptPartner/agentsmith",
  "amElnagdy/guard-skills",
  "bensafifatima57-svg/coregold-usdt-vcc-amazon-meta-ai-shopping-cross-border-guide",
  "bvdr/familywell",
  "chandraputrajogja-sudo/coregold-usdt-vcc-black-forest-labs-flux-3-1-image-ecommerce-design-billing-guide",
  "dimkeaerik1/nextjs-buyer-safety",
  "eltociear/awesome-molt-ecosystem",
  "haadoRamiz/Jarvis1.0",
  "hossebmarup-wq/coregold-usdt-vcc-google-cloud-12-days-of-agentic-shopping-ecommerce-guide",
  "jeremylongshore/tons-of-skills-marketplace",
  "kagancetintas1-cmyk/stock-check-shopify",
  "lashbrookauda-design/coregold-usdt-vcc-fortune-brainstorm-ai-2026-agentic-shopping-ecommerce-guide",
  "mdm309348-dotcom/coregold-usdt-vcc-google-gemini-decision-2-ecommerce-rpa-api-billing-guide",
  "merran-app/merran",
  "modswawa-netizen/coregold-usdt-vcc-amazon-meta-ai-shopping-cross-border-guide",
  "ollie-shop/discovery",
  "pawbytes/skill-suites",
  "rush86999/atom",
  "sthamann/awesome-agentic-commerce",
  "tdelowar17-tech/coregold-usdt-vcc-shopify-merchant-ai-tools-cross-border-ecommerce-beginner-guide",
  "timo-reymann/mealie-mcp-server",
  "wanikua/become-ceo",
  "wshobson/agents",
  "zeusolimpiano749-bot/coregold-usdt-vcc-google-gemini-decision-2-ecommerce-rpa-api-billing-guide"
]);

assign("editing", [
  "0xsline/OpenChatCut",
  "Forward-Future/scarlet",
  "JimLiu/baocut",
  "OpenMontageInc/OpenMontage",
  "RoshanGH/mixcut-windows",
  "RoshanGH/mixed_cut",
  "brajendrak00068/agentic-ai-video-production",
  "heygen-com/hyperframes",
  "liveswap/awesome-live-face-swap",
  "mutonby/openshorts",
  "neopen/video-clip-agent",
  "nexu-io/openmotion",
  "omnimux-ai/omnimux-client",
  "openfilm/openfilm",
  "palmier-io/palmier-pro",
  "somewherelostt/unfold",
  "xianyu110/ecommerce-video-skills",
  "yehyakin/hermes-skills",
  "yongyingZou/codex-tiktok-video-factory"
]);

assign("localize", [
  "Huanshere/VideoLingo",
  "buxuku/SmartSub",
  "debpalash/VoiceStudio",
  "jianchang512/pyvideotrans",
  "krillinai/OpenCreator",
  "pluja/anysub",
  "wquguru/cicada"
]);

assign("tryon", [
  "Zheng-Chong/CatVTON-Page",
  "minar09/awesome-virtual-try-on",
  "tryonlabs/opentryon",
  "vivoCameraResearch/Magic-TryOn",
  "yisol/IDM-VTON"
]);

assign("background", [
  "1038lab/ComfyUI-RMBG",
  "imgly/background-removal-js",
  "opencoredev/bg0",
  "withoutbg/withoutbg-python"
]);

assign("avatar", [
  "Kedreamix/Linly-Talker",
  "MeiGen-AI/InfiniteTalk",
  "andyhuo520/digital-human-koubo",
  "datascale-ai/opentalking",
  "duixcom/Duix-Avatar",
  "duixcom/Duix-Mobile"
]);

export const trackedRepos = new Set([...reviewed].filter(([, slug]) => slug !== "other").map(([name]) => name));

const workflows = sections.flatMap(section => section.items);
const mediaTasks = ["localize", "avatar", "editing", "video", "tryon", "background"];
const matchOrder = [...workflows].sort((a, b) => Number(mediaTasks.includes(b.slug)) - Number(mediaTasks.includes(a.slug)));
export function workflowFor(project: Pick<Project, "fullName" | "name" | "description" | "topics">): string {
  const manual = reviewed.get(project.fullName.toLowerCase());
  if (manual) return manual;
  const title = project.name.replace(/[-_]/g, " ");
  const details = [project.description, ...project.topics].join(" ").replace(/[-_]/g, " ");
  return matchOrder.find(item => item.pattern.test(title))?.slug ??
    matchOrder.find(item => item.pattern.test(details))?.slug ?? "other";
}

// Examples double as search terms in both languages.
const hints: Record<string, [string, string]> = {
  research: ["查找货源、比较竞品价格、从买家评论中提炼需求。", "Source products, compare competitor prices and analyze customer reviews."],
  listing: ["优化 Listing 标题、五点描述和卖点，批量发布商品。", "Audit listing titles, write bullet points and publish products in bulk."],
  images: ["制作白底主图、附图、场景图和 A+ 页面。", "Create hero photos, gallery images and A+ content."],
  background: ["从原图中分离商品，去除背景并导出透明素材。", "Isolate a product and export a transparent cutout."],
  tryon: ["用服装图和模特照预览试穿效果。", "Preview clothing on models in photos or video."],
  avatar: ["让数字人根据文案或音频讲解产品。", "Create a talking presenter from a script or voice track."],
  localize: ["转写语音、翻译字幕，为不同市场制作配音版本。", "Transcribe speech, translate captions and dub videos for new markets."],
  video: ["从商品图或脚本生成带货视频、演示片和广告分镜。", "Turn photos and scripts into product demos, storyboards and video ads."],
  editing: ["剪切已有素材、混剪广告、添加配音和字幕。", "Trim footage, remix ads, add voiceovers and subtitles."],
  growth: ["规划广告投放、SEO 搜索优化和邮件营销。", "Plan ad campaigns, improve SEO and run email marketing."],
  shopping: ["让买家以图搜图、查找商品、比较价格和获取推荐。", "Help buyers search by image, compare prices and discover products."],
  service: ["搭建客服机器人、回答常见问题、核对退换货和退款政策。", "Answer FAQs, handle live chat and check return or refund policies."],
  analytics: ["分析销售报表、核对账目、跟踪营销效果。", "Review sales reports, reconcile transactions and track campaign performance."],
  fulfillment: ["管理跨境订单、同步 ERP 库存、模拟仓库拣货。", "Manage orders, synchronize ERP inventory and simulate warehouse picking."],
  operations: ["连接店铺后台，自动处理跨平台运营任务。", "Connect seller accounts and automate work across marketplaces."],
  platform: ["搭建独立站，接入支付、数据采集和平台 API。", "Build a storefront, integrate payments and connect APIs and data sources."],
  other: ["通用工具或用途尚不明确的项目，使用前请核对仓库说明。", "General resources and projects without a clear store use case. Check the repository before use."]
};

export const catalogCategories = workflows.map(item => {
  const hint = hints[item.slug];
  if (!hint) throw new Error("Missing workflow help for " + item.slug);
  return { slug: item.slug, nameZh: item.nameZh, nameEn: item.nameEn, descriptionZh: hint[0], descriptionEn: hint[1] };
});

export function organize(source: ProjectsFile): ProjectsFile {
  const projects = source.projects.map(project => {
    const category = workflowFor(project);
    return { ...project, category, categories: [category] };
  });
  const categories = catalogCategories.map(category => ({
    ...category, count: projects.filter(p => p.category === category.slug).length
  }));
  if (categories.reduce((sum, c) => sum + c.count, 0) !== projects.length) throw new Error("Invalid workflow assignment");
  return { ...source, projects, categories, summary: { ...source.summary, categories: categories.length } };
}

export function formatsFor(project: Pick<Project, "name" | "description" | "topics">): string[] {
  const text = [project.name, ...project.topics, project.description].join(" ").replace(/[-_]/g, " ");
  const formats = [];
  if (/\bagents?\b|\bagentic\b|智能体/i.test(text)) formats.push("Agent");
  if (/\bmcp\b|model context protocol/i.test(text)) formats.push("MCP");
  if (/\bskills?\b|技能包|技能库|技能集合/i.test(text)) formats.push("Skill");
  if (/\b(ai|llms?|gpt|chatgpt|claude|codex|openai|genai)\b|人工智能|大模型|智能体|生成式|图生视频|智能剪辑/i.test(text)) formats.push("AI");
  return formats;
}
