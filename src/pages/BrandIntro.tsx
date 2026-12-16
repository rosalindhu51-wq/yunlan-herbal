import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useSectionScroll } from '../hooks/useSectionScroll';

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
    initial: (dir: 'left' | 'right') => ({ x: dir === 'right' ? 90 : -90, opacity: 0, scale: 0.9 }),
    animate: { x: 0, opacity: 1, scale: 1 },
    exit: (dir: 'left' | 'right') => ({ x: dir === 'right' ? -90 : 90, opacity: 0, scale: 0.9 }),
  };

  return (
    <div
      className="relative h-screen max-h-[100dvh] w-full overflow-hidden bg-[#FAF8F5] flex flex-col justify-between pt-[48px] pb-6 px-4 select-none md:hidden"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      role="region"
      aria-label="品牌概念时间线"
    >
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img src="./images/hero-mountain.webp" alt="背景" className="w-full h-full object-cover opacity-10 blur-[1px]" />
        <div className="absolute inset-0 bg-[#FAF8F5]/90" />
      </div>

      <div className="relative z-10 flex-1 flex flex-col justify-center my-auto">
        <div className="flex flex-col items-center justify-center min-h-[100px] mb-2">
          <AnimatePresence mode="wait" custom={slideDirection}>
            <motion.span
              key={selectedTimelineYear}
              custom={slideDirection}
              variants={slideVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
              className="text-[64px] xs:text-[76px] font-black font-mono leading-none tracking-tight select-none"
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

        <div className="translate-y-[30px]">
          <div className="relative w-full py-4 my-2">
            <div className="absolute top-1/2 left-0 right-0 h-[2px] bg-[#3c8639] -translate-y-1/2 z-0 opacity-85" />
            <div className="absolute left-2 bottom-[50%] mb-1 z-20">
              {prevYear && (
                <button onClick={handlePrev} className="flex items-center space-x-1 text-[#3c8639] cursor-pointer">
                  <ChevronLeft className="w-4 h-4 text-[#3c8639]" />
                  <span className="text-xs font-mono font-bold text-[#3c8639]">{prevYear}</span>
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
                  transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
                  className="relative w-32 h-32 rounded-full border-4 border-[#3c8639] shadow-2xl bg-white overflow-hidden z-20 flex-shrink-0 p-1"
                >
                  <img src={currentTimelineEvent.image} alt={`${selectedTimelineYear} 节点`} className="w-full h-full object-cover rounded-full" />
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="absolute right-2 bottom-[50%] mb-1 z-20">
              {nextYear && (
                <button onClick={handleNext} className="flex items-center space-x-1 text-[#3c8639] cursor-pointer">
                  <span className="text-xs font-mono font-bold text-[#3c8639]">{nextYear}</span>
                  <ChevronRight className="w-4 h-4 text-[#3c8639]" />
                </button>
              )}
            </div>
          </div>

          <div className="max-w-xs mx-auto text-center pt-2 min-h-[64px] flex items-center justify-center">
            <AnimatePresence mode="wait" custom={slideDirection}>
              <motion.p
                key={selectedTimelineYear}
                custom={slideDirection}
                variants={slideVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="text-[15px] text-gray-800 font-serif leading-relaxed text-center font-normal px-2"
              >
                {currentTimelineEvent.text}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BrandIntro({}: BrandIntroProps) {
  const [characterIndex, setCharacterIndex] = useState<number>(0);
  const [showDetailPopup, setShowDetailPopup] = useState<boolean>(false);

  useSectionScroll({ isModalOpen: showDetailPopup });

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
      name: '沈清晏（概念人物）',
      period: '本草生态研究顾问',
      title: '山林仿野生培育体系倡导者',
      bgImage: './images/brand-origin.webp',
      fullStory: (
        <>
          在“云岚本草”虚构品牌故事线中，植物生态顾问沈清晏长期主张：<strong className="font-bold text-gray-900">“好本草应当顺应山野节律生长，而非用催熟代替时间。”</strong>
          <br /><br />
          围绕石坡林下生态抚育、土壤休耕与自然微气候监测，形成了模板故事中的第一条“自然共生”研发理念。
        </>
      )
    },
    {
      id: 'lin',
      name: '林守山（概念人物）',
      period: '传统炮制工艺匠人',
      title: '古法慢研与低温萃取工艺顾问',
      bgImage: './images/brand-craft.webp',
      fullStory: (
        <>
          面对现代化食品工程与传统草本工艺的融合需求，工艺顾问林守山提出：<strong className="font-bold text-gray-900">“温度慢下来，本草的原生质感才能留下来。”</strong>
          <br /><br />
          这一概念人物用于展示品牌如何把“工艺严谨感”转化为易懂的人物叙事卡片（已全面脱敏，非真实人物履历）。
        </>
      )
    }
  ];

  const timelineEvents: { [key: string]: { text: string; image: string } } = {
    '2018': {
      text: '概念品牌立项设定：确立“东方草本 × 现代极简视觉”基调，启动山野生态产区调研。',
      image: './images/hero-mountain.webp'
    },
    '2020': {
      text: '完成核心原料图谱与低温萃取概念工艺梳理，建立标准化视觉识别系统。',
      image: './images/herb-ingredients.webp'
    },
    '2022': {
      text: '推出概念原浆与破壁本草粉双产品线视觉包装，确立深墨绿与暖金视觉色板。',
      image: './images/product-elixir.webp'
    },
    '2024': {
      text: '完成线上数字体验中心与空间展厅三维概念设计，构建一体化品牌呈现矩阵。',
      image: './images/brand-museum.webp'
    },
    '至今': {
      text: '持续迭代全本地化、响应式、零外链依赖的东方美学品牌官网开源模板方案。',
      image: './images/brand-career.webp'
    }
  };

  const timelineYears = ['2018', '2020', '2022', '2024', '至今'];

  const currentChar = characters[characterIndex] || characters[0];
  const currentTimelineEvent = timelineEvents[selectedTimelineYear] || timelineEvents['2018'];

  const cultureCards = [
    { en: 'MISSION', cn: '品牌使命', text: '聚山野灵粹，养日常清宁', img: './images/hero-mountain.webp' },
    { en: 'SLOGAN', cn: '视觉主张', text: '真山野，慢时光，轻滋养', img: './images/product-elixir.webp' },
    { en: 'VISION', cn: '品牌愿景', text: '让东方本草美学融入现代生活日常', img: './images/brand-museum.webp' },
    { en: 'VALUES', cn: '核心理念', text: '自然共生，克制审美，品质透明', img: './images/herb-ingredients.webp' },
  ];

  return (
    <div id="brand-intro-page" className="font-sans select-none overflow-x-hidden bg-[#FAF8F5]">

      {/* SECTION 1: BRAND INTRO */}
      <section id="section-brand-intro" className="relative h-screen w-full bg-[#1A2E22] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="./images/hero-mountain.webp" alt="云岚本草生态底蕴" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/10" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex justify-start">
          <div className="w-full max-w-xl">
            <motion.div
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.7 }}
              className="relative overflow-hidden space-y-4 sm:space-y-5 bg-gradient-to-b from-black/55 via-black/45 to-black/60 backdrop-blur-md p-6 sm:p-9 rounded-[24px] border border-white/20 shadow-2xl text-left"
            >
              <div className="space-y-1">
                <h1 className="text-2xl sm:text-[32px] font-bold font-serif text-white tracking-[0.08em] leading-snug">
                  品牌简介
                </h1>
                <p className="text-white/75 text-[12px] md:text-[13px] font-mono tracking-[0.2em] uppercase">
                  Brand Introduction
                </p>
              </div>

              <div className="w-14 h-[2px] bg-gradient-to-r from-[#D4AF37] via-[#FFD700] to-transparent rounded-full" />

              <div className="space-y-3 text-white/90 text-[14px] sm:text-[16px] font-serif font-light leading-relaxed text-left">
                <p>
                  “云岚本草（YUNLAN HERBAL）”是一套专注东方草本与现代健康生活方式的品牌官网视觉模板，以“自然本源、克制美学、透明品质”为叙事主线。
                </p>
                <p>
                  本模板已完整移除原测试企业名称、联系方式、备案信息及不稳定的第三方外链图床，全部视觉图像采用概念摄影与本地轻量 WebP 方案重构，适合作为品牌官网原型或设计作品集演示载体。
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 2: HERB CUSTODIANS */}
      <section id="section-custodians" className="relative h-screen min-h-[650px] w-full bg-[#2f6f2d] overflow-hidden flex items-center justify-between">
        <div className="absolute inset-0 z-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={characterIndex}
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="absolute inset-0"
            >
              <img src={currentChar.bgImage} alt={currentChar.name} className="w-full h-full object-cover opacity-100" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/35 via-black/10 to-transparent" />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 z-20">
          <button
            onClick={() => setCharacterIndex((prev) => (prev === 0 ? 1 : 0))}
            className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/45 hover:bg-[#3c8639] text-white flex items-center justify-center border border-white/20 transition-all cursor-pointer"
            aria-label="上一位顾问"
          >
            <ChevronLeft size={22} />
          </button>
        </div>
        <div className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 z-20">
          <button
            onClick={() => setCharacterIndex((prev) => (prev === 0 ? 1 : 0))}
            className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/45 hover:bg-[#3c8639] text-white flex items-center justify-center border border-white/20 transition-all cursor-pointer"
            aria-label="下一位顾问"
          >
            <ChevronRight size={22} />
          </button>
        </div>

        <div className="absolute bottom-8 right-6 sm:right-16 z-20 flex space-x-3">
          {characters.map((char, index) => (
            <button
              key={char.id}
              onClick={() => setCharacterIndex(index)}
              className={`px-4 py-2 rounded-full text-xs font-serif tracking-wider border transition-all duration-300 cursor-pointer ${
                characterIndex === index
                  ? 'bg-[#FFD700] text-[#3c8639] border-[#FFD700] font-bold shadow-lg'
                  : 'bg-black/55 text-white/80 border-white/25 hover:bg-black/75 hover:text-white'
              }`}
            >
              {char.name.replace('（概念人物）', '')}
            </button>
          ))}
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex justify-start">
          <AnimatePresence mode="wait">
            <motion.div
              key={characterIndex}
              initial={{ opacity: 0, x: -80 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.35 }}
              onClick={() => setShowDetailPopup(true)}
              className="relative overflow-hidden w-full max-w-md bg-gradient-to-b from-black/60 via-black/45 to-black/65 backdrop-blur-md p-6 sm:p-9 rounded-[24px] border border-white/20 shadow-2xl text-left space-y-4 cursor-pointer hover:border-[#D4AF37]/60 transition-all duration-300 group"
            >
              <div className="space-y-1.5">
                <div className="inline-flex items-center space-x-1.5 px-3 py-0.5 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/30 text-[#D4AF37] text-[11px] font-mono tracking-widest uppercase">
                  <span>CONCEPT GUARDIAN</span>
                </div>
                <h2 className="text-2xl sm:text-[30px] font-serif font-black text-white group-hover:text-[#FFD700] transition-colors">
                  {currentChar.name}
                </h2>
                <p className="text-white/85 text-[15px] font-serif font-medium">{currentChar.title}</p>
              </div>
              <div className="w-14 h-[2px] bg-gradient-to-r from-[#D4AF37] via-[#FFD700] to-transparent rounded-full" />
              <div className="pt-2 flex items-center space-x-2 text-[14px] text-[#FFD700] font-serif font-semibold">
                <span>点击查看概念设定详情</span>
                <span className="transform group-hover:translate-x-1.5 transition-transform">→</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <AnimatePresence>
          {showDetailPopup && (
            <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowDetailPopup(false)}
                className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="relative bg-white rounded-[24px] p-5 sm:p-8 max-w-xl w-full max-h-[82vh] flex flex-col border border-gray-150 shadow-2xl z-10 text-left"
              >
                <div className="flex items-start justify-between shrink-0 mb-2.5 pr-2">
                  <div className="space-y-1 text-left">
                    <div className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#3c8639]/10 border border-[#3c8639]/20 text-[#3c8639] text-[11px] font-mono tracking-widest uppercase">
                      CONCEPT GUARDIAN
                    </div>
                    <h3 className="text-xl sm:text-2xl font-serif font-black text-[#3c8639]">{currentChar.name}</h3>
                    <p className="text-[#3c8639] text-xs sm:text-sm font-bold font-serif">
                      {currentChar.period} · {currentChar.title}
                    </p>
                  </div>
                  <button
                    onClick={() => setShowDetailPopup(false)}
                    className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 flex items-center justify-center cursor-pointer"
                    aria-label="关闭卡片"
                  >
                    <X size={18} />
                  </button>
                </div>
                <div className="w-12 h-0.5 bg-[#FFD700] mb-3 shrink-0" />
                <div className="flex-1 min-h-0 overflow-y-auto bg-[#FAF8F5] p-4 sm:p-5 rounded-2xl border border-gray-100 text-gray-700 text-sm sm:text-[15px] font-serif font-light leading-relaxed text-left">
                  {currentChar.fullStory}
                </div>
                <div className="flex justify-end pt-3 shrink-0">
                  <button
                    onClick={() => setShowDetailPopup(false)}
                    className="px-6 py-2 bg-[#3c8639] text-[#FFD700] hover:bg-[#FFD700] hover:text-[#3c8639] font-serif font-bold text-xs tracking-widest rounded-full transition-colors cursor-pointer"
                  >
                    关闭
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </section>

      {/* SECTION 3: CORE BRAND CULTURE */}
      <section id="section-culture-fullscreen" className="relative min-h-screen w-full bg-[#FAF8F5]">
        <div className="md:hidden min-h-screen w-full pt-[56px] pb-8 px-3 flex flex-col justify-center">
          <div className="text-center space-y-1 mb-6">
            <h2 className="text-[24px] font-bold text-black tracking-widest font-serif">品牌文化</h2>
            <span className="text-black/60 text-[13px] font-mono tracking-[0.2em] block uppercase">BRAND CULTURE</span>
            <div className="w-8 h-0.5 bg-black mx-auto mt-1" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            {cultureCards.map((c) => (
              <div key={c.en} className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm flex flex-col h-[220px]">
                <div className="h-[46%] w-full overflow-hidden">
                  <img src={c.img} alt={c.cn} className="w-full h-full object-cover" />
                </div>
                <div className="h-[54%] p-2.5 text-center flex flex-col justify-center items-center bg-gradient-to-b from-white to-[#FAF8F5]">
                  <span className="text-black/55 text-[10px] font-mono tracking-widest font-bold uppercase mb-0.5">{c.en}</span>
                  <h3 className="text-[14px] font-bold font-serif text-black mb-1">{c.cn}</h3>
                  <p className="text-[12px] font-serif text-gray-800 leading-snug">{c.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="hidden md:flex flex-col justify-center min-h-screen py-20">
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <h2 className="text-2xl sm:text-[32px] font-bold text-black tracking-widest font-serif">品牌文化</h2>
              <span className="text-black text-[14px] font-mono tracking-[0.3em] font-bold block uppercase">BRAND CULTURE</span>
              <div className="w-10 h-0.5 bg-black mx-auto mt-2" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {cultureCards.map((c) => (
                <div key={c.en} className="bg-white rounded-[28px] overflow-hidden border border-gray-200 shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col group h-[420px]">
                  <div className="h-1/2 w-full overflow-hidden relative">
                    <img src={c.img} alt={c.cn} className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500" />
                  </div>
                  <div className="p-6 text-center flex flex-col justify-center items-center flex-grow bg-gradient-to-b from-white to-[#FAF8F5]">
                    <span className="text-black/50 text-[12px] font-mono tracking-widest block font-bold uppercase mb-2">{c.en}</span>
                    <h3 className="text-lg font-bold font-serif text-black tracking-wider mb-3">{c.cn}</h3>
                    <p className="text-sm sm:text-base font-normal font-serif text-gray-800 leading-relaxed">{c.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: DEVELOPMENT TIMELINE */}
      <section id="section-timeline-restored" className="relative h-screen min-h-[640px] max-h-[100dvh] w-full overflow-hidden">
        <MobileTimelineSection
          timelineYears={timelineYears}
          timelineEvents={timelineEvents}
          selectedTimelineYear={selectedTimelineYear}
          setSelectedTimelineYear={setSelectedTimelineYear}
        />

        <div className="hidden md:flex relative h-full w-full flex-col justify-between pt-28 pb-6">
          <div className="absolute inset-0 z-0">
            <img src="./images/hero-mountain.webp" alt="背景" className="w-full h-full object-cover opacity-15 blur-[1px]" />
            <div className="absolute inset-0 bg-[#FAF8F5]/90" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.7 }}
            className="relative z-10 w-full flex-grow flex flex-col justify-between"
          >
            <div className="max-w-5xl mx-auto px-4 w-full my-auto">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedTimelineYear}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.35 }}
                  className="bg-white rounded-[32px] border border-gray-200 overflow-hidden shadow-xl grid grid-cols-1 md:grid-cols-2 h-[380px] relative"
                >
                  <div className="relative overflow-hidden bg-gray-100 h-full">
                    <img src={currentTimelineEvent.image} alt={selectedTimelineYear} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-8 sm:p-12 flex flex-col justify-center space-y-5 h-full overflow-y-auto text-left">
                    <span className="text-4xl sm:text-6xl font-mono font-black text-[#3c8639] leading-none">
                      {selectedTimelineYear}
                    </span>
                    <p className="text-sm sm:text-base text-gray-700 font-serif font-light leading-relaxed text-justify">
                      {currentTimelineEvent.text}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="relative py-12 w-full bg-[#3c8639]/5 border-t border-b border-gray-200/40">
              <div className="absolute top-1/2 left-0 right-0 h-[3px] bg-gray-300 -translate-y-1/2" />
              <div
                className="absolute top-1/2 left-0 h-[3px] bg-[#3c8639] -translate-y-1/2 transition-all duration-500"
                style={{ width: `${((timelineYears.indexOf(selectedTimelineYear) + 0.5) / timelineYears.length) * 100}%` }}
              />
              <div className="relative max-w-[90%] mx-auto flex justify-between">
                {timelineYears.map((year) => {
                  const isSelected = selectedTimelineYear === year;
                  return (
                    <button
                      key={year}
                      onClick={() => setSelectedTimelineYear(year)}
                      className="flex flex-col items-center space-y-4 focus:outline-none cursor-pointer group relative z-10"
                    >
                      <span
                        className={`transition-all duration-300 tracking-tighter ${
                          isSelected
                            ? 'text-2xl sm:text-4xl font-mono font-black text-[#3c8639] scale-110 -translate-y-1'
                            : 'text-lg sm:text-2xl font-mono font-bold text-gray-400 group-hover:text-gray-700'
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
          </motion.div>
        </div>
      </section>
    </div>
  );
}
