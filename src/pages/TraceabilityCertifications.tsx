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
    <div className="pt-20 font-sans select-none bg-[#F9F9F9] min-h-screen pb-20">
      <section className="relative h-[450px] w-full overflow-hidden flex items-center justify-center text-center bg-[#2f6f2d]">
        <div className="absolute inset-0 z-0">
          <img
            src="./images/brand-craft.webp"
            alt="品质标准背景"
            className="w-full h-full object-cover opacity-95"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-[#3c8639]/25" />
        </div>

        <div className="relative z-10 px-4 max-w-4xl mx-auto space-y-4">
          <button
            onClick={() => onNavigate('traceability')}
            className="inline-flex items-center space-x-2 text-xs text-[#FFD700] hover:text-white bg-[#3c8639]/80 backdrop-blur-md px-4 py-2 rounded-full border border-[#FFD700]/30 transition-all cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>返回品质溯源</span>
          </button>

          <h1 className="text-4xl md:text-6xl font-bold tracking-[0.3em] font-serif text-[#FFD700]">
            标准体系
          </h1>
          <p className="text-xs md:text-sm tracking-[0.25em] uppercase text-white/80 mt-3 font-mono">
            QUALITY & SAFETY STANDARDS (TEMPLATE)
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 sm:mt-24 space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#3c8639]">品质规范展示模块（模板示例）</h2>
          <div className="w-12 h-0.5 bg-[#FFD700] mx-auto" />
          <p className="text-sm text-gray-500 font-light leading-relaxed">
            此处展示品牌在质量管理、原料检验与洁净工艺维度的图文卡片结构，实际使用时请填入企业真实有效的第三方检测文件。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          <div className="bg-white rounded-2xl border border-gray-100 p-8 shadow-md flex flex-col sm:flex-row items-start sm:space-x-6 space-y-4 sm:space-y-0 hover:shadow-xl transition-shadow duration-300">
            <div className="p-4 bg-[#3c8639]/5 rounded-xl border border-[#3c8639]/10 text-[#3c8639] shrink-0">
              <Sprout className="w-8 h-8 text-[#FFD700]" />
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-bold font-serif text-[#3c8639]">生态栽培管理示例</h3>
              <p className="text-xs text-gray-400 font-mono uppercase tracking-widest">ECOLOGICAL CULTIVATION</p>
              <p className="text-xs sm:text-sm text-gray-600 font-light leading-relaxed text-justify">
                演示如何在生态产区模块中呈现环境监测、休耕养护与无人工催熟等种植理念说明。
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 p-8 shadow-md flex flex-col sm:flex-row items-start sm:space-x-6 space-y-4 sm:space-y-0 hover:shadow-xl transition-shadow duration-300">
            <div className="p-4 bg-[#3c8639]/5 rounded-xl border border-[#3c8639]/10 text-[#3c8639] shrink-0">
              <Microscope className="w-8 h-8 text-[#FFD700]" />
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-bold font-serif text-[#3c8639]">第三方送检公示位</h3>
              <p className="text-xs text-gray-400 font-mono uppercase tracking-widest">LAB INSPECTION SLOT</p>
              <p className="text-xs sm:text-sm text-gray-600 font-light leading-relaxed text-justify">
                预留用于展示农残、重金属及有效成分检测报告摘要的标准排版容器。
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 p-8 shadow-md flex flex-col sm:flex-row items-start sm:space-x-6 space-y-4 sm:space-y-0 hover:shadow-xl transition-shadow duration-300">
            <div className="p-4 bg-[#3c8639]/5 rounded-xl border border-[#3c8639]/10 text-[#3c8639] shrink-0">
              <FileCheck2 className="w-8 h-8 text-[#FFD700]" />
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-bold font-serif text-[#3c8639]">食品安全管理体系位</h3>
              <p className="text-xs text-gray-400 font-mono uppercase tracking-widest">SAFETY MANAGEMENT</p>
              <p className="text-xs sm:text-sm text-gray-600 font-light leading-relaxed text-justify">
                用于说明工厂关键控制点管理、灭菌规范与出厂复核机制。
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 p-8 shadow-md flex flex-col sm:flex-row items-start sm:space-x-6 space-y-4 sm:space-y-0 hover:shadow-xl transition-shadow duration-300">
            <div className="p-4 bg-[#3c8639]/5 rounded-xl border border-[#3c8639]/10 text-[#3c8639] shrink-0">
              <Award className="w-8 h-8 text-[#FFD700]" />
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-bold font-serif text-[#3c8639]">洁净生产车间说明</h3>
              <p className="text-xs text-gray-400 font-mono uppercase tracking-widest">CLEAN ROOM STANDARD</p>
              <p className="text-xs sm:text-sm text-gray-600 font-light leading-relaxed text-justify">
                展示包装与封装车间的温湿度管控、防潮避光工艺参数结构。
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
