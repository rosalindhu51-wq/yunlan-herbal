import React, { useEffect } from 'react';
import { Sprout, Microscope, FileCheck2, Award, ArrowLeft } from 'lucide-react';

interface TraceabilityCertificationsProps {
  onNavigate: (page: string) => void;
}

export default function TraceabilityCertifications({ onNavigate }: TraceabilityCertificationsProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="pt-20 font-sans bg-[#F9F9F9] min-h-screen pb-20">
      <section className="relative h-[420px] w-full overflow-hidden flex items-center justify-center text-center bg-[#2f6f2d]">
        <div className="absolute inset-0 z-0">
          <img src="./images/brand-craft.webp" alt="标准体系" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/15 to-[#3c8639]/25" />
        </div>

        <div className="relative z-10 px-4 max-w-4xl mx-auto space-y-4">
          <button
            onClick={() => onNavigate('traceability')}
            className="inline-flex items-center space-x-2 text-xs text-white bg-[#3c8639]/85 backdrop-blur-md px-4 py-2 rounded-full border border-white/35 transition-all cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>返回品质与工艺</span>
          </button>

          <h1 className="text-4xl md:text-5xl font-bold tracking-[0.25em] font-serif text-white drop-shadow">
            标准体系
          </h1>
          <p className="text-xs md:text-sm tracking-[0.25em] uppercase text-white/90 font-mono">
            QUALITY & SAFETY STANDARDS
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14 sm:mt-20 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
          {[
            { icon: Sprout, title: '生态栽培规范', en: 'ECOLOGICAL CULTIVATION', desc: '建立基地土壤、水质定期监测与自然休耕制度，从种植端把控原料纯净。' },
            { icon: Microscope, title: '第三方成分与残留筛查', en: 'LAB INSPECTION', desc: '按批次开展农残、重金属及基础有效成分检验，确保每批原料稳妥可控。' },
            { icon: FileCheck2, title: '食品安全管理体系', en: 'SAFETY MANAGEMENT', desc: '严格执行关键控制点管理、设备洁净消杀与出厂双人复核流程。' },
            { icon: Award, title: '十万级洁净生产车间', en: 'CLEAN ROOM STANDARD', desc: '精密控温控湿防潮包装车间，确保破壁粉体与鲜萃原液稳定避光储存。' },
          ].map((c) => {
            const Icon = c.icon;
            return (
              <div key={c.title} className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm flex flex-col sm:flex-row items-start sm:space-x-6 space-y-4 sm:space-y-0 hover:shadow-md transition-shadow">
                <div className="p-4 bg-[#3c8639]/5 rounded-xl border border-[#3c8639]/10 text-[#3c8639] shrink-0">
                  <Icon className="w-7 h-7" />
                </div>
                <div className="space-y-2">
                  <h2 className="text-lg font-bold font-serif text-[#3c8639]">{c.title}</h2>
                  <p className="text-xs text-gray-400 font-mono uppercase tracking-widest">{c.en}</p>
                  <p className="text-sm text-gray-600 leading-relaxed text-justify">{c.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
