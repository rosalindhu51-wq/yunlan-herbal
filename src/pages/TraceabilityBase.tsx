import React, { useEffect } from 'react';
import { Compass, Sprout, Award, ShieldCheck, ArrowLeft } from 'lucide-react';

interface TraceabilityBaseProps {
  onNavigate: (page: string) => void;
}

export default function TraceabilityBase({ onNavigate }: TraceabilityBaseProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="pt-20 font-sans select-none bg-[#F9F9F9] min-h-screen pb-20">
      <section className="relative h-[450px] w-full overflow-hidden flex items-center justify-center text-center bg-[#2f6f2d]">
        <div className="absolute inset-0 z-0">
          <img
            src="./images/brand-origin.webp"
            alt="生态产区背景"
            className="w-full h-full object-cover opacity-95"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-[#3c8639]/25" />
        </div>

        <div className="relative z-10 px-4 max-w-4xl mx-auto space-y-4">
          <button
            onClick={() => onNavigate('traceability')}
            className="inline-flex items-center space-x-2 text-xs text-white hover:text-white bg-[#3c8639]/80 backdrop-blur-md px-4 py-2 rounded-full border border-white/30 transition-all cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>返回品质溯源</span>
          </button>

          <h1 className="text-4xl md:text-6xl font-bold tracking-[0.3em] font-serif text-white">
            生态产区
          </h1>
          <p className="text-xs md:text-sm tracking-[0.25em] uppercase text-white/80 mt-3 font-mono">
            YUNLAN ECOLOGICAL PLANTING CONCEPT
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 sm:mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-6 text-[#3c8639]/90 font-serif leading-relaxed text-sm md:text-base font-light text-justify">
            <p className="font-sans font-semibold text-lg text-[#3c8639] leading-normal border-l-4 border-[#FFD700] pl-4">
              一片土地，只有被足够尊重，才能长出温润有力量的本草。
            </p>
            <p className="indent-8">
              云岚本草概念基地设定位于远离都市的高山生态林区。空气、水源与腐殖土壤保持自然节律循环，让草木在原生林荫下自然生长。
            </p>
            <p className="indent-8">
              我们用“生态轮养”的叙事方式示范农业品牌官网的产地介绍写法：尊重土壤休养周期，顺应时令采收，将真实的环境信息转化为有温度的品牌内容。
            </p>
          </div>

          <div className="relative group">
            <div className="absolute -inset-1.5 bg-[#FFD700]/10 rounded-[32px] blur-lg opacity-75 group-hover:opacity-100 transition duration-1000" />
            <div className="relative bg-white/95 backdrop-blur-sm border border-gray-100 p-4 rounded-[28px] shadow-2xl overflow-hidden aspect-[4/3] flex items-center justify-center">
              <img
                src="./images/hero-mountain.webp"
                alt="云岚山谷生态示例"
                className="w-full h-full object-cover rounded-[20px] hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute bottom-8 left-8 right-8 bg-[#3c8639]/90 backdrop-blur-md p-5 rounded-xl border border-white/20 text-white space-y-1">
                <span className="text-white text-[10px] font-mono tracking-widest block uppercase">ECOLOGICAL VALLEY DEMO</span>
                <h3 className="text-base font-bold font-serif text-white tracking-wider">山林仿野生生态示范区</h3>
                <p className="text-xs text-white/80 font-light">高山云雾与自然溪流，打造纯净生长语境</p>
              </div>
            </div>
          </div>
        </div>

        <hr className="border-gray-200 mt-20 mb-20" />

        <div className="space-y-8">
          <div className="text-center space-y-2">
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#3c8639] tracking-wider">
              生态产区风貌结构
            </h3>
            <p className="text-xs sm:text-sm text-gray-500 font-sans tracking-widest uppercase">
              ECOSYSTEM SHOWCASE GRID
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 space-y-6">
              <div className="bg-white rounded-2xl border border-gray-100 p-8 shadow-md hover:shadow-xl transition-shadow space-y-4">
                <div className="flex items-center space-x-3 text-[#3c8639]">
                  <div className="p-2 bg-[#3c8639]/5 rounded-lg border border-[#3c8639]/10">
                    <Compass className="w-6 h-6 text-[#FFD700]" />
                  </div>
                  <h4 className="text-lg font-bold font-serif tracking-wider">高山气候与昼夜温差</h4>
                </div>
                <p className="text-sm text-gray-600 font-sans leading-relaxed font-light">
                  湿润多雾的高山林区小气候，为慢生长本草提供了更长的养分积累周期，适合作为品牌故事的核心生态背书。
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-md hover:shadow-xl transition-shadow space-y-3">
                  <div className="flex items-center space-x-2 text-[#3c8639]">
                    <Sprout className="w-5 h-5 text-[#FFD700]" />
                    <h5 className="font-bold font-serif text-sm tracking-wider">轮休养护理念</h5>
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed font-light">
                    坚持土地轮回休养周期，让土壤有机质与微生物群落自然恢复。
                  </p>
                </div>

                <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-md hover:shadow-xl transition-shadow space-y-3">
                  <div className="flex items-center space-x-2 text-[#3c8639]">
                    <Award className="w-5 h-5 text-[#FFD700]" />
                    <h5 className="font-bold font-serif text-sm tracking-wider">按季精选采收</h5>
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed font-light">
                    结合人工甄选与标准化分级记录，保证原料性状稳定统一。
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-[#3c8639] rounded-2xl p-8 text-white flex flex-col justify-between shadow-xl relative overflow-hidden">
              <div className="space-y-6 relative z-10">
                <span className="text-white text-[10px] font-mono tracking-widest block uppercase border-b border-white/20 pb-3">NATURAL WATER SOURCE</span>
                <h4 className="text-xl font-bold font-serif tracking-wider text-white">山泉微灌生态循环</h4>
                <p className="text-xs text-white/85 leading-relaxed font-sans font-light">
                  利用山谷自然溪流过滤水系进行定时生态微喷灌，模拟云雾露水环境，展现绿色低碳种植理念。
                </p>
              </div>

              <div className="pt-8 relative z-10 flex items-center justify-between text-xs text-white font-sans">
                <span>生态示范级别</span>
                <ShieldCheck className="w-5 h-5" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
