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
    { id: 1, name: '生态栽培规范', badge: 'ECOLOGICAL', desc: '模拟生态种植流程与质量规范示例' },
    { id: 2, name: '食品安全管理', badge: 'FOOD SAFETY', desc: '企业内部食品安全管理体系展示位' },
    { id: 3, name: '关键控制点体系', badge: 'PROCESS CTRL', desc: '关键工艺环节控制点标准示例' },
    { id: 4, name: '洁净车间规范', badge: 'CLEAN ROOM', desc: '高标准洁净无尘车间演示卡片' },
    { id: 5, name: '重金属筛查示例', badge: 'HEAVY METAL', desc: '第三方检测报告公示预留模块' },
    { id: 6, name: '农残合规筛查', badge: 'RESIDUE CHECK', desc: '原料入厂前多维度残留检验位' },
    { id: 7, name: '质量体系标准', badge: 'QUALITY MGMT', desc: '标准化运营与质量评审流程位' },
    { id: 8, name: '包装阻隔检验', badge: 'PACKAGING', desc: '避光防潮高阻隔包材测试示例' },
    { id: 9, name: '批次追溯编码', badge: 'TRACEABILITY', desc: '一物一码生产批次追溯演示模块' },
    { id: 10, name: '道地风物标识', badge: 'GEO-CONCEPT', desc: '生态产区特色风物视觉标签位' },
    { id: 11, name: '可持续林下抚育', badge: 'SUSTAINABLE', desc: '自然共生与土地休耕轮养示范位' },
  ];

  const patents = [
    {
      no: 'YL-PATENT-01（示例编号）',
      title: '低温物理精细研磨工艺装置（概念演示）',
      category: '物理研磨工艺',
      desc: '模拟低温物理破碎流程展示卡片，强调减少热敏营养风味损耗的工程思路。'
    },
    {
      no: 'YL-PATENT-02（示例编号）',
      title: '本草鲜萃常温锁鲜系统（概念演示）',
      category: '原浆锁鲜系统',
      desc: '演示如何向访客通俗解释“高压均质+物理杀菌”的无添加保鲜流程。'
    },
    {
      no: 'YL-PATENT-03（示例编号）',
      title: '山谷微气候生态喷灌控制（概念演示）',
      category: '生态种植装置',
      desc: '模拟云雾湿润环境与定时微灌系统的品牌科研背书结构。'
    },
    {
      no: 'YL-PATENT-04（示例编号）',
      title: '多级精密过滤净化工艺（概念演示）',
      category: '精纯净化技术',
      desc: '展示原料提纯与杂质筛除的现代食品工程可视化模块。'
    },
    {
      no: 'YL-PATENT-05（示例编号）',
      title: '充氮避光自动化封装产线（概念演示）',
      category: '智能封装车间',
      desc: '展示高阻隔袋装与防氧化封装流程的专业信任感。'
    },
    {
      no: 'YL-PATENT-06（示例编号）',
      title: '无损净选与低温冻干系统（概念演示）',
      category: '无损净选烘干',
      desc: '展示清洗、净选与低温干燥环节的标准工艺节点。'
    }
  ];

  return (
    <div className="font-sans select-none bg-[#2f6f2d] text-white min-h-screen">

      {/* BANNER 1 */}
      <section className="relative h-screen min-h-[600px] w-full overflow-hidden flex flex-col items-center justify-center text-center bg-[#2f6f2d]">
        <div className="absolute inset-0 z-0">
          <img
            src="./images/brand-craft.webp"
            alt="现代工艺实验室"
            className="w-full h-full object-cover opacity-95 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/15 to-black/35" />
        </div>

        <div className="relative z-10 px-4 max-w-4xl mx-auto flex flex-col items-center justify-center text-center space-y-4">
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-[0.22em] font-serif text-white drop-shadow">
            现代本草工坊
          </h1>
          <p className="text-sm sm:text-xl md:text-2xl tracking-[0.35em] text-white/90 font-mono font-medium uppercase pt-2">
            MODERN CRAFTSMANSHIP
          </p>
        </div>
      </section>

      {/* BANNER 2 */}
      <section className="relative h-screen min-h-[600px] w-full overflow-hidden flex flex-col justify-end items-center text-center bg-[#2f6f2d] pb-16 sm:pb-24 md:pb-28">
        <div className="absolute inset-0 z-0">
          <img
            src="./images/brand-museum.webp"
            alt="东方空间长廊"
            className="w-full h-full object-cover opacity-100"
          />
          <div className="absolute inset-0 bg-black/15" />
        </div>

        <div className="relative z-10 px-6 max-w-4xl mx-auto text-center space-y-2 bg-black/45 backdrop-blur-md p-6 sm:p-8 rounded-2xl border border-white/20">
          <p className="text-[18px] sm:text-[24px] font-serif text-white font-medium tracking-[0.18em] leading-relaxed">
            致力于打造透明可信的视觉体验
          </p>
          <p className="text-[18px] sm:text-[24px] font-serif text-white font-medium tracking-[0.18em] leading-relaxed">
            以东方智慧，诠释现代健康日常
          </p>
        </div>
      </section>

      {/* BANNER 3 */}
      <section className="relative min-h-screen py-20 sm:py-24 w-full overflow-hidden flex flex-col items-center justify-center text-center bg-[#FAF8F5]">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-10">
          <div className="space-y-3">
            <span className="text-xs sm:text-sm font-mono text-[#3c8639] tracking-[0.3em] font-bold uppercase block">
              STANDARDS & QUALITY FRAMEWORK
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold font-serif text-[#3c8639] tracking-[0.2em]">
              11 项品质规范模块
            </h2>
            <div className="w-12 h-0.5 bg-[#FFD700] mx-auto" />
            <p className="text-xs sm:text-sm text-gray-700 font-serif max-w-2xl mx-auto font-medium tracking-wider">
              （已脱敏为模板演示模块，上线正式品牌时可替换为真实认证名称）
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4 pt-4">
            {certifications.map((item, idx) => (
              <div
                key={item.id}
                className={`bg-white border border-[#3c8639]/15 hover:border-[#3c8639] p-4 sm:p-5 rounded-2xl flex flex-col items-center justify-between text-center space-y-3 transition-all duration-300 hover:scale-[1.04] hover:shadow-xl group ${
                  idx === 10 ? 'col-span-2 sm:col-span-1 md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div className="w-10 h-10 rounded-full bg-[#3c8639]/10 border border-[#3c8639]/20 flex items-center justify-center text-[#3c8639] group-hover:scale-110 transition-transform">
                  <ShieldCheck className="w-5 h-5 text-[#3c8639]" />
                </div>
                <div>
                  <span className="text-[9px] font-mono text-[#3c8639] font-bold tracking-wider block uppercase opacity-90 mb-1">
                    {item.badge}
                  </span>
                  <h3 className="text-sm font-bold font-serif text-[#3c8639] tracking-wide leading-tight">
                    {item.name}
                  </h3>
                  <p className="text-[11px] text-gray-600 font-serif font-light mt-1.5 leading-tight">
                    {item.desc}
                  </p>
                </div>
                <div className="flex items-center text-[10px] text-[#3c8639] font-mono font-semibold pt-2 border-t border-gray-200 w-full justify-center">
                  <CheckCircle2 className="w-3 h-3 mr-1 text-[#3c8639]" />
                  <span>模板示例</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BANNER 4 */}
      <section className="relative min-h-screen py-20 sm:py-24 w-full overflow-hidden flex flex-col items-center justify-center text-center bg-white">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-10">
          <div className="space-y-3">
            <span className="text-xs sm:text-sm font-mono text-[#3c8639] tracking-[0.3em] font-bold uppercase block">
              PROCESS & INNOVATION CARDS
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold font-serif text-[#3c8639] tracking-[0.2em]">
              工艺技术展示卡片
            </h2>
            <div className="w-12 h-0.5 bg-[#FFD700] mx-auto" />
            <p className="text-xs sm:text-sm text-gray-700 font-serif max-w-2xl mx-auto font-medium tracking-wider">
              以清晰的编号、分类徽章与技术摘要呈现研发实力（演示数据，无真实专利号）
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4 text-left">
            {patents.map((pat, idx) => (
              <div
                key={idx}
                className="bg-[#FAF8F5] border border-[#3c8639]/15 hover:border-[#3c8639] p-6 sm:p-7 rounded-2xl space-y-4 transition-all duration-300 hover:-translate-y-1.5 shadow-md hover:shadow-xl group flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center px-2.5 py-1 rounded bg-[#3c8639]/10 text-[#3c8639] text-[10px] font-mono tracking-wider border border-[#3c8639]/20 font-bold">
                      <Cpu className="w-3 h-3 mr-1" />
                      {pat.category}
                    </span>
                    <Award className="w-6 h-6 text-[#3c8639] opacity-90 group-hover:scale-110 transition-transform" />
                  </div>

                  <h3 className="text-base sm:text-lg font-bold font-serif text-[#3c8639] tracking-wide leading-snug">
                    {pat.title}
                  </h3>

                  <p className="text-xs text-gray-600 font-serif leading-relaxed font-light">
                    {pat.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-gray-200 flex items-center justify-between text-xs font-mono">
                  <span className="text-gray-400">演示编号</span>
                  <span className="text-[#3c8639] font-bold tracking-wider">{pat.no}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-6">
            <button
              onClick={() => onNavigate('traceability-base')}
              className="inline-flex items-center space-x-2 text-xs font-serif text-[#3c8639] bg-[#FAF8F5] hover:bg-[#3c8639] hover:text-white px-6 py-2.5 rounded-full border border-[#3c8639]/25 shadow-sm transition-colors cursor-pointer font-medium"
            >
              <Sparkles className="w-4 h-4" />
              <span>云岚本草 · 点击查看生态产区概念页</span>
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
