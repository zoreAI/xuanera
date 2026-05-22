// Product catalog — one entry per resource pack.
// Each product page is generated from this data.

export type ProductSlug =
  | "jingxiang"
  | "jingxuan"
  | "kongjing"
  | "qiying"
  | "yijing"
  | "xitu";

export type TierColor = "violet" | "blue" | "orange" | "teal" | "green" | "rose";

export interface Tier {
  name: string;             // 基础版 / 标准版 / 专业版
  audience: string;         // 适合个人开发者和小型项目
  iconKey: string;          // matches Icons.tsx export name (e.g. "IconUsers")
  amount: number;           // 100
  qualifier: string;        // 起
  totalUnits: string;       // 10000 张
  unitPrice: string;        // 0.1 元/张
  features: string[];
  cta: string;              // 立即购买
  ctaColor: TierColor;
  featured?: boolean;       // shows "推荐" badge + violet outline
}

export interface FeaturePill {
  iconKey: string;
  title: string;
  sub: string;
}

export interface SmallCard {
  iconKey: string;
  title: string;
  sub: string;
}

export interface RailItem {
  iconKey: string;
  title: string;
  sub: string;
}

export interface ProductDef {
  slug: ProductSlug;
  // header / breadcrumb
  productName: string;          // 渲纪元·净像
  shortName: string;            // 净像
  badge: string;                // 电商图片精修专家
  parentLabel: string;          // 产品介绍
  domain: string;               // 电商图片精修

  // hero — rich HTML so we can style the "accent" portion with the gradient span
  heroTitle: { __html: string };
  heroSub: string;              // 智能优化细节…
  heroDesc: string;             // 基于先进的 AI 图像处理技术…
  featurePills: FeaturePill[];  // 4 small icon+title+sub items above CTAs

  // showcase
  showcase: ShowcaseKind;       // before/after | editor | gallery | …
  rail?: RailItem[];            // optional right-side feature rail

  // pricing
  pricingTitle: string;         // 电商图片精修资源包
  pricingSub: string;           // 高性价比资源包…
  tiers: Tier[];

  // sections
  usecases: SmallCard[];        // 适用场景 — usually 5-6 cards
  advantages: SmallCard[];      // 选择…的优势 — usually 6 cards
  advantageTitle: string;       // 选择渲纪元·净像的优势

  // footer brand-strap (the brief tagline below the lockup)
  footerTagline: string;
}

export interface ShowcaseKind {
  kind: "before-after" | "editor" | "gallery";
  beforeImg?: string;
  afterImg?: string;
  beforeLabel?: string;
  afterLabel?: string;
  // for editor showcase (静渲):
  editorTitle?: string;
  editorSubtitle?: string;
  editorPrice?: string;
  editorImg?: string;
  // for gallery — list of image urls
  galleryImgs?: string[];
}

// Reusable stats (same on every page)
export const STATS: { iconKey: string; value: string; label: string }[] = [
  { iconKey: "IconUsers",  value: "10000+", label: "开发者信赖" },
  { iconKey: "IconShield", value: "99.99%", label: "服务可用性" },
  { iconKey: "IconChart",  value: "10亿+",  label: "日处理图片" },
  { iconKey: "IconClock",  value: "7×24h", label: "技术支持" }
];

// Shared "为什么选择 渲纪元·智光" cards on the home page
export const HOME_ADVANTAGES: SmallCard[] = [
  { iconKey: "IconCpu",     title: "AI 智能技术", sub: "先进的 AI 算法，内置精尖识别，智能优化处理" },
  { iconKey: "IconLock",    title: "安全稳定",    sub: "数据加密传输，保障您的数据安全与隐私" },
  { iconKey: "IconBolt",    title: "高效处理",    sub: "批量处理，多线程并发，大幅提升工作效率" },
  { iconKey: "IconTarget",  title: "简单易用",    sub: "API 接入简单，快速集成使用" },
  { iconKey: "IconHeadset", title: "专业支持",    sub: "7×24h 技术支持及时响应解决问题" }
];

// Pricing data shared across all product pages — a few minor differences per product
function unsplash(seed: string, w = 800, h = 600) {
  // Stable placeholder image source.
  return `https://picsum.photos/seed/${seed}/${w}/${h}`;
}

const JINGXIANG: ProductDef = {
  slug: "jingxiang",
  productName: "渲纪元·净像",
  shortName: "净像",
  badge: "电商图片精修专家",
  parentLabel: "产品介绍",
  domain: "电商图片精修",
  heroTitle: { __html: "AI 精修，<span class=\"text-grad-violet\">让商品图更出彩</span>" },
  heroSub: "智能优化细节，提升商品质感，助力电商转化",
  heroDesc:
    "基于先进的 AI 图像处理技术，提供一站式电商图片精修服务，从色彩优化、瑕疵修复到光影增强，全面提升商品质感，让每一张图片都更具吸引力。",
  featurePills: [
    { iconKey: "IconSparkle", title: "瑕疵修复",  sub: "去噪去污去斑点" },
    { iconKey: "IconPalette", title: "色彩优化",  sub: "还原真实色彩" },
    { iconKey: "IconWand",    title: "光影增强",  sub: "提升质感层次" },
    { iconKey: "IconImage",   title: "细节优化",  sub: "放大清晰细节" }
  ],
  showcase: {
    kind: "before-after",
    beforeImg: unsplash("jx-before-bag", 900, 700),
    afterImg: unsplash("jx-after-bag", 900, 700),
    beforeLabel: "精修前",
    afterLabel: "精修后"
  },
  rail: [
    { iconKey: "IconBag",     title: "商品精修", sub: "去噪点、调色、增强" },
    { iconKey: "IconLayers",  title: "批量处理", sub: "一键批量精修，提升工作效率" },
    { iconKey: "IconHexagon", title: "智能抠图", sub: "精准识别主体，边缘细腻自然" },
    { iconKey: "IconCardStack", title: "格式输出", sub: "多种规格适配，满足平台需求" }
  ],
  pricingTitle: "电商图片精修资源包",
  pricingSub: "高性价比资源包，满足不同规模业务需求",
  tiers: [
    {
      name: "基础版", audience: "适合个人开发者和小型项目", iconKey: "IconUsers",
      amount: 100, qualifier: "起", totalUnits: "10000 张", unitPrice: "0.1 元/张",
      features: ["10000 次调用额度", "有效期 12 个月", "支持基础精修功能", "标准技术支持"],
      cta: "立即购买", ctaColor: "violet"
    },
    {
      name: "标准版", audience: "适合中小型团队和成长型业务", iconKey: "IconRocket",
      amount: 1000, qualifier: "起", totalUnits: "11000 张", unitPrice: "0.09 元/张",
      features: ["11000 次调用额度", "有效期 12 个月", "高级精修功能", "优先技术支持", "批量处理加速"],
      cta: "立即购买", ctaColor: "blue", featured: true
    },
    {
      name: "专业版", audience: "适合电商企业和高频使用场景", iconKey: "IconCrown",
      amount: 5000, qualifier: "起", totalUnits: "62500 张", unitPrice: "0.08 元/张",
      features: ["62500 次调用额度", "有效期 12 个月", "全部精修功能", "专属技术支持", "定制化解决方案"],
      cta: "立即购买", ctaColor: "orange"
    }
  ],
  usecases: [
    { iconKey: "IconBag",        title: "电商平台", sub: "商品图片精修，提升点击率" },
    { iconKey: "IconCardStack",  title: "商品上新", sub: "批量处理增高商品上架速度" },
    { iconKey: "IconLayers",     title: "活动促销", sub: "优化活动海报图，吸引用户关注" },
    { iconKey: "IconMegaphone",  title: "品牌宣传", sub: "提升商品宣传精度，增强品牌形象" },
    { iconKey: "IconPalette",    title: "设计素材", sub: "提供高质量素材，助力设计创作" }
  ],
  advantageTitle: "选择渲纪元·净像的优势",
  advantages: [
    { iconKey: "IconSparkle", title: "AI 智能精修", sub: "先进的 AI 算法，自动识别，精准优化图片质感" },
    { iconKey: "IconBolt",    title: "高效批量处理", sub: "支持批量精修，大幅提升工作效率" },
    { iconKey: "IconTarget",  title: "高精度识别", sub: "精准识别图片主体，处理细节自然" },
    { iconKey: "IconLock",    title: "安全可靠",   sub: "多重加密保障数据安全" },
    { iconKey: "IconCheck",   title: "简单易用",   sub: "API 接入简单，快速集成使用" },
    { iconKey: "IconHeadset", title: "专业服务",   sub: "7×24h 技术支持，专属团队服务" }
  ],
  footerTagline: "AI 赋能图片处理，让创作更简单"
};

const JINGXUAN: ProductDef = {
  slug: "jingxuan",
  productName: "渲纪元·静渲",
  shortName: "静渲",
  badge: "电商详情自动生成",
  parentLabel: "产品介绍",
  domain: "电商详情自动生成",
  heroTitle: { __html: "AI 驱动，<span class=\"text-grad-violet\">一键生成电商详情页</span>" },
  heroSub: "智能设计，高效生成精美详情页，提升转化率",
  heroDesc:
    "基于先进的 AI 图像与排版技术，渲纪元·静渲可根据商品信息和卖点，自动生成高质量的电商详情页。海量模板、智能排版、素材推荐，让设计更高效，运营更轻松。",
  featurePills: [
    { iconKey: "IconCpu",     title: "智能版式",    sub: "AI 布局优化" },
    { iconKey: "IconImage",   title: "素材推荐",    sub: "海量素材库" },
    { iconKey: "IconBolt",    title: "一键生成",    sub: "高效优质输出" },
    { iconKey: "IconLayers",  title: "多端适配",    sub: "多平台尺寸适配" }
  ],
  showcase: {
    kind: "editor",
    editorTitle: "破壁料理机",
    editorSubtitle: "营养美味新体验",
    editorPrice: "¥599",
    editorImg: unsplash("jx-blender", 800, 800)
  },
  pricingTitle: "电商详情设计资源包",
  pricingSub: "高性价比资源包，满足不同规模业务需求",
  tiers: [
    {
      name: "基础版", audience: "适合个人开发者和小型商家", iconKey: "IconUsers",
      amount: 200, qualifier: "起", totalUnits: "1000 页", unitPrice: "0.2 元/页",
      features: ["1000 次生成额度", "高清模板库", "基础素材库", "标准版式", "多平台尺寸适配"],
      cta: "立即购买", ctaColor: "violet"
    },
    {
      name: "标准版", audience: "适合中小型团队和成长型业务", iconKey: "IconRocket",
      amount: 1000, qualifier: "起", totalUnits: "10000 页", unitPrice: "0.1 元/页",
      features: ["10000 次生成额度", "高级模板库", "海量素材库", "智能排版优化", "多平台尺寸适配", "优先技术支持"],
      cta: "立即购买", ctaColor: "blue", featured: true
    },
    {
      name: "专业版", audience: "适合电商品牌和高频使用场景", iconKey: "IconCrown",
      amount: 2000, qualifier: "起", totalUnits: "25000 页", unitPrice: "0.08 元/页",
      features: ["25000 次生成额度", "专属模板定制", "专属素材库", "智能排版 + 文案优化", "多平台尺寸适配", "专属技术支持", "定制化解决方案"],
      cta: "立即购买", ctaColor: "orange"
    }
  ],
  usecases: [
    { iconKey: "IconBag",        title: "电商平台", sub: "商品详情页快速生成，提升转化率" },
    { iconKey: "IconPalette",    title: "品牌商家", sub: "品牌形象统一输出，提升品牌价值" },
    { iconKey: "IconLayers",     title: "活动促销", sub: "大促活动批量生成，节省设计时间" },
    { iconKey: "IconGlobe",      title: "跨境电商", sub: "多语言多平台适配，拓展全球市场" },
    { iconKey: "IconBuilding",   title: "设计外包", sub: "可视化操作降低人力成本" }
  ],
  advantageTitle: "选择渲纪元·静渲的优势",
  advantages: [
    { iconKey: "IconSparkle", title: "AI 智能生成", sub: "先进的 AI 算法，自动生成精美详情页，效率更高" },
    { iconKey: "IconCardStack", title: "海量模板素材", sub: "持续更新模板和素材库，满足多行业需求" },
    { iconKey: "IconBolt",    title: "高效稳定",   sub: "高并发稳定处理，大批量也无压力" },
    { iconKey: "IconLock",    title: "安全可靠",   sub: "数据加密传输，保障信息安全" },
    { iconKey: "IconCheck",   title: "简单易用",   sub: "可视化编辑界面，无需设计基础" },
    { iconKey: "IconHeadset", title: "专业服务",   sub: "7×24h 技术支持，专业团队服务" }
  ],
  footerTagline: "AI 驱动电商设计，让商品更出彩"
};

const KONGJING: ProductDef = {
  slug: "kongjing",
  productName: "渲纪元·空镜",
  shortName: "空镜",
  badge: "去水印专家",
  parentLabel: "产品介绍",
  domain: "图片去水印",
  heroTitle: { __html: "AI 去水印，<span class=\"text-grad-violet\">还原纯净画面</span>" },
  heroSub: "智能识别、精准去除、完整保留原图细节",
  heroDesc:
    "基于深度学习的智能去水印技术，支持图片与视频的各类水印、文字、logo 等一键去除，还原干净画面，满足电商、设计、素材使用等多种场景需求。",
  featurePills: [
    { iconKey: "IconTarget",  title: "智能识别", sub: "精准定位水印区域" },
    { iconKey: "IconCheck",   title: "完美去除", sub: "不留痕迹" },
    { iconKey: "IconImage",   title: "高清输出", sub: "画质无损" },
    { iconKey: "IconLayers",  title: "多种类型", sub: "支持多种水印" }
  ],
  showcase: {
    kind: "before-after",
    beforeImg: unsplash("kj-before-mountain", 900, 700),
    afterImg: unsplash("kj-after-mountain", 900, 700),
    beforeLabel: "BEFORE",
    afterLabel: "AFTER"
  },
  pricingTitle: "图片去水印资源包",
  pricingSub: "高性价比资源包，满足不同规模业务需求",
  tiers: [
    {
      name: "基础版", audience: "适合个人开发者和小型项目", iconKey: "IconUsers",
      amount: 100, qualifier: "起", totalUnits: "10000 张", unitPrice: "0.1 元/张",
      features: ["10000 次调用额度", "有效期 12 个月", "支持图片去水印", "基础技术支持"],
      cta: "立即购买", ctaColor: "violet"
    },
    {
      name: "标准版", audience: "适合中小型团队和成长型业务", iconKey: "IconRocket",
      amount: 1000, qualifier: "起", totalUnits: "11000 张", unitPrice: "0.09 元/张",
      features: ["11000 次调用额度", "有效期 12 个月", "支持图片/批量去水印", "优先技术支持", "高精度去水印引擎"],
      cta: "立即购买", ctaColor: "blue", featured: true
    },
    {
      name: "专业版", audience: "适合电商企业和高频使用场景", iconKey: "IconCrown",
      amount: 5000, qualifier: "起", totalUnits: "62500 张", unitPrice: "0.08 元/张",
      features: ["62500 次调用额度", "有效期 12 个月", "支持图片/批量/多类型水印去除", "专属技术支持", "定制化解决方案"],
      cta: "立即购买", ctaColor: "orange"
    }
  ],
  usecases: [
    { iconKey: "IconBag",       title: "电商平台", sub: "商品图片去水印，用于店铺上架" },
    { iconKey: "IconPalette",   title: "设计素材", sub: "素材图片去水印，用于设计创作" },
    { iconKey: "IconMegaphone", title: "社媒运营", sub: "图片去水印，用于内容发布" },
    { iconKey: "IconBook",      title: "教育培训", sub: "课件图片去水印，用于教学资料" },
    { iconKey: "IconUsers",     title: "个人使用", sub: "日常图片去水印，纯净档分享" }
  ],
  advantageTitle: "选择渲纪元·空镜的优势",
  advantages: [
    { iconKey: "IconCpu",     title: "AI 智能技术", sub: "先进的 AI 算法，智能识别各类水印，效果更精准" },
    { iconKey: "IconBolt",    title: "高效稳定",   sub: "毫秒级响应，高并发处理更稳定" },
    { iconKey: "IconImage",   title: "高清无损",   sub: "去水印后画质清晰，细节完整保留" },
    { iconKey: "IconLock",    title: "安全可靠",   sub: "多重加密保障，数据安全有保障" },
    { iconKey: "IconCheck",   title: "简单易用",   sub: "简洁 API 接入，快速集成使用" },
    { iconKey: "IconHeadset", title: "专业服务",   sub: "7×24h 技术支持，专业团队服务" }
  ],
  footerTagline: "AI 赋能图片处理，让创作更简单"
};

const QIYING: ProductDef = {
  slug: "qiying",
  productName: "渲纪元·启影",
  shortName: "启影",
  badge: "图生视频专家",
  parentLabel: "产品介绍",
  domain: "图生视频",
  heroTitle: { __html: "AI 图生视频，<span class=\"text-grad-violet\">让想象动起来</span>" },
  heroSub: "将静态图片智能生成高质量视频，支持多种运动效果与镜头切换",
  heroDesc:
    "基于先进的 AI 视频生成技术，渲纪元·启影将静态图片转化为自然流畅的视频内容，支持多种运动效果、镜头运镜和转场特效，让创意动起来，故事更生动。",
  featurePills: [
    { iconKey: "IconVideo",   title: "多运动效果",  sub: "推拉摇移特效" },
    { iconKey: "IconCamera",  title: "智能镜头运镜", sub: "电影级运镜效果" },
    { iconKey: "IconImage",   title: "高清输出",   sub: "画质清晰稳定" },
    { iconKey: "IconClock",   title: "灵活时长",   sub: "5s-30s 可选" },
    { iconKey: "IconLayers",  title: "多格式导出",  sub: "MP4/GIF/WEBM" }
  ],
  showcase: {
    kind: "before-after",
    beforeImg: unsplash("qy-before-castle", 900, 700),
    afterImg: unsplash("qy-after-castle", 900, 700),
    beforeLabel: "静态图片",
    afterLabel: "生成视频"
  },
  pricingTitle: "图生视频资源包",
  pricingSub: "高性价比资源包，满足不同规模业务需求",
  tiers: [
    {
      name: "基础版", audience: "适合个人创作者和小型项目", iconKey: "IconUsers",
      amount: 200, qualifier: "起", totalUnits: "1000 次", unitPrice: "0.2 元/次",
      features: ["1000 次调用额度", "视频时长 5 秒以内", "720P 高清输出", "基础运动效果", "标准技术支持"],
      cta: "立即购买", ctaColor: "violet"
    },
    {
      name: "标准版", audience: "适合中小型团队和成长型业务", iconKey: "IconRocket",
      amount: 1000, qualifier: "起", totalUnits: "10000 次", unitPrice: "0.1 元/次",
      features: ["10000 次调用额度", "视频时长 10 秒以内", "1080P 高清输出", "多种运动效果", "智能镜头·运镜", "优先技术支持"],
      cta: "立即购买", ctaColor: "blue", featured: true
    },
    {
      name: "专业版", audience: "适合专业团队和高频使用场景", iconKey: "IconCrown",
      amount: 2000, qualifier: "起", totalUnits: "25000 次", unitPrice: "0.08 元/次",
      features: ["25000 次调用额度", "视频时长 30 秒以内", "1080P/4K 高清输出", "高级运动效果", "自定义运镜参数", "专属技术支持", "定制化解决方案"],
      cta: "立即购买", ctaColor: "orange"
    }
  ],
  usecases: [
    { iconKey: "IconMegaphone", title: "广告营销", sub: "产品展示视频制作，提升营销效果" },
    { iconKey: "IconBag",       title: "电商商品", sub: "商品动态展示，增强视觉效果" },
    { iconKey: "IconChat",      title: "内容创作", sub: "自媒体短视频，快速产出内容" },
    { iconKey: "IconLayers",    title: "设计展示", sub: "设计方案演示，更直观生动" },
    { iconKey: "IconBook",      title: "教育易用", sub: "教学可视化呈现，提升学习效果" },
    { iconKey: "IconPlay",      title: "影视预演", sub: "分镜头预演，降低拍摄成本" }
  ],
  advantageTitle: "选择渲纪元·启影的优势",
  advantages: [
    { iconKey: "IconSparkle", title: "AI 智能生成", sub: "先进 AI 模型，生成自然流畅的视频" },
    { iconKey: "IconVideo",   title: "多种运动效果", sub: "支持推拉摇移等多种运动效果" },
    { iconKey: "IconCamera",  title: "智能镜头运镜", sub: "电影级镜头运镜，效果更专业" },
    { iconKey: "IconImage",   title: "高清稳定",   sub: "高清输出，画面稳定流畅" },
    { iconKey: "IconCheck",   title: "简单易用",   sub: "简洁操作流程，快速生成视频" },
    { iconKey: "IconHeadset", title: "专业服务",   sub: "7×24h 技术支持，专业团队服务" }
  ],
  footerTagline: "AI 赋能视频创作，让想象动起来"
};

const YIJING: ProductDef = {
  slug: "yijing",
  productName: "渲纪元·译镜",
  shortName: "译镜",
  badge: "图片文字翻译专家",
  parentLabel: "产品介绍",
  domain: "图片文字翻译",
  heroTitle: { __html: "像镜子一样<span class=\"text-grad-violet\">映射转换语言</span>" },
  heroSub: "AI 驱动的图片文字翻译工具，精准识别、自然转换",
  heroDesc:
    "支持全球 100+ 种语言识别与翻译，保持原版排版、样式与设计不变，像镜子一样映射转换语言，让跨语言沟通更简单高效。",
  featurePills: [
    { iconKey: "IconTarget",    title: "高精度识别", sub: "复杂场景也精准" },
    { iconKey: "IconLanguages", title: "多语言互译", sub: "100+ 语言支持" },
    { iconKey: "IconLayers",    title: "版式保留",   sub: "原样式不变" },
    { iconKey: "IconCompare",   title: "镜像映射",   sub: "镜像式语言转换" }
  ],
  showcase: {
    kind: "before-after",
    beforeImg: unsplash("yj-before-shop", 900, 700),
    afterImg: unsplash("yj-after-shop", 900, 700),
    beforeLabel: "翻译前",
    afterLabel: "翻译后"
  },
  rail: [
    { iconKey: "IconImage",     title: "图片文字识别", sub: "精准识别图片文字" },
    { iconKey: "IconLanguages", title: "多语言翻译",   sub: "100+ 语言支持" },
    { iconKey: "IconCompare",   title: "版式映射转换", sub: "保持原版排版样式" },
    { iconKey: "IconBook",      title: "专业术语化",   sub: "行业术语更精准" },
    { iconKey: "IconLayers",    title: "批量处理",     sub: "提升工作效率" }
  ],
  pricingTitle: "图片文字翻译资源包",
  pricingSub: "高性价比资源包，满足不同规模业务需求",
  tiers: [
    {
      name: "基础版", audience: "适合个人开发者和小型项目", iconKey: "IconUsers",
      amount: 100, qualifier: "起", totalUnits: "10000 张", unitPrice: "0.1 元/张",
      features: ["10000 次调用额度", "支持 100+ 种语言", "标准识别和翻译", "基础版式保留", "标准技术支持"],
      cta: "立即购买", ctaColor: "violet"
    },
    {
      name: "标准版", audience: "适合中小型团队和成长型业务", iconKey: "IconRocket",
      amount: 1000, qualifier: "起", totalUnits: "11000 张", unitPrice: "0.09 元/张",
      features: ["11000 次调用额度", "支持 100+ 种语言", "高精度识别与翻译", "智能版式映射", "优先技术支持", "批量处理加速"],
      cta: "立即购买", ctaColor: "blue", featured: true
    },
    {
      name: "专业版", audience: "适合企业和高频使用场景", iconKey: "IconCrown",
      amount: 5000, qualifier: "起", totalUnits: "62500 张", unitPrice: "0.08 元/张",
      features: ["62500 次调用额度", "支持 100+ 种语言", "专业术语化", "高级版式支持", "定制化解决方案", "专属技术支持"],
      cta: "立即购买", ctaColor: "orange"
    }
  ],
  usecases: [
    { iconKey: "IconBag",       title: "跨境电商", sub: "商品图翻译，多语言上架" },
    { iconKey: "IconMegaphone", title: "海外营销", sub: "海报/广告翻译，本地化推广" },
    { iconKey: "IconBook",      title: "文档翻译", sub: "合同/资料翻译，跨语言沟通" },
    { iconKey: "IconGlobe",     title: "出海应用", sub: "界面文字翻译，多语言适配" },
    { iconKey: "IconChat",      title: "教育学习", sub: "资料/讲义翻译，语言学习辅助" },
    { iconKey: "IconPlane",     title: "旅行出行", sub: "路牌/菜单翻译，无障碍沟通" }
  ],
  advantageTitle: "选择渲纪元·译镜的优势",
  advantages: [
    { iconKey: "IconSparkle",   title: "AI 智能识别", sub: "先进 OCR 技术，高精度识别图文" },
    { iconKey: "IconLanguages", title: "自然翻译",    sub: "AI 模型驱动，翻译自然流畅" },
    { iconKey: "IconLayers",    title: "版式保留",    sub: "智能版式映射，保持原版排版样式" },
    { iconKey: "IconGlobe",     title: "多语言支持",  sub: "100+ 语言全球需求覆盖" },
    { iconKey: "IconBolt",      title: "高效稳定",    sub: "API 接入简单，高并发更稳定" },
    { iconKey: "IconCheck",     title: "简单易用",    sub: "API 接入简单，快速集成使用" }
  ],
  footerTagline: "AI 赋能图片处理，让创作更简单"
};

// "电商洗图" (image cleanup) — used only on home page as a featured pack
const XITU: ProductDef = {
  slug: "xitu",
  productName: "渲纪元·洗图",
  shortName: "洗图",
  badge: "电商洗图专家",
  parentLabel: "产品介绍",
  domain: "电商洗图",
  heroTitle: { __html: "AI 洗图，<span class=\"text-grad-violet\">原创度提升新维度</span>" },
  heroSub: "智能改图重构，去重防版权，让搬运图焕然一新",
  heroDesc:
    "基于 AI 图像重构技术，对电商图片进行智能洗图处理，规避平台查重与版权风险，同时保留商品核心特征。",
  featurePills: [
    { iconKey: "IconSparkle", title: "智能改图", sub: "AI 重构画面" },
    { iconKey: "IconShield",  title: "去重防权", sub: "规避平台查重" },
    { iconKey: "IconBolt",    title: "批量处理", sub: "高效完成" },
    { iconKey: "IconImage",   title: "无损画质", sub: "保留商品细节" }
  ],
  showcase: {
    kind: "before-after",
    beforeImg: unsplash("xt-before-bag", 900, 700),
    afterImg: unsplash("xt-after-bag", 900, 700),
    beforeLabel: "原图",
    afterLabel: "洗图后"
  },
  pricingTitle: "电商洗图资源包",
  pricingSub: "高性价比资源包，满足不同规模业务需求",
  tiers: [
    {
      name: "基础版", audience: "适合个人开发者和小型项目", iconKey: "IconUsers",
      amount: 100, qualifier: "起", totalUnits: "10000 次", unitPrice: "0.1 元/张",
      features: ["10000 次调用额度", "有效期 12 个月", "批量处理", "高画质输出"],
      cta: "立即购买", ctaColor: "violet"
    },
    {
      name: "标准版", audience: "适合中小型团队和成长型业务", iconKey: "IconRocket",
      amount: 1000, qualifier: "起", totalUnits: "11000 次", unitPrice: "0.09 元/张",
      features: ["11000 次调用额度", "高级洗图模式", "优先技术支持", "批量处理加速"],
      cta: "立即购买", ctaColor: "blue", featured: true
    },
    {
      name: "专业版", audience: "适合电商企业和高频使用场景", iconKey: "IconCrown",
      amount: 5000, qualifier: "起", totalUnits: "62500 次", unitPrice: "0.08 元/张",
      features: ["62500 次调用额度", "全部洗图功能", "专属技术支持", "定制化解决方案"],
      cta: "立即购买", ctaColor: "orange"
    }
  ],
  usecases: [],
  advantageTitle: "选择渲纪元·洗图的优势",
  advantages: [],
  footerTagline: "AI 赋能图片处理，让创作更简单"
};

export const PRODUCTS: Record<ProductSlug, ProductDef> = {
  jingxiang: JINGXIANG,
  jingxuan: JINGXUAN,
  kongjing: KONGJING,
  qiying: QIYING,
  yijing: YIJING,
  xitu: XITU
};

// Home page featured pack tiles (the 6-card grid at the bottom of home)
export const HOME_FEATURED: {
  slug: ProductSlug;
  category: TierColor;
  label: string;            // 电商洗图 资源包
  kind: string;             // 图片处理类
  amount: number;
  qualifier: string;
  totalUnits: string;
  unitPrice: string;
  features: string[];
  imageSeed: string;
  iconKey: string;
}[] = [
  {
    slug: "xitu", category: "violet", label: "电商洗图 资源包", kind: "图片处理类",
    amount: 100, qualifier: "起", totalUnits: "10000 次", unitPrice: "0.1 元/张",
    features: ["10000 次调用额度", "有效期 12 个月", "批量处理", "高画质输出"],
    imageSeed: "home-xitu", iconKey: "IconImage"
  },
  {
    slug: "kongjing", category: "blue", label: "图片去水印 资源包", kind: "图片处理类",
    amount: 100, qualifier: "起", totalUnits: "10000 张", unitPrice: "0.1 元/张",
    features: ["10000 次调用额度", "有效期 12 个月", "支持图片去水印", "基础技术支持"],
    imageSeed: "home-kongjing", iconKey: "IconWatermark"
  },
  {
    slug: "qiying", category: "orange", label: "视频去水印 资源包", kind: "视频处理类",
    amount: 200, qualifier: "起", totalUnits: "1000 分钟", unitPrice: "0.2 元/分钟",
    features: ["1000 分钟调用额度", "有效期 12 个月", "支持多种格式", "高清输出"],
    imageSeed: "home-vidwm", iconKey: "IconVideo"
  },
  {
    slug: "qiying", category: "teal", label: "图生视频 资源包", kind: "视频处理类",
    amount: 300, qualifier: "起", totalUnits: "1000 次", unitPrice: "0.3 元/次",
    features: ["1000 次调用额度", "有效期 12 个月", "多种动效", "高清输出"],
    imageSeed: "home-i2v", iconKey: "IconPlay"
  },
  {
    slug: "jingxiang", category: "rose", label: "图片精修 资源包", kind: "图片处理类",
    amount: 100, qualifier: "起", totalUnits: "10000 张", unitPrice: "0.1 元/张",
    features: ["10000 次调用额度", "有效期 12 个月", "人像美颜", "画质修复"],
    imageSeed: "home-jingxiang", iconKey: "IconSparkle"
  },
  {
    slug: "jingxuan", category: "violet", label: "AI 电商详情 资源包", kind: "图片处理类",
    amount: 200, qualifier: "起", totalUnits: "1000 次", unitPrice: "0.2 元/次",
    features: ["1000 次调用额度", "有效期 12 个月", "智能排版", "文案生成"],
    imageSeed: "home-detail", iconKey: "IconLayers"
  }
];

// Home page resource-pack categories
export const HOME_CATEGORIES: {
  groupTitle: string;
  cards: {
    slug: ProductSlug;
    iconKey: string;
    title: string;
    desc: string;
    img: string;
    cta: string;
    wide?: boolean;
  }[];
}[] = [
  {
    groupTitle: "图片处理类",
    cards: [
      {
        slug: "xitu",
        iconKey: "IconImage", title: "电商洗图",
        desc: "智能改图、去重防权，一键去水印纸盒、电商图变换图",
        img: unsplash("home-cat-xitu", 720, 480), cta: "查看详情"
      },
      {
        slug: "kongjing",
        iconKey: "IconWatermark", title: "图片去水印",
        desc: "智能识别水印区域，一键去除水印、图层无痕",
        img: unsplash("home-cat-kongjing", 720, 480), cta: "查看详情"
      },
      {
        slug: "jingxiang",
        iconKey: "IconSparkle", title: "图片精修",
        desc: "AI 智能精修图片，提升商品质感，效果立竿见影",
        img: unsplash("home-cat-jingxiang", 720, 480), cta: "查看详情"
      },
      {
        slug: "jingxuan",
        iconKey: "IconLayers", title: "AI 电商详情",
        desc: "AI 自动生成电商详情页，内置排版优化，节省设计成本",
        img: unsplash("home-cat-jingxuan", 720, 480), cta: "查看详情"
      }
    ]
  },
  {
    groupTitle: "视频处理类",
    cards: [
      {
        slug: "qiying",
        iconKey: "IconVideo", title: "视频去水印",
        desc: "智能识别水印、轻松去除、支持多种格式",
        img: unsplash("home-cat-vidwm", 720, 270), cta: "查看详情", wide: true
      },
      {
        slug: "qiying",
        iconKey: "IconPlay", title: "图生视频",
        desc: "将图片一键生成高清动态视频，支持多种效果",
        img: unsplash("home-cat-i2v", 720, 270), cta: "查看详情", wide: true
      }
    ]
  }
];

// Home page carousel — 6 phone-shaped product showcases
export const HOME_CAROUSEL: { tag: string; seed: string }[] = [
  { tag: "图片精修",   seed: "carousel-jingxiang" },
  { tag: "AI 电商详情", seed: "carousel-jingxuan" },
  { tag: "图片去水印", seed: "carousel-kongjing" },
  { tag: "视频去水印", seed: "carousel-vidwm" },
  { tag: "图生视频",   seed: "carousel-i2v" },
  { tag: "电商洗图",   seed: "carousel-xitu" }
];
