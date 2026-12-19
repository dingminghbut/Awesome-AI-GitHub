import type { Project, ProjectsFile } from "./types.js";
import { sections } from "./tasks.js";
export { sections };
export { formatsFor } from "./facets.js";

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
  "PopostAI/popost",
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
  if ("category" in project && workflows.some(task => task.slug === project.category) && typeof project.category === "string") return project.category;
  if (manual) {
    const precise: Record<string,string> = {
      "1688-cli":"sourcing", "amz-review-analysis-skill":"reviews", "tiktok-creator-sop-tool":"creator",
      "cultiv-tiktok-ai-affiliate-platform":"creator", "email-marketing-bible":"crm", "email-marketing-skills":"crm",
      "groundhogg":"crm", "opentryon":"tryon", "bct-compliance":"compliance", "Ledgerify":"finance",
      "shopify-mcp":"integration", "amazon-seller-mcp":"integration", "amazon-sp-mcp":"integration",
      "lingxing-mcp":"integration", "xiaohongshu-skills":"social", "adobe-mcp":"design"
    };
    return precise[project.name] ?? manual;
  }
  const title = project.name.replace(/[-_]/g, " ");
  const details = [project.description, ...project.topics].join(" ").replace(/[-_]/g, " ");
  return matchOrder.find(item => item.pattern.test(title))?.slug ??
    matchOrder.find(item => item.pattern.test(details))?.slug ?? "other";
}

export const catalogCategories = workflows.map(({pattern,...category}) => category);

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
