import type { Project } from "./types.js";

type Metadata = Pick<Project, "name" | "description" | "topics">;
type Rules = Record<string, RegExp>;
const platformRules: Rules = {
  Amazon: /\bamazon\b(?! (?:web services|s3|aws|ec2|bedrock|lambda|prime video))|亚马逊|\bfba\b|\basin\b|seller central|\bsp api\b/i,
  eBay: /\bebay\b/i, Walmart: /\bwalmart\b/i, Temu: /\btemu\b/i, AliExpress: /aliexpress|速卖通/i,
  Taobao: /淘宝|taobao/i, Tmall: /天猫|tmall/i, JD: /京东|\bjd.com\b|\bjingdong\b/i, Pinduoduo: /拼多多|pinduoduo|\bpdd\b/i,
  "1688": /\b1688\b|阿里巴巴/i, TikTok: /tik ?tok/i, "TikTok Shop": /tik ?tok ?shop|tiktok电商|tiktok小店/i, Douyin: /抖音|douyin|抖店/i,
  Kuaishou: /快手|kuaishou/i, Xiaohongshu: /小红书|xiaohongshu|\bxhs\b/i,
  Shopify: /\bshopify\b/i, WooCommerce: /woo ?commerce/i, Shopline: /shopline/i, Shoplazza: /shoplazza|店匠/i,
  Shopee: /shopee|虾皮/i, Lazada: /lazada/i, Etsy: /\betsy\b/i, Ozon: /\bozon\b/i,
  "Mercado Libre": /mercado ?l[ií]bre|mercado ?livre|美客多/i, Rakuten: /rakuten|乐天|楽天/i,
  Instagram: /instagram/i, Pinterest: /pinterest/i, YouTube: /youtube/i, Meta: /facebook|meta ads/i,
  "Google Ads": /google ads|google shopping|adwords/i, Lingxing: /领星|lingxing/i, Jushuitan: /聚水潭|jushuitan/i,
  SellerSprite: /卖家精灵|sellersprite/i, Feishu: /飞书|feishu|\blark suite/i
};
const typeRules: Rules = {
  Agent: /\bagents?\b|\bagentic\b|智能体/i, MCP: /\bmcp\b|model context protocol/i,
  Skill: /\bskills?\b|技能包|技能库|技能集合|技能集/i,
  AI: /\b(ai|llms?|gpt|chatgpt|claude|codex|openai|genai|diffusion|transformers)\b|人工智能|大模型|智能体|生成式|图生视频|智能剪辑/i,
  Workflow: /\b(workflows?|n8n|dify|comfyui)\b|工作流/i, Prompt: /\bprompts?\b|提示词/i,
  API: /\b(apis?|sdk|api client|graphql)\b|接口封装/i,
  Extension: /(?:chrome|browser|firefox|edge|chromium) (?:add on|extension|plugin)|浏览器插件|浏览器扩展/i,
  Desktop: /desktop app|desktop client|electron app|macos app|windows app|桌面端|桌面应用|桌面软件/i,
  Web: /\b(web app|web application|webui|web ui|web based|web interface|webapp)\b|网页应用|网页版/i,
  Model: /\b(models?|checkpoints?|pretrained|lora)\b(?! context protocol)|预训练|模型权重/i,
  Dataset: /\bdata ?sets?\b|数据集/i, RPA: /\brpa\b|robotic process automation|流程自动化/i,
  Awesome: /\bawesome\b|精选清单|资源合集/i, CLI: /\bcli\b|command line|命令行/i
};
const usageRules: Rules = {
  noCode: /\bno code\b|without coding|no coding required|无需编程|零代码|无代码/i,
  local: /self host|locally|local first|local deployment|runs? local|offline|on premise|docker compose|本地部署|本地运行|离线使用|私有化部署|自托管/i,
  online: /hosted service|online tool|web app|web based|hosted demo|live demo|在线使用|在线工具|在线演示|网页版/i,
  api: /api key|requires? (?:an? )?api|api token|api credentials|需要.{0,10}api|需配置.{0,10}密钥/i
};
const environmentRules: Rules = {
  "Claude Code": /claude code/i, Codex: /\bcodex\b/i, Cursor: /\bcursor\b/i, OpenClaw: /openclaw/i,
  n8n: /\bn8n\b/i, Dify: /\bdify\b/i, ComfyUI: /comfyui/i, Blender: /\bblender\b/i, Docker: /docker/i
};
export const facetRules = {platform:platformRules, type:typeRules, usage:usageRules, env:environmentRules};
export const facetOptions = Object.fromEntries(Object.entries(facetRules).map(([k,r]) => [k,Object.keys(r)]));
function tags(p: Metadata, rules: Rules): string[] {
  const text = [p.name, ...p.topics, p.description].join(" ").replace(/[-_]/g, " ");
  return Object.keys(rules).filter(label => rules[label]!.test(text));
}
export function formatsFor(p: Metadata) { return tags(p, typeRules); }
export function facets(p: Project) {
  const usage = tags(p, usageRules);
  if (/no api key|without (?:an? )?api key|无需.{0,5}api/i.test(p.description) && usage.includes("api")) usage.splice(usage.indexOf("api"),1);
  return { type: formatsFor(p), platform: tags(p, platformRules), usage, env: tags(p, environmentRules),
    license: [recognizedLicense(p.license) ? "known" : "unknown"] };
}
export function recognizedLicense(license: string): boolean {
  return /^(?:MIT|ISC|Unlicense|Apache-2\.0|BSD-[23]-Clause|MPL-2\.0|(?:A?GPL|LGPL)-[23]\.[01](?:-only|-or-later)?|EPL-[12]\.0|Zlib|BSL-1\.0|Artistic-2\.0)$/i.test(license);
}
