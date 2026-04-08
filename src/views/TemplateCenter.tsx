import React, { useState } from 'react';
import { Search, Star, Plus, FileText, MoreVertical, Send, History, Edit, Trash2, Filter, CheckCircle, Clock, Home, Bot, Sparkles, LayoutTemplate, X, Settings, Zap } from 'lucide-react';

// Mock Data
const categories = ['全部模板', '我的收藏', '通用模板', '办公室专属', '人事处专属', '业务处专属'];

const mockTemplates = [
  { id: 1, title: '关于XXX的通知', type: '通知', dept: '通用', usage: 1250, isFav: true, updateTime: '2024-03-15' },
  { id: 2, title: '关于XXX的请示', type: '请示', dept: '通用', usage: 840, isFav: false, updateTime: '2024-03-10' },
  { id: 3, title: '办公室工作会议纪要', type: '纪要', dept: '办公室', usage: 320, isFav: true, updateTime: '2024-04-01' },
  { id: 4, title: '干部任免报告', type: '报告', dept: '人事处', usage: 150, isFav: false, updateTime: '2024-02-28' },
  { id: 5, title: '业务开展情况通报', type: '通报', dept: '业务处', usage: 430, isFav: false, updateTime: '2024-03-20' },
  { id: 6, title: '关于XXX的函', type: '函', dept: '通用', usage: 620, isFav: true, updateTime: '2024-01-15' },
];

export default function TemplateCenter({ setCurrentView }: { setCurrentView?: (view: string) => void }) {
  const [activeCategory, setActiveCategory] = useState('全部模板');
  const [searchQuery, setSearchQuery] = useState('');
  const [templates, setTemplates] = useState(mockTemplates);
  const [selectedTemplate, setSelectedTemplate] = useState<any>(null);

  const toggleFavorite = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    setTemplates(templates.map(t => t.id === id ? { ...t, isFav: !t.isFav } : t));
  };

  const filteredTemplates = templates.filter(t => {
    const matchesCategory = 
      activeCategory === '全部模板' ? true :
      activeCategory === '我的收藏' ? t.isFav :
      activeCategory.includes(t.dept);
    const matchesSearch = t.title.includes(searchQuery) || t.type.includes(searchQuery);
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="h-full flex flex-col space-y-8 relative">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-2">
            <LayoutTemplate size={28} className="text-indigo-600" /> 智能模板中心
          </h1>
          {setCurrentView && (
            <button 
              onClick={() => setCurrentView('dashboard')}
              className="px-4 py-2 text-base font-medium text-slate-600 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 flex items-center gap-2 shadow-sm transition-colors"
            >
              <Home size={18} /> 返回工作台
            </button>
          )}
        </div>
        <div className="flex items-center gap-4">
          <button className="px-5 py-2.5 text-base font-medium text-slate-600 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 flex items-center gap-2 transition-colors">
            <History size={18} /> 模板使用统计
          </button>
          <button className="px-5 py-2.5 text-base font-bold text-white bg-gradient-to-r from-indigo-600 to-blue-600 rounded-lg hover:from-indigo-700 hover:to-blue-700 flex items-center gap-2 shadow-md shadow-indigo-500/20 transition-all">
            <Plus size={18} /> 新建专属模板
          </button>
        </div>
      </div>

      <div className="flex-1 flex gap-8 overflow-hidden">
        {/* Sidebar Categories */}
        <div className="w-56 bg-white rounded-xl shadow-sm border border-slate-200 p-5 flex flex-col gap-2">
          <div className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3 px-3">模板分类</div>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`text-left px-4 py-3 rounded-lg text-base transition-colors flex items-center justify-between ${
                activeCategory === cat ? 'bg-indigo-50 text-indigo-700 font-bold shadow-sm border border-indigo-100' : 'text-slate-600 hover:bg-slate-50 font-medium'
              }`}
            >
              {cat}
              {cat === '我的收藏' && <Star size={16} className={activeCategory === cat ? 'text-indigo-600' : 'text-slate-400'} />}
            </button>
          ))}
        </div>

        {/* Main Content */}
        <div className="flex-1 bg-white rounded-xl shadow-sm border border-slate-200 flex flex-col overflow-hidden">
          {/* Search Bar */}
          <div className="h-20 border-b border-slate-200 flex items-center px-8 gap-6 bg-slate-50/50">
            <div className="flex-1 relative">
              <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="text" 
                placeholder="按处室、公文类型、关键词搜索模板..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-slate-300 rounded-lg text-base focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white shadow-sm transition-all"
              />
            </div>
            <button className="px-5 py-3 border border-slate-300 rounded-lg text-slate-600 hover:bg-slate-50 flex items-center gap-2 text-base font-medium bg-white shadow-sm transition-colors">
              <Filter size={18} /> 高级筛选
            </button>
          </div>

          {/* Template Grid */}
          <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredTemplates.map(template => (
                <div 
                  key={template.id} 
                  onClick={() => setSelectedTemplate(template)}
                  className="border border-slate-200 rounded-xl p-6 hover:border-indigo-400 hover:shadow-lg transition-all cursor-pointer group bg-white relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-indigo-50 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="flex justify-between items-start mb-5 relative z-10">
                    <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600 shadow-sm border border-indigo-100 group-hover:scale-110 transition-transform">
                      <FileText size={24} />
                    </div>
                    <button 
                      onClick={(e) => toggleFavorite(e, template.id)}
                      className="p-2 hover:bg-slate-100 rounded-full transition-colors"
                    >
                      <Star size={20} className={template.isFav ? 'fill-yellow-400 text-yellow-400' : 'text-slate-300'} />
                    </button>
                  </div>
                  <h3 className="font-bold text-slate-800 text-xl mb-3 group-hover:text-indigo-600 transition-colors relative z-10">{template.title}</h3>
                  <div className="flex flex-wrap gap-2 mb-5 relative z-10">
                    <span className="px-3 py-1 bg-slate-100 text-slate-600 text-sm font-medium rounded-md border border-slate-200">{template.type}</span>
                    <span className={`px-3 py-1 text-sm font-bold rounded-md border ${template.dept === '通用' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-indigo-50 text-indigo-700 border-indigo-200'}`}>
                      {template.dept}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm text-slate-500 border-t border-slate-100 pt-4 relative z-10">
                    <span className="flex items-center gap-1"><Sparkles size={14} className="text-indigo-400"/> 调用: {template.usage}</span>
                    <span>更新于 {template.updateTime}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Template Preview Modal (SOE Document Style) */}
      {selectedTemplate && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-8">
          <div className="bg-slate-100 rounded-2xl shadow-2xl w-full max-w-7xl h-[90vh] flex overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            
            {/* Left: Document Preview (A4 Proportion Simulation) */}
            <div className="flex-[3] flex items-center justify-center p-10 overflow-y-auto bg-slate-200/50 custom-scrollbar">
              <div className="bg-white shadow-xl w-full max-w-[210mm] min-h-[297mm] px-[25mm] py-[30mm] font-serif relative">
                {/* 密级和保密期限 */}
                <div className="absolute top-[15mm] left-[25mm] text-base font-bold"></div>
                {/* 紧急程度 */}
                <div className="absolute top-[15mm] right-[25mm] text-base font-bold"></div>
                
                {/* 发文机关标志 (Red Header) */}
                <div className="text-center text-red-600 text-5xl font-bold tracking-[0.5em] mb-6 font-['SimSun',_serif]">
                  省级公司文件
                </div>
                
                {/* 发文字号 */}
                <div className="text-center text-lg mb-4 font-['FangSong',_serif]">
                  省局发〔202X〕X号
                </div>
                
                {/* 红色分隔线 */}
                <div className="border-b-[3px] border-red-600 mb-16 relative">
                  <div className="absolute w-full border-b border-red-600 top-[2px]"></div>
                </div>

                {/* 标题 */}
                <div className="text-center text-3xl font-bold mb-10 font-['SimHei',_sans-serif] leading-normal">
                  {selectedTemplate.title}
                </div>

                {/* 主送机关 */}
                <div className="text-xl mb-6 font-bold font-['FangSong',_serif]">
                  各市州局、省局机关各处室：
                </div>

                {/* 正文 */}
                <div className="text-xl leading-loose text-justify font-['FangSong',_serif] space-y-6">
                  <p className="indent-8">
                    [此处为公文正文内容区域。模板已预设标准行距、字号及缩进格式。]
                  </p>
                  <p className="indent-8">
                    一、 [一级标题格式：黑体，不加粗]
                  </p>
                  <p className="indent-8">
                    （一） [二级标题格式：楷体_GB2312，加粗]
                  </p>
                  <p className="indent-8">
                    1. [三级标题格式：仿宋_GB2312，加粗]
                  </p>
                  <p className="indent-8">
                    [处室专属固定内容：根据《XXX管理办法》规定，结合我省实际，现提出以下要求...]
                  </p>
                </div>

                {/* 发文机关署名和成文日期 */}
                <div className="mt-24 flex flex-col items-end pr-10 font-['FangSong',_serif] text-xl">
                  <div className="mb-4">[发文机关署名]</div>
                  <div>202X年X月X日</div>
                </div>

                {/* 版记 (Footer) */}
                <div className="absolute bottom-[30mm] left-[25mm] right-[25mm] border-t-[3px] border-black pt-3 text-base font-['FangSong',_serif]">
                  <div className="flex justify-between border-b border-black pb-3 mb-3">
                    <span>抄送：[抄送机关名称]。</span>
                  </div>
                  <div className="flex justify-between">
                    <span>省级公司办公室</span>
                    <span>202X年X月X日印发</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Template Details & Actions */}
            <div className="flex-[2] bg-white border-l border-slate-200 flex flex-col">
              <div className="h-20 border-b border-slate-100 flex items-center justify-between px-8 bg-slate-50">
                <h3 className="font-bold text-slate-800 text-xl flex items-center gap-2">
                  <Bot size={24} className="text-indigo-600" /> 模板智能解析
                </h3>
                <button onClick={() => setSelectedTemplate(null)} className="p-2 text-slate-400 hover:bg-slate-200 hover:text-slate-700 rounded-full transition-colors">
                  <X size={24} />
                </button>
              </div>
              
              <div className="flex-1 overflow-y-auto p-8 space-y-10 custom-scrollbar">
                <div>
                  <h4 className="text-base font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2"><FileText size={18}/> 基本信息</h4>
                  <div className="space-y-4 text-base bg-slate-50 p-5 rounded-xl border border-slate-100">
                    <div className="flex justify-between items-center"><span className="text-slate-500">模板名称</span><span className="font-bold text-slate-800">{selectedTemplate.title}</span></div>
                    <div className="flex justify-between items-center"><span className="text-slate-500">公文类型</span><span className="font-bold text-slate-800 bg-white px-3 py-1 rounded-md border border-slate-200">{selectedTemplate.type}</span></div>
                    <div className="flex justify-between items-center"><span className="text-slate-500">所属处室</span><span className="font-bold text-indigo-700 bg-indigo-50 px-3 py-1 rounded-md border border-indigo-100">{selectedTemplate.dept}</span></div>
                    <div className="flex justify-between items-center"><span className="text-slate-500">遵循标准</span><span className="font-bold text-emerald-600 flex items-center gap-1.5 bg-emerald-50 px-3 py-1 rounded-md border border-emerald-100"><CheckCircle size={16}/>《党政机关公文格式》</span></div>
                  </div>
                </div>

                <div>
                  <h4 className="text-base font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2"><Settings size={18}/> 权限与扩展 (管理员)</h4>
                  <div className="bg-slate-50 p-5 rounded-xl border border-slate-100 space-y-4 text-base">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-600 font-medium">使用权限</span>
                      <span className="px-3 py-1 bg-blue-100 text-blue-800 font-bold rounded-md border border-blue-200">全员可用</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-600 font-medium">编辑权限</span>
                      <span className="px-3 py-1 bg-red-100 text-red-800 font-bold rounded-md border border-red-200">仅管理员</span>
                    </div>
                    <div className="pt-4 border-t border-slate-200 flex gap-3">
                      <button className="flex-1 py-2.5 bg-white border border-slate-300 rounded-lg text-slate-700 font-bold hover:bg-slate-50 flex items-center justify-center gap-2 transition-colors"><Edit size={16}/> 编辑格式要素</button>
                      <button className="flex-1 py-2.5 bg-white border border-slate-300 rounded-lg text-slate-700 font-bold hover:bg-slate-50 flex items-center justify-center gap-2 transition-colors"><History size={16}/> 版本管理</button>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-base font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2"><Zap size={18}/> 系统集成</h4>
                  <div className="bg-gradient-to-r from-indigo-50 to-blue-50 p-5 rounded-xl border border-indigo-100 text-base text-indigo-900 flex items-start gap-4 shadow-sm">
                    <Send size={24} className="mt-1 flex-shrink-0 text-indigo-600" />
                    <div>
                      <div className="font-bold mb-2 text-lg">OA 系统无缝衔接</div>
                      <p className="text-indigo-700/90 leading-relaxed">此模板已预留 OA 系统接口。基于此模板起草的公文，完成后可一键同步至省局 OA 系统进行审批流转。</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-8 border-t border-slate-100 bg-slate-50 flex gap-4">
                <button className="flex-1 py-3.5 bg-white border border-slate-300 rounded-xl text-slate-700 font-bold text-lg hover:bg-slate-100 transition-colors flex items-center justify-center gap-2 shadow-sm">
                  <Send size={20} /> 同步至 OA 审批
                </button>
                <button className="flex-1 py-3.5 bg-gradient-to-r from-indigo-600 to-blue-600 rounded-xl text-white font-bold text-lg hover:from-indigo-700 hover:to-blue-700 transition-colors shadow-md shadow-indigo-500/20 flex items-center justify-center gap-2">
                  <Sparkles size={20} /> 使用此模板起草
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
