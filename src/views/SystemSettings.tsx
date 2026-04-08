import React, { useState, useEffect } from 'react';
import { Users, Shield, History, Search, Plus, Edit, Trash2, Download, Server, Key, Database, AlertTriangle, CheckCircle, ToggleLeft, ToggleRight, Home } from 'lucide-react';

// Mock Data
const mockUsers = [
  { id: 1, name: '张三', dept: '信息中心', role: '系统管理员', permissions: ['全量权限', '系统设置', '规则维护'] },
  { id: 2, name: '李四', dept: '办公室', role: '办公室主任', permissions: ['全量审核', '模板管理', '重合率设置'] },
  { id: 3, name: '王五', dept: '业务处', role: '普通撰稿人员', permissions: ['公文仿写', '模板调用', '发起审核'] },
  { id: 4, name: '赵六', dept: '人事处', role: '处室用户', permissions: ['本处室模板', '公文仿写'] },
];

const mockLogs = [
  { id: 1, time: '2024-04-08 10:45:22', user: '李四', dept: '办公室', module: '智能审稿', action: '连续忽略纠错提示，触发自动加白：【某某特色品牌】', ip: '10.32.15.88' },
  { id: 2, time: '2024-04-08 10:30:15', user: '王五', dept: '业务处', module: '公文仿写', action: '生成仿写公文：【关于加强行业规范管理的报告】', ip: '10.32.16.12' },
  { id: 3, time: '2024-04-08 09:15:00', user: '张三', dept: '信息中心', module: '模板中心', action: '修改通用模板格式要素：【关于XXX的通知】', ip: '10.32.10.5' },
  { id: 4, time: '2024-04-07 16:20:33', user: '李四', dept: '办公室', module: '系统设置', action: '调整全局重合率管控阈值为：15%', ip: '10.32.15.88' },
];

export default function SystemSettings({ setCurrentView }: { setCurrentView?: (view: string) => void }) {
  const [activeTab, setActiveTab] = useState<'permissions' | 'security' | 'logs'>('permissions');
  const [searchQuery, setSearchQuery] = useState('');
  const [encryptionEnabled, setEncryptionEnabled] = useState(true);
  const [backupEnabled, setBackupEnabled] = useState(true);

  useEffect(() => {
    const handleSecurity = () => {
      setActiveTab('security');
    };

    const handleReset = () => {
      setActiveTab('permissions');
    };

    window.addEventListener('demo-settings-security', handleSecurity);
    window.addEventListener('demo-reset', handleReset);

    return () => {
      window.removeEventListener('demo-settings-security', handleSecurity);
      window.removeEventListener('demo-reset', handleReset);
    };
  }, []);

  return (
    <div className="h-full flex flex-col space-y-6 relative">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-bold text-slate-800">系统设置</h1>
          {setCurrentView && (
            <button 
              onClick={() => setCurrentView('dashboard')}
              className="px-3 py-1.5 text-sm text-slate-600 bg-white border border-slate-300 rounded-md hover:bg-slate-50 flex items-center gap-1 shadow-sm"
            >
              <Home size={14} /> 返回工作台
            </button>
          )}
        </div>
      </div>

      <div className="flex-1 bg-white rounded-lg shadow-sm border border-slate-100 flex flex-col overflow-hidden">
        {/* Tabs */}
        <div className="flex border-b border-slate-200 bg-slate-50 px-4 pt-2">
          <button
            onClick={() => setActiveTab('permissions')}
            className={`flex items-center gap-2 px-6 py-3 text-sm font-bold border-b-2 transition-colors ${
              activeTab === 'permissions' ? 'border-blue-600 text-blue-600 bg-white rounded-t-md' : 'border-transparent text-slate-500 hover:text-slate-700'
            }`}
          >
            <Users size={16} /> 权限管理
          </button>
          <button
            onClick={() => setActiveTab('security')}
            className={`flex items-center gap-2 px-6 py-3 text-sm font-bold border-b-2 transition-colors ${
              activeTab === 'security' ? 'border-blue-600 text-blue-600 bg-white rounded-t-md' : 'border-transparent text-slate-500 hover:text-slate-700'
            }`}
          >
            <Shield size={16} /> 数据安全与保密
          </button>
          <button
            onClick={() => setActiveTab('logs')}
            className={`flex items-center gap-2 px-6 py-3 text-sm font-bold border-b-2 transition-colors ${
              activeTab === 'logs' ? 'border-blue-600 text-blue-600 bg-white rounded-t-md' : 'border-transparent text-slate-500 hover:text-slate-700'
            }`}
          >
            <History size={16} /> 操作日志
          </button>
        </div>

        {/* Tab Content: Permissions */}
        {activeTab === 'permissions' && (
          <div className="flex-1 flex flex-col overflow-hidden">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-white">
              <div className="relative w-80">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="搜索人员姓名、处室或角色..." 
                  className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <button className="px-4 py-2 text-sm text-white bg-blue-600 rounded-md hover:bg-blue-700 flex items-center gap-2 shadow-sm">
                <Plus size={16} /> 新增人员/角色
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-slate-50 sticky top-0 z-10">
                  <tr className="border-b border-slate-200 text-sm text-slate-500">
                    <th className="py-3 pl-6 font-medium">姓名</th>
                    <th className="py-3 font-medium">所属处室</th>
                    <th className="py-3 font-medium">系统角色</th>
                    <th className="py-3 font-medium">操作权限细项</th>
                    <th className="py-3 pr-6 font-medium text-right">操作</th>
                  </tr>
                </thead>
                <tbody>
                  {mockUsers.map(user => (
                    <tr key={user.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                      <td className="py-4 pl-6 font-bold text-slate-800">{user.name}</td>
                      <td className="py-4 text-sm text-slate-600">{user.dept}</td>
                      <td className="py-4">
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          user.role.includes('管理员') ? 'bg-purple-100 text-purple-700' :
                          user.role.includes('主任') ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-700'
                        }`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="py-4">
                        <div className="flex flex-wrap gap-1">
                          {user.permissions.map((perm, idx) => (
                            <span key={idx} className="px-2 py-0.5 border border-slate-200 bg-white text-slate-600 rounded text-xs">
                              {perm}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="py-4 pr-6 text-right space-x-2">
                        <button className="p-1.5 text-blue-600 hover:bg-blue-50 rounded"><Edit size={16}/></button>
                        <button className="p-1.5 text-red-600 hover:bg-red-50 rounded"><Trash2 size={16}/></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab Content: Security */}
        {activeTab === 'security' && (
          <div className="flex-1 overflow-y-auto p-8 bg-slate-50/50">
            <div className="max-w-4xl mx-auto space-y-8">
              
              {/* Confidentiality Banner */}
              <div className="bg-red-50 border-l-4 border-red-600 p-4 rounded-r-lg flex items-start gap-3 shadow-sm">
                <AlertTriangle className="text-red-600 mt-0.5 shrink-0" size={20} />
                <div>
                  <h3 className="text-red-900 font-bold text-base mb-1">保密合规要求提示</h3>
                  <p className="text-red-700 text-sm leading-relaxed">
                    严格落实国央企保密要求，坚决执行<strong className="mx-1">“涉密不上网、上网不涉密”</strong>原则。本系统仅处理非涉密敏感信息及内部公开文件。严禁通过本系统处理、传输、存储国家秘密文件。
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                {/* Deployment Mode */}
                <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-8 h-8 bg-blue-50 rounded flex items-center justify-center text-blue-600"><Server size={18}/></div>
                    <h3 className="font-bold text-slate-800 text-lg">部署与存储模式</h3>
                  </div>
                  <p className="text-sm text-slate-500 mb-6">当前系统运行在省局内网环境，数据实现物理隔离，确保数据可控与安全优先。</p>
                  <div className="space-y-3">
                    <label className="flex items-center justify-between p-3 border border-blue-200 bg-blue-50 rounded cursor-pointer">
                      <div className="flex items-center gap-2">
                        <input type="radio" name="deploy" defaultChecked className="text-blue-600 focus:ring-blue-500" />
                        <span className="text-sm font-bold text-blue-900">内网私有化部署 (当前)</span>
                      </div>
                      <CheckCircle size={16} className="text-blue-600" />
                    </label>
                    <label className="flex items-center justify-between p-3 border border-slate-200 rounded cursor-not-allowed opacity-60">
                      <div className="flex items-center gap-2">
                        <input type="radio" name="deploy" disabled />
                        <span className="text-sm font-medium text-slate-700">政务云公有部署</span>
                      </div>
                    </label>
                  </div>
                </div>

                {/* Encryption & Backup */}
                <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm space-y-6">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-indigo-50 rounded flex items-center justify-center text-indigo-600"><Key size={18}/></div>
                        <h3 className="font-bold text-slate-800 text-lg">全链路数据加密</h3>
                      </div>
                      <button onClick={() => setEncryptionEnabled(!encryptionEnabled)}>
                        {encryptionEnabled ? <ToggleRight size={32} className="text-blue-600" /> : <ToggleLeft size={32} className="text-slate-300" />}
                      </button>
                    </div>
                    <p className="text-sm text-slate-500 pl-10">开启后，数据传输(HTTPS/TLS)与落盘存储(AES-256)将全程加密，防止数据泄露与篡改。</p>
                  </div>

                  <div className="pt-6 border-t border-slate-100">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-green-50 rounded flex items-center justify-center text-green-600"><Database size={18}/></div>
                        <h3 className="font-bold text-slate-800 text-lg">自动定期备份</h3>
                      </div>
                      <button onClick={() => setBackupEnabled(!backupEnabled)}>
                        {backupEnabled ? <ToggleRight size={32} className="text-blue-600" /> : <ToggleLeft size={32} className="text-slate-300" />}
                      </button>
                    </div>
                    <p className="text-sm text-slate-500 pl-10 mb-3">开启后，系统将定期备份核心数据库及文件存储，防止数据丢失。</p>
                    {backupEnabled && (
                      <div className="pl-10 flex gap-2">
                        <select className="text-sm border border-slate-200 rounded px-2 py-1 bg-slate-50 outline-none focus:border-blue-400">
                          <option>每日凌晨 02:00</option>
                          <option>每周五 23:00</option>
                        </select>
                        <button className="text-sm text-blue-600 hover:underline px-2">立即备份</button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab Content: Logs */}
        {activeTab === 'logs' && (
          <div className="flex-1 flex flex-col overflow-hidden">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-white">
              <div className="flex gap-3">
                <div className="relative w-64">
                  <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input 
                    type="text" 
                    placeholder="搜索操作人、模块或动作..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <input type="date" className="border border-slate-200 rounded-md px-3 py-2 text-sm text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              <button className="px-4 py-2 text-sm text-slate-600 bg-white border border-slate-300 rounded-md hover:bg-slate-50 flex items-center gap-2">
                <Download size={16} /> 导出日志报告
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-slate-50 border-b border-slate-200">
                    <tr className="text-sm text-slate-500">
                      <th className="py-3 pl-6 font-medium">操作时间</th>
                      <th className="py-3 font-medium">操作人</th>
                      <th className="py-3 font-medium">所属处室</th>
                      <th className="py-3 font-medium">功能模块</th>
                      <th className="py-3 font-medium w-1/3">操作详情</th>
                      <th className="py-3 font-medium">IP地址</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockLogs.filter(log => log.action.includes(searchQuery) || log.user.includes(searchQuery)).map(log => (
                      <tr key={log.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                        <td className="py-3 pl-6 text-sm font-mono text-slate-500">{log.time}</td>
                        <td className="py-3 text-sm font-bold text-slate-700">{log.user}</td>
                        <td className="py-3 text-sm text-slate-600">{log.dept}</td>
                        <td className="py-3">
                          <span className="px-2 py-1 bg-slate-100 text-slate-600 rounded text-xs">{log.module}</span>
                        </td>
                        <td className="py-3 text-sm text-slate-700 pr-4">{log.action}</td>
                        <td className="py-3 text-sm font-mono text-slate-400">{log.ip}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
