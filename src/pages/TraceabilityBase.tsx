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
    <div className="pt-20 font-sans bg-[#F9F9F9] min-h-screen pb-20">
      <section className="relative h-[420px] w-full overflow-hidden flex items-center justify-center text-center bg-[#2f6f2d]">
        <div className="absolute inset-0 z-0">
          <img src="./images/brand-origin.webp" alt="生态产区" className="w-full h-full object-cover" />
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
            生态产区
          </h1>
          <p className="text-xs md:text-sm tracking-[0.25em] uppercase text-white/90 font-mono">
            ECOLOGICAL ORIGIN
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14 sm:mt-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-[#3c8639]/90 font-serif leading-relaxed text-sm md:text-base text-justify">
            <p className="font-sans font-semibold text-lg text-[#3c8639] leading-normal border-l-4 border-[#FFD700] pl-4">
              一片土地，只有被足够尊重，才能长出温润有力量的本草。
            </p>
            <p className="indent-8">
              云岚生态种植区藏于远离喧嚣的高山林下，空气、山泉水系与腐殖土壤保持自然节律循环，让草木在原生林荫中自然缓慢生长。
            </p>
            <p className="indent-8">
              我们坚守土壤休养周期与时令采收规范，不以速成干预生长节律，让每一株本草保留自然的本真风貌。
            </p>
          </div>

          <div className="relative bg-white border border-gray-100 p-4 rounded-[24px] shadow-lg overflow-hidden aspect-[4/3]">
            <img src="./images/hero-mountain.webp" alt="云岚山谷实景" className="w-full h-full object-cover rounded-[18px]" />
            <div className="absolute bottom-8 left-8 right-8 bg-[#3c8639]/90 backdrop-blur-md p-5 rounded-xl border border-white/20 text-white space-y-1 text-left">
              <h3 className="text-base font-bold font-serif">山林仿野生生态区</h3>
              <p className="text-xs text-white/85 font-light">高山云雾与自然溪流，营造纯净生长环境</p>
            </div>
          </div>
        </div>

        <hr className="border-gray-200 mt-16 mb-16" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          <div className="md:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm space-y-3">
              <div className="flex items-center space-x-3 text-[#3c8639]">
                <Compass className="w-6 h-6 text-[#3c8639]" />
                <h4 className="text-lg font-bold font-serif">高山气候与昼夜温差</h4>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">
                湿润多雾的高山林区微气候与明显昼夜温差，赋予慢生长草本更充分的养分累积周期。
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm space-y-2">
                <div className="flex items-center space-x-2 text-[#3c8639]">
                  <Sprout className="w-5 h-5" />
                  <h5 className="font-bold font-serif text-sm">轮休养护法则</h5>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">坚持土地轮回休养周期，让土壤有机质与微生物群落自然恢复。</p>
              </div>
              <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm space-y-2">
                <div className="flex items-center space-x-2 text-[#3c8639]">
                  <Award className="w-5 h-5" />
                  <h5 className="font-bold font-serif text-sm">按季甄选采收</h5>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">人工甄选成熟部位并建立批次分级记录，保障品质稳定。</p>
              </div>
            </div>
          </div>

          <div className="bg-[#3c8639] rounded-2xl p-8 text-white flex flex-col justify-between shadow-lg">
            <div className="space-y-4">
              <h4 className="text-xl font-bold font-serif">山泉微灌生态循环</h4>
              <p className="text-xs text-white/85 leading-relaxed">
                引入高山过滤溪流进行定时生态微喷灌，模拟晨雾露水环境，保持产区生态纯净平衡。
              </p>
            </div>
            <div className="pt-6 flex items-center justify-between text-xs border-t border-white/20">
              <span>生态林下直供</span>
              <ShieldCheck className="w-5 h-5" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
