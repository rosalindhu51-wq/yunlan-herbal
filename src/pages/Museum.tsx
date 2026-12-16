import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { useSectionScroll } from '../hooks/useSectionScroll';
import ScrollDownIndicator from '../components/ScrollDownIndicator';

interface MuseumProps {
  onNavigate: (page: string) => void;
}

export default function Museum({ onNavigate }: MuseumProps) {
  useSectionScroll();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.06,
      },
    },
  };

  const lineVariants = {
    hidden: { opacity: 0, y: -28 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.65,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const spaces = [
    {
      title: '文化长廊',
      align: 'right',
      image: './images/brand-museum.webp',
      line1: '一步踏入，便走进东方草本美学的来路。',
      line2: '从深山风物到日常陈设，每段设计语境在此安静展开。'
    },
    {
      title: '会客茶室',
      align: 'left',
      image: './images/brand-career.webp',
      line1: '以茶相待，以诚会友。',
      line2: '温润原木与自然采光，留出从容对话的空间。'
    },
    {
      title: '产品陈列区',
      align: 'right',
      image: './images/product-spore.webp',
      line1: '山野本源，克制器形——',
      line2: '每一份概念器皿都以安静的姿态呈现质感。'
    },
    {
      title: '美学研习厅',
      align: 'left',
      image: './images/brand-craft.webp',
      line1: '群山为幕，灵感交锋。',
      line2: '探索东方草本与现代视觉设计的更多可能。'
    }
  ];

  return (
    <div className="select-none bg-[#2f6f2d] min-h-screen font-sans text-white">

      {/* 页面 1: 品牌空间展厅 */}
      <section className="relative h-screen min-h-[600px] w-full overflow-hidden flex items-center justify-center text-center bg-[#2f6f2d]">
        <div className="absolute inset-0 z-0">
          <img
            src="./images/brand-museum.webp"
            alt="品牌空间展厅"
            className="w-full h-full object-cover"
            loading="eager"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/15 to-black/30" />
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
          variants={containerVariants}
          className="relative z-10 mx-4 max-w-2xl w-full text-center"
        >
          <motion.h1
            variants={lineVariants}
            className="text-3xl md:text-[44px] font-bold font-serif text-white leading-tight tracking-[0.06em] drop-shadow-[0_2px_8px_rgba(0,0,0,0.75)]"
          >
            品牌空间展厅
          </motion.h1>

          <motion.p
            variants={lineVariants}
            className="text-base md:text-[20px] font-normal font-mono text-white/90 leading-relaxed tracking-[0.22em] uppercase mt-2 drop-shadow-[0_2px_6px_rgba(0,0,0,0.75)]"
          >
            BRAND EXHIBITION HALL
          </motion.p>
        </motion.div>

        <ScrollDownIndicator />
      </section>

      {/* 页面 2: 主题标语 */}
      <section className="relative h-screen min-h-[600px] w-full overflow-hidden flex flex-col justify-end items-center text-center bg-[#2f6f2d] pb-16 sm:pb-24 md:pb-28">
        <div className="absolute inset-0 z-0">
          <img
            src="./images/hero-mountain.webp"
            alt="东方山野意境"
            className="w-full h-full object-cover"
            loading="eager"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/15" />
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
          variants={containerVariants}
          className="relative z-10 w-full px-4 max-w-4xl text-center flex justify-center"
        >
          <motion.p
            variants={lineVariants}
            className="text-[16px] md:text-[24px] font-bold font-serif text-white leading-relaxed tracking-[0.05em] drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)]"
          >
            走进云岚本草，看见东方草本美学的来路与去向
          </motion.p>
        </motion.div>
      </section>

      {/* 其余空间板块 */}
      {spaces.map((sp) => (
        <section
          key={sp.title}
          className={`relative h-screen min-h-[600px] w-full overflow-hidden flex items-center bg-[#2f6f2d] px-6 sm:px-16 md:px-24 ${
            sp.align === 'right' ? 'justify-end text-right' : 'justify-start text-left'
          }`}
        >
          <div className="absolute inset-0 z-0">
            <img
              src={sp.image}
              alt={sp.title}
              className="w-full h-full object-cover"
              loading="eager"
              decoding="async"
            />
            <div
              className={`absolute inset-0 ${
                sp.align === 'right'
                  ? 'bg-gradient-to-l from-black/45 via-black/15 to-transparent'
                  : 'bg-gradient-to-r from-black/45 via-black/15 to-transparent'
              }`}
            />
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.2 }}
            variants={containerVariants}
            className={`relative z-10 max-w-xl sm:max-w-2xl ${sp.align === 'right' ? 'text-right' : 'text-left'}`}
          >
            <motion.h2
              variants={lineVariants}
              className="text-[24px] md:text-[34px] font-bold font-serif text-white leading-tight tracking-[0.04em] mb-2.5 drop-shadow-[0_2px_6px_rgba(0,0,0,0.85)]"
            >
              {sp.title}
            </motion.h2>
            <motion.p
              variants={lineVariants}
              className="text-[16px] md:text-[20px] font-normal font-serif text-white/95 leading-snug drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)] mb-1.5"
            >
              {sp.line1}
            </motion.p>
            <motion.p
              variants={lineVariants}
              className="text-[16px] md:text-[20px] font-normal font-serif text-white/90 leading-snug drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]"
            >
              {sp.line2}
            </motion.p>
          </motion.div>
        </section>
      ))}

      {/* 返回按钮底栏 */}
      <div className="bg-[#3c8639] py-10 px-4 text-center">
        <button
          onClick={() => onNavigate('products')}
          className="px-8 py-3 bg-white text-[#3c8639] hover:bg-[#FFD700] rounded-full font-serif font-bold text-sm tracking-wider shadow-lg transition-colors cursor-pointer"
        >
          前往产品中心浏览概念作品
        </button>
      </div>

    </div>
  );
}
