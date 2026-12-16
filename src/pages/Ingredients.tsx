import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface IngredientsProps {
  onNavigate: (page: string) => void;
  anchor?: string;
}

export default function Ingredients({ anchor }: IngredientsProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);

  const ingredientsSlides = [
    {
      title: '青溪生态石斛',
      descJSX: (
        <span>
          在云雾缭绕的<strong>高山生态石坡</strong>之间，昼夜温差与林间露水共同孕育出<strong>胶质清润</strong>、<strong>质感温润</strong>的本草概念标本
        </span>
      ),
      countryEnglish: 'Concept Origin',
      originChinese: '云岚·青溪谷',
      bullets: [
        '概念设定于高海拔云雾生态林区，远离城市工业喧嚣',
        '顺应草木自然生长节律，强调林下仿野生抚育理念',
        '展示图文卡片在“原点背书+卖点提炼”中的视觉结构'
      ],
      image: './images/herb-ingredients.webp'
    },
    {
      title: '云岚高山赤芝',
      descJSX: (
        <span>
          生长于深山天然栎木林荫之下，顺应四季冷暖更替，在温和湿润微气候中凝聚醇厚草本质感。
        </span>
      ),
      countryEnglish: 'Concept Origin',
      originChinese: '云岚·山林区',
      bullets: [
        '采用天然木段培育概念设定，强调生长周期的耐心等待',
        '按时令采收并建立基础物理筛分记录',
        '本卡片用于演示多产区原料切换交互与图文排版'
      ],
      image: './images/brand-origin.webp'
    },
    {
      title: '寒温带西洋参',
      descJSX: (
        <span>
          模拟北美寒温带森林土壤孕育逻辑，展现跨地域原料选材在品牌全局视野中的信息呈现方式。
        </span>
      ),
      countryEnglish: 'Global Concept',
      originChinese: '寒温带生态区',
      bullets: [
        '严选足龄生长概念规格，呈现清晰可查的原料档案字段',
        '保留冬季低温慢蓄的生态风土故事线',
        '支持键盘左右方向键及点击圆点平滑切换'
      ],
      image: './images/brand-craft.webp'
    },
    {
      title: '长白山珍萃人参',
      descJSX: (
        <span>
          在深厚疏松的腐殖林土与清冽气候中缓慢扎根，构成东方传统草本选材谱系中的代表风物。
        </span>
      ),
      countryEnglish: 'Concept Origin',
      originChinese: '北境林区示例',
      bullets: [
        '展示深色底图搭配白色文字与渐变遮罩的高对比度方案',
        '统一搭配右侧矢量优选印章，保持跨页视觉一致性',
        '全本地轻量 WebP 图片，消除外链加载延迟'
      ],
      image: './images/hero-mountain.webp'
    }
  ];

  useEffect(() => {
    if (anchor !== undefined && anchor !== null && anchor !== '') {
      const idx = parseInt(anchor, 10);
      if (!isNaN(idx) && idx >= 0 && idx < ingredientsSlides.length) {
        setCurrentSlide(idx);
      }
    }
  }, [anchor]);

  const handlePrev = () => {
    setDirection(-1);
    setCurrentSlide((prev) => (prev - 1 + ingredientsSlides.length) % ingredientsSlides.length);
  };

  const handleNext = () => {
    setDirection(1);
    setCurrentSlide((prev) => (prev + 1) % ingredientsSlides.length);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') handlePrev();
      else if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const slideVariants = {
    enter: (dir: number) => ({ x: dir > 0 ? 180 : dir < 0 ? -180 : 0, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir < 0 ? 180 : dir > 0 ? -180 : 0, opacity: 0 })
  };

  return (
    <div id="ingredients-page" className="pt-14 sm:pt-20 select-none bg-[#F5F4F0] min-h-screen font-sans text-gray-800 overflow-x-hidden">
      <section className="pt-4 pb-10 sm:py-16 w-full bg-[#F5F4F0] flex flex-col items-center justify-center relative">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

          <div className="text-center space-y-1 sm:space-y-2 mb-4 sm:mb-8">
            <h1 className="font-serif font-bold text-black text-2xl sm:text-3xl md:text-[42px] tracking-widest leading-tight">
              全球原料
            </h1>
            <p className="text-[11px] sm:text-xs md:text-[18px] font-mono tracking-[0.3em] text-black/75 uppercase font-medium">
              GLOBAL BOTANICAL ORIGINS
            </p>
          </div>

          <div className="flex items-center justify-center gap-6 lg:gap-14 w-full max-w-[1280px] mx-auto">
            <button
              onClick={handlePrev}
              className="hidden md:flex w-14 h-14 rounded-full bg-[#3c8639] hover:bg-[#124d2b] hover:scale-110 text-white items-center justify-center transition-all duration-300 shadow-md cursor-pointer flex-shrink-0"
              aria-label="查看上一种原料"
            >
              <ChevronLeft className="w-6 h-6 stroke-2" />
            </button>

            <div className="w-full max-w-[930px] px-1">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={currentSlide}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
                  className="w-full max-w-[930px] h-auto md:h-[580px] bg-white rounded-[18px] md:rounded-[24px] border border-gray-200/80 shadow-[0_4px_24px_rgba(0,0,0,0.05)] relative flex flex-col justify-between overflow-hidden p-2 sm:p-4 select-none"
                >
                  <div className="relative w-full h-[230px] sm:h-[330px] md:h-[430px] overflow-hidden rounded-[14px] md:rounded-[18px]">
                    <img
                      src={ingredientsSlides[currentSlide].image}
                      alt={ingredientsSlides[currentSlide].title}
                      className="w-full h-full object-cover select-none pointer-events-none"
                    />
                    <div className="absolute inset-0 bg-gradient-to-l from-black/75 via-black/40 to-transparent" />

                    <div className="absolute right-4 sm:right-6 md:right-8 top-1/2 -translate-y-1/2 w-[88%] sm:w-[70%] md:w-[48%] z-20 flex flex-col justify-center text-left">
                      <h2 className="font-serif font-bold text-white text-lg sm:text-2xl md:text-[32px] tracking-widest leading-tight mb-2 sm:mb-3 drop-shadow">
                        {ingredientsSlides[currentSlide].title}
                      </h2>
                      <p className="text-white/95 text-xs sm:text-sm md:text-[15px] leading-[1.65] font-serif font-light tracking-wide drop-shadow-sm">
                        {ingredientsSlides[currentSlide].descJSX}
                      </p>
                    </div>

                    <img
                      src="./images/origin-seal.svg"
                      alt="云岚优选印章"
                      className="absolute bottom-2 right-2 md:bottom-3 md:right-4 z-10 w-14 sm:w-20 md:w-24 aspect-square object-contain select-none pointer-events-none opacity-95"
                    />
                  </div>

                  {/* Mobile Lower Section */}
                  <div className="md:hidden w-full bg-white pt-2.5 pb-1 px-1 flex flex-col space-y-2">
                    <div className="flex items-center justify-between border-b border-gray-200 pb-2">
                      <div className="flex items-center space-x-2">
                        <div className="bg-[#3c8639] rounded-md px-2 py-1">
                          <img src="./images/logo.svg" alt="云岚本草" className="h-5 w-auto object-contain" />
                        </div>
                        <p className="text-black font-serif font-bold text-xs leading-tight text-left">
                          山野清韵 · 东方本草
                        </p>
                      </div>
                      <div className="text-right flex flex-col items-end pl-2">
                        <span className="font-serif font-medium text-black/60 text-[11px] uppercase tracking-wider leading-none">
                          {ingredientsSlides[currentSlide].countryEnglish}
                        </span>
                        <span className="font-serif font-bold text-black text-xs tracking-wider mt-1 leading-none">
                          {ingredientsSlides[currentSlide].originChinese}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-1.5 text-left px-0.5">
                      {ingredientsSlides[currentSlide].bullets.map((bullet, idx) => (
                        <p key={idx} className="text-black text-xs leading-snug font-serif font-normal flex items-start">
                          <span className="mr-2 mt-1.5 w-1.5 h-1.5 rounded-full bg-[#3c8639] flex-shrink-0 inline-block" />
                          <span>{bullet}</span>
                        </p>
                      ))}
                    </div>
                  </div>

                  {/* Desktop Lower Section */}
                  <div className="hidden md:flex w-full bg-white py-2 px-3 flex-row items-stretch justify-between divide-x divide-gray-200 flex-grow">
                    <div className="w-[34%] flex flex-row items-center justify-center space-x-3 pr-4">
                      <div className="bg-[#3c8639] rounded-lg px-2.5 py-1.5 shrink-0">
                        <img src="./images/logo.svg" alt="云岚本草" className="h-8 w-auto object-contain" />
                      </div>
                      <p className="text-black font-serif font-bold text-[15px] leading-snug text-left">
                        让东方草本美学{"\n"}成为健康生活的日常
                      </p>
                    </div>

                    <div className="w-[18%] flex flex-col justify-center text-left pl-4 pr-3">
                      <span className="font-serif font-medium text-black/60 text-[13px] uppercase tracking-wider leading-none">
                        {ingredientsSlides[currentSlide].countryEnglish}
                      </span>
                      <span className="font-serif font-bold text-black text-[15px] tracking-wider mt-1.5 leading-none">
                        {ingredientsSlides[currentSlide].originChinese}
                      </span>
                    </div>

                    <div className="w-[48%] flex flex-col justify-center text-left pl-5 space-y-1.5">
                      {ingredientsSlides[currentSlide].bullets.map((bullet, idx) => (
                        <p key={idx} className="text-black text-[14px] leading-[1.5] font-serif font-normal flex items-start">
                          <span className="mr-2.5 mt-2 w-1.5 h-1.5 rounded-full bg-[#3c8639] flex-shrink-0 inline-block" />
                          <span>{bullet}</span>
                        </p>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <button
              onClick={handleNext}
              className="hidden md:flex w-14 h-14 rounded-full bg-[#3c8639] hover:bg-[#124d2b] hover:scale-105 text-white items-center justify-center transition-all duration-300 shadow-md cursor-pointer flex-shrink-0"
              aria-label="查看下一种原料"
            >
              <ChevronRight className="w-6 h-6 stroke-2" />
            </button>
          </div>

          <div className="flex md:hidden justify-center items-center space-x-4 mt-5">
            <button onClick={handlePrev} className="p-2.5 rounded-full bg-[#3c8639] text-white cursor-pointer" aria-label="上一张">
              <ChevronLeft size={16} />
            </button>
            <span className="text-xs font-serif text-black/70">
              {currentSlide + 1} / {ingredientsSlides.length}
            </span>
            <button onClick={handleNext} className="p-2.5 rounded-full bg-[#3c8639] text-white cursor-pointer" aria-label="下一张">
              <ChevronRight size={16} />
            </button>
          </div>

          <div className="flex justify-center items-center space-x-3 mt-5 mb-2">
            {ingredientsSlides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setDirection(idx > currentSlide ? 1 : -1);
                  setCurrentSlide(idx);
                }}
                className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  currentSlide === idx ? 'w-7 bg-[#3c8639]' : 'w-2.5 bg-[#3c8639]/25 hover:bg-[#3c8639]/50'
                }`}
                aria-label={`切换到第 ${idx + 1} 张原料卡片`}
              />
            ))}
          </div>

          <div className="max-w-[850px] mx-auto text-center mt-4 px-4">
            <div className="text-[#3c8639] text-[14px] md:text-[17px] leading-[1.8] font-serif font-light tracking-wide text-center flex flex-col items-center">
              <span>产地不同，海拔与气候各异，本草的自然风味便各有千秋。</span>
              <span>云岚本草概念模板以“原料档案 + 视觉叙事”结构，完整呈现产区溯源之美。</span>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
