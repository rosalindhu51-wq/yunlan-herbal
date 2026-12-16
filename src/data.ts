import { Product, NewsArticle, Review } from './types';

export const productsData: Product[] = [
  {
    id: 'dendrobium',
    name: '青溪石斛精粹原液',
    englishName: 'Botanical Dendrobium Essence',
    subtitle: '清宁抚润 · 滴萃本草精华',
    price: 398,
    specs: '50mL / 瓶（滴管精粹原液）',
    ingredients: '生态石斛鲜条萃取液、纯化水。配方纯净，不添加蔗糖、香精与防腐剂。',
    info: '采用低温物理萃取工艺与微细均质技术，保留草本清润质感与自然风味。',
    suitablePeople: '经常熬夜办公、长期用嗓或注重日常轻养的成年人群。',
    unsuitablePeople: '孕妇、哺乳期妇女及婴幼儿人群不推荐食用。',
    standard: 'YL-STD-001',
    usage: '每日 1-2 次，每次取适量直接含服或以温开水调饮。',
    scenes: ['深夜办公', '商旅出行', '四季润养', '日常轻养'],
    image: './images/product-elixir.webp'
  },
  {
    id: 'ganoderma',
    name: '云岚臻萃破壁本草粉',
    englishName: 'Yunlan Refined Herbal Powder',
    subtitle: '高山赤芝 · 低温物理破壁',
    price: 399,
    specs: '25g（1g×25 袋/罐）',
    ingredients: '100% 生态段木赤芝粉体原料。',
    info: '源自高海拔生态产区，低温精细研磨，粉质细腻易溶，呈现温润调养体验。',
    suitablePeople: '高压职场人群、日常易疲倦者及注重规律作息人群。',
    unsuitablePeople: '菌类过敏者慎用；少年儿童及孕期人群不建议食用。',
    standard: 'YL-STD-002',
    usage: '每日 1-2 次，每次 1 袋，以约 50℃-60℃ 温开水冲服。',
    scenes: ['节律调养', '睡前舒缓', '礼赠心意', '办公常备'],
    image: './images/product-spore.webp'
  },
  {
    id: 'ginseng-paste',
    name: '清岚双参草本膏',
    englishName: 'Herbal Ginseng Botanical Paste',
    subtitle: '古法慢熬 · 温润膏方',
    price: 399,
    specs: '100g / 罐',
    ingredients: '参类提取物、红枣、枸杞及天然草本浓缩液。',
    info: '低温真空浓缩，膏体细腻温润，适合四季温和内调。',
    suitablePeople: '日常易感疲倦、偏爱温润滋养方式的人群。',
    unsuitablePeople: '孕期、哺乳期及特殊忌口人群不宜食用。',
    standard: 'YL-STD-003',
    usage: '每日 1-2 次，每次取约 10g 以温开水调匀饮用。',
    scenes: ['四季温润', '居家调养', '礼盒馈赠', '节气养生'],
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
    summary: '云岚本草持续探索将山野草木智慧融入当代极简生活美学。',
    content: '当现代生活美学遇上东方本草智慧，一场关于“由内而外”的对话就此展开。以墨绿、晨雾与温润木石为基底，让草木关怀自然融入当代日常。'
  },
  {
    id: 'charity',
    tag: '社会公益',
    title: '社会公益',
    subtitle: '善行滋养，社区温度',
    bannerImage: './images/brand-origin.webp',
    mobileBannerImage: './images/brand-origin.webp',
    summary: '定期走进邻里社区开展暖阳陪伴日，以柔和的草本科普与温情交流守护长者日常。',
    content: '大健康事业的终点，是对人的关怀。定期组织志愿者走进社区开展健康科普与陪伴活动，将山野间的自然温情送达每一位长者身边。'
  },
  {
    id: 'traceability',
    tag: '溯源活动',
    title: '溯源活动',
    subtitle: '眼见为实，山野源头之旅',
    bannerImage: './images/hero-mountain.webp',
    mobileBannerImage: './images/hero-mountain.webp',
    summary: '深入云岚高山生态产区，以真实镜头记录林下生长环境与时令采收节律。',
    content: '溯源不只是口号，而是对原料本真与生产透明度的长期坚守。'
  },
  {
    id: 'reviews',
    tag: '口碑见证',
    title: '口碑见证',
    subtitle: '长期陪伴，点滴反馈为证',
    bannerImage: './images/brand-museum.webp',
    mobileBannerImage: './images/brand-museum.webp',
    summary: '来自真实日常饮用与礼赠体验的温和口碑记录。',
    content: '长久的好口碑，藏在每一天坚持饮用的细微感受里。'
  }
];

export const reviewsData: Review[] = [
  {
    id: 1,
    user: '陈*汐',
    avatarLetter: '陈',
    avatarUrl: '',
    tag: '',
    rating: 5,
    date: '',
    text: '独立分装很方便，放在通勤包里不占地方，温水冲泡后有淡淡的草本清香，已经成为每天下午的固定习惯。',
    productUsed: '',
    verified: true
  },
  {
    id: 2,
    user: '林*远',
    avatarLetter: '林',
    avatarUrl: '',
    tag: '',
    rating: 5,
    date: '',
    text: '很喜欢这种克制又高级的质感，没有过度包装，送给家里长辈时他们一眼就觉得稳重体面。',
    productUsed: '',
    verified: true
  },
  {
    id: 3,
    user: '苏*言',
    avatarLetter: '苏',
    avatarUrl: '',
    tag: '',
    rating: 5,
    date: '',
    text: '经常熬夜加班，晚上滴几管原液兑温水喝，喉咙润润的，清淡微甘不甜腻，比喝咖啡温和得多。',
    productUsed: '',
    verified: true
  },
  {
    id: 4,
    user: '周*然',
    avatarLetter: '周',
    avatarUrl: '',
    tag: '',
    rating: 5,
    date: '',
    text: '粉质非常细腻，温水搅拌很快就能化开，没有粗糙颗粒感，出差带着也很省心。',
    productUsed: '',
    verified: true
  },
  {
    id: 5,
    user: '许*宁',
    avatarLetter: '许',
    avatarUrl: '',
    tag: '',
    rating: 5,
    date: '',
    text: '第二次回购了，最看重配料表干净简单，家人和自己都能安心坚持喝。',
    productUsed: '',
    verified: true
  },
  {
    id: 6,
    user: '顾*安',
    avatarLetter: '顾',
    avatarUrl: '',
    tag: '',
    rating: 5,
    date: '',
    text: '睡前一小时泡上一杯温和的草本饮，整个人也跟着慢下来，整体体验很舒服。',
    productUsed: '',
    verified: true
  }
];
