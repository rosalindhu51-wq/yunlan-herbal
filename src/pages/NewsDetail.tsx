import React, { useState, useEffect } from 'react';
import { PageId } from '../types';
import { reviewsData } from '../data';
import { ChevronLeft, ChevronRight, ArrowRight, ArrowLeft, X, ZoomIn, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NewsDetailProps {
  articleId: 'charity' | 'traceability' | 'awards' | 'reviews';
  onNavigate: (page: PageId) => void;
  onSelectArticle?: (id: 'charity' | 'traceability' | 'awards' | 'reviews') => void;
}

interface PhotoItem {
  id: number;
  url: string;
  title: string;
  desc: string;
}

interface GalleryData {
  id: string;
  title: string;
  city: string;
  categoryTag: string;
  subtitle: string;
  date: string;
  location: string;
  bannerImage: string;
  description: string;
  photos: PhotoItem[];
}

export default function NewsDetail({ articleId, onNavigate }: NewsDetailProps) {
  const [currentValleySlide, setCurrentValleySlide] = useState(0);
  const [currentCharitySlide, setCurrentCharitySlide] = useState(0);
  const currentArticleId = articleId === 'awards' ? 'charity' : articleId;
  const [activeGallery, setActiveGallery] = useState<'community-care' | null>(null);
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    setActiveGallery(null);
    setSelectedPhotoIndex(null);
  }, [articleId]);

  const galleries: Record<string, GalleryData> = {
    'community-care': {
      id: 'community-care',
      title: '社区暖阳公益行（演示图集）',
      city: '邻里社区',
      categoryTag: '社会公益',
      subtitle: '东方草本生活关怀 · 普及温和日常调养理念（模板占位演示）',
      date: '常态化公益示例',
      location: '生态社区中心',
      bannerImage: './images/brand-career.webp',
      description: '本模块演示品牌如何用照片墙与大图预览灯箱（Lightbox）展现公益互动与社区交流场景。',
      photos: [
        {
          id: 1,
          url: './images/brand-museum.webp',
          title: '东方美学展厅开放日',
          desc: '邀请邻里嘉宾走进展示空间，体验自然草木陈列与茶饮冲泡交流。'
        },
        {
          id: 2,
          url: './images/herb-ingredients.webp',
          title: '四季本草生活科普课堂',
          desc: '现场分享常见东方草本的日常辨识与温润饮用方法。'
        },
        {
          id: 3,
          url: './images/brand-craft.webp',
          title: '传统与现代工艺体验角',
          desc: '近距离感受低温研磨与自然萃取流程，传递安心品质理念。'
        },
        {
          id: 4,
          url: './images/brand-origin.webp',
          title: '绿色山谷生态保护倡议',
          desc: '倡导生态轮休与低碳包装理念，守护山林可持续生长。'
        }
      ]
    }
  };

  const charitySlides = [
    {
      id: 0,
      image: './images/brand-career.webp',
      title: '社区暖阳公益行',
      subtitle: '东方草本生活关怀 · 温和传递自然日常理念（演示板块）',
    },
    {
      id: 1,
      image: './images/brand-museum.webp',
      title: '邻里健康科普沙龙',
      subtitle: '以克制温和的方式分享草本饮用与作息节律知识',
    },
    {
      id: 2,
      image: './images/herb-ingredients.webp',
      title: '四季风物体验日',
      subtitle: '近距离触碰草本原材质感，感受山野自然温度',
    },
    {
      id: 3,
      image: './images/brand-origin.webp',
      title: '山林绿色共生计划',
      subtitle: '倡导低碳包装与生态保护的可持续品牌行动示例',
    },
  ];

  const valleySlides = [
    {
      id: 0,
      image: './images/brand-origin.webp',
      title: '云岚山谷溯源',
      subtitle: '生态山谷云雾生境 · 沉浸式产地氛围演示',
    },
    {
      id: 1,
      image: './images/hero-mountain.webp',
      title: '云岚山谷溯源',
      subtitle: '晨露林荫与山泉微气候 · 自然采收节律示意',
    },
  ];

  const handleCloseGallery = () => {
    setActiveGallery(null);
    window.scrollTo(0, 0);
  };

  const currentGalleryData = activeGallery ? galleries[activeGallery] : null;

  return (
    <div className="pt-0 font-sans select-none animate-fade-in bg-white pb-16">

      {/* 1. THEME BANNER */}
      <section className={`relative w-full overflow-hidden bg-[#2f6f2d] flex items-center justify-center text-center transition-all duration-500 ${activeGallery ? 'h-[480px]' : 'h-[68vh] sm:h-[80vh] min-h-[500px]'}`}>
        <div className="absolute inset-0 z-0">
          <img
            src={
              activeGallery && currentGalleryData
                ? currentGalleryData.bannerImage
                : currentArticleId === 'charity'
                ? './images/brand-origin.webp'
                : currentArticleId === 'reviews'
                ? './images/brand-museum.webp'
                : './images/hero-mountain.webp'
            }
            alt={activeGallery ? currentGalleryData?.title : currentArticleId}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/15 to-black/35" />
        </div>

        <motion.div
          key={activeGallery || currentArticleId}
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative z-20 text-center px-4 space-y-2 max-w-4xl"
        >
          <h1 className="text-3xl md:text-[44px] font-bold font-serif text-white tracking-[0.08em] leading-tight drop-shadow">
            {activeGallery && currentGalleryData
              ? currentGalleryData.title
              : currentArticleId === 'charity'
              ? '社会公益'
              : currentArticleId === 'traceability'
              ? '溯源活动'
              : '口碑见证'}
          </h1>
          <p className="text-sm md:text-[20px] font-mono tracking-[0.3em] text-white/90 uppercase font-medium">
            {activeGallery
              ? 'COMMUNITY CARE GALLERY'
              : currentArticleId === 'charity'
              ? 'SOCIAL WELFARE'
              : currentArticleId === 'traceability'
              ? 'TRACEABILITY ACTIVITY'
              : 'WORD-OF-MOUTH TESTIMONY'}
          </p>
        </motion.div>
      </section>

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="text-xs text-gray-400 font-sans pb-4 border-b border-gray-100 flex items-center space-x-2">
          <span className="hover:text-[#3c8639] cursor-pointer transition-colors" onClick={() => onNavigate('home')}>首页</span>
          <span>/</span>
          <span
            className="hover:text-[#3c8639] cursor-pointer transition-colors"
            onClick={() => {
              if (activeGallery) handleCloseGallery();
            }}
          >
            {currentArticleId === 'charity' ? '社会公益' : currentArticleId === 'traceability' ? '溯源活动' : '口碑见证'}
          </span>
          {activeGallery && (
            <>
              <span>/</span>
              <span className="text-[#3c8639] font-medium font-serif">{currentGalleryData?.title}</span>
            </>
          )}
        </div>
      </div>

      {/* 2. CONTENT CONTAINER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {activeGallery && currentGalleryData ? (
          <div className="space-y-12">
            <div className="bg-[#FAF8F5] border border-[#EBE3D5] rounded-3xl p-6 sm:p-10 text-left space-y-4">
              <div className="inline-flex items-center space-x-2 text-xs font-mono font-bold text-[#3c8639] uppercase">
                <span className="px-3 py-1 rounded-full bg-[#3c8639]/10 border border-[#3c8639]/20">{currentGalleryData.categoryTag}</span>
                <span>{currentGalleryData.date}</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-serif font-bold text-gray-900">{currentGalleryData.title}</h2>
              <p className="text-sm sm:text-base font-serif text-gray-700">{currentGalleryData.subtitle}</p>
              <p className="text-xs sm:text-sm text-gray-500">{currentGalleryData.description}</p>
            </div>

            <div>
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-gray-900 flex items-center space-x-2">
                  <Sparkles className="w-5 h-5 text-[#3c8639]" />
                  <span>概念图片墙 ({currentGalleryData.photos.length} 张)</span>
                </h3>
                <span className="text-xs text-gray-400">点击图片可放大预览</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {currentGalleryData.photos.map((photo, index) => (
                  <div
                    key={photo.id}
                    onClick={() => setSelectedPhotoIndex(index)}
                    className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-gray-100 cursor-pointer flex flex-col text-left"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
                      <img src={photo.url} alt={photo.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                      <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <div className="w-12 h-12 rounded-full bg-white/90 text-gray-900 flex items-center justify-center shadow-lg">
                          <ZoomIn className="w-6 h-6" />
                        </div>
                      </div>
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-2">
                      <div>
                        <h4 className="font-serif font-bold text-gray-900 text-base group-hover:text-[#3c8639]">{photo.title}</h4>
                        <p className="text-xs text-gray-500 mt-1 leading-relaxed">{photo.desc}</p>
                      </div>
                      <div className="pt-2 flex items-center justify-between text-[11px] text-gray-400">
                        <span>概念展示</span>
                        <span className="text-[#3c8639] font-medium inline-flex items-center space-x-1">
                          <span>查看大图</span>
                          <ArrowRight className="w-3 h-3" />
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-8 border-t border-gray-100 flex items-center justify-between">
              <button
                onClick={handleCloseGallery}
                className="inline-flex items-center space-x-2 px-6 py-2.5 bg-white text-[#3c8639] border border-[#3c8639] hover:bg-[#3c8639] hover:text-white rounded-[8px] text-xs font-semibold cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>返回列表</span>
              </button>
              <button
                onClick={() => onNavigate('products')}
                className="inline-flex items-center px-6 py-2.5 bg-[#3c8639] text-white hover:bg-[#072a16] rounded-[8px] text-xs font-semibold cursor-pointer"
              >
                前往产品中心
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* 1. 社会公益 */}
            {currentArticleId === 'charity' && (
              <div className="space-y-8">
                <div className="relative max-w-[1140px] w-full mx-auto px-3 sm:px-14 flex items-center justify-center">
                  <button
                    onClick={() => setCurrentCharitySlide((prev) => (prev - 1 + charitySlides.length) % charitySlides.length)}
                    className="absolute left-0 sm:left-1 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white text-gray-800 hover:bg-[#3c8639] hover:text-white shadow-md border border-gray-200 flex items-center justify-center cursor-pointer"
                    aria-label="上一张"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>

                  <div className="relative max-w-[1000px] w-full aspect-[5/3] rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border border-[#3c8639]/20 bg-black">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={currentCharitySlide}
                        initial={{ opacity: 0, scale: 1.02 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.5 }}
                        className="absolute inset-0 w-full h-full"
                      >
                        <img src={charitySlides[currentCharitySlide].image} alt={charitySlides[currentCharitySlide].title} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-black/15 to-transparent" />
                      </motion.div>
                    </AnimatePresence>

                    <div className="absolute inset-0 flex flex-col justify-center text-left p-6 sm:p-12 md:p-16 text-white space-y-2 z-10 pointer-events-none">
                      <h2 className="text-xl sm:text-[32px] font-serif font-bold tracking-wide text-white drop-shadow">
                        {charitySlides[currentCharitySlide].title}
                      </h2>
                      <p className="text-sm sm:text-lg text-white/90 font-serif max-w-xl leading-relaxed drop-shadow-sm">
                        {charitySlides[currentCharitySlide].subtitle}
                      </p>
                    </div>

                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex space-x-2">
                      {charitySlides.map((_, idx) => (
                        <button
                          key={idx}
                          onClick={() => setCurrentCharitySlide(idx)}
                          className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                            currentCharitySlide === idx ? 'w-8 bg-[#FFD700]' : 'w-2 bg-white/40 hover:bg-white/70'
                          }`}
                          aria-label={`切换到第 ${idx + 1} 张`}
                        />
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => setCurrentCharitySlide((prev) => (prev + 1) % charitySlides.length)}
                    className="absolute right-0 sm:right-1 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white text-gray-800 hover:bg-[#3c8639] hover:text-white shadow-md border border-gray-200 flex items-center justify-center cursor-pointer"
                    aria-label="下一张"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>

                <div className="pt-2 max-w-[1000px] mx-auto">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
                    {charitySlides.map((item, idx) => (
                      <div
                        key={idx}
                        onClick={() => setCurrentCharitySlide(idx)}
                        className={`rounded-2xl overflow-hidden border transition-all duration-300 cursor-pointer ${
                          currentCharitySlide === idx ? 'ring-2 ring-[#3c8639] border-transparent shadow-md' : 'border-gray-200 hover:border-[#3c8639]/50'
                        }`}
                      >
                        <div className="aspect-[4/3] overflow-hidden bg-gray-100">
                          <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex justify-center pt-2">
                  <button
                    onClick={() => setActiveGallery('community-care')}
                    className="px-6 py-2.5 bg-[#FAF8F5] hover:bg-[#3c8639] text-[#3c8639] hover:text-white border border-[#3c8639]/30 rounded-full text-xs font-serif font-semibold transition-colors cursor-pointer"
                  >
                    点击查看完整照片墙与灯箱预览演示 →
                  </button>
                </div>

                <div className="pt-6 border-t border-gray-100 flex items-center justify-between">
                  <button onClick={() => onNavigate('home')} className="px-6 py-2.5 bg-white text-[#3c8639] border border-[#3c8639] hover:bg-[#3c8639] hover:text-white rounded-[8px] text-xs font-semibold cursor-pointer">
                    返回首页
                  </button>
                  <button onClick={() => onNavigate('products')} className="px-6 py-2.5 bg-[#3c8639] text-white hover:bg-[#072a16] rounded-[8px] text-xs font-semibold cursor-pointer">
                    前往产品中心
                  </button>
                </div>
              </div>
            )}

            {/* 2. 溯源活动 */}
            {currentArticleId === 'traceability' && (
              <div className="space-y-10">
                <div className="relative max-w-[1140px] w-full mx-auto px-3 sm:px-14 flex items-center justify-center">
                  <button
                    onClick={() => setCurrentValleySlide((prev) => (prev - 1 + valleySlides.length) % valleySlides.length)}
                    className="absolute left-0 sm:left-1 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white text-gray-800 hover:bg-[#3c8639] hover:text-white shadow-md border border-gray-200 flex items-center justify-center cursor-pointer"
                    aria-label="上一张"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>

                  <div className="relative max-w-[1000px] w-full aspect-[5/3] rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border border-[#3c8639]/20 bg-black">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={currentValleySlide}
                        initial={{ opacity: 0, scale: 1.02 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.5 }}
                        className="absolute inset-0 w-full h-full"
                      >
                        <img src={valleySlides[currentValleySlide].image} alt={valleySlides[currentValleySlide].title} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-black/15 to-transparent" />
                      </motion.div>
                    </AnimatePresence>

                    <div className="absolute inset-0 flex flex-col justify-center text-left p-6 sm:p-12 md:p-16 text-white space-y-2 z-10 pointer-events-none">
                      <h2 className="text-xl sm:text-[32px] font-serif font-bold tracking-wide text-white drop-shadow">
                        {valleySlides[currentValleySlide].title}
                      </h2>
                      <p className="text-sm sm:text-lg text-white/90 font-serif max-w-xl leading-relaxed drop-shadow-sm">
                        {valleySlides[currentValleySlide].subtitle}
                      </p>
                    </div>

                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex space-x-2">
                      {valleySlides.map((_, idx) => (
                        <button
                          key={idx}
                          onClick={() => setCurrentValleySlide(idx)}
                          className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                            currentValleySlide === idx ? 'w-8 bg-white' : 'w-2 bg-white/40 hover:bg-white/70'
                          }`}
                          aria-label={`切换到第 ${idx + 1} 张`}
                        />
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => setCurrentValleySlide((prev) => (prev + 1) % valleySlides.length)}
                    className="absolute right-0 sm:right-1 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white text-gray-800 hover:bg-[#3c8639] hover:text-white shadow-md border border-gray-200 flex items-center justify-center cursor-pointer"
                    aria-label="下一张"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>

                <div className="pt-2 max-w-[1000px] mx-auto">
                  <div className="grid grid-cols-2 gap-3 sm:gap-4">
                    {valleySlides.map((item, idx) => (
                      <div
                        key={idx}
                        onClick={() => setCurrentValleySlide(idx)}
                        className={`rounded-2xl overflow-hidden border transition-all duration-300 cursor-pointer ${
                          currentValleySlide === idx ? 'ring-2 ring-[#3c8639] border-transparent shadow-md' : 'border-gray-200 hover:border-[#3c8639]/50'
                        }`}
                      >
                        <div className="aspect-[4/3] overflow-hidden bg-gray-100">
                          <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex justify-center pt-2">
                  <button
                    onClick={() => onNavigate('lanmeng-base')}
                    className="px-6 py-2.5 bg-[#FAF8F5] hover:bg-[#3c8639] text-[#3c8639] hover:text-white border border-[#3c8639]/30 rounded-full text-xs font-serif font-semibold transition-colors cursor-pointer"
                  >
                    进入「生态产区三标签深度行程页」示例 →
                  </button>
                </div>

                <div className="pt-6 border-t border-gray-100 flex items-center justify-between">
                  <button onClick={() => onNavigate('home')} className="px-6 py-2.5 bg-white text-[#3c8639] border border-[#3c8639] hover:bg-[#3c8639] hover:text-white rounded-[8px] text-xs font-semibold cursor-pointer">
                    返回首页
                  </button>
                  <button onClick={() => onNavigate('products')} className="px-6 py-2.5 bg-[#3c8639] text-white hover:bg-[#072a16] rounded-[8px] text-xs font-semibold cursor-pointer">
                    前往产品中心
                  </button>
                </div>
              </div>
            )}

            {/* 3. 口碑见证 */}
            {currentArticleId === 'reviews' && (
              <div className="space-y-12 max-w-6xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {reviewsData.map((review) => (
                    <div
                      key={review.id}
                      className="bg-[#F9F9F9] rounded-2xl p-6 border border-gray-200 hover:border-[#3c8639]/30 hover:shadow-lg transition-all duration-300 flex flex-col justify-between space-y-6 text-left"
                    >
                      <p className="text-gray-700 text-sm font-sans font-normal leading-relaxed text-justify">
                        {review.text}
                      </p>
                      <div className="pt-4 border-t border-gray-200/80 flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 rounded-full bg-[#3c8639]/10 border border-[#3c8639]/20 flex items-center justify-center font-serif text-sm font-semibold text-[#3c8639] shrink-0 shadow-sm">
                            {review.avatarLetter}
                          </div>
                          <p className="text-sm font-bold text-[#3c8639] font-serif">{review.user}</p>
                        </div>
                        <span className="text-[11px] text-gray-400 font-mono">概念评价示例</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-6 border-t border-gray-100 flex items-center justify-between">
                  <button onClick={() => onNavigate('home')} className="px-6 py-2.5 bg-white text-[#3c8639] border border-[#3c8639] hover:bg-[#3c8639] hover:text-white rounded-[8px] text-xs font-semibold cursor-pointer">
                    返回首页
                  </button>
                  <button onClick={() => onNavigate('products')} className="px-6 py-2.5 bg-[#3c8639] text-white hover:bg-[#072a16] rounded-[8px] text-xs font-semibold cursor-pointer">
                    前往产品中心
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedPhotoIndex !== null && currentGalleryData && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhotoIndex(null)}
            className="fixed inset-0 z-[70] bg-black/95 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
          >
            <button
              onClick={() => setSelectedPhotoIndex(null)}
              className="absolute top-4 right-4 z-50 p-2.5 rounded-full bg-white/10 hover:bg-white text-white hover:text-black transition-colors cursor-pointer"
              aria-label="关闭预览"
            >
              <X className="w-6 h-6" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setSelectedPhotoIndex((prev) => (prev! - 1 + currentGalleryData.photos.length) % currentGalleryData.photos.length);
              }}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-white/10 hover:bg-white text-white hover:text-black transition-colors cursor-pointer"
              aria-label="上一张"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setSelectedPhotoIndex((prev) => (prev! + 1) % currentGalleryData.photos.length);
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-white/10 hover:bg-white text-white hover:text-black transition-colors cursor-pointer"
              aria-label="下一张"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            <div onClick={(e) => e.stopPropagation()} className="max-w-5xl w-full max-h-[85vh] flex flex-col items-center justify-center space-y-4">
              <img
                src={currentGalleryData.photos[selectedPhotoIndex].url}
                alt={currentGalleryData.photos[selectedPhotoIndex].title}
                className="max-w-full max-h-[70vh] object-contain rounded-xl shadow-2xl border border-white/10"
              />
              <div className="text-center text-white space-y-1 px-4">
                <h4 className="text-lg font-serif font-bold">{currentGalleryData.photos[selectedPhotoIndex].title}</h4>
                <p className="text-xs sm:text-sm text-gray-300 max-w-xl mx-auto">{currentGalleryData.photos[selectedPhotoIndex].desc}</p>
                <p className="text-xs text-white/50 font-mono pt-1">
                  {selectedPhotoIndex + 1} / {currentGalleryData.photos.length}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
