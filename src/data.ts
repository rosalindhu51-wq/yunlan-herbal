import { Product, NewsArticle, Review } from './types';

export const productsData: Product[] = [
  {
    id: 'dendrobium',
    name: '青溪石斛精粹原浆',
    englishName: 'Botanical Dendrobium Essence',
    subtitle: '清宁抚润 · 东方本草概念系列',
    price: 398,
    specs: '100mL（10mL×10 支）',
    ingredients: '生态石斛鲜条萃取液、纯化水。概念配方演示，不添加蔗糖、香精与防腐剂。',
    info: '采用低温物理萃取工艺与微细均质技术，保留清润质感与本草风味，适合日常轻养概念展示。',
    suitablePeople: '长期伏案办公者、日常作息不规律、注重温和草本生活调理的成年人群。',
    unsuitablePeople: '特殊体质、孕期及婴幼儿人群建议咨询专业人士后参考食用。',
    standard: 'YL-STD-001（模板示例标准）',
    usage: '每日 1-2 次，即开即饮，饮前轻摇风味更佳，亦可温水调和饮用。',
    scenes: ['深夜办公', '商旅出行', '四季润养', '日常轻养'],
    image: './images/product-elixir.webp'
  },
  {
    id: 'ganoderma',
    name: '云岚臻萃破壁本草粉',
    englishName: 'Yunlan Refined Herbal Powder',
    subtitle: '云岚生态赤芝 · 概念破壁工艺',
    price: 399,
    specs: '25g（1g×25 袋/罐）',
    ingredients: '生态段木灵芝粉体（模板概念展示）。',
    info: '源自云岚高山生态示范产区理念，采用低温物理精细研磨，粉质细腻易溶，呈现东方静谧调养美学。',
    suitablePeople: '高压职场人群、日常易疲倦者及注重节律作息的现代都市人群。',
    unsuitablePeople: '对菌类成分敏感者及少年儿童不建议食用。',
    standard: 'YL-STD-002（模板示例标准）',
    usage: '每日 1-2 次，每次 1 袋，以约 50℃-60℃ 温开水冲调饮用，餐后半小时饮用口感温和。',
    scenes: ['节律调养', '睡前舒缓', '礼赠心意', '办公常备'],
    image: './images/product-spore.webp'
  },
  {
    id: 'ginseng-paste',
    name: '清岚双参草本膏',
    englishName: 'Herbal Ginseng Botanical Paste',
    subtitle: '东方古法慢熬 · 概念膏方展示',
    price: 399,
    specs: '100g/罐',
    ingredients: '参类提取物、红枣、枸杞、草本浓缩液及蜂蜜（模板概念示例）。',
    info: '结合低温浓缩与东方膏方慢熬理念，质地温润醇厚，用于展示品牌高定礼盒品类扩展能力。',
    suitablePeople: '日常易感疲倦、偏爱温润内调生活方式的现代人群。',
    unsuitablePeople: '孕期、哺乳期及特殊忌口人群不宜食用。',
    standard: 'YL-STD-003（模板示例标准）',
    usage: '每日 1-2 次，每次取约 10g 以温开水调匀饮用。',
    scenes: ['四季温润', '居家调养', '轻奢礼盒', '节气养生'],
    image: './images/product-spore.webp'
  }
];

export const newsArticles: NewsArticle[] = [
  {
    id: 'awards',
    tag: '品牌动态',
    title: '品牌动态',
    subtitle: '东方美学与健康日常的温柔对话',
    bannerImage: './images/brand-craft.webp',
    mobileBannerImage: './images/brand-craft.webp',
    summary: '云岚本草受邀参与东方生活美学概念展，将山野草木智慧融入现代极简设计语境。',
    content: '当现代生活美学遇上东方本草智慧，一场关于“由内而外”的对话就此展开。云岚本草概念视觉系列旨在打破传统滋补品厚重陈旧的视觉印象，以墨绿、晨雾与温润木石为基底，让草木关怀自然融入当代日常。'
  },
  {
    id: 'charity',
    tag: '社会公益',
    title: '社会公益',
    subtitle: '善行滋养，社区温度（演示板块）',
    bannerImage: './images/brand-origin.webp',
    mobileBannerImage: './images/brand-origin.webp',
    summary: '定期开展“社区暖阳”长者关怀体验日，用温柔的科普与陪伴传递东方健康生活理念。',
    content: '大健康设计的终点，从来不只是产品陈列，而是对人的关怀。本模板通过“社会公益”板块示范品牌社会责任叙事结构：以图文轮播与照片墙呈现社区健康科普、长者陪伴与绿色生态共建实践。'
  },
  {
    id: 'traceability',
    tag: '溯源活动',
    title: '溯源活动',
    subtitle: '眼见为实，山野源头之旅（演示板块）',
    bannerImage: './images/hero-mountain.webp',
    mobileBannerImage: './images/hero-mountain.webp',
    summary: '深入云岚高山生态产区，全程实景展现林下生态种植环境与采收节律。',
    content: '溯源不只是口号，而是品牌对产品力与透明度的长期承诺。在云岚山谷概念设定中，我们通过“环境实拍—现场体验—行程动线”三段式结构，完整示范生态产地如何转化为可感知的视觉信任。'
  },
  {
    id: 'reviews',
    tag: '口碑见证',
    title: '口碑见证',
    subtitle: '真实陪伴，点滴反馈为证（演示板块）',
    bannerImage: './images/brand-museum.webp',
    mobileBannerImage: './images/brand-museum.webp',
    summary: '汇集模拟用户日常饮用与送礼反馈卡片，展示多栏响应式评价网格排版效果。',
    content: '别只听品牌讲述，看看日常饮用体验中的真实细节反馈。'
  }
];

export const reviewsData: Review[] = [
  {
    id: 1,
    user: '陈*汐',
    avatarLetter: '陈',
    avatarUrl: '',
    tag: '概念示例',
    rating: 5,
    date: '',
    text: '独立小袋设计很方便，放在办公包里不占地方，温水冲泡后有淡淡的草本清香，已经成为每天下午的固定习惯。',
    productUsed: '',
    verified: true
  },
  {
    id: 2,
    user: '林*远',
    avatarLetter: '林',
    avatarUrl: '',
    tag: '概念示例',
    rating: 5,
    date: '',
    text: '很喜欢这种克制又高级的包装质感，没有花哨的营销词，送给家里长辈时他们一眼就觉得很稳重体面。',
    productUsed: '',
    verified: true
  },
  {
    id: 3,
    user: '苏*言',
    avatarLetter: '苏',
    avatarUrl: '',
    tag: '概念示例',
    rating: 5,
    date: '',
    text: '经常熬夜赶方案，晚上喝一支温润的原浆感觉喉咙舒服很多，口感微甘不腻，比甜饮料健康多了。',
    productUsed: '',
    verified: true
  },
  {
    id: 4,
    user: '周*然',
    avatarLetter: '周',
    avatarUrl: '',
    tag: '概念示例',
    rating: 5,
    date: '',
    text: '粉质非常细腻，温水搅拌一下就化开了，没有粗糙颗粒感，出差带几包在高铁上也能喝。',
    productUsed: '',
    verified: true
  },
  {
    id: 5,
    user: '许*宁',
    avatarLetter: '许',
    avatarUrl: '',
    tag: '概念示例',
    rating: 5,
    date: '',
    text: '第二次回购了，最看重配料干净简单，家里人和自己都能安心坚持喝一段时间。',
    productUsed: '',
    verified: true
  },
  {
    id: 6,
    user: '顾*安',
    avatarLetter: '顾',
    avatarUrl: '',
    tag: '概念示例',
    rating: 5,
    date: '',
    text: '晚上睡前一小时喝一点温和的草本饮品，整个人的节奏也慢慢静下来，体验很舒服。',
    productUsed: '',
    verified: true
  }
];
