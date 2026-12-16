import React, { useEffect } from 'react';
import { ShieldCheck, Award } from 'lucide-react';
import { useSectionScroll } from '../hooks/useSectionScroll';
import ScrollDownIndicator from '../components/ScrollDownIndicator';

interface TraceabilityFactoryProps {
  onNavigate: (page: string) => void;
}

export default function TraceabilityFactory({ onNavigate }: TraceabilityFactoryProps) {
  useSectionScroll();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="font-sans select-none bg-[#2f6f2d] text-white min-h-screen">

      {/* BANNER 1: 品质与认证体系 */}
      <section className="relative h-screen min-h-[600px] w-full overflow-hidden flex flex-col items-center justify-center text-center bg-[#2f6f2d] px-4">
        <div className="absolute inset-0 z-0">
          <img
            src="./images/brand-craft.webp"
            alt="品质与认证体系"
            className="w-full h-full object-cover"
            loading="eager"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/15 to-black/35" />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-xs font-mono tracking-widest uppercase text-[#FFD700]">
            <ShieldCheck className="w-4 h-4" />
            <span>QUALITY & STANDARDS DEMO</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold font-serif tracking-[0.15em] text-white drop-shadow">
            品质与工艺标准
          </h1>
          <p className="text-sm sm:text-base text-white/90 font-serif leading-relaxed max-w-xl mx-auto">
            原企业真实证书与专利扫描件已按脱敏原则移除。此处展示全屏品质标准与专利体系的模块化信息呈现方式。
          </p>
          <div className="pt-2">
            <button
              onClick={() => onNavigate('traceability')}
              className="px-6 py-2.5 rounded-full bg-[#3c8639] hover:bg-[#2d662b] border border-[#FFD700]/40 text-white text-xs sm:text-sm font-serif tracking-wider transition-colors cursor-pointer"
            >
              查看 11 项标准与专利演示页
            </button>
          </div>
        </div>

        <ScrollDownIndicator />
      </section>

      {/* BANNER 2: 技术研发与专利结构示例 */}
      <section className="relative h-screen min-h-[600px] w-full overflow-hidden flex flex-col items-center justify-center text-center bg-[#2f6f2d] px-4">
        <div className="absolute inset-0 z-0">
          <img
            src="./images/herb-ingredients.webp"
            alt="技术工艺研发演示"
            className="w-full h-full object-cover"
            loading="eager"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/40" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto space-y-6">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-xs font-mono tracking-widest uppercase text-[#FFD700]">
            <Award className="w-4 h-4" />
            <span>CRAFTSMANSHIP & PROCESS</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold font-serif tracking-[0.15em] text-white">
            标准化品控流程演示
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left pt-2">
            {[
              { code: '01', title: '生态原料初选', desc: '按采收时令与外观特征建立分级筛查标准，保留原生草本质感。' },
              { code: '02', title: '低温物理精研', desc: '控制加工温度与环境洁净度，避免高温对天然风味造成损耗。' },
              { code: '03', title: '批次追溯档案', desc: '每一批次均对应独立检验演示编号，实现全链路信息可查。' }
            ].map((item) => (
              <div key={item.code} className="bg-black/45 backdrop-blur-md border border-white/20 rounded-2xl p-5 space-y-2">
                <span className="text-xs font-mono font-bold text-[#FFD700]">{item.code}</span>
                <h3 className="text-base font-bold font-serif text-white">{item.title}</h3>
                <p className="text-xs text-white/80 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
