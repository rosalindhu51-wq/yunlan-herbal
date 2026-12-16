import React, { useEffect, useState } from 'react';
import { Phone, Check } from 'lucide-react';
import { PageId } from '../types';

interface ProductDetailProps {
  productId: string;
  onSelectProduct: (id: string) => void;
  onNavigate: (page: PageId) => void;
}

interface ProductDetailData {
  id: string;
  name: string;
  priceText: string;
  tagline: string;
  efficacy: string;
  suitable: string;
  unsuitable: string;
  specs: string;
  method: string;
  scenes: string;
  image: string;
  ingredients: string[];
}

export default function ProductDetail({ productId, onSelectProduct, onNavigate }: ProductDetailProps) {
  const [showConsultTip, setShowConsultTip] = useState(false);

  const productContent: { [key: string]: ProductDetailData } = {
    dendrobium: {
      id: 'dendrobium',
      name: '青溪石斛精粹原液',
      priceText: '¥398',
      tagline: '山野清润萃取 · 温润融入每一天的轻养日常',
      efficacy: '日常清润养护、舒缓干燥疲惫感',
      suitable: '经常熬夜办公、注重日常轻养生的成年人群',
      unsuitable: '孕妇、哺乳期妇女及婴幼儿人群不推荐食用',
      specs: '50mL / 瓶（滴管精粹原液）',
      method: '每日 1-2 次，每次取适量直接含服或温开水调饮，饮前轻摇',
      scenes: '深夜办公、商旅出行、季节交替润养、日常轻养生',
      image: './images/product-elixir.webp',
      ingredients: ['生态石斛鲜条萃取液', '纯化水']
    },
    ganoderma: {
      id: 'ganoderma',
      name: '云岚臻萃破壁本草粉',
      priceText: '¥399',
      tagline: '低温精细研粉 · 以现代极简质感诠释东方草本',
      efficacy: '日常活力调理、协助舒缓快节奏生活疲惫',
      suitable: '高压职场、注重规律作息与日常调养的成年人群',
      unsuitable: '菌类过敏者慎用；14 岁以下儿童及孕期哺乳期不建议食用',
      specs: '25g / 罐（1g×25 袋）',
      method: '约 50℃ 温开水冲服；每日 1-2 次，每次 1 袋；肠胃偏弱建议餐后饮用',
      scenes: '加班调理、改善作息节奏、礼赠长辈、居家常备',
      image: './images/product-spore.webp',
      ingredients: ['生态段木赤芝破壁粉']
    }
  };

  const currentKey = productId === 'ganoderma' ? 'ganoderma' : 'dendrobium';
  const data = productContent[currentKey];
  const otherKey = currentKey === 'dendrobium' ? 'ganoderma' : 'dendrobium';
  const otherProduct = productContent[otherKey];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setShowConsultTip(false);
  }, [productId]);

  const specRows = [
    { label: '产品特点：', value: data.efficacy },
    { label: '适宜人群：', value: data.suitable },
    { label: '注意事项：', value: data.unsuitable },
    { label: '产品规格：', value: data.specs },
    { label: '饮用方法：', value: data.method },
    { label: '适用场景：', value: data.scenes },
  ];

  return (
    <div className="pt-14 sm:pt-24 pb-16 sm:pb-24 font-sans bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-2 sm:mt-14">

        {/* Breadcrumb */}
        <div className="text-sm text-gray-400 font-sans pb-3 sm:pb-6 border-b border-gray-100 flex items-center space-x-2">
          <span className="hover:text-[#3c8639] cursor-pointer transition-colors" onClick={() => onNavigate('home')}>首页</span>
          <span>/</span>
          <span className="hover:text-[#3c8639] cursor-pointer transition-colors" onClick={() => onNavigate('products')}>产品中心</span>
          <span>/</span>
          <span className="text-[#3c8639] font-medium font-serif">{data.name}</span>
        </div>

        {/* Left-Right Split */}
        <div className="flex flex-col lg:flex-row items-center lg:items-start gap-6 lg:gap-16 py-6 lg:py-12">
          <div className="w-full lg:w-[45%] flex flex-col items-center justify-center shrink-0">
            <div className="max-w-[520px] w-full aspect-[4/3] lg:h-[500px] bg-gray-50 rounded-2xl overflow-hidden mx-auto flex items-center justify-center border border-gray-100 shadow-sm">
              <img
                src={data.image}
                alt={data.name}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.02]"
              />
            </div>
          </div>

          <div className="w-full lg:w-[55%] space-y-4 sm:space-y-6 text-left">
            <div>
              <h1 className="text-[22px] sm:text-[28px] font-bold text-[#3c8639] tracking-wide leading-snug font-serif">
                {data.name}
              </h1>
              <p className="text-sm text-gray-500 font-normal mt-1.5 leading-relaxed">
                {data.tagline}
              </p>
            </div>

            <div className="flex items-baseline space-x-2 py-0.5">
              <span className="text-[14px] sm:text-[16px] text-gray-800 font-normal">建议零售价：</span>
              <span className="text-xl sm:text-[26px] font-bold text-red-600 font-mono tracking-wider">
                {data.priceText}
              </span>
            </div>

            <div className="space-y-1.5 pt-1">
              <span className="text-sm sm:text-[16px] font-bold text-black block">主要原料</span>
              <div className="flex flex-wrap gap-2">
                {data.ingredients.map((ing, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-gray-100 text-gray-800 rounded-md text-sm font-normal border border-gray-200/60"
                  >
                    {ing}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-2 space-y-3">
              <h2 className="text-sm sm:text-[16px] font-bold text-black pb-1">
                产品信息
              </h2>

              {specRows.map((row) => (
                <div key={row.label} className="flex items-start gap-3 sm:gap-4 text-sm sm:text-[15px]">
                  <span className="text-black font-medium w-24 sm:w-28 shrink-0 whitespace-nowrap">{row.label}</span>
                  <div className="text-gray-600 font-normal leading-relaxed flex-1">
                    {row.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Commercial CTA */}
            <div className="pt-4 flex flex-wrap items-center gap-3">
              <button
                onClick={() => setShowConsultTip(!showConsultTip)}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-7 py-2.5 bg-[#3c8639] hover:bg-[#2d662b] text-white rounded-full text-sm font-semibold shadow-md transition-colors cursor-pointer"
              >
                <Phone className="w-4 h-4" />
                <span>品鉴预约与渠道咨询</span>
              </button>
              {showConsultTip && (
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#F2F6F0] border border-[#3c8639]/25 rounded-full text-xs sm:text-sm text-[#2d662b]">
                  <Check className="w-4 h-4 text-[#3c8639]" />
                  <span>服务专线：400-800-0000（每日 09:00–18:00）</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Recommendation (Fixed: uses otherProduct.image) */}
        <div className="mt-14 sm:mt-20 pt-10 sm:pt-16 border-t border-gray-200">
          <div className="text-center mb-8 sm:mb-10 space-y-1">
            <h2 className="text-2xl md:text-[32px] font-serif font-bold text-[#3c8639] tracking-wider">
              更多产品
            </h2>
            <p className="text-sm md:text-[16px] font-mono tracking-[0.25em] text-gray-400 uppercase">
              MORE PRODUCTS
            </p>
            <div className="w-8 h-0.5 bg-[#FFD700] mx-auto mt-2.5" />
          </div>

          <div
            onClick={() => onSelectProduct(otherProduct.id)}
            className="relative rounded-[16px] sm:rounded-[24px] overflow-hidden aspect-[16/9] sm:aspect-[21/9] min-h-[180px] md:min-h-[280px] shadow-lg border border-gray-150 cursor-pointer group"
          >
            <img
              src={otherProduct.image}
              alt={otherProduct.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent group-hover:bg-black/40 transition-colors duration-500" />

            <div className="absolute bottom-4 left-4 right-24 sm:bottom-8 sm:left-8 sm:right-auto text-white space-y-1 sm:space-y-1.5 z-10 text-left">
              <h3 className="text-base sm:text-2xl font-serif font-bold tracking-wider leading-snug">
                {otherProduct.name} ({otherProduct.id === 'dendrobium' ? '50mL' : '25g'})
              </h3>
              <p className="text-[15px] text-white/90 font-light hidden sm:block">
                {otherProduct.tagline}
              </p>
            </div>

            <div className="absolute right-4 bottom-4 sm:right-8 sm:bottom-8 bg-white text-[#3c8639] group-hover:bg-[#FFD700] font-serif font-bold text-xs tracking-wider px-4 py-2 sm:px-5 sm:py-2.5 rounded-full shadow-lg transition-colors duration-300 z-10 shrink-0">
              点击切换
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
