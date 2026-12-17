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
          在云雾缭绕的<strong>高山生态石坡</strong>之间，昼夜温差与林间露水孕育出<strong>胶质清润</strong>、<strong>质感温润</strong>的原生石斛
        </span>
      ),
      countryEnglish: 'China Origin',
      originChinese: '云岚·青溪谷',
      bullets: [
        '生长于高海拔云雾生态林区，远离喧嚣工业环境',
        '顺应草木自然生长节律，坚持林下仿野生抚育',
        '鲜条饱满清润，保留天然本草胶质与柔和风味'
      ],
      image: './images/herb-ingredients.webp'
    },
    {
      title: '云岚高山赤芝',
      descJSX: (
        <span>
          生长于深山天然栎木林荫之下，顺应四季冷暖更替，在温和湿润微气候中凝聚醇厚草本质感
        </span>
      ),
      countryEnglish: 'China Origin',
      originChinese: '云岚·山林区',
      bullets: [
        '坚持天然木段培育，给予菌丝充分的自然生长周期',
        '按时令采收并执行严格物理分级筛查',
        '粉质细腻柔和，还原山野灵芝的本真木香'
      ],
      image: './images/brand-origin.webp'
    },
    {
      title: '寒温带西洋参',
      descJSX: (
        <span>
          生长于北美洲寒温带原始林下土壤，历经漫长冬季蓄积养分，成就五年足龄生长的清润参材
        </span>
      ),
      countryEnglish: 'Canada',
      originChinese: '北美寒温带产区',
      bullets: [
        '严选五年足龄生长规格，质地紧实饱满',
        '漫长低温季节促使根部自然富集活性精华',
        '道地直采，从产区到工坊建立清晰溯源记录'
      ],
      image: './images/brand-craft.webp'
    },
    {
      title: '长白山珍萃人参',
      descJSX: (
        <span>
          扎根于深厚疏松的东北森林腐殖黑土之中，历经四季风雪锤炼，成就东方本草的经典代表
        </span>
      ),
      countryEnglish: 'China',
      originChinese: '长白山产区',
      bullets: [
        '源自高森林覆盖率黑土产区，土壤天然肥沃',
        '顺应自然节律采收，严守足龄选材标准',
        '风味醇厚清雅，与现代轻养方式温和契合'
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
    enter: (dir: number) => ({ x: dir > 0 ? 150 : dir < 0 ? -150 : 0, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir < 0 ? 150 : dir > 0 ? -150 : 0, opacity: 0 })
  };

  return (
    <div id="ingredients-page" className="pt-14 sm:pt-20 bg-[#F5F4F0] min-h-screen font-sans text-gray-800 overflow-x-hidden">
      <section className="pt-4 pb-12 sm:py-16 w-full bg-[#F5F4F0] min-h-[calc(100vh-80px)] flex flex-col items-center justify-center relative">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

          <div className="text-center space-y-1 sm:space-y-2 mb-6 sm:mb-8">
            <h1 className="font-serif font-bold text-black text-2xl sm:text-3xl md:text-[40px] tracking-widest leading-tight">
              全球原料
            </h1>
            <p className="text-[11px] sm:text-xs md:text-[16px] font-mono tracking-[0.3em] text-black/70 uppercase font-medium">
              GLOBAL BOTANICAL ORIGINS
            </p>
          </div>

          <div className="flex items-center justify-center gap-6 lg:gap-12 w-full max-w-[1280px] mx-auto">
            <button
              onClick={handlePrev}
              className="hidden md:flex w-12 h-12 rounded-full bg-[#3c8639] hover:bg-[#124d2b] text-white items-center justify-center transition-all shadow-md cursor-pointer flex-shrink-0"
              aria-label="查看上一种原料"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <div className="w-full max-w-[1120px] px-1">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={currentSlide}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.45 }}
                  className="w-full max-w-[1120px] h-auto md:h-[600px] bg-white rounded-[18px] md:rounded-[24px] border border-gray-200/80 shadow-md relative flex flex-col justify-between overflow-hidden p-2 sm:p-4"
                >
                  <div className="relative w-full h-[220px] sm:h-[320px] md:h-[410px] overflow-hidden rounded-[14px] md:rounded-[18px]">
                    <img
                      src={ingredientsSlides[currentSlide].image}
                      alt={ingredientsSlides[currentSlide].title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-l from-black/55 via-black/20 to-transparent" />

                    <div className="absolute right-4 sm:right-6 md:right-8 top-1/2 -translate-y-1/2 w-[88%] sm:w-[70%] md:w-[48%] z-20 flex flex-col justify-center text-left">
                      <h2 className="font-serif font-bold text-white text-lg sm:text-2xl md:text-[30px] tracking-widest leading-tight mb-2 sm:mb-3 drop-shadow">
                        {ingredientsSlides[currentSlide].title}
                      </h2>
                      <p className="text-white/95 text-xs sm:text-sm md:text-[15px] leading-[1.65] font-serif font-light drop-shadow-sm">
                        {ingredientsSlides[currentSlide].descJSX}
                      </p>
                    </div>

                    <img
                      src="./images/origin-seal.svg"
                      alt="云岚优选印章"
                      className="absolute bottom-2 right-2 md:bottom-3 md:right-4 z-10 w-14 sm:w-20 md:w-24 aspect-square object-contain pointer-events-none opacity-95"
                    />
                  </div>

                  {/* Mobile Lower Section */}
                  <div className="md:hidden w-full bg-white pt-3 pb-1 px-1 flex flex-col space-y-2.5">
                    <div className="flex items-center justify-between border-b border-gray-200 pb-2">
                      <div className="flex items-center space-x-2">
                        <div className="bg-[#3c8639] rounded-md px-2 py-1">
                          <img src="./images/logo.svg" alt="云岚本草" className="h-5 w-auto object-contain" />
                        </div>
                        <span className="text-black font-serif font-bold text-xs">山野清韵 · 东方本草</span>
                      </div>
                      <div className="text-right flex flex-col items-end pl-2">
                        <span className="font-serif text-black/60 text-[11px] uppercase">{ingredientsSlides[currentSlide].countryEnglish}</span>
                        <span className="font-serif font-bold text-black text-xs mt-0.5">{ingredientsSlides[currentSlide].originChinese}</span>
                      </div>
                    </div>

                    <div className="space-y-1.5 text-left px-0.5">
                      {ingredientsSlides[currentSlide].bullets.map((bullet, idx) => (
                        <p key={idx} className="text-black text-xs leading-snug font-serif flex items-start">
                          <span className="mr-2 mt-1.5 w-1.5 h-1.5 rounded-full bg-[#3c8639] flex-shrink-0" />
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
                        让东方本草智慧{"\n"}成为健康生活的日常
                      </p>
                    </div>

                    <div className="w-[18%] flex flex-col justify-center text-left pl-4 pr-3">
                      <span className="font-serif font-medium text-black/60 text-[12px] uppercase tracking-wider">{ingredientsSlides[currentSlide].countryEnglish}</span>
                      <span className="font-serif font-bold text-black text-[15px] tracking-wider mt-1">{ingredientsSlides[currentSlide].originChinese}</span>
                    </div>

                    <div className="w-[48%] flex flex-col justify-center text-left pl-5 space-y-1.5">
                      {ingredientsSlides[currentSlide].bullets.map((bullet, idx) => (
                        <p key={idx} className="text-black text-[14px] leading-[1.5] font-serif flex items-start">
                          <span className="mr-2.5 mt-2 w-1.5 h-1.5 rounded-full bg-[#3c8639] flex-shrink-0" />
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
              className="hidden md:flex w-12 h-12 rounded-full bg-[#3c8639] hover:bg-[#124d2b] text-white items-center justify-center transition-all shadow-md cursor-pointer flex-shrink-0"
              aria-label="查看下一种原料"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          <div className="flex md:hidden justify-center items-center space-x-4 mt-5">
            <button onClick={handlePrev} className="w-11 h-11 flex items-center justify-center rounded-full bg-[#3c8639] text-white cursor-pointer" aria-label="上一张">
              <ChevronLeft size={18} />
            </button>
            <span className="text-xs font-serif text-black/70">
              {currentSlide + 1} / {ingredientsSlides.length}
            </span>
            <button onClick={handleNext} className="w-11 h-11 flex items-center justify-center rounded-full bg-[#3c8639] text-white cursor-pointer" aria-label="下一张">
              <ChevronRight size={18} />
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
                aria-label={`切换到第 ${idx + 1} 张原料`}
              />
            ))}
          </div>

          <div className="max-w-[760px] mx-auto text-center mt-4 px-4">
            <p className="text-[#3c8639] text-[14px] md:text-[16px] leading-[1.8] font-serif font-light">
              产地不同，海拔与气候各异，本草的自然风味便各有千秋。云岚本草循着道地风物习性，从源头到成品一路把关。
            </p>
          </div>

        </div>
      </section>
    </div>
  );
}
