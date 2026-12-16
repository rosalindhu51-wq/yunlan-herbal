export interface Product {
  id: string;
  name: string;
  englishName?: string;
  subtitle: string;
  price: number;
  originalPrice?: number;
  specs: string;
  ingredients: string;
  info: string;
  suitablePeople: string;
  unsuitablePeople: string;
  standard: string;
  usage: string;
  scenes: string[];
  image: string;
}

export interface NewsArticle {
  id: 'charity' | 'traceability' | 'awards' | 'reviews';
  title: string;
  tag: string;
  subtitle: string;
  bannerImage: string;
  mobileBannerImage?: string;
  summary: string;
  content: string;
}

export type PageId = 'home' | 'products' | 'detail' | 'news-list' | 'news-detail' | 'brand-intro' | 'ingredients' | 'traceability' | 'museum' | 'career' | 'traceability-base' | 'traceability-factory' | 'traceability-certifications' | 'lanmeng-base' | 'brand-trace';

export interface Review {
  id: number;
  user: string;
  avatarLetter: string;
  avatarUrl?: string;
  tag: string;
  rating: number;
  date: string;
  text: string;
  productUsed: string;
  verified: boolean;
}
