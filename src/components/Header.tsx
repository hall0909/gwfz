import React from 'react';
import { Bell, User, Search, Sparkles } from 'lucide-react';

export default function Header() {
  return (
    <header className="h-20 bg-white shadow-sm flex items-center justify-between px-8 z-0 border-b border-slate-100">
      <div className="flex items-center bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 w-[480px] focus-within:ring-2 focus-within:ring-blue-500/20 focus-within:border-blue-400 transition-all">
        <Search size={20} className="text-slate-400" />
        <input 
          type="text" 
          placeholder="搜索公文、模板、术语，或向 AI 提问..." 
          className="bg-transparent border-none outline-none ml-3 w-full text-base placeholder-slate-400 text-slate-700"
        />
        <Sparkles size={18} className="text-blue-500 animate-pulse ml-2" />
      </div>
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2 text-sm font-medium text-slate-500 bg-slate-50 px-3 py-1.5 rounded-full border border-slate-200">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
          系统状态良好
        </div>
        <button className="relative p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors">
          <Bell size={22} />
          <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
        <div className="flex items-center gap-3 cursor-pointer hover:bg-slate-50 p-2 rounded-lg transition-colors border border-transparent hover:border-slate-200">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-indigo-100 text-blue-700 rounded-full flex items-center justify-center font-medium shadow-sm border border-blue-200">
            <User size={20} />
          </div>
          <div className="flex flex-col">
            <span className="text-base font-bold text-slate-700">张主任</span>
            <span className="text-sm text-slate-500">办公室</span>
          </div>
        </div>
      </div>
    </header>
  );
}
