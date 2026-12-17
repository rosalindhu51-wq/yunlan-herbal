import React, { useEffect } from 'react';
import { ShieldCheck, Award, CheckCircle2, Cpu, Sparkles } from 'lucide-react';

interface TraceabilityProps {
  onNavigate: (page: string) => void;
}

export default function Traceability({ onNavigate }: TraceabilityProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const certifications = [
    { id: 1, name: '生态栽培规范', badge: 'ECOLOGICAL', desc: '全流程生态种植与采收管理规范' },
    { id: 2, name: '食品安全管理', badge: 'FOOD SAFETY', desc: '严守高标准食品级生产卫生规范' },
    { id: 3, name: '关键控制点体系', badge: 'PROCESS CTRL', desc: '关键加工环节全过程监测与复核' },
    { id: 4, name: '洁净车间规范', badge: 'CLEAN ROOM', desc: '十万级无尘洁净包装环境标准' },
    { id: 5, name: '重金属筛查', badge: 'HEAVY METAL', desc: '定期送检筛查重金属及有害残留' },
    { id: 6, name: '农残合规检验', badge: 'RESIDUE CHECK', desc: '原料入厂前多维度残留合规检测' },
    { id: 7, name: '质量体系标准', badge: 'QUALITY MGMT', desc: '标准化运营与质量评审流程' },
    { id: 8, name: '包装阻隔检验', badge: 'PACKAGING', desc: '避光防潮高阻隔包材密封测试' },
    { id: 9, name: '批次追溯编码', badge: 'TRACEABILITY', desc: '一物一码生产批次全程追溯' },
    { id: 10, name: '道地风物标识', badge: 'ORIGIN MARK', desc: '原生态产区时令选材品质管控' },
    { id: 11, name: '可持续林下抚育', badge: 'SUSTAINABLE', desc: '自然共生与土地休耕轮养制度' },
  ];

  const patents = [
    {
      no: 'YL-01',
      title: '低温物理精细研磨工艺装置',
      category: '物理研磨工艺',
      desc: '采用低温气流精细研磨，减少热敏性营养风味在加工过程中的损耗。'
    },
    {
      no: 'YL-02',
      title: '本草鲜萃常温锁鲜系统',
      category: '原浆锁鲜系统',
      desc: '实现鲜萃均质与温和瞬时杀菌，不添加防腐剂保留草本清润口感。'
    },
    {
      no: 'YL-03',
      title: '山谷微气候生态喷灌控制',
      category: '生态种植装置',
      desc: '顺应高山云雾湿润气候特征，以山泉定时微灌营造适宜生长环境。'
    },
    {
      no: 'YL-04',
      title: '多级精密过滤净化工艺',
      category: '精纯净化技术',
      desc: '结合物理精密过滤工艺，高效筛除杂质并留存细腻汤色与口感。'
    },
    {
      no: 'YL-05',
      title: '充氮避光自动化封装产线',
      category: '智能封装车间',
      desc: '高阻隔避光材质结合充氮锁鲜封装，持久隔绝湿气与氧化。'
    },
    {
      no: 'YL-06',
      title: '无损净选与低温冻干系统',
      category: '无损净选烘干',
      desc: '通过温和物理洁净处理与低温干燥工艺，完整守住原生草木品质。'
    }
  ];

  return (
    <div className="font-sans bg-[#2f6f2d] text-white min-h-screen">

      {/* BANNER 1 */}
      <section className="relative h-screen min-h-[640px] w-full overflow-hidden flex flex-col items-center justify-center text-center bg-[#2f6f2d]">
        <div className="absolute inset-0 z-0">
          <img src="./images/brand-craft.webp" alt="现代工艺工坊" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/20 to-black/35" />
        </div>

        <div className="relative z-10 px-4 max-w-4xl mx-auto flex flex-col items-center justify-center text-center space-y-3">
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-[0.2em] font-serif text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)]">
            现代本草工坊
          </h1>
          <p className="text-sm sm:text-xl tracking-[0.35em] text-white/95 font-mono font-medium uppercase pt-1 drop-shadow">
            MODERN CRAFTSMANSHIP
          </p>
        </div>
      </section>

      {/* BANNER 2 */}
      <section className="relative min-h-[70vh] py-20 w-full overflow-hidden flex flex-col items-center justify-center text-center bg-[#FAF8F5]">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-10">
          <div className="space-y-3">
            <span className="text-xs sm:text-sm font-mono text-[#3c8639] tracking-[0.3em] font-bold uppercase block">
              QUALITY FRAMEWORK
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold font-serif text-[#3c8639] tracking-[0.18em]">
              11 项品质规范标准
            </h2>
            <div className="w-12 h-0.5 bg-[#FFD700] mx-auto" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4 pt-2">
            {certifications.map((item, idx) => (
              <div
                key={item.id}
                className={`bg-white border border-[#3c8639]/15 hover:border-[#3c8639] p-4 sm:p-5 rounded-2xl flex flex-col items-center justify-between text-center space-y-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
                  idx === 10 ? 'col-span-2 sm:col-span-1 md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div className="w-10 h-10 rounded-full bg-[#3c8639]/10 flex items-center justify-center text-[#3c8639]">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[9px] font-mono text-[#3c8639] font-bold tracking-wider block uppercase mb-1">
                    {item.badge}
                  </span>
                  <h3 className="text-sm font-bold font-serif text-[#3c8639] leading-tight">{item.name}</h3>
                  <p className="text-[11px] text-gray-600 font-light mt-1.5 leading-tight">{item.desc}</p>
                </div>
                <div className="flex items-center text-[10px] text-[#3c8639] font-mono font-semibold pt-2 border-t border-gray-100 w-full justify-center">
                  <CheckCircle2 className="w-3 h-3 mr-1" />
                  <span>合规标准</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BANNER 3 */}
      <section className="relative py-20 w-full overflow-hidden flex flex-col items-center justify-center text-center bg-white">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-10">
          <div className="space-y-3">
            <span className="text-xs sm:text-sm font-mono text-[#3c8639] tracking-[0.3em] font-bold uppercase block">
              PROCESS & INNOVATION
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold font-serif text-[#3c8639] tracking-[0.18em]">
              核心工艺技术
            </h2>
            <div className="w-12 h-0.5 bg-[#FFD700] mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-2 text-left">
            {patents.map((pat, idx) => (
              <div
                key={idx}
                className="bg-[#FAF8F5] border border-[#3c8639]/15 hover:border-[#3c8639] p-6 sm:p-7 rounded-2xl space-y-4 transition-all duration-300 hover:-translate-y-1 shadow-sm hover:shadow-lg flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center px-2.5 py-1 rounded bg-[#3c8639]/10 text-[#3c8639] text-[10px] font-mono tracking-wider font-bold">
                      <Cpu className="w-3 h-3 mr-1" />
                      {pat.category}
                    </span>
                    <Award className="w-5 h-5 text-[#3c8639]" />
                  </div>
                  <h3 className="text-base sm:text-lg font-bold font-serif text-[#3c8639] leading-snug">{pat.title}</h3>
                  <p className="text-xs text-gray-600 leading-relaxed">{pat.desc}</p>
                </div>

                <div className="pt-4 border-t border-gray-200 flex items-center justify-between text-xs font-mono">
                  <span className="text-gray-400">工艺编号</span>
                  <span className="text-[#3c8639] font-bold tracking-wider">{pat.no}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4">
            <button
              onClick={() => onNavigate('traceability-base')}
              className="inline-flex items-center space-x-2 text-xs font-serif text-[#3c8639] bg-[#FAF8F5] hover:bg-[#3c8639] hover:text-white px-6 py-3 rounded-full border border-[#3c8639]/25 shadow-sm transition-colors cursor-pointer font-medium"
            >
              <Sparkles className="w-4 h-4" />
              <span>探索生态产区</span>
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
