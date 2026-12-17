import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { PageId } from '../types';
import ScrollDownIndicator from '../components/ScrollDownIndicator';

interface ProductsProps {
  onNavigate: (page: PageId) => void;
  onSelectProduct: (productId: string) => void;
}

export default function Products({ onSelectProduct }: ProductsProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const scrollToSection2 = () => {
    const sec2 = document.getElementById('products-section-2');
    if (sec2) {
      const top = sec2.offsetTop - 80;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    } else {
      window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const carouselCards = [
    {
      id: 1,
      title: '云岚高山生态产区',
      desc: '云雾山林仿野生抚育，恪守自然生长节律，源头洁净可控。',
      image: './images/brand-origin.webp',
    },
    {
      id: 2,
      title: '低温物理萃取与精细工艺',
      desc: '温和物理工艺结合标准化质量管控，完整保留本草天然风味。',
      image: './images/brand-craft.webp',
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselCards.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [carouselCards.length]);

  const handleNext = () => setCurrentSlide((prev) => (prev + 1) % carouselCards.length);
  const handlePrev = () => setCurrentSlide((prev) => (prev - 1 + carouselCards.length) % carouselCards.length);

  return (
    <div className="font-sans bg-[#FAF8F5] min-h-screen pb-24">

      {/* 1. BANNER */}
      <section className="relative h-[50vh] md:h-screen min-h-[640px] w-full overflow-hidden bg-[#2f6f2d] flex items-center justify-center text-center pt-12 md:pt-16">
        <div className="absolute inset-0 z-0">
          <img
            src="./images/herb-ingredients.webp"
            alt="产品中心"
            className="w-full h-full object-cover"
            loading="eager"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/20 to-black/35" />
        </div>

        <div className="relative z-10 px-4 max-w-4xl mx-auto space-y-2">
          <h1 className="text-[32px] md:text-[46px] font-bold font-serif text-white tracking-[0.12em] leading-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)]">
            产品中心
          </h1>
          <p className="text-[14px] md:text-[18px] font-mono tracking-[0.3em] text-white/95 uppercase font-semibold drop-shadow">
            PRODUCTS
          </p>
        </div>

        <ScrollDownIndicator className="hidden md:flex" onClick={scrollToSection2} />
      </section>

      {/* 2. PRODUCT CARDS */}
      <section id="products-section-2" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 md:mt-16 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-12 max-w-6xl mx-auto">

          <div
            onClick={() => onSelectProduct('ganoderma')}
            className="bg-white rounded-2xl md:rounded-3xl border border-gray-200/80 shadow-md md:shadow-lg hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 cursor-pointer overflow-hidden flex flex-row md:flex-col items-center group p-3.5 sm:p-4 md:p-6 gap-4 md:gap-0"
          >
            <div className="w-5/12 sm:w-4/12 md:w-full aspect-square md:aspect-[4/3] flex-shrink-0 overflow-hidden rounded-xl md:rounded-2xl bg-gray-50 border border-gray-100 md:mb-6">
              <img
                src="./images/product-spore.webp"
                alt="云岚臻萃破壁本草粉"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            <div className="w-7/12 sm:w-8/12 md:w-full text-left space-y-2 md:space-y-3 flex flex-col justify-center">
              <h2 className="text-[16px] sm:text-[18px] md:text-[24px] font-bold font-serif text-black tracking-wide leading-snug">
                云岚臻萃破壁本草粉 (25g)
              </h2>
              <div className="inline-block px-3 py-1.5 md:px-4 md:py-2 bg-[#3c8639] text-white rounded-lg md:rounded-xl text-[13px] md:text-[16px] font-serif font-bold shadow-sm w-fit">
                建议零售价：¥399
              </div>
            </div>
          </div>

          <div
            onClick={() => onSelectProduct('dendrobium')}
            className="bg-white rounded-2xl md:rounded-3xl border border-gray-200/80 shadow-md md:shadow-lg hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 cursor-pointer overflow-hidden flex flex-row md:flex-col items-center group p-3.5 sm:p-4 md:p-6 gap-4 md:gap-0"
          >
            <div className="w-5/12 sm:w-4/12 md:w-full aspect-square md:aspect-[4/3] flex-shrink-0 overflow-hidden rounded-xl md:rounded-2xl bg-gray-50 border border-gray-100 md:mb-6">
              <img
                src="./images/product-elixir.webp"
                alt="青溪石斛精粹原液"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            <div className="w-7/12 sm:w-8/12 md:w-full text-left space-y-2 md:space-y-3 flex flex-col justify-center">
              <h2 className="text-[16px] sm:text-[18px] md:text-[24px] font-bold font-serif text-black tracking-wide leading-snug">
                青溪石斛精粹原液 (50mL)
              </h2>
              <div className="inline-block px-3 py-1.5 md:px-4 md:py-2 bg-[#3c8639] text-white rounded-lg md:rounded-xl text-[13px] md:text-[16px] font-serif font-bold shadow-sm w-fit">
                建议零售价：¥398
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 3. CAROUSEL */}
      <section className="mt-14 md:mt-20 px-4 max-w-7xl mx-auto flex flex-col items-center">
        <div className="relative w-full max-w-6xl h-[420px] sm:h-[580px] rounded-3xl overflow-hidden shadow-2xl border border-gray-200/80 bg-[#2f6f2d] group">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0.25 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0.25 }}
              transition={{ duration: 0.45 }}
              className="absolute inset-0 w-full h-full"
            >
              <img
                src={carouselCards[currentSlide].image}
                alt={carouselCards[currentSlide].title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
              <div className="absolute bottom-8 left-6 right-16 text-white text-left space-y-1.5">
                <h3 className="text-xl sm:text-2xl font-serif font-bold drop-shadow">{carouselCards[currentSlide].title}</h3>
                <p className="text-xs sm:text-sm text-white/90 max-w-xl drop-shadow-sm">{carouselCards[currentSlide].desc}</p>
              </div>
            </motion.div>
          </AnimatePresence>

          <button
            onClick={handlePrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/40 text-white hover:bg-[#3c8639] backdrop-blur-md border border-white/25 flex items-center justify-center transition-all cursor-pointer shadow-lg"
            aria-label="上一张展示图"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={handleNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/40 text-white hover:bg-[#3c8639] backdrop-blur-md border border-white/25 flex items-center justify-center transition-all cursor-pointer shadow-lg"
            aria-label="下一张展示图"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="absolute bottom-4 right-8 z-20 flex space-x-2">
            {carouselCards.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  currentSlide === idx ? 'w-8 bg-[#FFD700]' : 'w-2.5 bg-white/50 hover:bg-white/80'
                }`}
                aria-label={`切换到第 ${idx + 1} 张`}
              />
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
