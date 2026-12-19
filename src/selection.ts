import { sections } from "./tasks.js";

import type { GitHubSearchItem } from "./types.js";

const taskPatterns = new Map(sections.flatMap(g => g.items).map(task => [task.slug,task.pattern]));
const aliases: Record<string,RegExp> = {
  research:/price alert|price watch|product price|price history|price checker|比价|市场调研|选品/i,
  sourcing:/procure|suppliers?|dropship|supply chain|sourcing/i,
  listing:/bullet points|listing generator|listing optim|product copy|商品描述/i,
  images:/image enhanc|upscal|inpaint|photo restor|super resolution/i,
  tryon:/virtual fitting|try on|garment transfer/i,
  video:/video synthesis|t2v\b|i2v\b|automated short video|ai video creat/i,
  editing:/edit videos?|video trimm|video process|video tool|video composer|video editing/i,
  audio:/\btts\b|noise suppression|speech enhanc|voice cloning|audio restor/i,
  localize:/translat.{0,30}(?:image|video|subtitle|shopify)|translate images|翻译/i,
  growth:/adwords|ads api|ads sdk|ad campaign|amazon advert|amazon marketing|paid search/i,
  social:/social network|social post|content schedul|rednote|\bxhs\b/i,
  creator:/affiliate|referral program/i,live:/直播|抖音中控|stream assistant/i,
  avatar:/talking face|digital avatar|audio driven face/i,
  reviews:/review.{0,28}(?:sentiment|summar|analy)|sentiment.{0,60}(?:review|amazon|product)|amazon reviews/i,
  service:/ticketing system|support ticket|customer care|return management/i,
  crm:/email campaign|mailing list|newsletter|cart recovery|loyalty points/i,
  analytics:/predict.{0,18}sales|website analytics|visitor analytics|traffic analytics/i,
  finance:/financial management|accountancy|bookkeeping|double entry|invoice|financial accounting/i,
  fulfillment:/stock management|stock control|inventory system|shipping rates|warehousing|demand prediction/i,
  compliance:/patents?|fraud.{0,35}(ecommerce|payment|transaction|credit card)|profanity filter/i,
  platform:/storefront|ecommerce platform|woocommerce|ecommerce backend|ecommerce framework|shopping cart/i,
  operations:/automate.{0,20}(?:browser|excel)|web automation|spreadsheet automation|robotic process|n8n|workflow automation/i,
  integration:/selling partner|amazon sp|shopify|woocommerce|shopee|lazada|etsy|ebay|ozon|walmart|tiktok shop|lingxing|feishu|jushuitan/i,
  design:/3d asset|3d reconstruction|3d viewer|3d mesh|logo maker|3d content/i,
  infra:/text recognition|vector search|pdf pars|optical character|local ai|local inference|run llms? local/i,
  templates:/电商|e ?commerce|amazon seller|selling partner|shopify/i
};
export function accept(item: GitHubSearchItem, task: string): string | null {
  if (!item.id || item.archived || item.disabled || item.fork || !item.description) return null;
  if (item.html_url !== "https://github.com/"+item.full_name || !/^[\w.-]+\/[\w.-]+$/.test(item.full_name)) return null;
  // License visibility and relevance are independent. Small projects need corroborating metadata.
  const signals = Number(!!item.homepage) + Number((item.topics?.length ?? 0) >= 3) + Number(item.forks_count >= 2);
  if (item.stargazers_count < 10 && !(item.stargazers_count >= 3 && signals >= 2)) return null;
  const text = [item.name, item.description].join(" ").replace(/[_-]+/g, " ");
  const direct = text.slice(0, 280);
  if (/htb study|ecg analyzer|youlikehits|dropsminer|real estate acquisition|digital humanities|oil empire|quantdash ai stock|cloaker|sage 50 accounting|on1 resize ai|doubao free api|awesome free academic apis|awesome generative ai apps|awesome entrepreneurship|awesome china mcp/i.test(item.name.replace(/[_-]/g," ")) || /(?:^|[-_])(?:setup|downloads?|keygen|activator)(?:$|[-_])/i.test(item.name)) return null;
  const topics = (item.topics ?? []).map(topic => topic.toLowerCase().replace(/[-_]+/g," "));
  const specificTopics: Record<string,string[]> = {
    video:["image to video","video generation","text to video","ai video generator"],
    editing:["video editing","video editor","video montage"],
    social:["social media automation","social media scheduler","social media management"],
    images:["product photography","product images","background removal"],
    operations:["n8n workflows","browser automation","excel automation"],
    templates:["ecommerce skills","ecommerce agent","amazon seller skills"]
  };
  const topicMatch = topics.some(topic => specificTopics[task]?.includes(topic));
  if (/\b(?:installer|setup guide|download links?|file activator|premium unlocked|free download|repack|awesome openprice|geekgeekrun|openDCIM|Spider XHS bot|job hunting|linkedin jobs|anime list|utilities for mac|bike sharing|renewable energy|electricity demand|electric power|house price|alexa product reviewer|recruitment|gambling|casino)\b|setup exe|desktop utility|求职|招聘|投简历|代注册|引流脚本|群发私信|涨粉|账号买卖|全自动养号|炒股|代下单|刷赞|抢券|免费领取|下载站|全网最低价/i.test(text)) return null;
  if (task === "research" && /subscription|openprice|低价中转|中转站|订阅卡网|airfare|travel deals|ticket price/i.test(text)) return null;
  if (task === "fulfillment" && /datacenter|energy consumption|taxi demand|power consumption|traffic demand|cloud inventory|network device|server inventory/i.test(text)) return null;
  if (task === "creator" && /domain list|suunto|affiliate link remov|blocklist|adblock/i.test(text)) return null;
  if (/BiliBiliDropsMiner|bilidrop|telecom helper|股票|视频下载|download videos|downloader|youtube digest|twitch drops|digital video introduction|github profile|cloudflare tunnel|dynamodb|activation code|key generator|注册码|破解版|刷量|破解软件|优惠码|加群|机场推荐|微信号|借贷|刷课|xss|red team|pentest|security testing|vulnerability|malicious|github\.io\/blog/i.test(text)) return null;
  if (/flight finder|cruise|caribbean|hotel booking|gasbuddy|sportsarb|ravendawn|financial product recommen|travel fare|app monetization|docker registry|environmental impact analyzer|video game|pharmacy|pharmaceutical|portfolio website|app store optimization|fake followers|subscribers bot|fake engagement|raid bot/i.test(direct)) return null;
  if (task === "localize" && (!/字幕|翻译|subtitl|translat|dubbing/i.test(direct) ||
      !/subtitle|video|dubbing|caption|screen translat|screenshot|ocr|image translat|product translat|catalog translat|translate product|shopify|woocommerce|商品|图片|字幕|视频|配音|截图/i.test(direct) ||
      /image to image|unpaired|diffusion|cross modality|thermal|danbooru|quran|neural network|domain adaptation|style transfer/i.test(direct))) return null;
  if (task === "listing" && /json vector|vector search|compliance|hs code|anti slop|document style|repo listing/i.test(direct)) return null;
  if (task === "finance" && /condo|investment|portfolio|arbitrage|hotel|arbitrage|gambl|trading/i.test(direct)) return null;
  if (task === "live" && !/直播|livestream|live stream|live shopping|streaming assistant/i.test(direct)) return null;
  if (task === "finance" && /personal|budget planner|investment portfolio|家庭|个人/i.test(text)) return null;
  if (/crypto(?:currency)?|\bbitcoin\b|stock market|stock price|forex|usdt|vcc\b|free activation|license key|cracked|keygen|bypass|exploit\b|malware|[赌博]场|博彩|刷单|黄牛|抢购|抢票|引流加|代充|翻墙|网赚|成人影片|nsfw|porn|leaked|telegram.{0,15}contact|awesome papers|paper list|interview questions|china dictatorship|some many books|class assignment|course project|college project|homework|academic project|final year project|毕业设计|课程设计/i.test(text)) return null;
  if (/gam(es?|ing)\b|bilibili view|steam review|wuchang|fan community|pokemon|genshin|游戏|原神|绝区零|漫画|小说|动漫|米游社|自动签到|虚拟货币|体彩平台|博彩|film piracy|trading bot|defi\b|\bdex\b|web3|viber|docker images|nornir|watermark remov|去水印|license activat|\bcrack\b|免uac|tunnel proxy|manga|telegram bot for|pornography|free trial reset/i.test(direct)) return null;
  if (/^(FxEmbed|TrendRadar|AetherSwap|ProtoMotions|Excalidraw|marketplace|Moonward|fava_investor|claude-code-skills-zh|anythingmcp|siamese|unsloth|CVE.*)$/i.test(item.name)) return null;
  if (/student attendance|medical imaging|clinical|brain tumor|medical image|cannabrian|retinal|covid|mri scan|chest x ray|face recognition attendance|stock exchange|human languages|telegram spam|anime downloader|social media downloader|social media download|readme profile|token grabber|captcha bypass|captcha solver/i.test(direct)) return null;
  if (task === "reviews" && !/store|amazon|ecommerce|product|customer|购物|商品|电商|买家|京东|餐饮|评价|淘宝|亚马逊/i.test(direct)) return null;
  if (task === "integration" && !/平台|淘宝|天猫|1688|京东|拼多多|飞书|聚水潭|领星|楽天|seller|amazon|shopify|shopline|shoplazza|woocommerce|shopee|lazada|etsy|ebay|ozon|walmart|tiktok shop|lingxing|feishu|jushuitan|rakuten|mercado libre|aliexpress|temu|pinduoduo|commerce|taobao|jd[. ]com|lark|sp api/i.test(direct)) return null;
  if (task === "integration" && !/接口|\b(api|sdk|client|mcp|connector|integration|wrapper|library|webhook|cli)\b/i.test(text)) return null;
  if (task === "templates" && !/\b(skills?|agents?|mcp)\b|智能体|技能/i.test(text)) return null;
  if (task === "research" && /airline|flight price|car price|real estate|stocks|ethereum|\bnft\b|gas price/i.test(text)) return null;
  if (!topicMatch && !taskPatterns.get(task)?.test(direct) && !aliases[task]?.test(direct)) return null;
  return task === "templates" ? "operations" : task;
}
