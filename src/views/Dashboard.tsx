import React from 'react';
import { FileEdit, ShieldCheck, Clock, CheckCircle, ArrowRight, BookOpen, Settings, Sparkles, Bot, Zap } from 'lucide-react';

export default function Dashboard({ setCurrentView }: { setCurrentView: (view: string) => void }) {
  const stats = [
    { label: '本月生成公文', value: '128', icon: FileEdit, color: 'text-blue-600', bg: 'bg-blue-100', ai: true },
    { label: '本月审核稿件', value: '356', icon: ShieldCheck, color: 'text-indigo-600', bg: 'bg-indigo-100', ai: true },
    { label: '拦截错敏字', value: '42', icon: Zap, color: 'text-amber-600', bg: 'bg-amber-100', ai: false },
    { label: '模板调用次数', value: '892', icon: CheckCircle, color: 'text-emerald-600', bg: 'bg-emerald-100', ai: false },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h1 className="text-3xl font-bold text-slate-800">工作台</h1>
          <div className="flex items-center gap-1.5 px-3 py-1 bg-blue-50 border border-blue-200 text-blue-700 rounded-full text-sm font-medium">
            <Bot size={16} /> AI 助手已就绪
          </div>
        </div>
        <div className="flex gap-4">
          <button onClick={() => setCurrentView('imitation')} className="px-5 py-2.5 text-base font-medium text-white bg-gradient-to-r from-blue-600 to-blue-500 rounded-lg hover:from-blue-700 hover:to-blue-600 flex items-center gap-2 shadow-md shadow-blue-500/20 transition-all">
            <Sparkles size={18} /> 开始公文仿写
          </button>
          <button onClick={() => setCurrentView('review')} className="px-5 py-2.5 text-base font-medium text-white bg-gradient-to-r from-indigo-600 to-indigo-500 rounded-lg hover:from-indigo-700 hover:to-indigo-600 flex items-center gap-2 shadow-md shadow-indigo-500/20 transition-all">
            <ShieldCheck size={18} /> 发起智能审核
          </button>
        </div>
      </div>
      
      <div className="grid grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex items-center gap-5 relative overflow-hidden group hover:border-blue-300 transition-colors">
            {stat.ai && (
              <div className="absolute top-0 right-0 bg-gradient-to-bl from-blue-100 to-transparent w-16 h-16 opacity-50"></div>
            )}
            <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${stat.bg} ${stat.color} shadow-inner`}>
              <stat.icon size={28} />
            </div>
            <div>
              <div className="text-4xl font-black text-slate-800 tracking-tight">{stat.value}</div>
              <div className="text-base font-medium text-slate-500 mt-1 flex items-center gap-1">
                {stat.label}
                {stat.ai && <Sparkles size={14} className="text-blue-500" />}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-8">
        {/* Pending Reviews */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 col-span-1 flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <span className="w-1.5 h-6 bg-indigo-600 rounded-full"></span>
              待办审核任务
            </h2>
            <button onClick={() => setCurrentView('review')} className="text-base font-medium text-indigo-600 hover:text-indigo-800 flex items-center gap-1">
              全部 <ArrowRight size={16} />
            </button>
          </div>
          <div className="space-y-4 flex-1">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex flex-col p-4 hover:bg-slate-50 rounded-lg border border-slate-100 transition-all hover:shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-2.5 h-2.5 bg-red-500 rounded-full animate-pulse"></div>
                  <div className="text-base font-bold text-slate-800 truncate">关于开展2024年度安全生产检查的通知_草案.docx</div>
                </div>
                <div className="flex items-center justify-between mt-auto">
                  <div className="text-sm font-medium text-slate-500">提交人：李四 | 10分钟前</div>
                  <button onClick={() => setCurrentView('review')} className="px-4 py-1.5 bg-indigo-50 text-indigo-700 text-sm font-bold rounded-md hover:bg-indigo-100 transition-colors border border-indigo-100">
                    去审核
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Generated */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 col-span-1 flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <span className="w-1.5 h-6 bg-blue-600 rounded-full"></span>
              最近生成公文
            </h2>
            <button onClick={() => setCurrentView('imitation')} className="text-base font-medium text-blue-600 hover:text-blue-800 flex items-center gap-1">
              全部 <ArrowRight size={16} />
            </button>
          </div>
          <div className="space-y-4 flex-1">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex flex-col p-4 hover:bg-slate-50 rounded-lg border border-slate-100 transition-all hover:shadow-sm relative overflow-hidden">
                <div className="absolute -right-4 -top-4 text-blue-50 opacity-50 pointer-events-none">
                  <Bot size={64} />
                </div>
                <div className="flex items-center gap-3 mb-3 relative z-10">
                  <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full"></div>
                  <div className="text-base font-bold text-slate-800 truncate">省局第一季度工作总结报告.docx</div>
                </div>
                <div className="flex items-center justify-between mt-auto relative z-10">
                  <div className="text-sm font-medium text-slate-500 flex items-center gap-1">
                    <Sparkles size={14} className="text-blue-500" /> 重合率：8%
                  </div>
                  <button onClick={() => setCurrentView('imitation')} className="px-4 py-1.5 text-slate-700 text-sm font-bold border border-slate-200 bg-white rounded-md hover:text-blue-700 hover:border-blue-300 hover:bg-blue-50 transition-colors">
                    继续编辑
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Knowledge Center Updates */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 col-span-1 flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <span className="w-1.5 h-6 bg-emerald-500 rounded-full"></span>
              AI 知识库动态
            </h2>
            <button onClick={() => setCurrentView('knowledge')} className="text-base font-medium text-emerald-600 hover:text-emerald-800 flex items-center gap-1">
              去维护 <ArrowRight size={16} />
            </button>
          </div>
          <div className="space-y-4 flex-1">
            <div className="flex items-start gap-4 p-4 hover:bg-slate-50 rounded-lg border border-transparent hover:border-slate-100 transition-all">
              <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 shadow-inner"><BookOpen size={18} /></div>
              <div>
                <div className="text-base font-bold text-slate-800">新增 5 条行业术语</div>
                <div className="text-sm font-medium text-slate-500 mt-1">AI 引擎自动学习并纳入待确认列表。</div>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 hover:bg-slate-50 rounded-lg border border-transparent hover:border-slate-100 transition-all">
              <div className="w-10 h-10 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center shrink-0 shadow-inner"><ShieldCheck size={18} /></div>
              <div>
                <div className="text-base font-bold text-slate-800">3 条纠错被连续忽略</div>
                <div className="text-sm font-medium text-slate-500 mt-1 flex items-center gap-1">
                  <Sparkles size={14} className="text-amber-500" /> 已自动加入AI学习白名单。
                </div>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 hover:bg-slate-50 rounded-lg border border-transparent hover:border-slate-100 transition-all">
              <div className="w-10 h-10 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center shrink-0 shadow-inner"><Settings size={18} /></div>
              <div>
                <div className="text-base font-bold text-slate-800">系统规则更新</div>
                <div className="text-sm font-medium text-slate-500 mt-1">管理员修改了重合率管控阈值。</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
