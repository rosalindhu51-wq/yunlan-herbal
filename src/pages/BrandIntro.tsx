import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

interface BrandIntroProps {
  onNavigate: (page: string, anchor?: string) => void;
  anchor?: string;
}

interface MobileTimelineSectionProps {
  timelineYears: string[];
  timelineEvents: { [key: string]: { text: string; image: string } };
  selectedTimelineYear: string;
  setSelectedTimelineYear: (year: string) => void;
}

function MobileTimelineSection({
  timelineYears,
  timelineEvents,
  selectedTimelineYear,
  setSelectedTimelineYear,
}: MobileTimelineSectionProps) {
  const [slideDirection, setSlideDirection] = useState<'left' | 'right'>('right');
  const selectedIndex = timelineYears.indexOf(selectedTimelineYear);
  const safeIndex = selectedIndex >= 0 ? selectedIndex : 0;
  const currentTimelineEvent = timelineEvents[selectedTimelineYear] || timelineEvents['2018'];

  const touchStartX = useRef(0);
  const touchStartY = useRef(0);

  const handlePrev = () => {
    if (safeIndex > 0) {
      setSlideDirection('left');
      setSelectedTimelineYear(timelineYears[safeIndex - 1]);
    }
  };

  const handleNext = () => {
    if (safeIndex < timelineYears.length - 1) {
      setSlideDirection('right');
      setSelectedTimelineYear(timelineYears[safeIndex + 1]);
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 1) {
      touchStartX.current = e.touches[0].clientX;
      touchStartY.current = e.touches[0].clientY;
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length === 1) {
      const dx = Math.abs(e.touches[0].clientX - touchStartX.current);
      const dy = Math.abs(e.touches[0].clientY - touchStartY.current);
      if (dx > dy && dx > 8) e.stopPropagation();
    }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (e.changedTouches.length === 1) {
      const dx = e.changedTouches[0].clientX - touchStartX.current;
      const dy = e.changedTouches[0].clientY - touchStartY.current;
      if (Math.abs(dx) > 30 && Math.abs(dx) > Math.abs(dy)) {
        if (dx < 0) handleNext();
        else handlePrev();
      }
    }
  };

  const prevYear = safeIndex > 0 ? timelineYears[safeIndex - 1] : null;
  const nextYear = safeIndex < timelineYears.length - 1 ? timelineYears[safeIndex + 1] : null;

  const slideVariants = {
    initial: (dir: 'left' | 'right') => ({ x: dir === 'right' ? 90 : -90, opacity: 0, scale: 0.92 }),
    animate: { x: 0, opacity: 1, scale: 1 },
    exit: (dir: 'left' | 'right') => ({ x: dir === 'right' ? -90 : 90, opacity: 0, scale: 0.92 }),
  };

  return (
    <div
      className="relative py-16 w-full overflow-hidden bg-[#FAF8F5] flex flex-col justify-center px-4 md:hidden"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      role="region"
      aria-label="品牌发展历程"
    >
      <div className="relative z-10 flex flex-col justify-center space-y-6">
        <div className="flex flex-col items-center justify-center">
          <AnimatePresence mode="wait" custom={slideDirection}>
            <motion.span
              key={selectedTimelineYear}
              custom={slideDirection}
              variants={slideVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.35 }}
              className="text-[58px] font-black font-mono leading-none tracking-tight select-none"
              style={{
                color: 'transparent',
                WebkitTextStroke: '1.5px rgba(60, 134, 57, 0.45)',
                backgroundImage: 'repeating-linear-gradient(0deg, rgba(60, 134, 57, 0.75) 0px, rgba(60, 134, 57, 0.75) 2px, transparent 2px, transparent 5px)',
                WebkitBackgroundClip: 'text',
              }}
            >
              {selectedTimelineYear}
            </motion.span>
          </AnimatePresence>
        </div>

        <div className="relative w-full py-2">
          <div className="absolute top-1/2 left-0 right-0 h-[2px] bg-[#3c8639] -translate-y-1/2 z-0 opacity-85" />
          <div className="absolute left-0 top-1/2 -translate-y-1/2 z-20">
            {prevYear && (
              <button onClick={handlePrev} className="min-h-[44px] px-3 flex items-center space-x-1 text-[#3c8639] bg-[#FAF8F5]/90 rounded-full cursor-pointer">
                <ChevronLeft className="w-4 h-4" />
                <span className="text-sm font-mono font-bold">{prevYear}</span>
              </button>
            )}
          </div>

          <div className="relative z-10 flex items-center justify-center max-w-xs mx-auto">
            <AnimatePresence mode="wait" custom={slideDirection}>
              <motion.div
                key={selectedTimelineYear}
                custom={slideDirection}
                variants={slideVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.35 }}
                className="relative w-32 h-32 rounded-full border-4 border-[#3c8639] shadow-xl bg-white overflow-hidden z-20 p-1"
              >
                <img src={currentTimelineEvent.image} alt={`${selectedTimelineYear} 历程`} className="w-full h-full object-cover rounded-full" />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="absolute right-0 top-1/2 -translate-y-1/2 z-20">
            {nextYear && (
              <button onClick={handleNext} className="min-h-[44px] px-3 flex items-center space-x-1 text-[#3c8639] bg-[#FAF8F5]/90 rounded-full cursor-pointer">
                <span className="text-sm font-mono font-bold">{nextYear}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        <div className="max-w-xs mx-auto text-center min-h-[56px] flex items-center justify-center">
          <p className="text-[15px] text-gray-800 font-serif leading-relaxed px-2">
            {currentTimelineEvent.text}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function BrandIntro({}: BrandIntroProps) {
  const [characterIndex, setCharacterIndex] = useState<number>(0);
  const [showDetailPopup, setShowDetailPopup] = useState<boolean>(false);
  const [selectedTimelineYear, setSelectedTimelineYear] = useState<string>('2018');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (showDetailPopup) return;
    const timer = setInterval(() => {
      setCharacterIndex((prev) => (prev === 0 ? 1 : 0));
    }, 5000);
    return () => clearInterval(timer);
  }, [showDetailPopup]);

  const characters = [
    {
      id: 'shen',
      name: '沈清晏',
      period: '本草生态顾问',
      title: '山林仿野生培育体系倡导者',
      bgImage: './images/brand-origin.webp',
      fullStory: (
        <>
          植物生态研究顾问沈清晏长期秉持：<strong className="font-bold text-gray-900">“好本草应当顺应山野节律生长，而非用催熟代替时间。”</strong>
          <br /><br />
          围绕石坡林下生态抚育、土壤休耕与自然微气候监测，建立了“自然共生、道地源头”的原料培育标准。
        </>
      )
    },
    {
      id: 'lin',
      name: '林守山',
      period: '传统工艺顾问',
      title: '低温萃取与精细炮制研究者',
      bgImage: './images/brand-craft.webp',
      fullStory: (
        <>
          面对现代食品工程与传统草本工艺的融合需求，林守山提出：<strong className="font-bold text-gray-900">“温度慢下来，本草的原生质感才能留下来。”</strong>
          <br /><br />
          以温和物理研磨与低温鲜萃取代高温加工，保留山野植物本真温润的香气与风味。
        </>
      )
    }
  ];

  const timelineEvents: { [key: string]: { text: string; image: string } } = {
    '2018': {
      text: '云岚本草创立，确立“山野本源 · 轻养日常”核心方向，深入生态山林建立首批原料基地。',
      image: './images/hero-mountain.webp'
    },
    '2020': {
      text: '完成核心原料图谱与低温萃取工艺研发，建立全流程生态质检标准。',
      image: './images/herb-ingredients.webp'
    },
    '2022': {
      text: '推出石斛精粹原液与破壁本草粉双核心系列，确立墨绿与暖金东方视觉识别体系。',
      image: './images/product-elixir.webp'
    },
    '2024': {
      text: '品牌空间展厅正式落成，打通线上数字体验与线下品鉴交流的融合场景。',
      image: './images/brand-museum.webp'
    },
    '至今': {
      text: '持续深耕东方草本与现代健康生活方式，把山野清宁带入更多日常时刻。',
      image: './images/brand-career.webp'
    }
  };

  const timelineYears = ['2018', '2020', '2022', '2024', '至今'];
  const currentChar = characters[characterIndex] || characters[0];
  const currentTimelineEvent = timelineEvents[selectedTimelineYear] || timelineEvents['2018'];

  const cultureCards = [
    { en: 'MISSION', cn: '品牌使命', text: '聚山野灵粹，养日常清宁', img: './images/hero-mountain.webp' },
    { en: 'SLOGAN', cn: '品牌主张', text: '真山野，慢时光，轻滋养', img: './images/product-elixir.webp' },
    { en: 'VISION', cn: '品牌愿景', text: '东方本草，融入生活日常', img: './images/brand-museum.webp' },
    { en: 'VALUES', cn: '核心理念', text: '自然共生，克制审美，品质透明', img: './images/herb-ingredients.webp' },
  ];

  return (
    <div id="brand-intro-page" className="font-sans overflow-x-hidden bg-[#FAF8F5]">

      {/* SECTION 1: BRAND INTRO */}
      <section id="section-brand-intro" className="relative h-screen min-h-[600px] w-full bg-[#2f6f2d] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="./images/hero-mountain.webp" alt="云岚山脉生态底蕴" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/15" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex justify-start">
          <div className="w-full max-w-xl">
            <div className="space-y-4 sm:space-y-5 bg-black/45 backdrop-blur-md p-6 sm:p-9 rounded-[24px] border border-white/20 shadow-2xl text-left">
              <div className="space-y-1">
                <h1 className="text-2xl sm:text-[32px] font-bold font-serif text-white tracking-[0.08em] leading-snug">
                  品牌简介
                </h1>
                <p className="text-white/80 text-[12px] md:text-[13px] font-mono tracking-[0.2em] uppercase">
                  Brand Introduction
                </p>
              </div>

              <div className="w-14 h-[2px] bg-gradient-to-r from-[#D4AF37] via-[#FFD700] to-transparent rounded-full" />

              <div className="space-y-3 text-white/95 text-[14px] sm:text-[16px] font-serif font-light leading-relaxed">
                <p>
                  云岚本草专注现代东方滋补与轻养生活方式，以“山野本源、低温精研、透明可溯”为核心准则，将传统草本智慧转化为当代人触手可及的日常滋养。
                </p>
                <p>
                  从云雾山谷的生态抚育，到现代洁净工坊的严谨品控，我们坚持克制、纯净的表达方式，陪伴每一个注重生活节律的人。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: HERB CUSTODIANS */}
      <section id="section-custodians" className="relative h-screen min-h-[600px] w-full bg-[#2f6f2d] overflow-hidden flex items-center justify-between">
        <div className="absolute inset-0 z-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={characterIndex}
              initial={{ opacity: 0.3 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0.3 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0"
            >
              <img src={currentChar.bgImage} alt={currentChar.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/15 to-transparent" />
            </motion.div>
          </AnimatePresence>
        </div>

        <button
          onClick={() => setCharacterIndex((prev) => (prev === 0 ? 1 : 0))}
          className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/40 hover:bg-[#3c8639] text-white flex items-center justify-center border border-white/25 transition-all cursor-pointer"
          aria-label="上一位顾问"
        >
          <ChevronLeft size={22} />
        </button>
        <button
          onClick={() => setCharacterIndex((prev) => (prev === 0 ? 1 : 0))}
          className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/40 hover:bg-[#3c8639] text-white flex items-center justify-center border border-white/25 transition-all cursor-pointer"
          aria-label="下一位顾问"
        >
          <ChevronRight size={22} />
        </button>

        <div className="absolute bottom-8 right-6 sm:right-16 z-20 flex space-x-3">
          {characters.map((char, index) => (
            <button
              key={char.id}
              onClick={() => setCharacterIndex(index)}
              className={`min-h-[40px] px-4 py-2 rounded-full text-xs font-serif tracking-wider border transition-all duration-300 cursor-pointer ${
                characterIndex === index
                  ? 'bg-[#FFD700] text-[#3c8639] border-[#FFD700] font-bold shadow-lg'
                  : 'bg-black/45 text-white border-white/30 hover:bg-black/65'
              }`}
            >
              {char.name}
            </button>
          ))}
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex justify-start">
          <div
            onClick={() => setShowDetailPopup(true)}
            className="w-full max-w-md bg-black/45 backdrop-blur-md p-6 sm:p-9 rounded-[24px] border border-white/20 shadow-2xl text-left space-y-4 cursor-pointer hover:border-[#FFD700]/60 transition-all duration-300 group"
          >
            <div className="space-y-1.5">
              <p className="text-white/75 text-xs font-serif tracking-widest">{currentChar.period}</p>
              <h2 className="text-2xl sm:text-[32px] font-serif font-black text-white group-hover:text-[#FFD700] transition-colors">
                {currentChar.name}
              </h2>
              <p className="text-white/90 text-[15px] font-serif">{currentChar.title}</p>
            </div>
            <div className="w-14 h-[2px] bg-gradient-to-r from-[#D4AF37] via-[#FFD700] to-transparent rounded-full" />
            <div className="pt-1 flex items-center space-x-2 text-[14px] text-[#FFD700] font-serif font-semibold">
              <span>查看理念详情</span>
              <span className="transform group-hover:translate-x-1.5 transition-transform">→</span>
            </div>
          </div>
        </div>

        {showDetailPopup && (
          <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm" onClick={() => setShowDetailPopup(false)}>
            <div className="relative bg-white rounded-[24px] p-6 sm:p-8 max-w-xl w-full max-h-[82vh] flex flex-col border border-gray-150 shadow-2xl z-10 text-left" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-start justify-between shrink-0 mb-3">
                <div className="space-y-1">
                  <h3 className="text-xl sm:text-2xl font-serif font-black text-[#3c8639]">{currentChar.name}</h3>
                  <p className="text-[#3c8639] text-xs sm:text-sm font-bold font-serif">{currentChar.period} · {currentChar.title}</p>
                </div>
                <button
                  onClick={() => setShowDetailPopup(false)}
                  className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 flex items-center justify-center cursor-pointer"
                  aria-label="关闭卡片"
                >
                  <X size={18} />
                </button>
              </div>
              <div className="w-12 h-0.5 bg-[#FFD700] mb-4 shrink-0" />
              <div className="flex-1 min-h-0 overflow-y-auto bg-[#FAF8F5] p-5 rounded-2xl border border-gray-100 text-gray-700 text-sm sm:text-[15px] font-serif leading-relaxed">
                {currentChar.fullStory}
              </div>
              <div className="flex justify-end pt-4 shrink-0">
                <button
                  onClick={() => setShowDetailPopup(false)}
                  className="px-6 py-2.5 bg-[#3c8639] text-white hover:bg-[#2d662b] font-serif font-bold text-xs tracking-widest rounded-full transition-colors cursor-pointer"
                >
                  关闭
                </button>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* SECTION 3: BRAND CULTURE */}
      <section id="section-culture-fullscreen" className="relative min-h-screen flex flex-col justify-center py-24 w-full bg-[#FAF8F5]">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 md:space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-[32px] font-bold text-black tracking-widest font-serif">品牌文化</h2>
            <span className="text-black/65 text-[13px] font-mono tracking-[0.3em] font-bold block uppercase">BRAND CULTURE</span>
            <div className="w-10 h-0.5 bg-[#3c8639] mx-auto mt-2" />
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 lg:gap-8">
            {cultureCards.map((c) => (
              <div key={c.en} className="bg-white rounded-2xl md:rounded-[28px] overflow-hidden border border-gray-200 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col group h-[240px] sm:h-[380px] md:h-[430px]">
                <div className="h-[46%] sm:h-1/2 w-full overflow-hidden relative">
                  <img src={c.img} alt={c.cn} className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500" />
                </div>
                <div className="p-3 sm:p-6 text-center flex flex-col justify-center items-center flex-grow bg-gradient-to-b from-white to-[#FAF8F5]">
                  <span className="text-black/50 text-[10px] sm:text-[12px] font-mono tracking-widest block font-bold uppercase mb-1 sm:mb-2">{c.en}</span>
                  <h3 className="text-sm sm:text-lg font-bold font-serif text-black tracking-wider mb-1.5 sm:mb-3">{c.cn}</h3>
                  <p className="text-xs sm:text-base font-normal font-serif text-gray-800 leading-relaxed">{c.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: TIMELINE */}
      <section id="section-timeline-restored" className="relative w-full overflow-hidden bg-[#FAF8F5]">
        <MobileTimelineSection
          timelineYears={timelineYears}
          timelineEvents={timelineEvents}
          selectedTimelineYear={selectedTimelineYear}
          setSelectedTimelineYear={setSelectedTimelineYear}
        />

        <div className="hidden md:flex relative w-full min-h-screen flex-col justify-between pt-28 pb-10 space-y-8">
          <div className="text-center space-y-1.5">
            <span className="text-[11px] font-mono tracking-[0.28em] text-[#3c8639] font-bold uppercase">BRAND MILESTONES</span>
            <h2 className="text-3xl font-bold font-serif text-[#2d662b]">发展历程</h2>
          </div>

          <div className="max-w-6xl mx-auto px-4 w-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedTimelineYear}
                initial={{ opacity: 0.3, scale: 0.99 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.3 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-[32px] border border-gray-200 overflow-hidden shadow-xl grid grid-cols-1 md:grid-cols-12 h-[440px]"
              >
                <div className="relative overflow-hidden bg-gray-100 h-full md:col-span-7">
                  <img src={currentTimelineEvent.image} alt={selectedTimelineYear} className="w-full h-full object-cover" />
                </div>
                <div className="md:col-span-5 p-10 lg:p-14 flex flex-col justify-center space-y-5 h-full text-left">
                  <span className="text-5xl lg:text-6xl font-mono font-black text-[#3c8639] leading-none">{selectedTimelineYear}</span>
                  <p className="text-base lg:text-lg text-gray-700 font-serif leading-loose text-justify">{currentTimelineEvent.text}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="relative py-10 w-full bg-[#3c8639]/5 border-t border-b border-gray-200/40">
            <div className="absolute top-1/2 left-0 right-0 h-[3px] bg-gray-300 -translate-y-1/2" />
            <div
              className="absolute top-1/2 left-0 h-[3px] bg-[#3c8639] -translate-y-1/2 transition-all duration-500"
              style={{ width: `${((timelineYears.indexOf(selectedTimelineYear) + 0.5) / timelineYears.length) * 100}%` }}
            />
            <div className="relative max-w-6xl mx-auto flex justify-between">
              {timelineYears.map((year) => {
                const isSelected = selectedTimelineYear === year;
                return (
                  <button
                    key={year}
                    onClick={() => setSelectedTimelineYear(year)}
                    className="flex flex-col items-center space-y-4 focus:outline-none cursor-pointer group relative z-10 px-3"
                  >
                    <span
                      className={`transition-all duration-300 tracking-tighter ${
                        isSelected
                          ? 'text-3xl font-mono font-black text-[#3c8639] scale-110 -translate-y-1'
                          : 'text-xl font-mono font-bold text-gray-400 group-hover:text-gray-700'
                      }`}
                    >
                      {year}
                    </span>
                    <div
                      className={`w-6 h-6 rounded-full border-2 transition-all duration-300 flex items-center justify-center ${
                        isSelected
                          ? 'bg-[#FFD700] border-[#3c8639] scale-125 shadow-lg'
                          : 'bg-white border-gray-300 group-hover:border-[#3c8639]'
                      }`}
                    >
                      {isSelected && <div className="w-2 h-2 rounded-full bg-[#3c8639]" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
