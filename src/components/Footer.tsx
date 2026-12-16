import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { PageId } from '../types';
import { Phone } from 'lucide-react';

interface FooterProps {
  onNavigate?: (page: PageId, anchor?: string) => void;
  onSelectProduct?: (productId: string) => void;
  onSelectArticle?: (articleId: 'charity' | 'traceability' | 'reviews') => void;
}

export default function Footer({ onNavigate, onSelectProduct, onSelectArticle }: FooterProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const currentYear = new Date().getFullYear();

  const newsPathMap: Record<string, string> = {
    awards: '/brand/welfare',
    charity: '/brand/welfare',
    traceability: '/brand/trace',
    lanmeng: '/brand/lanmeng',
    reviews: '/brand/reviews',
  };

  const aboutPathMap: Record<string, string> = {
    'brand-intro': '/about/intro',
    'ingredients': '/about/material',
    'traceability-factory': '/about/factory',
    'museum': '/about/museum',
    'career': '/about/career',
  };

  const linkClass = (path: string) =>
    `hover:text-[#FFD700] transition-colors duration-200 cursor-pointer py-1 inline-block ${
      location.pathname === path ? 'text-[#FFD700] font-semibold' : 'text-white/80'
    }`;

  return (
    <footer id="main-footer" className="bg-[#3c8639] text-white pt-6 md:pt-16 pb-5 md:pb-8 border-t border-[#FFD700]/20 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Mobile Footer Layout */}
        <div className="md:hidden flex flex-col space-y-3 py-1 pb-3 border-b border-white/10 text-center">
          <div className="flex justify-center pt-0.5">
            <div
              className="cursor-pointer group"
              onClick={() => {
                navigate('/');
                if (onNavigate) onNavigate('home');
              }}
            >
              <img src="./images/logo.svg" alt="云岚本草" className="h-8 w-auto object-contain mx-auto" />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 px-1 text-center">
            <div className="space-y-1">
              <h4 className="text-[#FFD700] font-semibold text-[15px] tracking-wider font-serif">臻品系列</h4>
              <ul className="space-y-0.5 text-[13px]">
                {[
                  { name: '石斛精粹原液', id: 'dendrobium' },
                  { name: '臻萃破壁粉', id: 'ganoderma' }
                ].map((prod) => (
                  <li key={prod.name}>
                    <button
                      onClick={() => {
                        navigate(`/products/${prod.id}`);
                        if (onSelectProduct) onSelectProduct(prod.id);
                      }}
                      className={`${linkClass(`/products/${prod.id}`)} min-h-[36px]`}
                    >
                      {prod.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-1">
              <h4 className="text-[#FFD700] font-semibold text-[15px] tracking-wider font-serif">品牌动态</h4>
              <ul className="space-y-0.5 text-[13px]">
                {[
                  { name: '社会公益', id: 'charity' },
                  { name: '溯源活动', id: 'traceability' },
                  { name: '口碑见证', id: 'reviews' }
                ].map((news) => {
                  const path = newsPathMap[news.id] || '/brand/trace';
                  return (
                    <li key={news.name}>
                      <button
                        onClick={() => {
                          navigate(path);
                          if (onSelectArticle) onSelectArticle(news.id as any);
                        }}
                        className={`${linkClass(path)} min-h-[36px]`}
                      >
                        {news.name}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="space-y-1">
              <h4 className="text-[#FFD700] font-semibold text-[15px] tracking-wider font-serif">关于云岚</h4>
              <ul className="space-y-0.5 text-[13px]">
                {[
                  { name: '品牌简介', page: 'brand-intro' },
                  { name: '全球原料', page: 'ingredients' },
                  { name: '资质认证', page: 'traceability-factory' },
                  { name: '品牌博物馆', page: 'museum' },
                  { name: '职业发展', page: 'career' }
                ].map((item) => {
                  const path = aboutPathMap[item.page] || '/about/intro';
                  return (
                    <li key={item.name}>
                      <button
                        onClick={() => {
                          navigate(path);
                          if (onNavigate) onNavigate(item.page as any);
                        }}
                        className={`${linkClass(path)} min-h-[36px]`}
                      >
                        {item.name}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <div className="pt-2 border-t border-white/10">
            <div className="flex items-center justify-center space-x-1.5 text-[#FFD700]">
              <Phone className="w-3.5 h-3.5" />
              <span className="text-sm font-bold font-mono tracking-wider">400-800-0000</span>
            </div>
          </div>
        </div>

        {/* Desktop Footer Layout */}
        <div className="hidden md:grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 pb-12 border-b border-white/10 items-start text-left">
          <div className="space-y-4">
            <div
              className="flex items-center space-x-3 cursor-pointer group"
              onClick={() => {
                navigate('/');
                if (onNavigate) onNavigate('home');
              }}
            >
              <img
                src="./images/logo.svg"
                alt="云岚本草"
                className="h-14 md:h-16 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-[#FFD700] font-semibold text-[18px] tracking-wider font-serif">臻品系列</h4>
            <ul className="space-y-1.5 text-[16px]">
              {[
                { name: '青溪石斛精粹原液', id: 'dendrobium' },
                { name: '云岚臻萃破壁粉', id: 'ganoderma' }
              ].map((prod) => (
                <li key={prod.name}>
                  <button
                    onClick={() => {
                      navigate(`/products/${prod.id}`);
                      if (onSelectProduct) onSelectProduct(prod.id);
                    }}
                    className={`${linkClass(`/products/${prod.id}`)} text-left`}
                  >
                    {prod.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-[#FFD700] font-semibold text-[18px] tracking-wider font-serif">品牌动态</h4>
            <ul className="space-y-1.5 text-[16px]">
              {[
                { name: '社会公益', id: 'charity' },
                { name: '溯源活动', id: 'traceability' },
                { name: '口碑见证', id: 'reviews' }
              ].map((news) => {
                const path = newsPathMap[news.id] || '/brand/trace';
                return (
                  <li key={news.name}>
                    <button
                      onClick={() => {
                        navigate(path);
                        if (onSelectArticle) onSelectArticle(news.id as any);
                      }}
                      className={`${linkClass(path)} text-left`}
                    >
                      {news.name}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-[#FFD700] font-semibold text-[18px] tracking-wider font-serif">关于云岚</h4>
            <ul className="space-y-1.5 text-[16px]">
              {[
                { name: '品牌简介', page: 'brand-intro' },
                { name: '全球原料', page: 'ingredients' },
                { name: '资质认证', page: 'traceability-factory' },
                { name: '品牌博物馆', page: 'museum' },
                { name: '职业发展', page: 'career' }
              ].map((item) => {
                const path = aboutPathMap[item.page] || '/about/intro';
                return (
                  <li key={item.name}>
                    <button
                      onClick={() => {
                        navigate(path);
                        if (onNavigate) onNavigate(item.page as any);
                      }}
                      className={`${linkClass(path)} text-left`}
                    >
                      {item.name}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-[#FFD700] font-semibold text-[18px] tracking-wider font-serif">咨询热线</h4>
            <div className="flex items-center space-x-3 text-[#FFD700] pt-1">
              <Phone className="w-5 h-5 shrink-0" />
              <div className="space-y-0.5">
                <span className="text-xs text-white/70 block font-serif">品鉴与合作热线</span>
                <span className="text-lg font-bold font-mono tracking-wider">400-800-0000</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex items-center justify-center text-center text-xs text-white/70">
          <p className="font-serif tracking-widest">
            © {currentYear} 云岚本草 YUNLAN HERBAL · 品牌视觉概念站
          </p>
        </div>
      </div>
    </footer>
  );
}
