import React, { useEffect } from 'react';
import ScrollDownIndicator from '../components/ScrollDownIndicator';

interface MuseumProps {
  onNavigate: (page: string) => void;
}

export default function Museum({ onNavigate }: MuseumProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const spaces = [
    {
      title: '文化长廊',
      align: 'right',
      image: './images/hero-mountain.webp',
      line1: '一步踏入，便走进东方草本美学的来路。',
      line2: '从深山风物到杯中日常，每一段自然故事在此安静陈列。'
    },
    {
      title: '产品陈列区',
      align: 'left',
      image: './images/product-spore.webp',
      line1: '山野本源，克制器形——',
      line2: '让每一份草本器皿都以纯净舒展的姿态与你相遇。'
    },
    {
      title: '雅集茶室',
      align: 'right',
      image: './images/brand-career.webp',
      line1: '以茶相待，以诚会友。',
      line2: '温润原木与自然天光，留出从容对话的空间。'
    }
  ];

  return (
    <div className="bg-[#2f6f2d] min-h-screen font-sans text-white">

      {/* 空间展厅首屏 */}
      <section className="relative h-screen min-h-[600px] w-full overflow-hidden flex items-center justify-center text-center bg-[#2f6f2d]">
        <div className="absolute inset-0 z-0">
          <img
            src="./images/brand-museum.webp"
            alt="品牌空间展厅"
            className="w-full h-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/15 to-black/30" />
        </div>

        <div className="relative z-10 mx-4 max-w-2xl w-full text-center space-y-2">
          <h1 className="text-3xl md:text-[44px] font-bold font-serif text-white leading-tight tracking-[0.08em] drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)]">
            品牌空间展厅
          </h1>
          <p className="text-base md:text-[18px] font-mono text-white/95 tracking-[0.22em] uppercase drop-shadow">
            BRAND EXHIBITION HALL
          </p>
        </div>

        <ScrollDownIndicator />
      </section>

      {/* 空间子板块（精简为紧凑三景） */}
      {spaces.map((sp) => (
        <section
          key={sp.title}
          className={`relative h-[82vh] min-h-[540px] w-full overflow-hidden flex items-center bg-[#2f6f2d] px-6 sm:px-16 md:px-24 ${
            sp.align === 'right' ? 'justify-end text-right' : 'justify-start text-left'
          }`}
        >
          <div className="absolute inset-0 z-0">
            <img src={sp.image} alt={sp.title} className="w-full h-full object-cover" loading="lazy" />
            <div
              className={`absolute inset-0 ${
                sp.align === 'right'
                  ? 'bg-gradient-to-l from-black/45 via-black/15 to-transparent'
                  : 'bg-gradient-to-r from-black/45 via-black/15 to-transparent'
              }`}
            />
          </div>

          <div className={`relative z-10 max-w-xl sm:max-w-2xl ${sp.align === 'right' ? 'text-right' : 'text-left'}`}>
            <h2 className="text-[24px] md:text-[34px] font-bold font-serif text-white leading-tight tracking-[0.04em] mb-2.5 drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)]">
              {sp.title}
            </h2>
            <p className="text-[16px] md:text-[20px] font-serif text-white/95 leading-snug drop-shadow mb-1.5">
              {sp.line1}
            </p>
            <p className="text-[16px] md:text-[20px] font-serif text-white/90 leading-snug drop-shadow">
              {sp.line2}
            </p>
          </div>
        </section>
      ))}

      <div className="bg-[#FAF8F5] py-12 px-4 text-center">
        <button
          onClick={() => onNavigate('products')}
          className="min-h-[44px] px-8 py-3 bg-[#3c8639] hover:bg-[#2d662b] text-white rounded-full font-serif font-bold text-sm tracking-wider shadow-md transition-colors cursor-pointer"
        >
          前往产品中心
        </button>
      </div>

    </div>
  );
}
