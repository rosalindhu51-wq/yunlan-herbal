import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PageId } from '../types';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useSectionScroll } from '../hooks/useSectionScroll';

interface NewsListProps {
  onNavigate: (page: PageId) => void;
  onSelectArticle: (articleId: 'charity' | 'traceability' | 'awards' | 'reviews') => void;
}

export default function NewsList({ onSelectArticle }: NewsListProps) {
  const [currentValleySlide, setCurrentValleySlide] = useState(0);

  useSectionScroll();

  const valleySlides = [
    {
      id: 0,
      image: './images/brand-origin.webp',
      subtitle: '云岚山谷生态生境 · 沉浸式产地风貌展示',
    },
    {
      id: 1,
      image: './images/hero-mountain.webp',
      subtitle: '晨雾林海微气候 · 自然生长节律示意',
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentValleySlide((prev) => (prev + 1) % valleySlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [valleySlides.length]);

  const handleNextSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentValleySlide((prev) => (prev + 1) % valleySlides.length);
  };

  const handlePrevSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentValleySlide((prev) => (prev - 1 + valleySlides.length) % valleySlides.length);
  };

  return (
    <div className="pt-0 font-sans select-none animate-fade-in bg-[#2f6f2d]">
      <div className="flex flex-col">

        {/* 1. 社会公益 */}
        <section
          onClick={() => onSelectArticle('charity')}
          className="relative h-screen min-h-[600px] w-full overflow-hidden bg-[#2f6f2d] flex items-center justify-start group cursor-pointer"
        >
          <div className="absolute inset-0 z-0">
            <img
              src="./images/brand-origin.webp"
              alt="社会公益"
              className="w-full h-full object-cover transition-transform duration-[8s] group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/10 to-black/30" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="absolute top-32 sm:top-40 left-1/2 -translate-x-1/2 z-20 text-center px-4 space-y-2 pointer-events-none w-full max-w-4xl"
          >
            <h1 className="text-3xl md:text-[42px] font-bold font-serif text-white tracking-[0.08em] drop-shadow">
              社会公益
            </h1>
            <p className="text-base md:text-[20px] font-mono tracking-[0.3em] text-white/90 uppercase font-medium">
              SOCIAL WELFARE
            </p>
            <div className="text-[#FFD700] font-bold font-serif text-lg md:text-[22px] tracking-widest pt-1">
              社区暖阳公益行（演示）
            </div>
          </motion.div>

          <div className="absolute right-12 bottom-12 hidden md:flex items-center space-x-3 text-white/50 text-xs tracking-widest font-mono z-20">
            <span>01</span>
            <div className="w-12 h-[1px] bg-white/30" />
            <span>04</span>
          </div>
        </section>

        {/* 2. 溯源活动 */}
        <section
          onClick={() => onSelectArticle('traceability')}
          className="relative h-screen min-h-[600px] w-full overflow-hidden bg-[#2f6f2d] flex items-center justify-start group cursor-pointer"
        >
          <div className="absolute inset-0 z-0">
            <img
              src="./images/hero-mountain.webp"
              alt="溯源活动"
              className="w-full h-full object-cover transition-transform duration-[8s] group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/10 to-black/30" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="absolute top-32 sm:top-40 left-1/2 -translate-x-1/2 z-20 text-center px-4 space-y-2 pointer-events-none w-full max-w-4xl"
          >
            <h1 className="text-3xl md:text-[42px] font-bold font-serif text-white tracking-[0.08em] drop-shadow">
              溯源活动
            </h1>
            <p className="text-base md:text-[20px] font-mono tracking-[0.3em] text-white/90 uppercase font-medium">
              TRACEABILITY ACTIVITY
            </p>
          </motion.div>

          <div className="absolute right-12 bottom-12 hidden md:flex items-center space-x-3 text-white/50 text-xs tracking-widest font-mono z-20">
            <span>02</span>
            <div className="w-12 h-[1px] bg-white/30" />
            <span>04</span>
          </div>
        </section>

        {/* 3. 云岚山谷生态轮播 */}
        <section className="relative h-screen min-h-[600px] w-full overflow-hidden bg-[#2f6f2d] flex items-center justify-start group select-none">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentValleySlide}
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.7, ease: 'easeInOut' }}
              className="absolute inset-0 w-full h-full z-0"
            >
              <img
                src={valleySlides[currentValleySlide].image}
                alt="云岚山谷溯源"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/10 to-black/30" />
            </motion.div>
          </AnimatePresence>

          <div className="absolute top-32 sm:top-40 left-1/2 -translate-x-1/2 z-20 text-center px-4 space-y-2 pointer-events-none w-full max-w-4xl">
            <h1 className="text-[28px] md:text-[36px] font-bold font-serif text-white tracking-[0.08em] drop-shadow">
              云岚山谷生态探访
            </h1>
            <p className="text-sm md:text-[18px] font-mono tracking-[0.28em] text-white/90 uppercase font-medium">
              YUNLAN VALLEY TRACEABILITY
            </p>
            <div className="text-[#FFD700] font-bold font-serif text-base sm:text-lg tracking-widest pt-1">
              {valleySlides[currentValleySlide].subtitle}
            </div>
          </div>

          <button
            onClick={handlePrevSlide}
            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-black/45 text-white hover:bg-white hover:text-gray-900 backdrop-blur-md border border-white/20 flex items-center justify-center transition-all cursor-pointer shadow-lg"
            aria-label="上一张照片"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={handleNextSlide}
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-black/45 text-white hover:bg-white hover:text-gray-900 backdrop-blur-md border border-white/20 flex items-center justify-center transition-all cursor-pointer shadow-lg"
            aria-label="下一张照片"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex space-x-3">
            {valleySlides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentValleySlide(idx)}
                className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  currentValleySlide === idx ? 'w-8 bg-white' : 'w-2.5 bg-white/40 hover:bg-white/70'
                }`}
                aria-label={`查看第 ${idx + 1} 张`}
              />
            ))}
          </div>

          <div className="absolute right-12 bottom-12 hidden md:flex items-center space-x-3 text-white/50 text-xs tracking-widest font-mono z-20">
            <span>03</span>
            <div className="w-12 h-[1px] bg-white/30" />
            <span>04</span>
          </div>
        </section>

        {/* 4. 口碑见证 */}
        <section
          onClick={() => onSelectArticle('reviews')}
          className="relative h-screen min-h-[600px] w-full overflow-hidden bg-[#2f6f2d] flex items-center justify-start group cursor-pointer"
        >
          <div className="absolute inset-0 z-0">
            <img
              src="./images/brand-museum.webp"
              alt="口碑见证"
              className="w-full h-full object-cover transition-transform duration-[8s] group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/10 to-black/30" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="absolute top-32 sm:top-40 left-1/2 -translate-x-1/2 z-20 text-center px-4 space-y-2 pointer-events-none w-full max-w-4xl"
          >
            <h1 className="text-3xl md:text-[42px] font-bold font-serif text-white tracking-[0.08em] drop-shadow">
              口碑见证
            </h1>
            <p className="text-base md:text-[20px] font-mono tracking-[0.3em] text-white/90 uppercase font-medium">
              WORD-OF-MOUTH TESTIMONY
            </p>
          </motion.div>

          <div className="absolute right-12 bottom-12 hidden md:flex items-center space-x-3 text-white/50 text-xs tracking-widest font-mono z-20">
            <span>04</span>
            <div className="w-12 h-[1px] bg-white/30" />
            <span>04</span>
          </div>
        </section>

      </div>
    </div>
  );
}
