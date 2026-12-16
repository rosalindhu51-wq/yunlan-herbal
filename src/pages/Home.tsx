import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PageId } from '../types';
import { ChevronLeft, ChevronRight, Sparkles, Building2, X } from 'lucide-react';
import { useSectionScroll } from '../hooks/useSectionScroll';
import ScrollDownIndicator from '../components/ScrollDownIndicator';

interface HomeProps {
  onNavigate: (page: PageId, anchor?: string) => void;
  anchor?: string;
}

export default function Home({ onNavigate, anchor }: HomeProps) {
  const [activeModal, setActiveModal] = useState<'museum' | 'career' | 'intro' | null>(null);

  useSectionScroll({ isModalOpen: activeModal !== null });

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
        const offsetPosition = elementRect - bodyRect - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [anchor]);

  const nextSlide1 = () => {
    setCurrentSlide1((prev) => (prev + 1) % slides1.length);
  };
  const prevSlide1 = () => {
    setCurrentSlide1((prev) => (prev - 1 + slides1.length) % slides1.length);
  };

  const homeContainerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.16,
        delayChildren: 0.06,
      },
    },
  };

  const homeItemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.65,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <div className="font-sans select-none">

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

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
          variants={homeContainerVariants}
          className="relative z-10 px-4 max-w-6xl mx-auto space-y-4 md:space-y-6"
        >
          <motion.h1
            variants={homeItemVariants}
            className="text-[36px] md:text-[46px] lg:text-[56px] xl:text-[64px] font-extrabold text-white tracking-[0.14em] font-serif leading-tight drop-shadow-[0_3px_14px_rgba(0,0,0,0.45)] md:whitespace-nowrap"
          >
            <span className="block md:hidden">聚山野灵粹</span>
            <span className="block md:hidden">养日常清宁</span>
            <span className="hidden md:inline">聚山野灵粹·养日常清宁</span>
          </motion.h1>

          <motion.p
            variants={homeItemVariants}
            className="text-[18px] md:text-[28px] text-white font-serif font-light tracking-[0.22em] leading-relaxed max-w-4xl mx-auto drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]"
          >
            来自云岚生态山脉的东方本草灵感
          </motion.p>

          <motion.div variants={homeItemVariants} className="pt-2 md:pt-4">
            <button
              onClick={() => setActiveModal('intro')}
              className="inline-flex items-center px-8 py-3 bg-white text-[#3c8639] hover:bg-[#eaeaea] transition-all duration-300 rounded-full font-semibold text-[14px] md:text-[16px] shadow-lg border border-transparent hover:border-[#FFD700] cursor-pointer"
            >
              探秘云岚山脉
            </button>
          </motion.div>
        </motion.div>

        <ScrollDownIndicator onClick={() => {
          const nextSec = document.getElementById('ingredients');
          if (nextSec) {
            window.scrollTo({ top: nextSec.offsetTop, behavior: 'smooth' });
          } else {
            window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
          }
        }} />
      </section>

      {/* -------------------- SECTION 2: 4-IMAGE INFINITE CAROUSEL -------------------- */}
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
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
            className="absolute inset-0 w-full h-full"
          >
            <img
              src={slides1[currentSlide1].image}
              alt={slides1[currentSlide1].title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10" />

            <div className="absolute inset-x-0 bottom-24 flex flex-col items-center justify-center text-center px-4 max-w-4xl mx-auto text-white z-20">
              <span className="text-xs font-mono tracking-[0.25em] text-[#FFD700] uppercase mb-2 drop-shadow">
                GLOBAL BOTANICAL ORIGINS · 0{currentSlide1 + 1}
              </span>
              <h2 className="text-[30px] md:text-[42px] font-bold tracking-widest font-serif text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)]">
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
          className="absolute left-4 md:left-6 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-black/45 border border-[#FFD700]/30 hover:bg-[#3c8639] hover:border-[#FFD700] text-white transition-all duration-300 focus:outline-none cursor-pointer"
          aria-label="上一张原料"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            nextSlide1();
          }}
          className="absolute right-4 md:right-6 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-black/45 border border-[#FFD700]/30 hover:bg-[#3c8639] hover:border-[#FFD700] text-white transition-all duration-300 focus:outline-none cursor-pointer"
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
                idx === currentSlide1 ? 'bg-[#FFD700] w-8' : 'bg-white/45 hover:bg-white/75 w-2.5'
              }`}
              aria-label={`切换到第 ${idx + 1} 项`}
            />
          ))}
        </div>
      </section>

      {/* -------------------- SECTION 3: QUALIFICATIONS & CERTIFICATIONS BANNER -------------------- */}
      <section
        id="traceability"
        onClick={() => onNavigate('traceability', 'factory')}
        className="relative h-screen min-h-[600px] w-full overflow-hidden flex items-center justify-center text-center bg-[#2f6f2d] cursor-pointer group"
      >
        <img
          src="./images/brand-craft.webp"
          alt="工艺与品质标准"
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          loading="eager"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/15 to-black/30" />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
          variants={homeContainerVariants}
          className="relative z-20 px-4 max-w-4xl mx-auto flex flex-col items-center justify-center text-center space-y-2 md:space-y-3"
        >
          <motion.h2
            variants={homeItemVariants}
            className="text-[32px] md:text-[42px] font-bold font-serif text-white tracking-[0.2em] drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]"
          >
            工艺与资质标准
          </motion.h2>

          <motion.p
            variants={homeItemVariants}
            className="text-[16px] md:text-[18px] text-white font-serif font-light tracking-[0.15em] leading-snug md:leading-relaxed max-w-2xl mx-auto whitespace-pre-line text-center drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]"
          >
            致力于打造透明可查的品质体系{"\n"}以东方匠心，守护健康日常
          </motion.p>

          <motion.div variants={homeItemVariants} className="pt-1">
            <span className="inline-flex items-center justify-center px-8 py-2 bg-[#3c8639]/75 backdrop-blur-sm border border-white/45 rounded-full text-white hover:bg-[#3c8639] hover:text-[#FFD700] transition-colors duration-300 text-[14px] font-semibold tracking-[0.2em] shadow">
              查看详情
            </span>
          </motion.div>
        </motion.div>
      </section>

      {/* -------------------- SECTION 4: MUSEUM STATIC BANNER -------------------- */}
      <section
        id="museum"
        onClick={() => onNavigate('museum')}
        className="relative h-screen min-h-[600px] w-full overflow-hidden flex items-center justify-center text-center bg-[#3c8639] cursor-pointer group"
      >
        <img
          src="./images/brand-museum.webp"
          alt="品牌博物馆"
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          loading="eager"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/15 to-black/30" />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
          variants={homeContainerVariants}
          className="relative z-20 px-4 max-w-4xl mx-auto flex flex-col items-center justify-center text-center space-y-2 md:space-y-3"
        >
          <motion.h2
            variants={homeItemVariants}
            className="text-[32px] md:text-[42px] font-bold font-serif text-white tracking-[0.2em] drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]"
          >
            品牌空间展厅
          </motion.h2>

          <motion.p
            variants={homeItemVariants}
            className="text-[16px] md:text-[20px] text-white font-serif font-light tracking-[0.15em] leading-snug md:leading-relaxed max-w-2xl mx-auto drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]"
          >
            走进云岚本草，看见东方草本美学的来路与去向
          </motion.p>

          <motion.div variants={homeItemVariants} className="pt-1">
            <span className="inline-flex items-center justify-center px-8 py-2 bg-[#3c8639]/75 backdrop-blur-sm border border-white/45 rounded-full text-white hover:bg-[#3c8639] hover:text-[#FFD700] transition-colors duration-300 text-[14px] font-semibold tracking-[0.2em] shadow">
              查看详情
            </span>
          </motion.div>
        </motion.div>
      </section>

      {/* -------------------- SECTION 5: CAREER STATIC BANNER -------------------- */}
      <section
        id="career"
        onClick={() => onNavigate('career')}
        className="relative h-screen min-h-[600px] w-full overflow-hidden flex items-center justify-center text-center bg-[#2f6f2d] cursor-pointer group"
      >
        <img
          src="./images/brand-career.webp"
          alt="职业发展"
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          loading="eager"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/15 to-black/30" />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
          variants={homeContainerVariants}
          className="relative z-20 px-4 max-w-4xl mx-auto flex flex-col items-center justify-center text-center space-y-2 md:space-y-3"
        >
          <motion.h2
            variants={homeItemVariants}
            className="text-[32px] md:text-[42px] font-bold font-serif text-white tracking-[0.2em] drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]"
          >
            职业发展
          </motion.h2>

          <motion.p
            variants={homeItemVariants}
            className="text-[16px] md:text-[18px] text-white font-serif font-light tracking-[0.15em] leading-snug md:leading-relaxed max-w-2xl mx-auto drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]"
          >
            聚山野灵粹，也聚同频英才
          </motion.p>

          <motion.div variants={homeItemVariants} className="pt-1">
            <span className="inline-flex items-center justify-center px-8 py-2 bg-[#3c8639]/75 backdrop-blur-sm border border-white/45 rounded-full text-white hover:bg-[#3c8639] hover:text-[#FFD700] transition-colors duration-300 text-[14px] font-semibold tracking-[0.2em] shadow">
              查看详情
            </span>
          </motion.div>
        </motion.div>
      </section>

      {/* -------------------- MODAL POPUPS -------------------- */}
      {activeModal && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-fade-in"
          onClick={() => setActiveModal(null)}
        >
          <div
            className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-[#FFD700]/30 max-h-[85vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-5 sm:p-6 bg-[#3c8639] border-b border-[#FFD700]/20 flex items-center justify-between text-white shrink-0">
              <div className="flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-[#FFD700]" />
                <h3 className="text-base sm:text-lg font-bold font-serif text-[#FFD700] tracking-wider">
                  {activeModal === 'museum' && '云岚本草 · 空间展厅云展览'}
                  {activeModal === 'career' && '云岚本草 · 团队成长理念'}
                  {activeModal === 'intro' && '探秘 · 云岚生态山脉自然灵感'}
                </h3>
              </div>
              <button
                onClick={() => setActiveModal(null)}
                className="p-1 rounded-full text-white/85 hover:text-white hover:bg-white/10 transition-colors focus:outline-none cursor-pointer"
                aria-label="关闭弹窗"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-5 sm:p-6 overflow-y-auto flex-1 min-h-0 space-y-5 text-sm text-gray-700 leading-relaxed font-sans">
              {activeModal === 'museum' && (
                <>
                  <div className="aspect-video w-full rounded-xl overflow-hidden bg-gray-100 border border-gray-200">
                    <img src="./images/brand-museum.webp" alt="展厅概念空间" className="w-full h-full object-cover" />
                  </div>
                  <h4 className="font-semibold text-[#3c8639] text-base font-serif">第一展厅：山野本源与东方草木美学</h4>
                  <p>陈列概念产区的生态地貌沙盘与采摘器具，通过克制的原木与石材展台语言，还原东方草木与现代设计之间的对话。</p>
                  <div className="p-4 bg-[#3c8639]/5 rounded-xl border border-[#3c8639]/10 flex items-center space-x-3">
                    <Building2 className="w-9 h-9 text-[#3c8639] shrink-0" />
                    <p className="text-xs text-gray-600">
                      <strong>模板说明：</strong>本弹窗用于展示“详情信息分层披露”交互模式，图片与文案均已替换为本地概念素材。
                    </p>
                  </div>
                </>
              )}

              {activeModal === 'intro' && (
                <>
                  <div className="aspect-video w-full rounded-xl overflow-hidden bg-gray-100 border border-gray-200">
                    <img
                      src="./images/brand-origin.webp"
                      alt="探秘云岚生态山脉"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h4 className="font-semibold text-[#3c8639] text-base font-serif">云岚山谷 · 高海拔生态生境概念设定</h4>
                  <p>
                    在虚构品牌“云岚本草”的视觉设定中，高海拔云雾山谷常年温润清冷，山石林下形成稳定的生态微气候，缓慢滋养出温润质感的草本原料。
                  </p>
                  <p>
                    整个首页采用五屏全幅滚动结构：从山野意境切入，依次过渡到核心原料轮播、工艺资质、空间展厅与人才文化，完整覆盖品牌官网的信息叙事动线。
                  </p>
                </>
              )}
            </div>

            <div className="p-4 bg-gray-100 border-t border-gray-200 flex justify-end shrink-0">
              <button
                onClick={() => setActiveModal(null)}
                className="px-5 py-2 bg-[#3c8639] hover:bg-[#072a16] text-white text-xs font-semibold rounded-[6px] transition-colors cursor-pointer"
              >
                我知道了
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
