import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PageId } from '../types';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import ScrollDownIndicator from '../components/ScrollDownIndicator';

interface HomeProps {
  onNavigate: (page: PageId, anchor?: string) => void;
  anchor?: string;
}

export default function Home({ onNavigate, anchor }: HomeProps) {
  const [activeModal, setActiveModal] = useState<'intro' | null>(null);
  const [currentSlide1, setCurrentSlide1] = useState(0);
  const [isPaused1, setIsPaused1] = useState(false);
  const slide1Timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const slides1 = [
    {
      title: '青溪生态石斛',
      image: './images/herb-ingredients.webp',
    },
    {
      title: '云岚高山赤芝',
      image: './images/brand-origin.webp',
    },
    {
      title: '寒温带西洋参',
      image: './images/brand-craft.webp',
    },
    {
      title: '长白山珍萃人参',
      image: './images/hero-mountain.webp',
    }
  ];

  useEffect(() => {
    if (!isPaused1) {
      slide1Timer.current = setInterval(() => {
        setCurrentSlide1((prev) => (prev + 1) % slides1.length);
      }, 5000);
    }
    return () => {
      if (slide1Timer.current) clearInterval(slide1Timer.current);
    };
  }, [isPaused1, slides1.length]);

  useEffect(() => {
    if (anchor) {
      const element = document.getElementById(anchor);
      if (element) {
        const offset = 80;
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = element.getBoundingClientRect().top;
        window.scrollTo({
          top: elementRect - bodyRect - offset,
          behavior: 'smooth'
        });
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [anchor]);

  const nextSlide1 = () => setCurrentSlide1((prev) => (prev + 1) % slides1.length);
  const prevSlide1 = () => setCurrentSlide1((prev) => (prev - 1 + slides1.length) % slides1.length);

  return (
    <div className="font-sans">

      {/* -------------------- SECTION 1: HERO BANNER -------------------- */}
      <section
        id="intro"
        className="relative h-screen min-h-[600px] w-full overflow-hidden flex items-center justify-center text-center bg-[#2f6f2d]"
      >
        <div className="absolute inset-0 z-0">
          <img
            src="./images/hero-mountain.webp"
            alt="云岚山脉晨光山景"
            className="w-full h-full object-cover scale-105"
            loading="eager"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-black/10 to-black/25" />
        </div>

        <div className="relative z-10 px-4 max-w-6xl mx-auto space-y-4 md:space-y-6">
          <h1 className="text-[36px] md:text-[46px] lg:text-[56px] xl:text-[64px] font-extrabold text-white tracking-[0.14em] font-serif leading-tight drop-shadow-[0_3px_14px_rgba(0,0,0,0.45)] md:whitespace-nowrap">
            <span className="block md:hidden">聚山野灵粹</span>
            <span className="block md:hidden">养日常清宁</span>
            <span className="hidden md:inline">聚山野灵粹·养日常清宁</span>
          </h1>

          <p className="text-[18px] md:text-[26px] text-white font-serif font-light tracking-[0.22em] leading-relaxed max-w-4xl mx-auto drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
            来自云岚生态山脉的自然本草馈赠
          </p>

          <div className="pt-3 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <button
              onClick={() => onNavigate('products')}
              className="inline-flex items-center justify-center min-h-[44px] px-8 py-3 bg-white text-[#3c8639] hover:bg-[#f2f6f0] transition-all duration-300 rounded-full font-semibold text-[14px] md:text-[16px] shadow-lg cursor-pointer"
            >
              探索核心臻品
            </button>
            <button
              onClick={() => setActiveModal('intro')}
              className="inline-flex items-center justify-center min-h-[44px] px-7 py-3 bg-black/25 hover:bg-black/40 backdrop-blur-sm text-white border border-white/60 transition-all duration-300 rounded-full font-medium text-[14px] md:text-[16px] cursor-pointer"
            >
              了解山脉溯源
            </button>
          </div>
        </div>

        <ScrollDownIndicator onClick={() => {
          const nextSec = document.getElementById('ingredients');
          if (nextSec) window.scrollTo({ top: nextSec.offsetTop, behavior: 'smooth' });
          else window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
        }} />
      </section>

      {/* -------------------- SECTION 2: INGREDIENTS CAROUSEL -------------------- */}
      <section
        id="ingredients"
        className="relative h-screen min-h-[600px] w-full overflow-hidden bg-[#2f6f2d] cursor-pointer group"
        onMouseEnter={() => setIsPaused1(true)}
        onMouseLeave={() => setIsPaused1(false)}
        onClick={() => onNavigate('ingredients', `${currentSlide1}`)}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide1}
            initial={{ opacity: 0.25 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0.25 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="absolute inset-0 w-full h-full"
          >
            <img
              src={slides1[currentSlide1].image}
              alt={slides1[currentSlide1].title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10" />

            <div className="absolute inset-x-0 bottom-24 flex flex-col items-center justify-center text-center px-4 max-w-4xl mx-auto text-white z-20">
              <h2 className="text-[30px] md:text-[42px] font-bold tracking-widest font-serif text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.55)]">
                {slides1[currentSlide1].title}
              </h2>
            </div>
          </motion.div>
        </AnimatePresence>

        <button
          onClick={(e) => {
            e.stopPropagation();
            prevSlide1();
          }}
          className="absolute left-4 md:left-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-black/40 border border-white/30 hover:bg-[#3c8639] hover:border-[#FFD700] text-white flex items-center justify-center transition-all cursor-pointer"
          aria-label="上一张原料"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            nextSlide1();
          }}
          className="absolute right-4 md:right-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-black/40 border border-white/30 hover:bg-[#3c8639] hover:border-[#FFD700] text-white flex items-center justify-center transition-all cursor-pointer"
          aria-label="下一张原料"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex space-x-3">
          {slides1.map((_, idx) => (
            <button
              key={idx}
              onClick={(e) => {
                e.stopPropagation();
                setCurrentSlide1(idx);
              }}
              className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                idx === currentSlide1 ? 'bg-[#FFD700] w-8' : 'bg-white/50 hover:bg-white/80 w-2.5'
              }`}
              aria-label={`切换到第 ${idx + 1} 项`}
            />
          ))}
        </div>
      </section>

      {/* -------------------- SECTION 3: QUALITY & CRAFT -------------------- */}
      <section
        id="traceability"
        onClick={() => onNavigate('traceability', 'factory')}
        className="relative h-screen min-h-[600px] w-full overflow-hidden flex items-center justify-center text-center bg-[#2f6f2d] cursor-pointer group"
      >
        <img
          src="./images/brand-craft.webp"
          alt="品质与工艺标准"
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/20 to-black/35" />

        <div className="relative z-20 px-4 max-w-4xl mx-auto flex flex-col items-center justify-center text-center space-y-3">
          <h2 className="text-[32px] md:text-[44px] font-bold font-serif text-white tracking-[0.2em] drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)]">
            品质与工艺标准
          </h2>
          <p className="text-[16px] md:text-[19px] text-white font-serif font-light tracking-[0.15em] leading-relaxed max-w-2xl mx-auto drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]">
            从山林采收到低温萃取，以透明标准守护健康日常
          </p>
          <div className="pt-2">
            <span className="inline-flex items-center justify-center min-h-[44px] px-8 py-2.5 bg-[#3c8639]/80 backdrop-blur-sm border border-white/45 rounded-full text-white hover:bg-[#3c8639] transition-colors text-[14px] font-semibold tracking-[0.2em] shadow">
              查看详情
            </span>
          </div>
        </div>
      </section>

      {/* -------------------- SECTION 4: EXHIBITION HALL -------------------- */}
      <section
        id="museum"
        onClick={() => onNavigate('museum')}
        className="relative h-screen min-h-[600px] w-full overflow-hidden flex items-center justify-center text-center bg-[#3c8639] cursor-pointer group"
      >
        <img
          src="./images/brand-museum.webp"
          alt="品牌空间展厅"
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/20 to-black/35" />

        <div className="relative z-20 px-4 max-w-4xl mx-auto flex flex-col items-center justify-center text-center space-y-3">
          <h2 className="text-[32px] md:text-[44px] font-bold font-serif text-white tracking-[0.2em] drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)]">
            品牌空间展厅
          </h2>
          <p className="text-[16px] md:text-[19px] text-white font-serif font-light tracking-[0.15em] leading-relaxed max-w-2xl mx-auto drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]">
            走进云岚本草，看见东方养生智慧的来路与去向
          </p>
          <div className="pt-2">
            <span className="inline-flex items-center justify-center min-h-[44px] px-8 py-2.5 bg-[#3c8639]/80 backdrop-blur-sm border border-white/45 rounded-full text-white hover:bg-[#3c8639] transition-colors text-[14px] font-semibold tracking-[0.2em] shadow">
              查看详情
            </span>
          </div>
        </div>
      </section>

      {/* -------------------- SECTION 5: CAREER -------------------- */}
      <section
        id="career"
        onClick={() => onNavigate('career')}
        className="relative h-screen min-h-[600px] w-full overflow-hidden flex items-center justify-center text-center bg-[#2f6f2d] cursor-pointer group"
      >
        <img
          src="./images/brand-career.webp"
          alt="职业发展"
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/20 to-black/35" />

        <div className="relative z-20 px-4 max-w-4xl mx-auto flex flex-col items-center justify-center text-center space-y-3">
          <h2 className="text-[32px] md:text-[44px] font-bold font-serif text-white tracking-[0.2em] drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)]">
            职业发展
          </h2>
          <p className="text-[16px] md:text-[19px] text-white font-serif font-light tracking-[0.15em] leading-relaxed max-w-2xl mx-auto drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]">
            聚山野灵粹，也聚同频英才
          </p>
          <div className="pt-2">
            <span className="inline-flex items-center justify-center min-h-[44px] px-8 py-2.5 bg-[#3c8639]/80 backdrop-blur-sm border border-white/45 rounded-full text-white hover:bg-[#3c8639] transition-colors text-[14px] font-semibold tracking-[0.2em] shadow">
              查看详情
            </span>
          </div>
        </div>
      </section>

      {/* -------------------- MODAL POPUP -------------------- */}
      {activeModal && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 bg-black/65 backdrop-blur-sm"
          onClick={() => setActiveModal(null)}
        >
          <div
            className="relative w-full max-w-xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-[#3c8639]/20 max-h-[85vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-5 bg-[#3c8639] flex items-center justify-between text-white shrink-0">
              <h3 className="text-base sm:text-lg font-bold font-serif text-white tracking-wider">
                云岚山脉 · 生态本草产区
              </h3>
              <button
                onClick={() => setActiveModal(null)}
                className="w-10 h-10 rounded-full text-white/90 hover:text-white hover:bg-white/10 flex items-center justify-center cursor-pointer"
                aria-label="关闭弹窗"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-6 overflow-y-auto flex-1 min-h-0 space-y-4 text-sm text-gray-700 leading-relaxed text-left">
              <div className="aspect-video w-full rounded-xl overflow-hidden bg-gray-100">
                <img src="./images/brand-origin.webp" alt="云岚生态山谷" className="w-full h-full object-cover" />
              </div>
              <p>
                云岚生态山谷常年云雾缭绕、林泉清冽，昼夜温差与湿润微气候赋予草本植物充足的慢生长周期。
              </p>
              <p>
                我们遵循自然节律与土地轮休养护原则，只采收成熟适龄的原生本草，将纯净的自然质感带入现代人的每一天。
              </p>
            </div>

            <div className="p-4 bg-gray-50 border-t border-gray-200 flex justify-end gap-3 shrink-0">
              <button
                onClick={() => {
                  setActiveModal(null);
                  onNavigate('products');
                }}
                className="px-5 py-2.5 bg-[#3c8639] hover:bg-[#2d662b] text-white text-xs font-semibold rounded-full transition-colors cursor-pointer"
              >
                前往产品中心
              </button>
              <button
                onClick={() => setActiveModal(null)}
                className="px-5 py-2.5 bg-white hover:bg-gray-100 text-gray-700 border border-gray-300 text-xs font-semibold rounded-full transition-colors cursor-pointer"
              >
                关闭
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
