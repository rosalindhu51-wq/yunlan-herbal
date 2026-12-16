import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { PageId } from '../types';
import { ChevronLeft, Compass, Trees, MapPin, CalendarCheck, ShieldCheck, ArrowRight, Plane, Navigation, Sparkles, X } from 'lucide-react';

interface LanmengBaseDetailProps {
  onNavigate: (page: PageId) => void;
  onSelectArticle?: (id: 'charity' | 'traceability' | 'awards' | 'reviews') => void;
}

export default function LanmengBaseDetail({ onNavigate, onSelectArticle }: LanmengBaseDetailProps) {
  const [activeTab, setActiveTab] = React.useState<'environment' | 'host' | 'itinerary'>('environment');
  const [previewImage, setPreviewImage] = React.useState<string | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const containerVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45, staggerChildren: 0.08 },
    },
  };

  return (
    <div className="pt-0 font-sans select-none animate-fade-in bg-[#FAF8F5] min-h-screen pb-20">

      {/* HERO BANNER */}
      <section className="relative h-[60vh] min-h-[420px] w-full overflow-hidden bg-[#2f6f2d] flex items-center justify-center text-center">
        <div className="absolute inset-0 z-0">
          <img src="./images/brand-origin.webp" alt="清岚生态谷溯源" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/15 to-black/35" />
        </div>

        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="relative z-10 px-4 max-w-4xl mx-auto space-y-3">
          <h1 className="text-[30px] md:text-[42px] font-bold font-serif text-white tracking-[0.08em] leading-tight drop-shadow">
            清岚生态谷溯源行程（演示）
          </h1>
          <p className="text-sm md:text-[18px] font-mono tracking-[0.28em] text-white/90 uppercase font-medium">
            QINGLAN VALLEY TRACEABILITY DEMO
          </p>
          <p className="text-white/90 text-sm sm:text-base font-serif font-light max-w-2xl mx-auto pt-1 leading-relaxed">
            三段式品牌溯源专题页面结构：自然生境实景、现场体验记录与行程动线指引（已全面脱敏）
          </p>
        </motion.div>
      </section>

      {/* STICKY SUB-NAV */}
      <div className="bg-white border-y border-gray-200 sticky top-[48px] md:top-[84px] z-30 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center space-x-2 sm:space-x-8 py-3 overflow-x-auto text-sm sm:text-base font-serif">
            <button
              onClick={() => setActiveTab('environment')}
              className={`px-5 sm:px-8 py-2 rounded-full whitespace-nowrap transition-all cursor-pointer font-bold ${
                activeTab === 'environment' ? 'bg-[#3c8639] text-white shadow-md' : 'text-gray-600 hover:text-[#3c8639] hover:bg-gray-100'
              }`}
            >
              山谷生态实景
            </button>
            <button
              onClick={() => setActiveTab('host')}
              className={`px-5 sm:px-8 py-2 rounded-full whitespace-nowrap transition-all cursor-pointer font-bold ${
                activeTab === 'host' ? 'bg-[#3c8639] text-white shadow-md' : 'text-gray-600 hover:text-[#3c8639] hover:bg-gray-100'
              }`}
            >
              研习体验现场
            </button>
            <button
              onClick={() => setActiveTab('itinerary')}
              className={`px-5 sm:px-8 py-2 rounded-full whitespace-nowrap transition-all cursor-pointer font-bold ${
                activeTab === 'itinerary' ? 'bg-[#3c8639] text-white shadow-md' : 'text-gray-600 hover:text-[#3c8639] hover:bg-gray-100'
              }`}
            >
              行程动线安排
            </button>
          </div>
        </div>
      </div>

      {/* BREADCRUMB */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="text-xs text-gray-400 font-sans pb-4 border-b border-gray-200 flex items-center space-x-2">
          <span className="hover:text-[#3c8639] cursor-pointer" onClick={() => onNavigate('home')}>首页</span>
          <span>/</span>
          <span className="hover:text-[#3c8639] cursor-pointer" onClick={() => (onSelectArticle ? onSelectArticle('traceability') : onNavigate('brand-trace'))}>溯源活动</span>
          <span>/</span>
          <span className="text-[#3c8639] font-medium font-serif">
            {activeTab === 'environment' ? '山谷生态实景' : activeTab === 'host' ? '研习体验现场' : '行程动线安排'}
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* TAB 1 */}
        {activeTab === 'environment' && (
          <motion.section key="environment" initial="hidden" animate="visible" variants={containerVariants} className="space-y-12">
            <div className="text-center space-y-2">
              <h2 className="text-2xl md:text-[32px] font-serif font-bold text-[#3c8639] tracking-wider">山谷生态实景（概念演示）</h2>
              <p className="text-sm font-mono tracking-[0.2em] text-gray-400 uppercase">PRISTINE NATURAL ENVIRONMENT</p>
              <div className="w-10 h-0.5 bg-[#FFD700] mx-auto mt-2" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white rounded-3xl p-6 sm:p-10 shadow-sm border border-gray-150 text-left">
              <div
                onClick={() => setPreviewImage('./images/brand-origin.webp')}
                className="lg:col-span-7 h-72 sm:h-96 rounded-2xl overflow-hidden shadow-md relative group cursor-pointer"
              >
                <img src="./images/brand-origin.webp" alt="清岚山谷实景" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <div className="absolute top-4 left-4 bg-[#3c8639] text-white text-xs font-bold px-3 py-1 rounded-full shadow">
                  实景概念展示
                </div>
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <span className="text-xs font-mono bg-[#FFD700] text-[#3c8639] font-bold px-3 py-1 rounded-full">高山林下 · 生态示范区</span>
                  <p className="text-sm sm:text-base font-serif pt-2 text-white/95">
                    将品牌透明化叙事直接落地到云雾山谷与林间溪流旁（点击图片支持灯箱放大）。
                  </p>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-6">
                <div className="inline-block px-3.5 py-1 rounded-full bg-[#3c8639]/10 text-[#3c8639] text-xs font-serif font-bold">
                  生态生境 · 指标卡片区
                </div>
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#3c8639] leading-snug">
                  自然生态数据可视化模板
                </h3>
                <p className="text-gray-600 font-serif leading-relaxed text-justify text-sm sm:text-base">
                  这里演示如何把海拔、森林覆盖率、灌溉水系等抽象产地描述，拆解为清晰直观的 2×2 指标卡片。
                </p>

                <div className="grid grid-cols-2 gap-4 pt-2">
                  {[
                    { val: '1700m', label: '概念海拔设定' },
                    { val: '95%+', label: '概念植被覆盖' },
                    { val: '4季', label: '生态观测记录' },
                    { val: '100%', label: '山泉微灌理念' },
                  ].map((m) => (
                    <div key={m.label} className="bg-[#FAF8F5] p-4 rounded-2xl border border-gray-200/80">
                      <p className="text-2xl font-serif font-bold text-[#3c8639]">{m.val}</p>
                      <p className="text-xs text-gray-500 mt-1">{m.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6 text-left">
              <div className="border-b border-gray-200 pb-4">
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-gray-900 flex items-center space-x-2">
                  <Compass className="w-5 h-5 text-[#3c8639]" />
                  <span>山野生态三图对比卡</span>
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { img: './images/hero-mountain.webp', badge: '山水灵境', title: '山林雾气与生态屏障', desc: '展现远离工业区的高山植被环境与自然湿度条件。' },
                  { img: './images/herb-ingredients.webp', badge: '林下草本', title: '道地风物细节质感', desc: '展示草本切片、茎条与露水细节的高质感近景。' },
                  { img: './images/brand-museum.webp', badge: '人文空间', title: '东方空间与自然同构', desc: '以原木石材空间呼应山林气质，保持品牌调性统一。' },
                ].map((card) => (
                  <div
                    key={card.title}
                    onClick={() => setPreviewImage(card.img)}
                    className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-150 flex flex-col group cursor-pointer"
                  >
                    <div className="h-56 overflow-hidden relative">
                      <img src={card.img} alt={card.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      <div className="absolute top-3 left-3 bg-[#3c8639] text-white text-xs font-bold px-3 py-1 rounded-full shadow">
                        {card.badge}
                      </div>
                    </div>
                    <div className="p-6 space-y-2 flex-grow">
                      <h4 className="font-serif font-bold text-lg text-gray-900 group-hover:text-[#3c8639]">{card.title}</h4>
                      <p className="text-xs text-gray-600 font-serif leading-relaxed">{card.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.section>
        )}

        {/* TAB 2 */}
        {activeTab === 'host' && (
          <motion.section key="host" initial="hidden" animate="visible" variants={containerVariants} className="space-y-10 text-left">
            <div className="text-center space-y-2">
              <h2 className="text-2xl md:text-[32px] font-serif font-bold text-[#3c8639] tracking-wider">研习体验现场（模板示例）</h2>
              <p className="text-sm font-mono tracking-[0.2em] text-gray-400 uppercase">IMMERSIVE FIELD EXPERIENCE</p>
              <div className="w-10 h-0.5 bg-[#FFD700] mx-auto mt-2" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { img: './images/herb-ingredients.webp', tag: '原料辨识', title: '采收与形态观察', desc: '演示如何在基地现场对比不同生长年限草本的外观特征。' },
                { img: './images/brand-craft.webp', tag: '工艺体验', title: '低温萃取观摩', desc: '演示洁净制备工艺与传统器皿炮制之间的对照体验。' },
                { img: './images/brand-museum.webp', tag: '品鉴交流', title: '东方茶席品鉴', desc: '在安静展厅空间完成冲泡试饮与配方背景讲解。' }
              ].map((item) => (
                <div
                  key={item.title}
                  onClick={() => setPreviewImage(item.img)}
                  className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-md transition-all group cursor-pointer flex flex-col"
                >
                  <div className="h-56 overflow-hidden relative">
                    <img src={item.img} alt={item.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute top-3 left-3 bg-[#3c8639] text-white text-xs font-bold px-3 py-1 rounded-full shadow">{item.tag}</div>
                  </div>
                  <div className="p-5 space-y-1.5 flex-grow">
                    <h4 className="font-serif font-bold text-base text-gray-900">{item.title}</h4>
                    <p className="text-xs text-gray-500 font-serif leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.section>
        )}

        {/* TAB 3 */}
        {activeTab === 'itinerary' && (
          <motion.section key="itinerary" initial="hidden" animate="visible" variants={containerVariants} className="space-y-10 text-left">
            <div className="text-center space-y-3 bg-[#EAF5E9] py-8 px-4 rounded-3xl border border-[#3c8639]/20 shadow-sm">
              <div className="inline-flex items-center space-x-2 bg-[#3c8639] text-white text-xs font-mono font-bold tracking-widest px-4 py-1 rounded-full uppercase">
                <Navigation className="w-3.5 h-3.5" />
                <span>ITINERARY TEMPLATE</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-serif font-black text-[#1e4a1c] tracking-wider">生态溯源动线示例</h2>
              <p className="text-xs sm:text-sm text-[#3c8639] max-w-xl mx-auto font-medium">
                按 STEP 01 → STEP 03 结构演示如何把线下考察行程拆解成清晰的网页卡片。
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm space-y-3">
                <div className="flex items-center space-x-2 text-[#3c8639] font-mono text-xs font-bold">
                  <Plane className="w-4 h-4" />
                  <span>STEP 01 · 枢纽汇合</span>
                </div>
                <h3 className="text-lg font-serif font-bold text-gray-900">抵达云溪生态枢纽站</h3>
                <p className="text-xs text-gray-600 leading-relaxed">概念示例：接驳车辆统一前往山区示范基地，开启生态探访首站。</p>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm space-y-3">
                <div className="flex items-center space-x-2 text-[#3c8639] font-mono text-xs font-bold">
                  <MapPin className="w-4 h-4" />
                  <span>STEP 02 · 产区考察</span>
                </div>
                <h3 className="text-lg font-serif font-bold text-gray-900">探访青岚生态谷</h3>
                <p className="text-xs text-gray-600 leading-relaxed">概念示例：实地了解土壤湿度监测、林下生长周期与传统采收工具。</p>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm space-y-3">
                <div className="flex items-center space-x-2 text-[#3c8639] font-mono text-xs font-bold">
                  <Trees className="w-4 h-4" />
                  <span>STEP 03 · 展厅品鉴</span>
                </div>
                <h3 className="text-lg font-serif font-bold text-gray-900">东方展厅与工艺交流</h3>
                <p className="text-xs text-gray-600 leading-relaxed">概念示例：在展厅空间回顾全链路品控流程并参与本草品鉴体验。</p>
              </div>
            </div>
          </motion.section>
        )}

        {/* Bottom Actions */}
        <div className="pt-10 mt-10 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <button
            onClick={() => (onSelectArticle ? onSelectArticle('traceability') : onNavigate('brand-trace'))}
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3 bg-white text-[#3c8639] border border-[#3c8639] hover:bg-[#3c8639] hover:text-white rounded-[8px] text-sm font-semibold cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4 mr-1" />
            <span>返回溯源活动</span>
          </button>
          <button
            onClick={() => onNavigate('products')}
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3 bg-[#3c8639] text-white hover:bg-[#072a16] rounded-[8px] text-sm font-semibold cursor-pointer"
          >
            <span>前往产品中心</span>
            <ArrowRight className="w-4 h-4 ml-1" />
          </button>
        </div>

      </div>

      {/* Lightbox Modal */}
      {previewImage && (
        <div
          className="fixed inset-0 z-[70] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 cursor-pointer"
          onClick={() => setPreviewImage(null)}
        >
          <div className="relative max-w-5xl max-h-[90vh] overflow-hidden rounded-2xl shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setPreviewImage(null)}
              className="absolute top-4 right-4 bg-black/70 hover:bg-black text-white p-2 rounded-full z-10 cursor-pointer"
              aria-label="关闭放大预览"
            >
              <X className="w-6 h-6" />
            </button>
            <img src={previewImage} alt="放大预览" className="max-w-full max-h-[85vh] object-contain rounded-2xl" />
          </div>
        </div>
      )}
    </div>
  );
}
