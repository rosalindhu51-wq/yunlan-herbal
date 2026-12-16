import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Briefcase, Award, CheckCircle, ChevronDown, ChevronUp, Search, Flame } from 'lucide-react';

interface CareerProps {
  onNavigate: (page: string, anchor?: string) => void;
  anchor?: string;
}

export default function Career({}: CareerProps) {
  const [activeTab, setActiveTab] = useState<'development' | 'jobs'>('development');
  const [expandedJob, setExpandedJob] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const jobsData = [
    {
      id: 'visual-ai',
      title: 'AIGC 品牌视觉设计师（模板岗位示例）',
      code: 'DEMO-01',
      tags: ['示例岗位', '全职', '创意设计部'],
      location: '设计中心',
      duties: [
        '负责品牌日常视觉产出及 AIGC 视觉工作流规范化沉淀。',
        '结合 Photoshop 分层精修工艺与生成式辅助工具，保障产品包装细节零失真。',
        '配合电商团队建立标准化主图、详情页与视觉模板库。'
      ],
      requirements: [
        '具备扎实的商业平面与电商视觉审美基础，熟练掌握 Photoshop。',
        '熟悉现代 AI 辅助生图工具，对光影融合与商业构图有清晰判断。',
        '注重细节与团队协作，具备良好的工作流文档沉淀习惯。'
      ]
    },
    {
      id: 'brand-content',
      title: '本草内容策划与新媒体运营（模板岗位示例）',
      code: 'DEMO-02',
      tags: ['示例岗位', '全职', '品牌市场部'],
      location: '内容中心',
      duties: [
        '策划品牌东方草本文化专栏、节气养生图文及日常科普内容。',
        '协同视觉团队完成图文版式企划与用户日常互动。'
      ],
      requirements: [
        '具备良好的中文文案表达能力，审美克制不浮夸。',
        '对东方生活美学或大健康内容赛道有持续热情。'
      ]
    },
    {
      id: 'ecommerce-ops',
      title: '线上商城渠道运营专员（模板岗位示例）',
      code: 'DEMO-03',
      tags: ['示例岗位', '全职', '电商业务部'],
      location: '运营中心',
      duties: [
        '负责线上旗舰店铺日常页面维护、新品上架企划与基础数据复盘。',
        '协同视觉与客服团队优化商品详情转化体验。'
      ],
      requirements: [
        '熟悉主流线上电商平台运营节奏与基础数据分析。',
        '具备良好沟通与跨部门推进能力。'
      ]
    }
  ];

  const filteredJobs = jobsData.filter(
    (j) => j.title.includes(searchQuery) || j.location.includes(searchQuery)
  );

  return (
    <div className="select-none bg-[#F9F9FB] min-h-screen font-sans text-gray-800">

      {/* Hero Header */}
      <section className="relative pt-16 pb-14 sm:pt-32 sm:pb-20 bg-[#2f6f2d] overflow-hidden text-center">
        <div className="absolute inset-0 z-0">
          <img src="./images/brand-career.webp" alt="职业发展空间" className="w-full h-full object-cover opacity-95" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/15 to-black/35" />
        </div>

        <div className="max-w-4xl mx-auto px-4 relative z-10 space-y-2 sm:space-y-4">
          <h1 className="text-2xl sm:text-[42px] font-serif font-extrabold text-white tracking-widest leading-tight drop-shadow">
            云岚本草 · 职业发展
          </h1>
          <span className="text-[#FFD700] text-xs sm:text-[18px] uppercase tracking-[0.25em] font-mono font-bold block pt-1">
            JOIN YUNLAN TEAM (DEMO)
          </span>
          <p className="text-white/90 text-xs sm:text-[16px] tracking-widest font-serif max-w-xl mx-auto font-light">
            聚山野灵粹，也聚同频英才
          </p>
        </div>
      </section>

      {/* Pill Switcher */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 sm:-mt-8 relative z-20 mb-8 sm:mb-14">
        <div className="flex justify-center">
          <div className="bg-white rounded-full p-1.5 sm:p-2 shadow-xl border border-gray-100 flex space-x-2">
            <button
              onClick={() => setActiveTab('development')}
              className={`px-5 py-2 sm:px-8 sm:py-3 rounded-full text-xs sm:text-[16px] font-semibold tracking-wider transition-all duration-300 flex items-center space-x-2 cursor-pointer ${
                activeTab === 'development' ? 'bg-[#3c8639] text-white shadow-md' : 'text-gray-500 hover:text-gray-800 hover:bg-gray-50'
              }`}
            >
              <Award className="w-4 h-4" />
              <span>人才发展</span>
            </button>
            <button
              onClick={() => setActiveTab('jobs')}
              className={`px-5 py-2 sm:px-8 sm:py-3 rounded-full text-xs sm:text-[16px] font-semibold tracking-wider transition-all duration-300 flex items-center space-x-2 cursor-pointer ${
                activeTab === 'jobs' ? 'bg-[#3c8639] text-white shadow-md' : 'text-gray-500 hover:text-gray-800 hover:bg-gray-50'
              }`}
            >
              <Briefcase className="w-4 h-4" />
              <span>社会招聘（示例）</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pb-16 sm:pb-24">
        <AnimatePresence mode="wait">
          {activeTab === 'development' ? (
            <motion.div
              key="development"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
              className="space-y-6 sm:space-y-12"
            >
              {/* Introduction Card: fixed aspect container prevents 2px collapse */}
              <div className="bg-white rounded-2xl sm:rounded-[24px] shadow-lg border border-gray-100 p-5 sm:p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
                <div className="lg:col-span-7 space-y-3 sm:space-y-5 text-left">
                  <h2 className="text-xl sm:text-2xl lg:text-[32px] font-bold text-black tracking-wider font-serif">
                    职业发展体系
                  </h2>
                  <p className="text-gray-800 text-xs sm:text-[16px] font-serif leading-relaxed sm:leading-loose font-light text-justify">
                    团队注重创意设计、品牌运营与数字化工具协同能力的共同成长，为不同阶段的伙伴提供清晰的成长阶梯与跨领域协作体验（模板示例模块）。
                  </p>
                </div>
                <div className="lg:col-span-5 w-full">
                  <div className="w-full aspect-[16/10] rounded-xl sm:rounded-2xl overflow-hidden shadow-sm border border-gray-100 bg-[#FAF8F5]">
                    <img
                      src="./images/brand-career.webp"
                      alt="职业发展办公空间"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Training Project Section */}
              <div className="bg-white rounded-2xl sm:rounded-[24px] shadow-lg border border-gray-100 p-5 sm:p-8 lg:p-10 space-y-6">
                <div className="text-left">
                  <h2 className="text-xl sm:text-2xl lg:text-[30px] font-bold text-black tracking-wider font-serif">
                    人才培养计划（概念示例）
                  </h2>
                  <p className="text-gray-600 text-xs sm:text-[15px] leading-relaxed max-w-4xl font-light mt-2">
                    围绕管理力、新人融入与专业精进三条路线设计的卡片展示框架。
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 sm:p-6 rounded-xl bg-[#FBFBFB] border border-gray-100 flex flex-col space-y-3 text-left">
                    <span className="text-xl sm:text-2xl text-black font-black font-mono">01</span>
                    <h3 className="font-bold text-black text-sm sm:text-[18px] font-serif">领航计划 (YL-PILOT)</h3>
                    <p className="text-xs sm:text-[14px] text-gray-500 leading-relaxed font-light">
                      面向核心骨干的战略与业务复盘交流营，拓展行业视野与跨部门协同能力。
                    </p>
                  </div>

                  <div className="p-4 sm:p-6 rounded-xl bg-[#FBFBFB] border border-gray-100 flex flex-col space-y-3 text-left">
                    <span className="text-xl sm:text-2xl text-black font-black font-mono">02</span>
                    <h3 className="font-bold text-black text-sm sm:text-[18px] font-serif">启航计划 (YL-SAIL)</h3>
                    <p className="text-xs sm:text-[14px] text-gray-500 leading-relaxed font-light">
                      针对新人的导师制带教与系统培训营，快速理解品牌视觉规范与业务流程。
                    </p>
                  </div>

                  <div className="p-4 sm:p-6 rounded-xl bg-[#FBFBFB] border border-gray-100 flex flex-col space-y-3 text-left">
                    <span className="text-xl sm:text-2xl text-black font-black font-mono">03</span>
                    <h3 className="font-bold text-black text-sm sm:text-[18px] font-serif">远航计划 (YL-VOYAGE)</h3>
                    <p className="text-xs sm:text-[14px] text-gray-500 leading-relaxed font-light">
                      面向设计自动化、内容与供应链骨干的专项创新通道，支持工具化提效实践。
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="jobs"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
              className="space-y-4 max-w-[900px] mx-auto font-sans"
            >
              <div className="flex items-center bg-[#F2F3F5] rounded-full px-4 py-2.5 border border-gray-200/60 shadow-inner mb-4">
                <div className="flex items-center space-x-2 flex-1">
                  <Search className="w-4 h-4 text-gray-400 shrink-0 ml-0.5" />
                  <input
                    type="text"
                    placeholder="搜索演示职位关键词"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="bg-transparent text-xs sm:text-sm text-gray-800 placeholder-gray-400 focus:outline-none w-full"
                  />
                </div>
              </div>

              <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm border border-gray-100 divide-y divide-gray-100/80 text-left">
                {filteredJobs.map((job) => {
                  const isExpanded = expandedJob === job.id;
                  return (
                    <div key={job.id} className="py-4 first:pt-1 last:pb-1 space-y-2">
                      <div
                        onClick={() => setExpandedJob(isExpanded ? null : job.id)}
                        className="flex items-start justify-between cursor-pointer group"
                      >
                        <div className="flex items-start space-x-1.5 flex-1 pr-2">
                          <Flame className="w-4 h-4 text-red-500 fill-red-500 shrink-0 mt-1" />
                          <h3 className="text-sm sm:text-[19px] font-bold text-gray-900 group-hover:text-[#3c8639] transition-colors leading-snug">
                            {job.title}
                          </h3>
                        </div>
                        <div className="w-6 h-6 rounded-full bg-gray-50 flex items-center justify-center shrink-0 mt-0.5 border border-gray-100">
                          {isExpanded ? <ChevronUp className="w-3.5 h-3.5 text-black" /> : <ChevronDown className="w-3.5 h-3.5 text-gray-400" />}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                        {job.tags.map((tag, idx) => (
                          <span key={idx} className="bg-[#F2F3F5] text-gray-600 text-xs sm:text-[13px] px-2.5 py-0.5 rounded">
                            {tag}
                          </span>
                        ))}
                      </div>

                      {isExpanded && (
                        <div className="pt-3 space-y-3 text-xs sm:text-[15px] text-gray-700 bg-[#FAFAFC] p-4 sm:p-5 rounded-xl border border-gray-100 mt-2">
                          <div>
                            <h4 className="font-bold text-black mb-1.5 flex items-center gap-1.5">
                              <CheckCircle className="w-3.5 h-3.5 text-[#3c8639]" />
                              工作职责（示例）：
                            </h4>
                            <ul className="list-disc pl-5 space-y-1 text-gray-600 leading-relaxed">
                              {job.duties.map((duty, idx) => (
                                <li key={idx}>{duty}</li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <h4 className="font-bold text-black mb-1.5 flex items-center gap-1.5">
                              <CheckCircle className="w-3.5 h-3.5 text-[#3c8639]" />
                              任职参考（示例）：
                            </h4>
                            <ul className="list-disc pl-5 space-y-1 text-gray-600 leading-relaxed">
                              {job.requirements.map((req, idx) => (
                                <li key={idx}>{req}</li>
                              ))}
                            </ul>
                          </div>
                          <div className="pt-3 border-t border-gray-200/60">
                            <span className="text-xs sm:text-[13px] text-gray-500">
                              演示联系邮箱：career@yunlan-herbal.example（模板占位，非真实招聘）
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
