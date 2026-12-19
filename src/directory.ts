import type { Project } from "./types.js";
export const roots = [
  { slug:"research", zh:"市场与选品", en:"Market research", children:["research"], sub:[
    { id:"research-1", zh:"竞品与选品", en:"Product research", pattern:/product research|选品|竞品|competitive|competitor|product discovery/i },
    { id:"research-2", zh:"价格监控", en:"Price tracking", pattern:/price|比价|价格/i },
    { id:"research-3", zh:"关键词调研", en:"Keywords", pattern:/keyword|关键词/i }
  ] },
  { slug:"sourcing", zh:"采购与供应链", en:"Sourcing & supply chain", children:["sourcing"], sub:[
    { id:"sourcing-1", zh:"1688 找货", en:"1688 sourcing", pattern:/1688|找货/i },
    { id:"sourcing-2", zh:"供应商管理", en:"Suppliers", pattern:/supplier|供应商/i },
    { id:"sourcing-3", zh:"一件代发", en:"Dropshipping", pattern:/代发|dropship/i },
    { id:"sourcing-4", zh:"采购管理", en:"Procurement", pattern:/procurement|采购/i }
  ] },
  { slug:"listing", zh:"Listing 优化", en:"Listing optimization", children:["listing"], sub:[
    { id:"listing-1", zh:"标题与关键词", en:"Titles & SEO", pattern:/标题|title|keyword|seo/i },
    { id:"listing-2", zh:"五点与商品描述", en:"Bullets & copy", pattern:/bullet|description|文案|描述|五点/i },
    { id:"listing-3", zh:"上架与质检", en:"Publishing & audits", pattern:/listing|audit|上架|批量|质检/i }
  ] },
  { slug:"visual", zh:"商品视觉", en:"Product visuals", children:["images","background"], sub:[
    { id:"visual-1", zh:"商品图与 A+", en:"Product photos & A+", pattern:/商品图|photograph|product image|product photo|a\+|详情页|主图/i },
    { id:"visual-2", zh:"抠图与去背景", en:"Background removal", pattern:/抠图|去背景|background remov|remove background/i },
    { id:"visual-3", zh:"修复与放大", en:"Restoration & upscaling", pattern:/upscal|inpaint|super resolution|修复|高清/i }
  ] },
  { slug:"tryon", zh:"AI 模特", en:"AI models & try-on", children:["tryon"], sub:[
    { id:"tryon-1", zh:"虚拟试穿", en:"Virtual try-on", pattern:/try on|试穿|试衣|vton/i },
    { id:"tryon-2", zh:"服装与换装", en:"Garments", pattern:/cloth|dress|服装|garment|换装/i },
    { id:"tryon-3", zh:"视频试穿", en:"Video try-on", pattern:/video|视频/i }
  ] },
  { slug:"production", zh:"视频制作", en:"Video production", children:["video","editing","avatar"], sub:[
    { id:"production-1", zh:"视频生成", en:"Video generation", pattern:/video generat|text to video|image to video|视频生成|图生视频/i },
    { id:"production-2", zh:"视频剪辑", en:"Video editing", pattern:/video edit|视频剪辑|混剪|clip|cut/i },
    { id:"production-3", zh:"数字人口播", en:"Talking avatars", pattern:/talking|avatar|digital human|数字人|口播/i },
    { id:"production-4", zh:"脚本与分镜", en:"Scripts & storyboards", pattern:/storyboard|分镜|脚本|scriptwriting/i }
  ] },
  { slug:"audio", zh:"音频制作", en:"Audio production", children:["audio"], sub:[
    { id:"audio-1", zh:"语音合成", en:"Text to speech", pattern:/text to speech|tts|speech synthesis|语音合成/i },
    { id:"audio-2", zh:"配乐与音效", en:"Music & effects", pattern:/music|sound effect|音乐/i },
    { id:"audio-3", zh:"降噪处理", en:"Denoising", pattern:/denois|noise|降噪/i }
  ] },
  { slug:"localize", zh:"跨境本地化", en:"Localization", children:["localize"], sub:[
    { id:"localize-1", zh:"图片翻译", en:"Image translation", pattern:/图像翻译|图片翻译|image translat|translate image|ocr/i },
    { id:"localize-2", zh:"字幕与视频翻译", en:"Subtitles & video", pattern:/subtitle|video translat|字幕|视频翻译/i },
    { id:"localize-3", zh:"多语言配音", en:"Dubbing", pattern:/dubbing|voiceover|配音/i },
    { id:"localize-4", zh:"店铺与文案翻译", en:"Store translation", pattern:/shopify|product translation|多语言|listing/i }
  ] },
  { slug:"growth", zh:"广告投放", en:"Advertising", children:["growth"], sub:[
    { id:"growth-1", zh:"Amazon PPC", en:"Amazon PPC", pattern:/amazon|ppc|亚马逊/i },
    { id:"growth-2", zh:"Google Ads", en:"Google Ads", pattern:/google ads|adwords/i },
    { id:"growth-3", zh:"Meta 广告", en:"Meta Ads", pattern:/facebook|meta ads/i },
    { id:"growth-4", zh:"TikTok 广告", en:"TikTok Ads", pattern:/tiktok ads|tik tok ads/i },
    { id:"growth-5", zh:"竞价与预算", en:"Bids & budgets", pattern:/budget|bid|预算|竞价/i }
  ] },
  { slug:"social", zh:"社交媒体", en:"Social media", children:["social"], sub:[
    { id:"social-1", zh:"内容排期", en:"Scheduling", pattern:/schedul|排期|日历/i },
    { id:"social-2", zh:"多平台发布", en:"Publishing", pattern:/post|publish|发布/i },
    { id:"social-3", zh:"内容分析", en:"Content analytics", pattern:/analytics|分析|热点/i }
  ] },
  { slug:"creator", zh:"达人营销", en:"Creator marketing", children:["creator"], sub:[
    { id:"creator-1", zh:"达人挖掘与建联", en:"Creator outreach", pattern:/influencer|creator|达人|outreach/i },
    { id:"creator-2", zh:"联盟与佣金", en:"Affiliate tracking", pattern:/affiliate|referral|commission|联盟/i }
  ] },
  { slug:"live", zh:"直播电商", en:"Live commerce", children:["live"], sub:[
    { id:"live-1", zh:"直播助手", en:"Stream assistants", pattern:/直播助手|直播间|live stream|assistant/i },
    { id:"live-2", zh:"弹幕与互动", en:"Live chat", pattern:/弹幕|danmaku|danmu|chat|互动/i },
    { id:"live-3", zh:"录播与切片", en:"Recording & clips", pattern:/录制|录播|切片|record|clip/i }
  ] },
  { slug:"reviews", zh:"评论分析", en:"Review analysis", children:["reviews"], sub:[
    { id:"reviews-1", zh:"情感分析", en:"Sentiment", pattern:/sentiment|情感/i },
    { id:"reviews-2", zh:"评论洞察", en:"Review insights", pattern:/review|voc|评论|差评/i },
    { id:"reviews-3", zh:"虚假评论识别", en:"Fake reviews", pattern:/fake (?:product )?review|spam review|虚假/i }
  ] },
  { slug:"service", zh:"客服与售后", en:"Customer service", children:["service"], sub:[
    { id:"service-1", zh:"客服机器人", en:"Chatbots", pattern:/chatbot|chat bot|customer support|客服/i },
    { id:"service-2", zh:"工单管理", en:"Tickets", pattern:/ticket|helpdesk|工单/i },
    { id:"service-3", zh:"退货退款", en:"Returns & refunds", pattern:/refund|退货|退款|return management/i }
  ] },
  { slug:"crm", zh:"用户运营", en:"Customer retention", children:["crm"], sub:[
    { id:"crm-1", zh:"CRM 与用户画像", en:"CRM", pattern:/crm|customer relationship|客户管理/i },
    { id:"crm-2", zh:"邮件与召回", en:"Email & recovery", pattern:/email|newsletter|abandoned|邮件|弃购/i },
    { id:"crm-3", zh:"会员与忠诚度", en:"Loyalty", pattern:/loyalty|会员|积分/i }
  ] },
  { slug:"analytics", zh:"数据分析", en:"Analytics", children:["analytics"], sub:[
    { id:"analytics-1", zh:"销量预测", en:"Sales forecasts", pattern:/forecast|sales predict|销量预测/i },
    { id:"analytics-2", zh:"经营看板", en:"Dashboards", pattern:/dashboard|看板|报表/i },
    { id:"analytics-3", zh:"流量与归因", en:"Traffic & attribution", pattern:/analytics|traffic|访客|attribution|归因/i }
  ] },
  { slug:"finance", zh:"财务与利润", en:"Finance & profit", children:["finance"], sub:[
    { id:"finance-1", zh:"利润与成本", en:"Profit & costs", pattern:/profit|cost|margin|成本|利润/i },
    { id:"finance-2", zh:"会计与对账", en:"Accounting", pattern:/accounting|bookkeeping|对账|账目/i },
    { id:"finance-3", zh:"发票与账单", en:"Invoicing", pattern:/invoice|billing|发票/i }
  ] },
  { slug:"fulfillment", zh:"库存与物流", en:"Inventory & logistics", children:["fulfillment"], sub:[
    { id:"fulfillment-1", zh:"库存与补货", en:"Inventory", pattern:/inventory|stock|replenish|补货|库存/i },
    { id:"fulfillment-2", zh:"需求预测", en:"Forecasts", pattern:/forecast|需求预测/i },
    { id:"fulfillment-3", zh:"仓储管理", en:"Warehousing", pattern:/warehouse|wms|仓储/i },
    { id:"fulfillment-4", zh:"配送与运费", en:"Shipping", pattern:/shipping|shipment|物流|运费|delivery/i }
  ] },
  { slug:"compliance", zh:"合规与风控", en:"Compliance & risk", children:["compliance"], sub:[
    { id:"compliance-1", zh:"商标检索", en:"Trademarks", pattern:/trademark|商标/i },
    { id:"compliance-2", zh:"专利检索", en:"Patents", pattern:/patent|专利/i },
    { id:"compliance-3", zh:"内容风控", en:"Content moderation", pattern:/敏感词|profanity|content moderation/i },
    { id:"compliance-4", zh:"交易风控", en:"Fraud", pattern:/fraud|risk|欺诈/i }
  ] },
  { slug:"platform", zh:"独立站", en:"Storefronts", children:["platform"], sub:[
    { id:"platform-1", zh:"建站与商城", en:"Store builders", pattern:/storefront|store|ecommerce|商城|站点/i },
    { id:"platform-2", zh:"无头电商", en:"Headless", pattern:/headless|无头/i },
    { id:"platform-3", zh:"插件与结账", en:"Plugins & checkout", pattern:/plugin|checkout|plugin|购物车|插件/i }
  ] },
  { slug:"operations", zh:"运营自动化", en:"Automation", children:["operations"], sub:[
    { id:"operations-1", zh:"浏览器自动化", en:"Browser automation", pattern:/browser|selenium|playwright|浏览器/i },
    { id:"operations-2", zh:"表格处理", en:"Spreadsheets", pattern:/excel|spreadsheet|csv|表格/i },
    { id:"operations-3", zh:"RPA 与工作流", en:"RPA & workflows", pattern:/n8n|workflow|rpa|流程|工作流/i },
    { id:"operations-4", zh:"卖家技能", en:"Seller skills", pattern:/skill|运营|电商|seller/i }
  ] },
  { slug:"integration", zh:"系统集成", en:"System integrations", children:["integration"], sub:[
    { id:"integration-1", zh:"ERP 与办公", en:"ERP & office", pattern:/erp|飞书|feishu|lingxing|jushuitan|领星|聚水潭/i },
    { id:"integration-2", zh:"平台 API", en:"Platform APIs", pattern:/api|sdk|接口/i },
    { id:"integration-3", zh:"MCP 服务", en:"MCP servers", pattern:/mcp|model context protocol/i }
  ] },
  { slug:"design", zh:"3D 与设计", en:"3D & design", children:["design"], sub:[
    { id:"design-1", zh:"Blender", en:"Blender", pattern:/blender/i },
    { id:"design-2", zh:"三维生成与渲染", en:"3D rendering", pattern:/3d|render|三维|渲染/i },
    { id:"design-3", zh:"包装与标志", en:"Packaging & logos", pattern:/logo|packaging|包装/i }
  ] },
  { slug:"infra", zh:"AI 基础工具", en:"AI infrastructure", children:["infra"], sub:[
    { id:"infra-1", zh:"OCR 识别", en:"OCR", pattern:/ocr|text recognition|optical character/i },
    { id:"infra-2", zh:"文档解析", en:"Documents", pattern:/pdf|document pars|文档/i },
    { id:"infra-3", zh:"本地模型", en:"Local models", pattern:/llm|local model|大模型/i },
    { id:"infra-4", zh:"向量数据库", en:"Vector databases", pattern:/vector|embedding|向量/i }
  ] },
  { slug:"shopping", zh:"搜索与智能导购", en:"Product discovery", children:["shopping"], sub:[
    { id:"shopping-1", zh:"智能导购", en:"Shopping assistants", pattern:/assistant|shopping|导购/i },
    { id:"shopping-2", zh:"站内搜索", en:"Search", pattern:/search|搜索/i },
    { id:"shopping-3", zh:"推荐系统", en:"Recommendations", pattern:/recommend|推荐/i }
  ] },
  { slug:"other", zh:"其他资料", en:"Other resources", children:["other"], sub:[

  ] }
];
export function taskLabels(p: Project) {
  const parent = roots.find(r => r.children.includes(p.category));
  if (!parent) throw new Error("Unmapped task " + p.category);
  const text = [p.name,...p.topics,p.description].join(" ").replace(/[_-]/g," ");
  const sub = parent.sub.filter((s,i) => parent.children[i] === p.category && parent.children.length > 1 && !(p.category === "images" && /inpaint|upscal|super resolution/i.test(text)) || s.pattern.test(text)).map(s=>s.id);
  if (p.fullName.toLowerCase() === "popostai/popost") return { root:"production", sub:["production-1","production-2"] };
  return { root:parent.slug, sub };
}
export const navigation = roots.map(r => ({...r,sub:r.sub.map(({pattern,...s})=>s)}));
