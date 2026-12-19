export const sections = [
  { zh: "商品开发", en: "Product development", items: [
    { slug: "research", nameZh: "市场与选品", nameEn: "Market research", descriptionZh: "选品、趋势、价格监控与竞品分析", descriptionEn: "Product research, trends and competitor price tracking", pattern: /选品|竞品|价格监控|price track|price monitor|repric|product research|price comparison|keyword research/i },
    { slug: "sourcing", nameZh: "采购与供应链", nameEn: "Sourcing", descriptionZh: "1688 找货、供应商评估与代发货", descriptionEn: "Find suppliers, compare quotes and manage dropshipping", pattern: /采购|找货|供应商|一件代发|1688|supplier management|procurement|dropship|product sourcing/i },
    { slug: "reviews", nameZh: "评论与买家反馈", nameEn: "Reviews & feedback", descriptionZh: "差评归因、情感分析和产品改进", descriptionEn: "Identify recurring complaints and product improvements", pattern: /差评|评论分析|买家反馈|review analysis|reviews analysis|review sentiment|product reviews|customer feedback/i },
    { slug: "listing", nameZh: "Listing 与上架", nameEn: "Listings & copy", descriptionZh: "标题、五点描述、关键词优化与批量上架", descriptionEn: "Audit titles, bullet points, keywords and publish listings", pattern: /批量上架|商品标题|商品文案|五点描述|listing optimization|amazon listing|listing audit|product description|catalog enrichment/i }
  ] },
  { zh: "图片与设计", en: "Visual design", items: [
    { slug: "images", nameZh: "商品图与 A+ 页面", nameEn: "Product imagery", descriptionZh: "制作主图、附图和详情页，修复或放大图片", descriptionEn: "Create listings, improve product photos and upscale images", pattern: /商品图|主图|详情页|商品摄影|product photo|product image|image upscal|super resolution|inpainting|image generation/i },
    { slug: "background", nameZh: "抠图与去背景", nameEn: "Background removal", descriptionZh: "分离主体、替换背景与导出透明素材", descriptionEn: "Isolate objects and export cutouts", pattern: /抠图|去背景|background remov|remove background|rmbg/i },
    { slug: "tryon", nameZh: "AI 模特与试穿", nameEn: "Virtual try-on", descriptionZh: "换装、虚拟试衣与服装展示", descriptionEn: "Preview garments on virtual models", pattern: /虚拟试穿|虚拟试衣|换装|virtual try|vton/i },
    { slug: "design", nameZh: "3D 与包装设计", nameEn: "3D & branding", descriptionZh: "商品建模、渲染、包装、Logo 与 AR 展示", descriptionEn: "Model products, render packaging and design logos", pattern: /三维建模|包装设计|blender|3d generat|3d product|3d model|logo generat|text to 3d|image to 3d/i }
  ] },
  { zh: "视频与声音", en: "Video & audio", items: [
    { slug: "video", nameZh: "视频生成", nameEn: "Video generation", descriptionZh: "从文案、分镜或图片生成演示片和广告", descriptionEn: "Turn text, storyboards and images into video ads", pattern: /带货视频|视频生成|图生视频|文生视频|video remake|remake viral videos|video generat|product video|video ads|text to video|image to video/i },
    { slug: "editing", nameZh: "视频剪辑", nameEn: "Video editing", descriptionZh: "剪切素材、混剪广告和自动成片", descriptionEn: "Edit footage, remix clips and export cuts", pattern: /剪辑|混剪|自动成片|video edit|video cut|video montage|clip generator/i },
    { slug: "avatar", nameZh: "数字人口播", nameEn: "Talking avatars", descriptionZh: "用脚本和语音制作数字人讲解", descriptionEn: "Animate a presenter from a voice track", pattern: /数字人|口播|digital human|talking head|talking avatar|ai avatar/i },
    { slug: "audio", nameZh: "音频与音乐", nameEn: "Audio & music", descriptionZh: "语音合成、背景音乐、音效与降噪", descriptionEn: "Synthesize speech, create music and clean audio", pattern: /语音合成|背景音乐|音频降噪|text to speech|speech synthesis|audio denois|music generat|audio generat|sound effect/i },
    { slug: "localize", nameZh: "跨境翻译与配音", nameEn: "Localization", descriptionZh: "翻译图片、商品文案、视频字幕和跨境配音", descriptionEn: "Translate images, listings and captions or dub videos", pattern: /翻译|配音|本地化|subtitl|dubbing|translation|video translat|localization/i }
  ] },
  { zh: "营销与转化", en: "Marketing & sales", items: [
    { slug: "growth", nameZh: "广告投放与优化", nameEn: "Ads & acquisition", descriptionZh: "Amazon PPC、Google Ads、Meta 和 TikTok 广告", descriptionEn: "Manage paid traffic, bids, ROAS and ad budgets", pattern: /广告投放|广告优化|amazon ppc|amazon ads|paid media|google ads|facebook ads|tiktok ads|advertising|marketing agent|seo tool/i },
    { slug: "social", nameZh: "社交媒体运营", nameEn: "Social media", descriptionZh: "选题、内容排期、发布与互动", descriptionEn: "Plan, schedule and publish social content", pattern: /小红书|社媒|social media|social posting|social scheduler/i },
    { slug: "creator", nameZh: "达人与联盟营销", nameEn: "Creators & affiliates", descriptionZh: "查找达人、建联和跟踪推广效果", descriptionEn: "Manage creator outreach, affiliates and referrals", pattern: /达人|联盟营销|creator outreach|influencer|affiliate marketing|affiliate tracking/i },
    { slug: "live", nameZh: "直播电商", nameEn: "Live commerce", descriptionZh: "直播助手、互动、直播切片与复盘", descriptionEn: "Assist streams, interact with viewers and clip replays", pattern: /直播助手|直播切片|直播电商|弹幕|live shopping|live streaming assistant|livestream assistant/i },
    { slug: "shopping", nameZh: "搜索与智能导购", nameEn: "Shopping assistants", descriptionZh: "站内搜索、商品推荐与购物助手", descriptionEn: "Search catalogs and recommend products", pattern: /导购|商品推荐|shopping assistant|product recommendation|product search|ecommerce search/i }
  ] },
  { zh: "运营与管理", en: "Operations", items: [
    { slug: "service", nameZh: "客服与售后", nameEn: "Customer support", descriptionZh: "智能客服、工单、退货与退款核对", descriptionEn: "Customer support, tickets, returns and refunds", pattern: /客服|售后|退货|customer service|customer support|live chat|helpdesk|help desk|returns management/i },
    { slug: "crm", nameZh: "用户与会员运营", nameEn: "CRM & retention", descriptionZh: "会员、客户画像、复购、弃购召回和邮件营销", descriptionEn: "Build loyalty, recover carts and manage email marketing", pattern: /会员管理|复购|弃购|邮件营销|\bcrm\b|email marketing|loyalty program|abandoned cart|customer relationship/i },
    { slug: "analytics", nameZh: "销售与经营分析", nameEn: "Sales analytics", descriptionZh: "销售预测、经营报表、营销归因和流量看板", descriptionEn: "Forecast sales and analyze traffic, orders and attribution", pattern: /销售分析|销售预测|店铺分析|经营分析|sales analytics|sales forecast|web analytics|ecommerce analytics|business intelligence|attribution/i },
    { slug: "finance", nameZh: "财务与利润", nameEn: "Finance & profit", descriptionZh: "利润核算、费用、发票、汇率与对账", descriptionEn: "Track margins, invoices, expenses and accounting", pattern: /利润|对账|财务|发票|accounting|profit calculator|profit margin|invoice management|invoicing/i },
    { slug: "fulfillment", nameZh: "库存与物流", nameEn: "Inventory & shipping", descriptionZh: "补货、FBA、仓储、运费与物流跟踪", descriptionEn: "Forecast demand, manage stock and track shipments", pattern: /库存|仓储|补货|物流|inventory management|warehouse management|shipping api|demand forecast|shipment tracking|fulfillment/i },
    { slug: "compliance", nameZh: "合规与风控", nameEn: "Compliance & risk", descriptionZh: "商标、专利、敏感词和交易风险排查", descriptionEn: "Screen trademarks, patents, content and transaction risk", pattern: /商标|专利|敏感词|侵权|trademark|patent search|fraud detection|compliance/i }
  ] },
  { zh: "平台与自动化", en: "Platforms & automation", items: [
    { slug: "platform", nameZh: "独立站与商城", nameEn: "Storefronts", descriptionZh: "搭建独立站、商城前端与结账流程", descriptionEn: "Build storefronts and checkout flows", pattern: /商城|独立站|电商平台|commerce platform|headless commerce|shopify storefront|woocommerce plugin|online store/i },
    { slug: "operations", nameZh: "运营自动化", nameEn: "Automation", descriptionZh: "浏览器、表格、RPA 和跨平台工作流", descriptionEn: "Automate browser and spreadsheet tasks", pattern: /店铺运营|电商运营|电商技能|跨境电商|自动化|browser automation|excel automation|n8n workflow|\brpa\b|seller tools|ecommerce skills|shopify admin/i },
    { slug: "integration", nameZh: "系统集成与 API", nameEn: "Integrations", descriptionZh: "连接平台、ERP、飞书与电商 MCP 服务", descriptionEn: "Connect marketplaces, ERP, webhooks and MCP servers", pattern: /领星|聚水潭|飞书|\berp\b|\bmcp\b|sp api|shopify api|woocommerce api|seller api|open api|shop api|ebay api|etsy api|shopee api|lazada api|webhook/i },
    { slug: "infra", nameZh: "AI 基础工具", nameEn: "AI infrastructure", descriptionZh: "OCR、文档解析、本地模型和向量数据库", descriptionEn: "Read documents, run local models and manage vector databases", pattern: /文档解析|向量数据库|\bocr\b|document pars|local llm|vector database|optical character/i },
    { slug: "other", nameZh: "其他资料", nameEn: "Other resources", descriptionZh: "用途不明确的资料，使用前请核对仓库说明", descriptionEn: "Resources without a clear primary task", pattern: /(?!)/i }
  ] }
];
