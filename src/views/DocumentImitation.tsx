import React, { useState, useEffect } from 'react';
import { Upload, FileText, Sparkles, CheckCircle, ArrowLeft, Settings, AlertTriangle, X, Columns, AlignLeft, Edit3, Home, Bot, Zap, History } from 'lucide-react';

export default function DocumentImitation({ setCurrentView }: { setCurrentView?: (view: string) => void }) {
  const [step, setStep] = useState(1);
  const [isGenerating, setIsGenerating] = useState(false);
  const [overlapThreshold, setOverlapThreshold] = useState(15);
  const [showOverlapSettings, setShowOverlapSettings] = useState(false);
  const [showCompareModal, setShowCompareModal] = useState(false);
  const [compareMode, setCompareMode] = useState('full');

  const currentOverlap = 12;
  const isOverlapCompliant = currentOverlap <= overlapThreshold;

  useEffect(() => {
    const handleGenerate = () => {
      setStep(2);
      setTimeout(() => {
        setIsGenerating(true);
        setTimeout(() => {
          setIsGenerating(false);
          setStep(3);
          setTimeout(() => {
            setShowCompareModal(true);
          }, 3000);
        }, 2500);
      }, 3000);
    };

    const handleReset = () => {
      setStep(1);
      setShowCompareModal(false);
      setIsGenerating(false);
    };

    window.addEventListener('demo-imitation-generate', handleGenerate);
    window.addEventListener('demo-reset', handleReset);

    return () => {
      window.removeEventListener('demo-imitation-generate', handleGenerate);
      window.removeEventListener('demo-reset', handleReset);
    };
  }, []);

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setStep(3);
    }, 2500);
  };

  return (
    <div className="h-full flex flex-col space-y-8 relative">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-2">
            <Bot size={28} className="text-blue-600" /> 公文智能复用与仿写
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
        <div className="flex items-center gap-3 text-base font-medium">
          <div className={`px-4 py-1.5 rounded-full flex items-center gap-2 ${step >= 1 ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20' : 'bg-slate-200 text-slate-500'}`}>
            <span className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-sm">1</span> 导入范文
          </div>
          <div className={`w-8 h-0.5 ${step >= 2 ? 'bg-blue-600' : 'bg-slate-300'}`}></div>
          <div className={`px-4 py-1.5 rounded-full flex items-center gap-2 ${step >= 2 ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20' : 'bg-slate-200 text-slate-500'}`}>
            <span className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-sm">2</span> 核心内容
          </div>
          <div className={`w-8 h-0.5 ${step >= 3 ? 'bg-blue-600' : 'bg-slate-300'}`}></div>
          <div className={`px-4 py-1.5 rounded-full flex items-center gap-2 ${step >= 3 ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20' : 'bg-slate-200 text-slate-500'}`}>
            <span className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-sm">3</span> 智能生成
          </div>
        </div>
      </div>

      {step === 1 && (
        <div className="flex-1 bg-white rounded-xl shadow-sm border border-slate-200 p-10 flex flex-col items-center justify-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
          <div className="w-full max-w-3xl relative z-10">
            <h2 className="text-2xl font-bold text-slate-800 mb-8 text-center flex items-center justify-center gap-2">
              <Sparkles className="text-blue-500" /> 导入参考范文，AI 自动解析框架
            </h2>
            <div className="border-2 border-dashed border-blue-200 bg-blue-50/30 rounded-2xl p-16 flex flex-col items-center justify-center hover:bg-blue-50 hover:border-blue-400 transition-all cursor-pointer group">
              <div className="w-20 h-20 bg-white rounded-full shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Upload size={40} className="text-blue-600" />
              </div>
              <p className="text-xl font-bold text-slate-700 mb-3">点击或拖拽文件到此处上传</p>
              <p className="text-base text-slate-500 text-center max-w-md">支持 Word, PDF 格式。AI 引擎将自动解析公文结构、体例与语言风格，提取可复用模板。</p>
            </div>
            <div className="mt-10">
              <p className="text-base font-bold text-slate-700 mb-4 flex items-center gap-2">
                <History size={18} className="text-slate-400" /> 或从历史优秀公文中选择：
              </p>
              <div className="grid grid-cols-2 gap-6">
                {['国家局关于深化改革的指导意见', '省局2023年高质量发展实施方案'].map((doc, i) => (
                  <div key={i} onClick={() => setStep(2)} className="p-5 border border-slate-200 rounded-xl flex items-center gap-4 cursor-pointer hover:border-blue-500 hover:shadow-md hover:shadow-blue-500/10 transition-all bg-white group">
                    <div className="w-12 h-12 bg-slate-50 rounded-lg flex items-center justify-center group-hover:bg-blue-50 transition-colors">
                      <FileText className="text-blue-600" size={24} />
                    </div>
                    <span className="text-base font-bold text-slate-700 group-hover:text-blue-700">{doc}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="flex-1 flex gap-8">
          <div className="w-1/3 bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-indigo-500"></div>
            <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              <Bot size={20} className="text-blue-600" /> AI 已解析范文框架
            </h3>
            <div className="flex-1 overflow-y-auto pr-4 text-base text-slate-600 space-y-6 custom-scrollbar">
              <div className="relative pl-4 border-l-2 border-blue-200">
                <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-white border-2 border-blue-400"></div>
                <div className="font-bold text-slate-800 mb-2 text-lg">一、总体要求</div>
                <div className="text-slate-500 bg-slate-50 p-3 rounded-md">指导思想、基本原则、主要目标...</div>
              </div>
              <div className="relative pl-4 border-l-2 border-blue-200">
                <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-white border-2 border-blue-400"></div>
                <div className="font-bold text-slate-800 mb-2 text-lg">二、重点任务</div>
                <div className="text-slate-500 bg-slate-50 p-3 rounded-md space-y-2">
                  <p>（一）加强组织领导...</p>
                  <p>（二）深化体制机制改革...</p>
                  <p>（三）推进数字化转型...</p>
                </div>
              </div>
              <div className="relative pl-4 border-l-2 border-blue-200">
                <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-white border-2 border-blue-400"></div>
                <div className="font-bold text-slate-800 mb-2 text-lg">三、保障措施</div>
                <div className="text-slate-500 bg-slate-50 p-3 rounded-md">强化责任落实、严格督导考核...</div>
              </div>
            </div>
            <button onClick={() => setStep(1)} className="mt-6 text-base font-medium text-slate-500 hover:text-blue-600 text-left flex items-center gap-1">
              <ArrowLeft size={16} /> 重新选择范文
            </button>
          </div>
          <div className="flex-1 bg-white rounded-xl shadow-sm border border-slate-200 p-8 flex flex-col relative">
            <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              <Edit3 size={20} className="text-indigo-600" /> 输入省局专属核心内容
            </h3>
            <div className="relative flex-1 flex flex-col">
              <textarea 
                className="flex-1 w-full border border-slate-200 rounded-xl p-6 text-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-400 resize-none leading-relaxed bg-slate-50/50"
                placeholder="请输入本次公文的核心要点、本地行业特色、具体落实举措等。AI 引擎将结合左侧范文框架自动生成公文..."
                defaultValue="1. 结合我省实际，重点推进基层减负工作。&#10;2. 强调数字化转型在业务审批中的应用，提出'一网通办'具体要求。&#10;3. 明确各市州局的考核指标，要求年底前完成80%的数字化改造任务。"
              ></textarea>
              {isGenerating && (
                <div className="absolute inset-0 bg-white/80 backdrop-blur-sm rounded-xl flex flex-col items-center justify-center z-10">
                  <div className="w-16 h-16 relative mb-4">
                    <div className="absolute inset-0 border-4 border-blue-200 rounded-full"></div>
                    <div className="absolute inset-0 border-4 border-blue-600 rounded-full border-t-transparent animate-spin"></div>
                    <Bot size={24} className="absolute inset-0 m-auto text-blue-600" />
                  </div>
                  <p className="text-lg font-bold text-blue-800 animate-pulse">AI 正在深度解析并生成公文...</p>
                  <p className="text-sm text-blue-600/80 mt-2">正在融合省局特色与范文体例</p>
                </div>
              )}
            </div>
            <div className="mt-8 flex justify-end">
              <button 
                onClick={handleGenerate}
                disabled={isGenerating}
                className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-3.5 rounded-lg font-bold text-lg hover:from-blue-700 hover:to-indigo-700 transition-all flex items-center gap-2 disabled:opacity-70 shadow-lg shadow-blue-500/30"
              >
                {isGenerating ? (
                  <><Sparkles className="animate-pulse" size={20} /> 生成中...</>
                ) : (
                  <><Zap size={20} /> 开始 AI 智能仿写</>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="flex-1 flex flex-col bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="h-16 border-b border-slate-200 flex items-center justify-between px-8 bg-slate-50">
            <div className="flex items-center gap-6">
              <span className="font-bold text-slate-800 text-lg flex items-center gap-2">
                <Bot size={20} className="text-blue-600" /> 生成结果：关于推进数字化转型及基层减负工作的通知
              </span>
              <div className="relative flex items-center gap-2">
                <span className={`px-3 py-1.5 text-sm font-bold rounded-md border flex items-center gap-1.5 shadow-sm ${isOverlapCompliant ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-red-50 text-red-700 border-red-200'}`}>
                  {isOverlapCompliant ? <CheckCircle size={16} /> : <AlertTriangle size={16} />} 
                  重合率 {currentOverlap}% ({isOverlapCompliant ? '合规' : '超标'})
                </span>
                <button onClick={() => setShowOverlapSettings(!showOverlapSettings)} className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors" title="设置重合率阈值">
                  <Settings size={18} />
                </button>
                {showOverlapSettings && (
                  <div className="absolute top-full mt-2 left-0 bg-white border border-slate-200 shadow-xl rounded-lg p-5 z-20 w-72 animate-in fade-in slide-in-from-top-2">
                    <div className="flex justify-between items-center mb-4">
                      <label className="text-base font-bold text-slate-800">AI 重合率管控设置</label>
                      <button onClick={() => setShowOverlapSettings(false)} className="text-slate-400 hover:text-slate-600"><X size={18}/></button>
                    </div>
                    <div className="flex items-center gap-3 mb-3">
                      <input 
                        type="range" 
                        min="5" max="50" 
                        value={overlapThreshold} 
                        onChange={(e) => setOverlapThreshold(Number(e.target.value))}
                        className="flex-1 accent-blue-600"
                      />
                      <span className="text-base font-bold text-blue-700 w-10 text-right">{overlapThreshold}%</span>
                    </div>
                    <p className="text-sm text-slate-500 leading-relaxed">系统默认建议不高于15%。超出阈值将自动标红提示并提供 AI 降重建议。</p>
                  </div>
                )}
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button onClick={() => setStep(2)} className="px-4 py-2 text-base font-medium text-slate-600 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 flex items-center gap-2">
                <ArrowLeft size={18} /> 返回修改
              </button>
              <button onClick={() => setShowCompareModal(true)} className="px-4 py-2 text-base font-bold text-blue-700 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 flex items-center gap-2 transition-colors">
                <Columns size={18} /> 公文对比
              </button>
              <button className="px-4 py-2 text-base font-medium text-slate-600 bg-white border border-slate-300 rounded-lg hover:bg-slate-50">导出 Word</button>
              <button className="px-6 py-2 text-base font-bold text-white bg-blue-600 rounded-lg hover:bg-blue-700 shadow-md shadow-blue-500/20">提交审核</button>
            </div>
          </div>
          <div className="flex-1 flex">
            <div className="flex-1 p-10 overflow-y-auto relative group bg-slate-50/30">
              <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1.5 text-sm font-medium text-slate-500 bg-white px-3 py-1.5 rounded-md border border-slate-200 shadow-sm">
                <Edit3 size={16} /> 点击正文可直接在线编辑
              </div>
              <div 
                contentEditable={true} 
                suppressContentEditableWarning={true}
                className="max-w-4xl mx-auto space-y-6 text-slate-800 leading-loose font-serif text-lg outline-none focus:ring-2 focus:ring-blue-200 p-8 bg-white rounded-xl shadow-sm border border-slate-100 transition-all"
              >
                <h1 className="text-3xl font-bold text-center mb-10 text-red-700 font-['SimHei']">关于推进数字化转型及基层减负工作的通知</h1>
                <p>各市州局、省局机关各处室：</p>
                <p className="indent-8">为深入贯彻落实中办、国办《整治形式主义为基层减负若干规定》精神，结合我省行业实际，现就推进数字化转型、切实减轻基层负担有关工作通知如下：</p>
                
                <h2 className="text-xl font-bold mt-8 mb-4 font-['SimHei']">一、 总体要求</h2>
                <p className="indent-8">坚持开门见山、直奔主题，以数字化改革为牵引，全面优化业务审批流程，坚决破除形式主义，提升基层治理效能...</p>

                <h2 className="text-xl font-bold mt-8 mb-4 font-['SimHei']">二、 重点任务</h2>
                <p className="indent-8 font-bold font-['Kaiti']">（一）全面推行“一网通办”。</p>
                <p className="indent-8">
                  <span className={!isOverlapCompliant ? "bg-red-100 text-red-900 border-b-2 border-red-400" : ""}>依托省局一体化政务服务平台，将核心业务审批全量接入线上办理。</span>
                  各市州局需在年底前完成 <span className="bg-indigo-50 text-indigo-800 px-1 rounded border-b-2 border-indigo-300 cursor-pointer hover:bg-indigo-100 transition-colors" title="AI优化建议：建议明确具体时间节点">80%的数字化改造任务</span>，实现数据多跑路、群众少跑腿。
                </p>
                
                <p className="indent-8 font-bold mt-6 font-['Kaiti']">（二）精简会议与文件。</p>
                <p className="indent-8">严格控制发文数量，弘扬“短实新”文风。非必要不召开全省性会议，提倡采用视频会议形式...</p>
              </div>
            </div>
            <div className="w-96 border-l border-slate-200 bg-slate-50 p-6 flex flex-col">
              <h3 className="font-bold text-slate-800 text-lg mb-6 flex items-center gap-2">
                <Sparkles size={20} className="text-indigo-600" /> AI 智能优化建议
              </h3>
              <div className="space-y-5">
                {!isOverlapCompliant && (
                  <div className="bg-white p-4 rounded-xl border border-red-200 shadow-sm relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-1 h-full bg-red-500"></div>
                    <div className="text-sm text-red-600 font-bold mb-2 flex items-center gap-1.5"><AlertTriangle size={16}/> 重合率超标提示</div>
                    <div className="text-base text-slate-700 mb-3">检测到部分段落与范文高度重合。</div>
                    <div className="text-base text-slate-600 bg-slate-50 p-3 rounded-lg mb-3 border border-slate-100 font-serif">
                      建议修改为：“基于我省政务服务大数据的支撑，推动所有关键审批事项实现全流程网上流转。”
                    </div>
                    <button className="w-full bg-red-50 text-red-700 text-sm py-2 rounded-lg hover:bg-red-100 font-bold border border-red-100 transition-colors flex items-center justify-center gap-2">
                      <Zap size={16} /> AI 一键降重
                    </button>
                  </div>
                )}
                <div className="bg-white p-4 rounded-xl border border-indigo-200 shadow-sm relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500"></div>
                  <div className="text-sm text-indigo-600 font-bold mb-2 flex items-center gap-1.5"><Bot size={16}/> 表述规范建议</div>
                  <div className="text-base text-slate-700 mb-3">原文：“年底前完成80%的数字化改造任务”</div>
                  <div className="text-base text-slate-600 bg-indigo-50/50 p-3 rounded-lg mb-3 border border-indigo-100 font-serif">
                    建议修改为：“2024年12月底前，全面完成80%以上的核心业务数字化改造任务”
                  </div>
                  <div className="flex gap-3">
                    <button className="flex-1 bg-indigo-600 text-white text-sm py-2 rounded-lg hover:bg-indigo-700 font-bold shadow-sm shadow-indigo-500/20 transition-colors">采纳</button>
                    <button className="flex-1 bg-slate-100 text-slate-600 text-sm py-2 rounded-lg hover:bg-slate-200 font-bold transition-colors">忽略</button>
                  </div>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500"></div>
                  <div className="text-sm text-emerald-600 font-bold mb-2 flex items-center gap-1.5"><CheckCircle size={16}/> 政策术语适配</div>
                  <div className="text-base text-slate-700">已自动将“网上办”规范为行业标准术语<strong className="text-emerald-700 mx-1">“一网通办”</strong>。</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 公文对比 Modal */}
      {showCompareModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-8">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-7xl h-[85vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="h-16 border-b border-slate-200 flex items-center justify-between px-8 bg-slate-50">
              <h3 className="font-bold text-slate-800 text-xl flex items-center gap-2"><Columns size={20} className="text-blue-600" /> AI 公文对比核查</h3>
              <div className="flex items-center gap-6">
                <div className="flex bg-slate-200 p-1 rounded-lg">
                  <button 
                    onClick={() => setCompareMode('full')}
                    className={`px-5 py-2 text-sm font-bold rounded-md flex items-center gap-2 transition-colors ${compareMode === 'full' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-600 hover:text-slate-800'}`}
                  >
                    <AlignLeft size={16} /> 全文对比
                  </button>
                  <button 
                    onClick={() => setCompareMode('sentence')}
                    className={`px-5 py-2 text-sm font-bold rounded-md flex items-center gap-2 transition-colors ${compareMode === 'sentence' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-600 hover:text-slate-800'}`}
                  >
                    <Columns size={16} /> 逐句对比
                  </button>
                </div>
                <button onClick={() => setShowCompareModal(false)} className="text-slate-400 hover:text-slate-600 bg-slate-100 hover:bg-slate-200 p-2 rounded-full transition-colors">
                  <X size={24} />
                </button>
              </div>
            </div>
            
            <div className="flex-1 flex overflow-hidden bg-slate-200 gap-px">
              {/* Left Pane: Reference Doc */}
              <div className="flex-1 bg-white flex flex-col">
                <div className="h-14 border-b border-slate-100 flex items-center px-8 bg-blue-50/50 text-base font-bold text-blue-800">
                  参考范文：国家局关于深化改革的指导意见
                </div>
                <div className="flex-1 overflow-y-auto p-10 text-lg leading-loose text-slate-700 font-serif">
                  <p className="indent-8">为深入贯彻落实中办、国办《整治形式主义为基层减负若干规定》精神，切实减轻基层负担...</p>
                  <p className="indent-8 mt-6">
                    （一）全面推行数字化办公。
                    <span className="bg-orange-100 text-orange-900 border-b-2 border-orange-300">依托国家局一体化政务服务平台，将核心业务审批全量接入线上办理。</span>
                    各单位需在年底前完成相关改造任务。
                  </p>
                  <p className="indent-8 mt-6">（二）精简会议与文件。严格控制发文数量...</p>
                </div>
              </div>

              {/* Right Pane: Generated Doc */}
              <div className="flex-1 bg-white flex flex-col">
                <div className="h-14 border-b border-slate-100 flex items-center px-8 bg-emerald-50/50 text-base font-bold text-emerald-800">
                  AI 仿写公文：关于推进数字化转型及基层减负工作的通知
                </div>
                <div className="flex-1 overflow-y-auto p-10 text-lg leading-loose text-slate-700 font-serif">
                  <p className="indent-8">为深入贯彻落实中办、国办《整治形式主义为基层减负若干规定》精神，<span className="bg-indigo-50 text-indigo-800 border-b-2 border-indigo-300">结合我省行业实际</span>，现就推进数字化转型、切实减轻基层负担有关工作通知如下：</p>
                  <p className="indent-8 mt-6">
                    （一）全面推行<span className="bg-indigo-50 text-indigo-800 border-b-2 border-indigo-300">“一网通办”</span>。
                    <span className="bg-orange-100 text-orange-900 border-b-2 border-orange-300">依托省局一体化政务服务平台，将核心业务审批全量接入线上办理。</span>
                    各市州局需在年底前完成<span className="bg-indigo-50 text-indigo-800 border-b-2 border-indigo-300">80%的数字化</span>改造任务。
                  </p>
                  <p className="indent-8 mt-6">（二）精简会议与文件。严格控制发文数量...</p>
                </div>
              </div>
            </div>

            <div className="h-16 border-t border-slate-200 bg-white flex items-center px-8 text-base font-medium text-slate-600 gap-8">
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 bg-orange-100 border-2 border-orange-300 rounded-sm inline-block"></span> 
                <span>重合段落/句子 (可能存在抄袭风险)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 bg-indigo-50 border-2 border-indigo-300 rounded-sm inline-block"></span> 
                <span>差异/修改处 (融入省局特色)</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

