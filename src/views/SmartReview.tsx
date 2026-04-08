import React, { useState, useEffect } from 'react';
import { ShieldCheck, Upload, AlertCircle, Check, X, Info, ArrowRight, ArrowLeft, FileText, Download, ListChecks, History, MessageSquare, Bold, Italic, Underline, AlignLeft, AlignCenter, AlignRight, Sparkles, PlusCircle, CheckCircle, Home, Bot, Scan } from 'lucide-react';

// Mock Data for Batch Review
const mockFiles = [
  { id: 1, name: '关于加强行业规范管理的报告.docx', uploader: '李四 (业务处)', time: '10分钟前', errors: { sensitive: 2, typo: 1, term: 1 }, status: '待审核' },
  { id: 2, name: '2024年第一季度地市工作汇报.docx', uploader: '王五 (A市局)', time: '30分钟前', errors: { sensitive: 0, typo: 3, term: 2 }, status: '待审核' },
  { id: 3, name: '关于开展安全生产检查的通知.pdf', uploader: '赵六 (办公室)', time: '1小时前', errors: { sensitive: 0, typo: 0, term: 1 }, status: '已通过' },
];

const mockAuditLogs = [
  { id: 1, time: '2024-04-08 10:30', user: '系统', role: 'AI Agent', action: '完成自动初审，共发现 4 处问题。' },
  { id: 2, time: '2024-04-08 10:28', user: '李四', role: '撰稿人', action: '提交了稿件，发起【一审】流程。' },
];

export default function SmartReview({ setCurrentView }: { setCurrentView?: (view: string) => void }) {
  const [viewState, setViewState] = useState<'upload' | 'batch-summary' | 'detail'>('upload');
  const [activeTab, setActiveTab] = useState<'issues' | 'audit'>('issues');
  const [isSimulatingUpload, setIsSimulatingUpload] = useState(false);
  const [issueIgnoreCounts, setIssueIgnoreCounts] = useState<Record<number, number>>({});
  const [showWhitelistConfirm, setShowWhitelistConfirm] = useState<number | null>(null);
  const [showToast, setShowToast] = useState<{ visible: boolean, message: string, type: 'info' | 'success' }>({ visible: false, message: '', type: 'info' });
  const [hiddenIssues, setHiddenIssues] = useState<number[]>([]);

  useEffect(() => {
    const handleScan = () => {
      setIsSimulatingUpload(true);
      setTimeout(() => {
        setIsSimulatingUpload(false);
        setViewState('detail');
      }, 2000);
    };

    const handleLearn = () => {
      let count = 0;
      const interval = setInterval(() => {
        count++;
        setIssueIgnoreCounts(prev => ({ ...prev, 1: count }));
        if (count >= 3) {
          clearInterval(interval);
          setShowWhitelistConfirm(1);
        }
      }, 1500);
    };

    const handleReset = () => {
      setViewState('upload');
      setShowWhitelistConfirm(null);
      setIssueIgnoreCounts({});
    };

    window.addEventListener('demo-review-scan', handleScan);
    window.addEventListener('demo-review-learn', handleLearn);
    window.addEventListener('demo-reset', handleReset);

    return () => {
      window.removeEventListener('demo-review-scan', handleScan);
      window.removeEventListener('demo-review-learn', handleLearn);
      window.removeEventListener('demo-reset', handleReset);
    };
  }, []);

  const handleUpload = () => {
    setIsSimulatingUpload(true);
    setTimeout(() => {
      setIsSimulatingUpload(false);
      setViewState('batch-summary');
    }, 1500);
  };

  const showNotification = (message: string, type: 'info' | 'success' = 'info') => {
    setShowToast({ visible: true, message, type });
    setTimeout(() => setShowToast({ visible: false, message: '', type: 'info' }), 3000);
  };

  const handleIgnore = (issueId: number) => {
    const currentCount = (issueIgnoreCounts[issueId] || 0) + 1;
    setIssueIgnoreCounts({ ...issueIgnoreCounts, [issueId]: currentCount });
    
    if (currentCount >= 3) {
      setShowWhitelistConfirm(issueId);
    } else {
      showNotification(`已忽略 (第 ${currentCount} 次)。为演示连续忽略机制，请再次点击忽略。`);
    }
  };

  const handleConfirmWhitelist = () => {
    if (showWhitelistConfirm !== null) {
      setHiddenIssues([...hiddenIssues, showWhitelistConfirm]);
      setShowWhitelistConfirm(null);
      showNotification('已判定为合规表述并加入白名单。您可在【知识中心】手动恢复。', 'success');
    }
  };

  const handleOnlyIgnore = () => {
    if (showWhitelistConfirm !== null) {
      setHiddenIssues([...hiddenIssues, showWhitelistConfirm]);
      setShowWhitelistConfirm(null);
    }
  };

  const handleAddToDB = () => {
    showNotification('已提交至【知识中心】，等待管理员确认后纳入专属词库。', 'success');
  };

  return (
    <div className="h-full flex flex-col space-y-8 relative">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-2">
            <Bot size={28} className="text-indigo-600" /> AI 智能审稿与错敏字核查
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
        
        {viewState === 'batch-summary' && (
          <div className="flex gap-4">
            <button onClick={() => setViewState('upload')} className="px-5 py-2.5 text-base font-medium text-slate-600 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 flex items-center gap-2">
              <ArrowLeft size={18} /> 继续上传
            </button>
            <button className="px-5 py-2.5 text-base font-bold text-indigo-700 bg-indigo-50 border border-indigo-200 rounded-lg hover:bg-indigo-100 flex items-center gap-2 transition-colors">
              <Download size={18} /> 导出批量审核汇总报告
            </button>
          </div>
        )}

        {viewState === 'detail' && (
          <div className="flex gap-4">
            <button onClick={() => setViewState('batch-summary')} className="px-5 py-2.5 text-base font-medium text-slate-600 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 flex items-center gap-2">
              <ArrowLeft size={18} /> 返回列表
            </button>
            <button className="px-5 py-2.5 text-base font-medium text-slate-600 bg-white border border-slate-300 rounded-lg hover:bg-slate-50">导出单份报告</button>
            <button className="px-6 py-2.5 text-base font-bold text-white bg-gradient-to-r from-indigo-600 to-blue-600 rounded-lg hover:from-indigo-700 hover:to-blue-700 shadow-md shadow-indigo-500/20 flex items-center gap-2">
              <Sparkles size={18} /> 一键批量修改
            </button>
          </div>
        )}
      </div>

      {/* Toast Notification */}
      {showToast.visible && (
        <div className={`absolute top-0 left-1/2 -translate-x-1/2 px-4 py-2 rounded shadow-md flex items-center gap-2 z-50 animate-in slide-in-from-top-4 fade-in ${showToast.type === 'success' ? 'bg-green-100 border border-green-200 text-green-800' : 'bg-blue-100 border border-blue-200 text-blue-800'}`}>
          {showToast.type === 'success' ? <CheckCircle size={16} /> : <Info size={16} />}
          <span className="text-sm font-medium">{showToast.message}</span>
        </div>
      )}

      {/* State 1: Upload */}
      {viewState === 'upload' && (
        <div className="flex-1 bg-white rounded-xl shadow-sm border border-slate-200 p-10 flex flex-col items-center justify-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-64 h-64 bg-indigo-50 rounded-full blur-3xl opacity-50 -translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>
          <div className="w-full max-w-3xl text-center relative z-10">
            <div className="w-24 h-24 bg-gradient-to-br from-indigo-100 to-blue-100 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner border border-indigo-200">
              <ShieldCheck size={48} className="text-indigo-600" />
            </div>
            <h2 className="text-3xl font-bold text-slate-800 mb-4 flex items-center justify-center gap-2">
              <Bot className="text-indigo-600" /> AI 智能审稿系统
            </h2>
            <p className="text-lg text-slate-500 mb-10">支持错敏字检测、特定术语纠错、格式规范审查，构建公文审核无形“防火墙”</p>
            
            <div 
              onClick={handleUpload}
              className={`border-2 border-dashed border-indigo-200 rounded-2xl p-16 flex flex-col items-center justify-center transition-all cursor-pointer relative overflow-hidden group ${isSimulatingUpload ? 'bg-indigo-50/50 border-indigo-400' : 'bg-indigo-50/30 hover:bg-indigo-50 hover:border-indigo-400'}`}
            >
              {isSimulatingUpload ? (
                <div className="absolute inset-0 bg-indigo-600/5 backdrop-blur-sm flex flex-col items-center justify-center z-20">
                  <div className="w-full h-1 bg-indigo-500/20 absolute top-0 left-0 overflow-hidden">
                    <div className="w-1/2 h-full bg-indigo-500 animate-[scan_2s_ease-in-out_infinite]"></div>
                  </div>
                  <Scan size={48} className="text-indigo-600 mb-4 animate-pulse" />
                  <p className="text-xl font-bold text-indigo-800">AI 引擎正在深度扫描稿件...</p>
                  <p className="text-base text-indigo-600 mt-2">正在核查错敏字、行业术语及标点规范</p>
                </div>
              ) : (
                <>
                  <div className="w-20 h-20 bg-white rounded-full shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Upload size={40} className="text-indigo-600" />
                  </div>
                  <p className="text-xl font-bold text-slate-700 mb-3">点击或拖拽文件到此处上传</p>
                  <p className="text-base text-slate-500">支持单份或多份批量上传 (Word, PDF)。系统将自动执行批量审核。</p>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* State 2: Batch Summary */}
      {viewState === 'batch-summary' && (
        <div className="flex-1 bg-white rounded-xl shadow-sm border border-slate-200 flex flex-col overflow-hidden">
          <div className="h-16 border-b border-slate-200 flex items-center px-8 bg-slate-50 justify-between">
            <div className="flex items-center gap-3 font-bold text-slate-800 text-lg">
              <ListChecks size={24} className="text-indigo-600" /> 批量审核任务列表
            </div>
            <div className="text-base text-slate-600 bg-white px-4 py-1.5 rounded-full border border-slate-200 shadow-sm">
              共上传 <span className="font-bold text-slate-800">3</span> 份文件，发现异常 <span className="font-bold text-red-600">2</span> 份
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-8">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b-2 border-slate-200 text-base text-slate-500">
                  <th className="pb-4 font-bold pl-4">稿件名称</th>
                  <th className="pb-4 font-bold">提交人/时间</th>
                  <th className="pb-4 font-bold">错敏字/禁忌词</th>
                  <th className="pb-4 font-bold">错别字</th>
                  <th className="pb-4 font-bold">术语规范</th>
                  <th className="pb-4 font-bold">状态</th>
                  <th className="pb-4 font-bold text-right pr-4">操作</th>
                </tr>
              </thead>
              <tbody>
                {mockFiles.map((file) => (
                  <tr key={file.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors group">
                    <td className="py-5 pl-4 flex items-center gap-4">
                      <FileText size={24} className={file.errors.sensitive > 0 ? 'text-red-500' : 'text-indigo-500'} />
                      <span className="font-bold text-slate-800 text-base">{file.name}</span>
                    </td>
                    <td className="py-5 text-base text-slate-600">
                      <div className="font-medium">{file.uploader}</div>
                      <div className="text-sm text-slate-400 mt-1">{file.time}</div>
                    </td>
                    <td className="py-5">
                      {file.errors.sensitive > 0 ? (
                        <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-red-100 text-red-700 text-sm font-bold shadow-sm">{file.errors.sensitive}</span>
                      ) : <span className="text-slate-300">-</span>}
                    </td>
                    <td className="py-5">
                      {file.errors.typo > 0 ? (
                        <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-yellow-100 text-yellow-700 text-sm font-bold shadow-sm">{file.errors.typo}</span>
                      ) : <span className="text-slate-300">-</span>}
                    </td>
                    <td className="py-5">
                      {file.errors.term > 0 ? (
                        <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 text-sm font-bold shadow-sm">{file.errors.term}</span>
                      ) : <span className="text-slate-300">-</span>}
                    </td>
                    <td className="py-5">
                      <span className={`px-3 py-1.5 rounded-md text-sm font-bold border ${file.status === '待审核' ? 'bg-orange-50 text-orange-600 border-orange-200' : 'bg-emerald-50 text-emerald-600 border-emerald-200'}`}>
                        {file.status}
                      </span>
                    </td>
                    <td className="py-5 pr-4 text-right">
                      <button 
                        onClick={() => setViewState('detail')}
                        className="text-indigo-600 hover:text-indigo-800 text-base font-bold opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-end gap-1 w-full"
                      >
                        进入逐字审稿 <ArrowRight size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* State 3: Detail Online Editing Mode */}
      {viewState === 'detail' && (
        <div className="flex-1 flex flex-col gap-6 overflow-hidden">
          
          {/* Personalized Learning Banner */}
          <div className="bg-gradient-to-r from-indigo-50 to-blue-50 border border-indigo-100 rounded-xl p-4 flex items-center gap-4 shadow-sm">
            <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 shrink-0 shadow-inner">
              <Sparkles size={20} />
            </div>
            <div className="flex-1">
              <div className="text-base font-bold text-indigo-900">AI 个性化适配学习已开启</div>
              <div className="text-sm text-indigo-700 mt-1">系统检测到您近期重点关注【术语规范】，已为您优先标注相关问题。</div>
            </div>
          </div>

          <div className="flex-1 flex gap-8 overflow-hidden">
            {/* Left: Online Editor */}
            <div className="flex-[2] bg-white rounded-xl shadow-sm border border-slate-200 flex flex-col overflow-hidden">
              {/* Editor Toolbar */}
              <div className="h-14 border-b border-slate-200 flex items-center px-6 bg-slate-50 justify-between">
                <div className="flex items-center gap-2 border-r border-slate-300 pr-6">
                  <button className="p-2 text-slate-600 hover:bg-slate-200 rounded-md transition-colors"><Bold size={18}/></button>
                  <button className="p-2 text-slate-600 hover:bg-slate-200 rounded-md transition-colors"><Italic size={18}/></button>
                  <button className="p-2 text-slate-600 hover:bg-slate-200 rounded-md transition-colors"><Underline size={18}/></button>
                </div>
                <div className="flex items-center gap-2 border-r border-slate-300 px-6">
                  <button className="p-2 text-slate-600 hover:bg-slate-200 rounded-md transition-colors"><AlignLeft size={18}/></button>
                  <button className="p-2 text-slate-600 hover:bg-slate-200 rounded-md transition-colors"><AlignCenter size={18}/></button>
                  <button className="p-2 text-slate-600 hover:bg-slate-200 rounded-md transition-colors"><AlignRight size={18}/></button>
                </div>
                <div className="flex-1 px-6 flex items-center gap-4">
                  <span className="px-3 py-1 bg-indigo-100 text-indigo-800 text-sm rounded-md border border-indigo-200 font-bold shadow-sm">三审三校：一审进行中</span>
                  <span className="text-sm text-slate-500 font-medium">当前权限：办公室主任 (全量审核)</span>
                </div>
                <button className="flex items-center gap-2 text-base font-bold text-indigo-600 hover:bg-indigo-50 px-3 py-1.5 rounded-md transition-colors border border-transparent hover:border-indigo-200">
                  <MessageSquare size={18} /> 添加批注
                </button>
              </div>
              
              {/* Editable Content Area */}
              <div 
                className="flex-1 p-12 overflow-y-auto font-serif text-slate-800 leading-loose text-xl outline-none focus:ring-inset focus:ring-2 focus:ring-indigo-100 bg-slate-50/30"
                contentEditable={true}
                suppressContentEditableWarning={true}
              >
                <div className="max-w-4xl mx-auto bg-white p-12 rounded-xl shadow-sm border border-slate-100 min-h-full">
                  <h1 className="text-center text-3xl font-bold mb-10 font-['SimHei']">关于加强行业规范管理的报告</h1>
                  <p className="indent-8 mb-4">
                    近年来，我省行业发展迅速，但在部分领域仍存在一些问题。为进一步规范市场秩序，保障消费者权益，现将有关情况报告如下。
                  </p>
                  <p className="indent-8 font-bold mt-8 mb-4 font-['SimHei'] text-2xl">
                    一、 存在的主要问题
                  </p>
                  <p className="indent-8 mb-4">
                    部分企业在宣传中违规使用
                    <span className="bg-red-100 text-red-900 border-b-2 border-red-500 cursor-pointer mx-1 px-1 rounded-sm relative group transition-colors hover:bg-red-200" title="行业禁忌词：禁止使用误导性用语">
                      “保健”
                    </span>、
                    <span className="bg-red-100 text-red-900 border-b-2 border-red-500 cursor-pointer mx-1 px-1 rounded-sm transition-colors hover:bg-red-200" title="行业禁忌词：禁止使用误导性用语">
                      “低危害”
                    </span>
                    等误导性用语，严重违反了国家局相关包装标识规范。此外，个别地市局在落实
                    <span className="bg-yellow-100 text-yellow-900 border-b-2 border-yellow-500 cursor-pointer mx-1 px-1 rounded-sm transition-colors hover:bg-yellow-200" title="错别字：应为“部署”">
                      部暑
                    </span>
                    工作时存在滞后现象。
                  </p>
                  <p className="indent-8 font-bold mt-8 mb-4 font-['SimHei'] text-2xl">
                    二、 下一步工作建议
                  </p>
                  <p className="indent-8 mb-4">
                    建议省局成立专项督导组，对违规行为进行严厉打击。同时，加强对
                    <span className="bg-indigo-100 text-indigo-900 border-b-2 border-indigo-500 cursor-pointer mx-1 px-1 rounded-sm transition-colors hover:bg-indigo-200" title="规范称谓：应为“省局（公司）”">
                      省公司
                    </span>
                    相关政策的宣贯力度，确保各项要求落到实处。
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Sidebar (Issues & Audit) */}
            <div className="flex-[1] bg-white rounded-xl shadow-sm border border-slate-200 flex flex-col overflow-hidden">
              <div className="flex border-b border-slate-200 bg-slate-50">
                <button 
                  onClick={() => setActiveTab('issues')}
                  className={`flex-1 py-4 text-base font-bold border-b-2 transition-colors ${activeTab === 'issues' ? 'border-indigo-600 text-indigo-600 bg-white' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
                >
                  AI 审核建议 ({4 - hiddenIssues.length})
                </button>
                <button 
                  onClick={() => setActiveTab('audit')}
                  className={`flex-1 py-4 text-base font-bold border-b-2 transition-colors flex items-center justify-center gap-2 ${activeTab === 'audit' ? 'border-indigo-600 text-indigo-600 bg-white' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
                >
                  <History size={18} /> 批注与留痕
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-5 custom-scrollbar">
                {activeTab === 'issues' ? (
                  <div className="space-y-5">
                    {/* Issue 3 - Prioritized due to personalization */}
                    {!hiddenIssues.includes(3) && (
                      <div className="border border-indigo-200 rounded-xl p-4 bg-indigo-50/50 relative overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                        <div className="absolute top-0 right-0 bg-indigo-500 text-white text-xs px-3 py-1 rounded-bl-xl font-bold flex items-center gap-1 shadow-sm">
                          <Sparkles size={12} /> 重点关注
                        </div>
                        <div className="flex items-start gap-3 mt-3">
                          <ShieldCheck size={20} className="text-indigo-600 mt-0.5 flex-shrink-0" />
                          <div className="flex-1">
                            <div className="text-base font-bold text-indigo-900 flex justify-between items-center">
                              规范称谓 / 术语纠错
                              <span className="text-xs font-medium bg-indigo-100 text-indigo-800 px-2 py-1 rounded-md border border-indigo-200">行业标准库</span>
                            </div>
                            <div className="text-sm text-indigo-700 mt-1.5">根据省局公文规范，简称需标准化。</div>
                            <div className="mt-3 bg-white p-3 rounded-lg text-base border border-indigo-100 shadow-sm flex items-center gap-2">
                              <span className="line-through text-slate-400">省公司</span>
                              <ArrowRight size={16} className="text-slate-400" />
                              <span className="text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded">省局（公司）</span>
                            </div>
                            <div className="mt-4 flex gap-3">
                              <button onClick={() => setHiddenIssues([...hiddenIssues, 3])} className="flex-1 bg-indigo-600 text-white text-sm font-bold py-2 rounded-lg hover:bg-indigo-700 flex items-center justify-center gap-1.5 shadow-sm shadow-indigo-500/20 transition-colors"><Check size={16}/> 确认修改</button>
                              <button onClick={() => handleIgnore(3)} className="flex-1 bg-white text-slate-600 border border-slate-300 text-sm font-bold py-2 rounded-lg hover:bg-slate-50 flex items-center justify-center gap-1.5 transition-colors">
                                <X size={16}/> 
                                {issueIgnoreCounts[3] > 0 ? `忽略 (${issueIgnoreCounts[3]}/3)` : '忽略'}
                              </button>
                            </div>
                            <div className="mt-3 text-right">
                              <button onClick={handleAddToDB} className="text-xs font-medium text-slate-500 hover:text-indigo-600 flex items-center justify-end w-full gap-1 transition-colors">
                                <PlusCircle size={14} /> 加入专属词库
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Issue 1 */}
                    {!hiddenIssues.includes(1) && (
                      <div className="border border-red-200 rounded-xl p-4 bg-red-50/50 shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex items-start gap-3">
                          <AlertCircle size={20} className="text-red-600 mt-0.5 flex-shrink-0" />
                          <div className="flex-1">
                            <div className="text-base font-bold text-red-900 flex justify-between items-center">
                              行业禁忌词 / 敏感表述
                              <span className="text-xs font-medium bg-red-100 text-red-800 px-2 py-1 rounded-md border border-red-200">省局专属词库</span>
                            </div>
                            <div className="text-sm text-red-700 mt-1.5">原文包含禁止使用的误导性用语。</div>
                            <div className="mt-3 bg-white p-3 rounded-lg text-base border border-red-100 shadow-sm flex items-center gap-2">
                              <span className="line-through text-slate-400">“保健”</span>
                              <ArrowRight size={16} className="text-slate-400" />
                              <span className="text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded">建议删除或替换</span>
                            </div>
                            <div className="mt-4 flex gap-3">
                              <button onClick={() => setHiddenIssues([...hiddenIssues, 1])} className="flex-1 bg-red-600 text-white text-sm font-bold py-2 rounded-lg hover:bg-red-700 flex items-center justify-center gap-1.5 shadow-sm shadow-red-500/20 transition-colors"><Check size={16}/> 确认修改</button>
                              <button onClick={() => handleIgnore(1)} className="flex-1 bg-white text-slate-600 border border-slate-300 text-sm font-bold py-2 rounded-lg hover:bg-slate-50 flex items-center justify-center gap-1.5 transition-colors">
                                <X size={16}/> 
                                {issueIgnoreCounts[1] > 0 ? `忽略 (${issueIgnoreCounts[1]}/3)` : '忽略'}
                              </button>
                            </div>
                            <div className="mt-3 text-right">
                              <button onClick={handleAddToDB} className="text-xs font-medium text-slate-500 hover:text-indigo-600 flex items-center justify-end w-full gap-1 transition-colors">
                                <PlusCircle size={14} /> 加入专属词库
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Issue 2 */}
                    {!hiddenIssues.includes(2) && (
                      <div className="border border-yellow-200 rounded-xl p-4 bg-yellow-50/50 shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex items-start gap-3">
                          <Info size={20} className="text-yellow-600 mt-0.5 flex-shrink-0" />
                          <div className="flex-1">
                            <div className="text-base font-bold text-yellow-900">错别字</div>
                            <div className="mt-3 bg-white p-3 rounded-lg text-base border border-yellow-100 shadow-sm flex items-center gap-2">
                              <span className="line-through text-slate-400">部暑</span>
                              <ArrowRight size={16} className="text-slate-400" />
                              <span className="text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded">部署</span>
                            </div>
                            <div className="mt-4 flex gap-3">
                              <button onClick={() => setHiddenIssues([...hiddenIssues, 2])} className="flex-1 bg-yellow-600 text-white text-sm font-bold py-2 rounded-lg hover:bg-yellow-700 flex items-center justify-center gap-1.5 shadow-sm shadow-yellow-500/20 transition-colors"><Check size={16}/> 确认修改</button>
                              <button onClick={() => handleIgnore(2)} className="flex-1 bg-white text-slate-600 border border-slate-300 text-sm font-bold py-2 rounded-lg hover:bg-slate-50 flex items-center justify-center gap-1.5 transition-colors">
                                <X size={16}/> 
                                {issueIgnoreCounts[2] > 0 ? `忽略 (${issueIgnoreCounts[2]}/3)` : '忽略'}
                              </button>
                            </div>
                            <div className="mt-3 text-right">
                              <button onClick={handleAddToDB} className="text-xs font-medium text-slate-500 hover:text-indigo-600 flex items-center justify-end w-full gap-1 transition-colors">
                                <PlusCircle size={14} /> 加入专属词库
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="space-y-8 relative before:absolute before:inset-0 before:ml-6 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent">
                    {/* Audit Logs Timeline */}
                    {mockAuditLogs.map((log) => (
                      <div key={log.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                        <div className="flex items-center justify-center w-12 h-12 rounded-full border-4 border-white bg-slate-100 text-slate-500 shadow-sm shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                          {log.role === 'AI Agent' ? <Bot size={24} className="text-indigo-600"/> : <MessageSquare size={20} />}
                        </div>
                        <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                          <div className="flex items-center justify-between mb-2">
                            <div className="font-bold text-slate-800 text-base">{log.user} <span className="font-medium text-sm text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md ml-1">{log.role}</span></div>
                            <time className="text-sm font-medium text-slate-400">{log.time}</time>
                          </div>
                          <div className="text-base text-slate-600 leading-relaxed">{log.action}</div>
                        </div>
                      </div>
                    ))}
                    
                    {/* Current Action Input */}
                    <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active mt-8">
                      <div className="flex items-center justify-center w-12 h-12 rounded-full border-4 border-white bg-indigo-100 text-indigo-600 shadow-sm shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                        <Bold size={20} />
                      </div>
                      <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] bg-white p-4 rounded-xl border border-indigo-200 shadow-sm focus-within:border-indigo-400 focus-within:ring-1 focus-within:ring-indigo-400 transition-all">
                        <textarea className="w-full text-base border-none outline-none resize-none bg-transparent placeholder-slate-400 min-h-[80px]" placeholder="添加审核批注或流转意见..."></textarea>
                        <div className="flex justify-end mt-3">
                          <button className="bg-indigo-600 text-white text-sm font-bold px-5 py-2 rounded-lg hover:bg-indigo-700 shadow-sm shadow-indigo-500/20 transition-colors">提交批注</button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Whitelist Confirmation Modal */}
      {showWhitelistConfirm !== null && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-in zoom-in-95">
            <div className="p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 shrink-0 shadow-inner">
                  <Bot size={28} />
                </div>
                <h3 className="text-2xl font-bold text-slate-800">AI 判定为合规表述？</h3>
              </div>
              <p className="text-slate-600 text-base leading-relaxed mb-8 bg-slate-50 p-4 rounded-xl border border-slate-100">
                系统检测到您已连续 <strong className="text-indigo-600 text-lg mx-1">3</strong> 次忽略该纠错提示。是否将其判定为合规表述？加入白名单后，后续审核同类内容时将不再提示，以减轻您的审稿负担。
              </p>
              <div className="flex gap-4 justify-end">
                <button 
                  onClick={handleOnlyIgnore} 
                  className="px-6 py-3 text-base font-bold text-slate-600 bg-white border border-slate-300 rounded-xl hover:bg-slate-50 transition-colors"
                >
                  仅本次忽略
                </button>
                <button 
                  onClick={handleConfirmWhitelist} 
                  className="px-6 py-3 text-base font-bold text-white bg-indigo-600 rounded-xl hover:bg-indigo-700 flex items-center gap-2 shadow-md shadow-indigo-500/20 transition-colors"
                >
                  <Check size={20} /> 确认为合规表述
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

