import React, { useEffect } from 'react';
import ScrollDownIndicator from '../components/ScrollDownIndicator';

interface TraceabilityFactoryProps {
  onNavigate: (page: string) => void;
}

export default function TraceabilityFactory({ onNavigate }: TraceabilityFactoryProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="font-sans bg-[#2f6f2d] text-white min-h-screen">

      {/* BANNER 1: 简洁高级主视觉 */}
      <section className="relative h-screen min-h-[680px] w-full overflow-hidden flex flex-col items-center justify-center text-center bg-[#2f6f2d] px-4">
        <div className="absolute inset-0 z-0">
          <img
            src="./images/brand-craft.webp"
            alt="品质与工艺标准"
            className="w-full h-full object-cover"
            loading="eager"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/20 to-black/35" />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto space-y-4">
          <h1 className="text-3xl sm:text-5xl font-bold font-serif tracking-[0.15em] text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)]">
            品质与工艺标准
          </h1>
          <p className="text-sm sm:text-lg text-white/95 font-serif leading-relaxed max-w-xl mx-auto drop-shadow">
            从山林采收到低温萃取，全链路透明可溯
          </p>
          <div className="pt-2">
            <button
              onClick={() => onNavigate('traceability')}
              className="min-h-[44px] px-7 py-2.5 rounded-full bg-[#3c8639] hover:bg-[#2d662b] border border-white/40 text-white text-xs sm:text-sm font-serif tracking-wider shadow-lg transition-colors cursor-pointer"
            >
              查看品质与工艺详情
            </button>
          </div>
        </div>

        <ScrollDownIndicator />
      </section>

      {/* BANNER 2: 三道核心工艺 */}
      <section className="relative h-screen min-h-[680px] py-16 w-full overflow-hidden flex flex-col items-center justify-center text-center bg-[#2f6f2d] px-4">
        <div className="absolute inset-0 z-0">
          <img
            src="./images/herb-ingredients.webp"
            alt="核心工艺"
            className="w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/35" />
        </div>

        <div className="relative z-10 max-w-6xl w-full mx-auto px-6 space-y-10">
          <h2 className="text-2xl sm:text-4xl font-bold font-serif tracking-[0.15em] text-white drop-shadow">
            三道核心工艺
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-8 text-left">
            {[
              { code: '01', title: '生态初选', desc: '按采收时令与外观特征建立分级筛查标准，保留原生草本质感。' },
              { code: '02', title: '低温精研', desc: '严格控制加工温度与环境洁净度，避免高温对天然风味造成损耗。' },
              { code: '03', title: '批次溯源', desc: '每一批次建立独立检验档案编号，实现全链路信息清晰可查。' }
            ].map((item) => (
              <div key={item.code} className="bg-white/88 backdrop-blur-md border border-white/60 rounded-3xl p-8 lg:p-10 space-y-3 shadow-xl">
                <span className="text-sm font-mono font-bold text-[#3c8639]">{item.code}</span>
                <h3 className="text-xl font-bold font-serif text-[#2d662b]">{item.title}</h3>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
