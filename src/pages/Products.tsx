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
      const navHeight = 80;
      const top = sec2.offsetTop - navHeight;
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
      tag: '01 / 生态源头',
      title: '云岚高山生态示范产区',
      desc: '云雾山林生态抚育理念，从源头把控本草生长洁净环境与节律。',
      image: './images/product-spore.webp',
    },
    {
      id: 2,
      tag: '02 / 现代工艺',
      title: '低温萃取 & 精细品质管控',
      desc: '温和物理工艺结合标准质量管控流程，保留本草天然质感与风味。',
      image: './images/product-elixir.webp',
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselCards.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [carouselCards.length]);

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % carouselCards.length);
  };

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + carouselCards.length) % carouselCards.length);
  };

  return (
    <div className="font-sans select-none animate-fade-in bg-[#FAF8F5] min-h-screen pb-24">

      {/* 1. FIRST SCREEN FULL BANNER AREA */}
      <section className="relative h-[42vh] md:h-screen w-full overflow-hidden bg-[#2f6f2d] flex items-center justify-center text-center pt-12 md:pt-16">
        <div className="absolute inset-0 z-0">
          <img
            src="./images/herb-ingredients.webp"
            alt="产品中心背景"
            className="w-full h-full object-cover"
            loading="eager"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/15 to-black/30" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="relative z-10 px-4 max-w-4xl mx-auto space-y-1.5 md:space-y-3"
        >
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
            className="text-[32px] md:text-[46px] font-bold font-serif text-white tracking-[0.12em] leading-tight drop-shadow"
          >
            产品中心
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
            className="text-[14px] md:text-[20px] font-mono tracking-[0.3em] text-white/90 uppercase font-bold"
          >
            PRODUCTS
          </motion.p>
        </motion.div>

        <ScrollDownIndicator className="hidden md:flex" onClick={scrollToSection2} />
      </section>

      {/* 2. CORE PRODUCT CARDS DISPLAY AREA */}
      <section id="products-section-2" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 md:mt-16 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-12 max-w-5xl mx-auto">

          {/* PRODUCT CARD 1 */}
          <div
            onClick={() => onSelectProduct('ganoderma')}
            className="bg-white rounded-2xl md:rounded-3xl border border-gray-200/80 shadow-md md:shadow-lg hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 cursor-pointer overflow-hidden flex flex-row md:flex-col items-center group p-3.5 sm:p-4 md:p-6 gap-3.5 md:gap-0"
          >
            <div className="w-5/12 sm:w-4/12 md:w-full aspect-square md:aspect-[4/3] flex-shrink-0 overflow-hidden rounded-xl md:rounded-2xl bg-gray-50 border border-gray-100 md:mb-6">
              <img
                src="./images/product-spore.webp"
                alt="云岚臻萃破壁本草粉"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            <div className="w-7/12 sm:w-8/12 md:w-full text-left space-y-2 md:space-y-3 flex flex-col justify-center">
              <h3 className="text-[16px] sm:text-[18px] md:text-[24px] font-bold font-serif text-black tracking-wide leading-snug">
                云岚臻萃破壁本草粉 (25g)
              </h3>
              <div className="inline-block px-2.5 py-1 md:px-4 md:py-2 bg-[#3c8639] text-white rounded-lg md:rounded-xl text-[13px] md:text-[16px] font-serif font-bold border border-[#3c8639] shadow-sm w-fit">
                参考定价：¥399（示例）
              </div>
            </div>
          </div>

          {/* PRODUCT CARD 2 */}
          <div
            onClick={() => onSelectProduct('dendrobium')}
            className="bg-white rounded-2xl md:rounded-3xl border border-gray-200/80 shadow-md md:shadow-lg hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 cursor-pointer overflow-hidden flex flex-row md:flex-col items-center group p-3.5 sm:p-4 md:p-6 gap-3.5 md:gap-0"
          >
            <div className="w-5/12 sm:w-4/12 md:w-full aspect-square md:aspect-[4/3] flex-shrink-0 overflow-hidden rounded-xl md:rounded-2xl bg-gray-50 border border-gray-100 md:mb-6">
              <img
                src="./images/product-elixir.webp"
                alt="青溪石斛精粹原浆"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            <div className="w-7/12 sm:w-8/12 md:w-full text-left space-y-2 md:space-y-3 flex flex-col justify-center">
              <h3 className="text-[16px] sm:text-[18px] md:text-[24px] font-bold font-serif text-black tracking-wide leading-snug">
                青溪石斛精粹原浆 (100mL)
              </h3>
              <div className="inline-block px-2.5 py-1 md:px-4 md:py-2 bg-[#3c8639] text-white rounded-lg md:rounded-xl text-[13px] md:text-[16px] font-serif font-bold border border-[#3c8639] shadow-sm w-fit">
                参考定价：¥398（示例）
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 3. CAROUSEL CARD SECTION */}
      <section className="mt-16 md:mt-24 px-4 max-w-7xl mx-auto flex flex-col items-center">
        <div className="relative w-full max-w-[1000px] h-[400px] sm:h-[540px] rounded-3xl overflow-hidden shadow-2xl border border-gray-200/80 bg-[#2f6f2d] group">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.65, ease: 'easeInOut' }}
              className="absolute inset-0 w-full h-full"
            >
              <img
                src={carouselCards[currentSlide].image}
                alt={carouselCards[currentSlide].title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
              <div className="absolute bottom-8 left-6 right-16 text-white text-left space-y-1.5">
                <span className="text-xs font-mono tracking-widest text-[#FFD700] uppercase">{carouselCards[currentSlide].tag}</span>
                <h4 className="text-xl sm:text-2xl font-serif font-bold">{carouselCards[currentSlide].title}</h4>
                <p className="text-xs sm:text-sm text-white/85 max-w-xl">{carouselCards[currentSlide].desc}</p>
              </div>
            </motion.div>
          </AnimatePresence>

          <button
            onClick={handlePrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/40 text-white hover:bg-[#FFD700] hover:text-[#3c8639] backdrop-blur-md border border-white/20 flex items-center justify-center transition-all duration-300 cursor-pointer shadow-lg"
            aria-label="上一张展示图"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={handleNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/40 text-white hover:bg-[#FFD700] hover:text-[#3c8639] backdrop-blur-md border border-white/20 flex items-center justify-center transition-all duration-300 cursor-pointer shadow-lg"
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
                  currentSlide === idx
                    ? 'w-8 bg-[#FFD700]'
                    : 'w-2.5 bg-white/40 hover:bg-white/70'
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
