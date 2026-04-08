import React from 'react';
import { 
  LayoutDashboard, 
  FileEdit, 
  FileText, 
  ShieldCheck, 
  BookOpen, 
  Settings,
  Bot,
  Cpu
} from 'lucide-react';

const navItems = [
  { id: 'dashboard', label: '工作台', icon: LayoutDashboard },
  { id: 'imitation', label: '公文智能仿写', icon: FileEdit },
  { id: 'templates', label: '模板中心', icon: FileText },
  { id: 'review', label: 'AI智能审稿', icon: ShieldCheck },
  { id: 'knowledge', label: '知识中心', icon: BookOpen },
  { id: 'settings', label: '系统设置', icon: Settings },
];

export default function Sidebar({ currentView, setCurrentView }: { currentView: string, setCurrentView: (view: string) => void }) {
  return (
    <div className="w-72 bg-slate-900 text-white flex flex-col shadow-2xl z-10 relative overflow-hidden">
      {/* Tech background decoration */}
      <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-blue-600/20 to-transparent pointer-events-none"></div>
      
      <div className="h-20 flex items-center justify-center border-b border-slate-800 px-6 relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center font-bold text-white shadow-lg shadow-blue-500/30">
            <Bot size={24} />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-white to-blue-200">AI 办公辅助平台</span>
            <span className="text-xs text-blue-400 font-mono flex items-center gap-1"><Cpu size={10} /> v2.0.4 Core</span>
          </div>
        </div>
      </div>
      <nav className="flex-1 py-6 relative z-10">
        <ul className="space-y-2 px-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <li key={item.id}>
                <button
                  onClick={() => setCurrentView(item.id)}
                  className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-lg transition-all duration-200 ${
                    isActive 
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium shadow-md shadow-blue-900/50 border border-blue-500/30' 
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white border border-transparent'
                  }`}
                >
                  <Icon size={22} className={isActive ? 'text-blue-100' : 'text-slate-400'} />
                  <span className="text-base">{item.label}</span>
                  {isActive && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"></div>}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
      <div className="p-6 border-t border-slate-800 text-sm text-slate-500 text-center relative z-10 flex flex-col items-center gap-2">
        <div className="flex items-center gap-2 text-emerald-400 bg-emerald-400/10 px-3 py-1.5 rounded-full border border-emerald-400/20">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
          <span className="text-xs font-medium">AI 引擎运行中</span>
        </div>
        <span>省级公司办公室专用</span>
      </div>
    </div>
  );
}
