import React, { useEffect } from 'react';
import { ChevronLeft, Compass, Trees, MapPin, ArrowRight, Plane, Navigation, X } from 'lucide-react';

interface LanmengBaseDetailProps {
  onNavigate: (page: PageId) => void;
  onSelectArticle?: (id: 'charity' | 'traceability' | 'awards' | 'reviews') => void;
}

type PageId = string;

export default function LanmengBaseDetail({ onNavigate, onSelectArticle }: LanmengBaseDetailProps) {
  const [activeTab, setActiveTab] = React.useState<'environment' | 'host' | 'itinerary'>('environment');
  const [previewImage, setPreviewImage] = React.useState<string | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="pt-0 font-sans bg-[#FAF8F5] min-h-screen pb-20">

      {/* HERO BANNER */}
      <section className="relative h-[55vh] min-h-[400px] w-full overflow-hidden bg-[#2f6f2d] flex items-center justify-center text-center">
        <div className="absolute inset-0 z-0">
          <img src="./images/brand-origin.webp" alt="清岚生态谷溯源" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/20 to-black/35" />
        </div>

        <div className="relative z-10 px-4 max-w-4xl mx-auto space-y-3">
          <h1 className="text-[30px] md:text-[42px] font-bold font-serif text-white tracking-[0.08em] leading-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)]">
            清岚生态谷溯源
          </h1>
          <p className="text-sm md:text-[18px] font-mono tracking-[0.28em] text-white/95 uppercase font-medium drop-shadow">
            QINGLAN VALLEY TRACEABILITY
          </p>
          <p className="text-white/95 text-sm sm:text-base font-serif font-light max-w-2xl mx-auto pt-1 leading-relaxed drop-shadow">
            深入云雾生态林区，直击自然生长环境与源头本真品质
          </p>
        </div>
      </section>

      {/* STICKY SUB-NAV */}
      <div className="bg-white border-y border-gray-200 sticky top-[48px] md:top-[84px] z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center space-x-2 sm:space-x-8 py-3 overflow-x-auto text-sm sm:text-base font-serif">
            <button
              onClick={() => setActiveTab('environment')}
              className={`min-h-[44px] px-5 sm:px-8 py-2 rounded-full whitespace-nowrap transition-all cursor-pointer font-bold ${
                activeTab === 'environment' ? 'bg-[#3c8639] text-white shadow-md' : 'text-gray-600 hover:text-[#3c8639] hover:bg-gray-100'
              }`}
            >
              山谷生态实景
            </button>
            <button
              onClick={() => setActiveTab('host')}
              className={`min-h-[44px] px-5 sm:px-8 py-2 rounded-full whitespace-nowrap transition-all cursor-pointer font-bold ${
                activeTab === 'host' ? 'bg-[#3c8639] text-white shadow-md' : 'text-gray-600 hover:text-[#3c8639] hover:bg-gray-100'
              }`}
            >
              研习体验现场
            </button>
            <button
              onClick={() => setActiveTab('itinerary')}
              className={`min-h-[44px] px-5 sm:px-8 py-2 rounded-full whitespace-nowrap transition-all cursor-pointer font-bold ${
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

        {activeTab === 'environment' && (
          <section className="space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white rounded-3xl p-6 sm:p-10 shadow-sm border border-gray-150 text-left">
              <div
                onClick={() => setPreviewImage('./images/brand-origin.webp')}
                className="lg:col-span-7 h-72 sm:h-96 rounded-2xl overflow-hidden shadow-md relative group cursor-pointer"
              >
                <img src="./images/brand-origin.webp" alt="清岚山谷实景" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <h2 className="text-lg sm:text-xl font-serif font-bold">高山林下生态产区</h2>
                  <p className="text-sm text-white/90 pt-1">云雾缭绕、清泉滋养的原生草本生长生境。</p>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-6">
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#3c8639] leading-snug">
                  自然净土 · 生态微气候
                </h3>
                <p className="text-gray-600 font-serif leading-relaxed text-justify text-sm sm:text-base">
                  清岚生态谷位于远离城市喧嚣的高山林区，四季分明、终年湿润多雾，为草本植物留出充足的慢生长时间。
                </p>

                <div className="grid grid-cols-2 gap-4 pt-2">
                  {[
                    { val: '1700m', label: '生态海拔产区' },
                    { val: '95%+', label: '森林植被覆盖' },
                    { val: '4 季', label: '自然周期观测' },
                    { val: '100%', label: '山泉微灌滋养' },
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
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-gray-900 flex items-center space-x-2 border-b border-gray-200 pb-4">
                <Compass className="w-5 h-5 text-[#3c8639]" />
                <span>产区环境实景</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { img: './images/hero-mountain.webp', title: '山林雾气与生态屏障', desc: '远离工业区的连绵植被，形成稳定的自然湿润气候。' },
                  { img: './images/herb-ingredients.webp', title: '林下道地本草风物', desc: '顺应自然节律采收，呈现饱含晨露的鲜润草木质感。' },
                  { img: './images/brand-museum.webp', title: '东方空间与自然同构', desc: '原木与天然石材呼应山林气质，保持品牌体验统一。' },
                ].map((card) => (
                  <div
                    key={card.title}
                    onClick={() => setPreviewImage(card.img)}
                    className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-150 flex flex-col group cursor-pointer"
                  >
                    <div className="h-56 overflow-hidden">
                      <img src={card.img} alt={card.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    </div>
                    <div className="p-6 space-y-2 flex-grow">
                      <h4 className="font-serif font-bold text-lg text-gray-900 group-hover:text-[#3c8639]">{card.title}</h4>
                      <p className="text-xs text-gray-600 font-serif leading-relaxed">{card.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {activeTab === 'host' && (
          <section className="space-y-10 text-left">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { img: './images/herb-ingredients.webp', title: '采收与形态观察', desc: '深入林下近距离对比不同生长年限草本的鲜润外观特征。' },
                { img: './images/brand-craft.webp', title: '低温萃取观摩', desc: '了解现代化洁净制备工艺与传统器皿炮制之间的结合。' },
                { img: './images/brand-museum.webp', title: '东方茶席品鉴', desc: '在展厅空间完成温水冲泡试饮与日常调养交流。' }
              ].map((item) => (
                <div
                  key={item.title}
                  onClick={() => setPreviewImage(item.img)}
                  className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-md transition-all group cursor-pointer flex flex-col"
                >
                  <div className="h-56 overflow-hidden">
                    <img src={item.img} alt={item.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="p-5 space-y-1.5 flex-grow">
                    <h3 className="font-serif font-bold text-base text-gray-900">{item.title}</h3>
                    <p className="text-xs text-gray-500 font-serif leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeTab === 'itinerary' && (
          <section className="space-y-8 text-left">
            <div className="text-center space-y-2 bg-[#EAF5E9] py-8 px-4 rounded-3xl border border-[#3c8639]/20">
              <div className="inline-flex items-center space-x-2 text-[#3c8639] text-xs font-mono font-bold tracking-widest uppercase">
                <Navigation className="w-3.5 h-3.5" />
                <span>TRACEABILITY ROUTE</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#1e4a1c]">生态溯源行程指引</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm space-y-3">
                <div className="flex items-center space-x-2 text-[#3c8639] font-mono text-xs font-bold">
                  <Plane className="w-4 h-4" />
                  <span>STEP 01 · 枢纽汇合</span>
                </div>
                <h3 className="text-lg font-serif font-bold text-gray-900">抵达云溪生态枢纽站</h3>
                <p className="text-xs text-gray-600 leading-relaxed">接驳专车统一出发前往山谷生态产区，开启源头探访第一站。</p>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm space-y-3">
                <div className="flex items-center space-x-2 text-[#3c8639] font-mono text-xs font-bold">
                  <MapPin className="w-4 h-4" />
                  <span>STEP 02 · 产区考察</span>
                </div>
                <h3 className="text-lg font-serif font-bold text-gray-900">探访清岚生态谷</h3>
                <p className="text-xs text-gray-600 leading-relaxed">实地观摩土壤湿度监测、林下生长环境与时令采收规范。</p>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm space-y-3">
                <div className="flex items-center space-x-2 text-[#3c8639] font-mono text-xs font-bold">
                  <Trees className="w-4 h-4" />
                  <span>STEP 03 · 展厅品鉴</span>
                </div>
                <h3 className="text-lg font-serif font-bold text-gray-900">东方展厅与工艺交流</h3>
                <p className="text-xs text-gray-600 leading-relaxed">在展厅空间回顾全链路品控流程并参与本草茶饮品鉴。</p>
              </div>
            </div>
          </section>
        )}

        <div className="pt-10 mt-10 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <button
            onClick={() => (onSelectArticle ? onSelectArticle('traceability') : onNavigate('brand-trace'))}
            className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center px-8 py-3 bg-white text-[#3c8639] border border-[#3c8639] hover:bg-[#3c8639] hover:text-white rounded-full text-sm font-semibold cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4 mr-1" />
            <span>返回溯源活动</span>
          </button>
          <button
            onClick={() => onNavigate('products')}
            className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center px-8 py-3 bg-[#3c8639] text-white hover:bg-[#2d662b] rounded-full text-sm font-semibold cursor-pointer"
          >
            <span>前往产品中心</span>
            <ArrowRight className="w-4 h-4 ml-1" />
          </button>
        </div>

      </div>

      {previewImage && (
        <div
          className="fixed inset-0 z-[70] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 cursor-pointer"
          onClick={() => setPreviewImage(null)}
        >
          <div className="relative max-w-5xl max-h-[90vh] overflow-hidden rounded-2xl shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setPreviewImage(null)}
              className="absolute top-4 right-4 bg-black/70 hover:bg-black text-white w-10 h-10 rounded-full flex items-center justify-center z-10 cursor-pointer"
              aria-label="关闭放大预览"
            >
              <X className="w-5 h-5" />
            </button>
            <img src={previewImage} alt="放大预览" className="max-w-full max-h-[85vh] object-contain rounded-2xl" />
          </div>
        </div>
      )}
    </div>
  );
}
