import React from 'react';
import { Routes, Route, Navigate, useParams } from 'react-router-dom';
import Home from '../pages/Home';
import Products from '../pages/Products';
import ProductDetail from '../pages/ProductDetail';
import NewsList from '../pages/NewsList';
import NewsDetail from '../pages/NewsDetail';
import BrandIntro from '../pages/BrandIntro';
import Ingredients from '../pages/Ingredients';
import TraceabilityFactory from '../pages/TraceabilityFactory';
import Museum from '../pages/Museum';
import Career from '../pages/Career';
import Traceability from '../pages/Traceability';
import TraceabilityBase from '../pages/TraceabilityBase';
import TraceabilityCertifications from '../pages/TraceabilityCertifications';
import LanmengBaseDetail from '../pages/LanmengBaseDetail';

export interface RouteConfig {
  path: string;
  name: string;
}

// 完整路由对照表 (按要求定义)
export const routesTable: RouteConfig[] = [
  { path: '/', name: '首页' },
  { path: '/products', name: '产品中心' },
  { path: '/brand', name: '品牌动态' },
  { path: '/brand/welfare', name: '社会公益' },
  { path: '/brand/trace', name: '溯源活动' },
  { path: '/brand/reviews', name: '口碑见证' },
  { path: '/about/intro', name: '品牌简介' },
  { path: '/about/material', name: '全球原料' },
  { path: '/about/factory', name: '资质认证' },
  { path: '/about/museum', name: '品牌博物馆' },
  { path: '/about/career', name: '职业发展' },
];

interface AppRoutesProps {
  onNavigate: (page: string, anchor?: string) => void;
  onSelectProduct: (productId: string) => void;
  onSelectArticle: (articleId: 'charity' | 'traceability' | 'awards' | 'reviews') => void;
  anchor: string;
}

function ProductDetailRouteWrapper({
  onNavigate,
  onSelectProduct
}: {
  onNavigate: (page: string) => void;
  onSelectProduct: (productId: string) => void;
}) {
  const { id } = useParams<{ id: string }>();
  return (
    <ProductDetail
      productId={id || 'dendrobium'}
      onSelectProduct={onSelectProduct}
      onNavigate={onNavigate}
    />
  );
}

export default function AppRoutes({
  onNavigate,
  onSelectProduct,
  onSelectArticle,
  anchor
}: AppRoutesProps) {
  return (
    <Routes>
      {/* 1. 首页 → / */}
      <Route path="/" element={<Home onNavigate={onNavigate} anchor={anchor} />} />

      {/* 2. 产品中心 → /products 及产品详情 */}
      <Route path="/products" element={<Products onNavigate={onNavigate} onSelectProduct={onSelectProduct} />} />
      <Route path="/products/:id" element={<ProductDetailRouteWrapper onNavigate={onNavigate} onSelectProduct={onSelectProduct} />} />

      {/* 3. 品牌动态 → /brand (直接进入溯源活动二级界面) */}
      <Route path="/brand" element={<NewsDetail articleId="traceability" onNavigate={onNavigate} onSelectArticle={onSelectArticle} />} />

      {/* 4. 品牌动态二级界面 */}
      <Route path="/brand/news" element={<Navigate to="/brand/welfare" replace />} />
      <Route path="/brand/welfare" element={<NewsDetail articleId="charity" onNavigate={onNavigate} onSelectArticle={onSelectArticle} />} />
      <Route path="/brand/trace" element={<NewsDetail articleId="traceability" onNavigate={onNavigate} onSelectArticle={onSelectArticle} />} />
      <Route path="/brand/lanmeng" element={<LanmengBaseDetail onNavigate={onNavigate} onSelectArticle={onSelectArticle} />} />
      <Route path="/brand/reviews" element={<NewsDetail articleId="reviews" onNavigate={onNavigate} onSelectArticle={onSelectArticle} />} />

      {/* 5. 关于云岚下拉菜单子项 */}
      <Route path="/about/intro" element={<BrandIntro onNavigate={onNavigate} anchor={anchor} />} />
      <Route path="/about/material" element={<Ingredients onNavigate={onNavigate} anchor={anchor} />} />
      <Route path="/about/factory" element={<TraceabilityFactory onNavigate={onNavigate} />} />
      <Route path="/about/museum" element={<Museum onNavigate={onNavigate} />} />
      <Route path="/about/career" element={<Career onNavigate={onNavigate} anchor={anchor} />} />

      {/* 其它溯源支持页面 */}
      <Route path="/traceability" element={<Traceability onNavigate={onNavigate} />} />
      <Route path="/traceability/base" element={<TraceabilityBase onNavigate={onNavigate} />} />
      <Route path="/traceability/certifications" element={<TraceabilityCertifications onNavigate={onNavigate} />} />

      {/* 404/未知路径重定向到首页 */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
