import React, { useState } from 'react';
import { Database, BookOpen, ShieldAlert, Settings, Upload, Download, Plus, Trash2, Edit, Search, CheckCircle, Home, Bot, Sparkles, Network } from 'lucide-react';

const tabs = [
  { id: 'sensitive', label: '错敏字库', icon: ShieldAlert },
  { id: 'terminology', label: '行业术语库', icon: BookOpen },
  { id: 'rules', label: '审核规则库', icon: Settings },
  { id: 'whitelist', label: 'AI学习白名单', icon: Database },
];

const mockData = {
  sensitive: [
    { id: 1, word: '党史学习教育活动', type: '非标准表述', action: '替换为"党史学习教育"', source: '系统导入', updateTime: '2024-04-08' },
    { id: 2, word: '庆党100周年', type: '非标准表述', action: '替换为"建党100周年"', source: '系统导入', updateTime: '2024-04-08' },
    { id: 3, word: '《习近平谈治国理政》(第三卷)', type: '非标准表述', action: '替换为"《习近平谈治国理政》第三卷"', source: '系统导入', updateTime: '2024-04-08' },
    { id: 4, word: '《习近平谈治国理政(第三卷)》', type: '非标准表述', action: '替换为"《习近平谈治国理政》第三卷"', source: '系统导入', updateTime: '2024-04-08' },
    { id: 5, word: '中纪委国家监委', type: '非标准表述', action: '替换为"中央纪委国家监委"', source: '系统导入', updateTime: '2024-04-08' },
    { id: 6, word: '牢记初心、不忘使命', type: '非标准表述', action: '替换为"不忘初心、牢记使命"', source: '系统导入', updateTime: '2024-04-08' },
    { id: 7, word: '人尽其材', type: '非标准表述', action: '替换为"人尽其才"', source: '系统导入', updateTime: '2024-04-08' },
    { id: 8, word: '一岗双职', type: '非标准表述', action: '替换为"一岗双责"', source: '系统导入', updateTime: '2024-04-08' },
    { id: 9, word: '海南南省', type: '非标准表述', action: '替换为"海南省"', source: '系统导入', updateTime: '2024-04-08' },
    { id: 10, word: '落下维幕', type: '非标准表述', action: '替换为"落下帷幕"', source: '系统导入', updateTime: '2024-04-08' },
    { id: 11, word: '坚苦朴素', type: '非标准表述', action: '替换为"艰苦朴素"', source: '系统导入', updateTime: '2024-04-08' },
    { id: 12, word: '建康发展', type: '非标准表述', action: '替换为"健康发展"', source: '系统导入', updateTime: '2024-04-08' },
    { id: 13, word: '“二十大”', type: '非标准表述', action: '替换为"党的二十大"或"中共二十大"', source: '系统导入', updateTime: '2024-04-08' },
    { id: 14, word: '《党章》', type: '非标准表述', action: '替换为"《中国共产党章程》"', source: '系统导入', updateTime: '2024-04-08' },
  ],
  terminology: [
    { id: 1, term: '省公司', standard: '省局（公司）', category: '规范称谓', source: '省局办发〔2023〕1号', updateTime: '2023-12-01' },
    { id: 2, term: '两烟', standard: '卷烟、烤烟', category: '业务术语', source: '行业通用', updateTime: '2024-02-20' },
  ],
  rules: [
    { id: 1, name: '连续忽略自动加白', desc: '当用户对某一纠错提示连续忽略3次及以上，系统自动判定为合规表述。', status: '已启用', config: '阈值: 3次' },
    { id: 2, name: '个性化重点提示', desc: '根据审稿人员历史操作习惯，优先标注其重点关注的错误类型。', status: '已启用', config: '自适应' },
  ],
  whitelist: [
    { id: 1, content: '“某某特色品牌”', type: '特定表述', addedBy: 'AI自主学习 (李四连续忽略3次)', addTime: '2024-04-07' },
  ]
};

export default function KnowledgeCenter({ setCurrentView }: { setCurrentView?: (view: string) => void }) {
  const [activeTab, setActiveTab] = useState('sensitive');
  const [searchQuery, setSearchQuery] = useState('');
  const [showToast, setShowToast] = useState(false);

  const handleSimulateAdd = () => {
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  return (
    <div className="h-full flex flex-col space-y-8 relative">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-2">
            <Network size={28} className="text-indigo-600" /> 知识中心与规则维护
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
        <div className="flex gap-4">
          <button className="px-5 py-2.5 text-base font-medium text-slate-600 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 flex items-center gap-2 transition-colors">
            <Upload size={18} /> 批量导入
          </button>
          <button className="px-5 py-2.5 text-base font-medium text-slate-600 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 flex items-center gap-2 transition-colors">
            <Download size={18} /> 导出备份
          </button>
          <button onClick={handleSimulateAdd} className="px-5 py-2.5 text-base font-bold text-white bg-gradient-to-r from-indigo-600 to-blue-600 rounded-lg hover:from-indigo-700 hover:to-blue-700 flex items-center gap-2 shadow-md shadow-indigo-500/20 transition-all">
            <Plus size={18} /> 新增词条/规则
          </button>
        </div>
      </div>

      {/* Toast Notification */}
      {showToast && (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-emerald-100 border border-emerald-200 text-emerald-800 px-6 py-3 rounded-lg shadow-lg flex items-center gap-3 z-50 animate-in slide-in-from-top-4 fade-in">
          <CheckCircle size={20} />
          <span className="text-base font-bold">操作成功，已提交管理员审核。</span>
        </div>
      )}

      <div className="flex-1 bg-white rounded-xl shadow-sm border border-slate-200 flex flex-col overflow-hidden">
        {/* Tabs */}
        <div className="flex border-b border-slate-200 bg-slate-50/80 px-6 pt-3">
          {tabs.map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-8 py-4 text-base font-bold border-b-2 transition-all ${
                  activeTab === tab.id ? 'border-indigo-600 text-indigo-700 bg-white rounded-t-xl shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]' : 'border-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-100/50 rounded-t-xl'
                }`}
              >
                <Icon size={18} className={activeTab === tab.id ? 'text-indigo-600' : ''} /> {tab.label}
              </button>
            );
          })}
        </div>

        {/* Toolbar */}
        <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-white">
          <div className="relative w-96">
            <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="搜索词条、规则或来源..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-slate-300 rounded-lg text-base focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all shadow-sm"
            />
          </div>
          <div className="text-base text-slate-500 flex items-center gap-2">
            <Bot size={18} className="text-indigo-400" />
            共找到 <span className="font-bold text-indigo-700 text-lg">{mockData[activeTab as keyof typeof mockData].length}</span> 条记录
          </div>
        </div>

        {/* Table Content */}
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50/80 sticky top-0 z-10 backdrop-blur-sm">
              <tr className="border-b border-slate-200 text-base text-slate-600">
                {activeTab === 'sensitive' && (
                  <>
                    <th className="py-4 pl-8 font-bold">错敏字/词</th>
                    <th className="py-4 font-bold">类型</th>
                    <th className="py-4 font-bold">处理动作</th>
                    <th className="py-4 font-bold">来源</th>
                    <th className="py-4 font-bold">更新时间</th>
                  </>
                )}
                {activeTab === 'terminology' && (
                  <>
                    <th className="py-4 pl-8 font-bold">不规范表述</th>
                    <th className="py-4 font-bold">标准术语</th>
                    <th className="py-4 font-bold">分类</th>
                    <th className="py-4 font-bold">来源依据</th>
                    <th className="py-4 font-bold">更新时间</th>
                  </>
                )}
                {activeTab === 'rules' && (
                  <>
                    <th className="py-4 pl-8 font-bold">规则名称</th>
                    <th className="py-4 font-bold w-1/3">规则描述</th>
                    <th className="py-4 font-bold">参数配置</th>
                    <th className="py-4 font-bold">状态</th>
                  </>
                )}
                {activeTab === 'whitelist' && (
                  <>
                    <th className="py-4 pl-8 font-bold">白名单内容</th>
                    <th className="py-4 font-bold">类型</th>
                    <th className="py-4 font-bold">添加方式</th>
                    <th className="py-4 font-bold">添加时间</th>
                  </>
                )}
                <th className="py-4 pr-8 font-bold text-right">操作</th>
              </tr>
            </thead>
            <tbody className="text-base">
              {activeTab === 'sensitive' && mockData.sensitive.map(item => (
                <tr key={item.id} className="border-b border-slate-100 hover:bg-slate-50/80 transition-colors group">
                  <td className="py-5 pl-8 font-bold text-red-600">{item.word}</td>
                  <td className="py-5 text-slate-600"><span className="px-3 py-1 bg-slate-100 rounded-md text-sm font-medium border border-slate-200">{item.type}</span></td>
                  <td className="py-5 text-slate-700 font-medium">{item.action}</td>
                  <td className="py-5 text-slate-500">{item.source}</td>
                  <td className="py-5 text-slate-500">{item.updateTime}</td>
                  <td className="py-5 pr-8 text-right space-x-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"><Edit size={18}/></button>
                    <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={18}/></button>
                  </td>
                </tr>
              ))}
              {activeTab === 'terminology' && mockData.terminology.map(item => (
                <tr key={item.id} className="border-b border-slate-100 hover:bg-slate-50/80 transition-colors group">
                  <td className="py-5 pl-8 font-medium text-slate-500 line-through decoration-slate-400">{item.term}</td>
                  <td className="py-5 font-bold text-indigo-600 flex items-center gap-2 mt-1">
                    <Sparkles size={16} className="text-indigo-400"/> {item.standard}
                  </td>
                  <td className="py-5 text-slate-600"><span className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-md text-sm font-bold border border-indigo-100">{item.category}</span></td>
                  <td className="py-5 text-slate-500">{item.source}</td>
                  <td className="py-5 text-slate-500">{item.updateTime}</td>
                  <td className="py-5 pr-8 text-right space-x-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"><Edit size={18}/></button>
                    <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={18}/></button>
                  </td>
                </tr>
              ))}
              {activeTab === 'rules' && mockData.rules.map(item => (
                <tr key={item.id} className="border-b border-slate-100 hover:bg-slate-50/80 transition-colors group">
                  <td className="py-5 pl-8 font-bold text-slate-800 flex items-center gap-2">
                    <Bot size={18} className="text-indigo-500"/> {item.name}
                  </td>
                  <td className="py-5 text-slate-600 pr-6 leading-relaxed">{item.desc}</td>
                  <td className="py-5 text-slate-600 font-mono bg-slate-100 px-3 py-1 rounded-md text-sm border border-slate-200 inline-block mt-3">{item.config}</td>
                  <td className="py-5">
                    <span className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-md text-sm font-bold border border-emerald-200">{item.status}</span>
                  </td>
                  <td className="py-5 pr-8 text-right space-x-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"><Edit size={18}/></button>
                  </td>
                </tr>
              ))}
              {activeTab === 'whitelist' && mockData.whitelist.map(item => (
                <tr key={item.id} className="border-b border-slate-100 hover:bg-slate-50/80 transition-colors group">
                  <td className="py-5 pl-8 font-bold text-emerald-600">{item.content}</td>
                  <td className="py-5 text-slate-600"><span className="px-3 py-1 bg-slate-100 rounded-md text-sm font-medium border border-slate-200">{item.type}</span></td>
                  <td className="py-5 text-slate-700 font-medium flex items-center gap-2">
                    <Bot size={18} className="text-indigo-500"/> {item.addedBy}
                  </td>
                  <td className="py-5 text-slate-500">{item.addTime}</td>
                  <td className="py-5 pr-8 text-right space-x-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="移出白名单"><Trash2 size={18}/></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
