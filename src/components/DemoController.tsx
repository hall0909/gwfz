import React, { useState, useEffect, useRef } from 'react';
import { Play, Square, Volume2, MonitorPlay, Info } from 'lucide-react';

const demoSteps = [
  {
    view: 'dashboard',
    title: '1. 工作台概览',
    text: "各位领导、同事好。今天为您演示专为省级公司办公室打造的‘AI 办公辅助平台’。大家现在看到的是系统首页工作台。这里汇聚了核心功能入口、待办审核任务和实时数据统计。左下角显示我们的 AI 引擎正在内网环境中安全运行。通过这个平台，我们希望解决日常公文起草慢、审核易出错的痛点。",
    action: 'demo-dashboard-intro'
  },
  {
    view: 'review',
    title: '2. AI 智能审稿',
    text: "首先演示‘AI 智能审稿’。日常发文最怕出现错别字或政治性差错。我们上传一份待审文件，AI 引擎会进行深度扫描。进入详情页，大家可以看到右侧，AI 自动揪出了行业禁忌词、错别字以及不规范称谓，并在左侧正文中高亮显示，支持一键确认修改。",
    action: 'demo-review-scan'
  },
  {
    view: 'review',
    title: '3. AI 自主学习机制',
    text: "这里有一个非常实用的亮点：AI 具备个性化学习能力。如果某个表述是我们本地的特色词汇，审核人员连续点击三次‘忽略’，系统就会智能弹出提示，询问是否将其加入‘AI 学习白名单’。确认后，以后再遇到同类表述就不会误报了，系统会越用越聪明，极大减轻人工审核负担。",
    action: 'demo-review-learn'
  },
  {
    view: 'imitation',
    title: '4. 公文智能仿写',
    text: "接下来是‘公文智能仿写’。写材料时我们常需要参考上级文件。第一步导入范文，AI 会自动拆解出文章框架；第二步输入我们省局的核心落实要点；点击生成，AI 就能将上级精神与本地特色完美融合，快速生成初稿。生成后，系统会自动进行‘重合率检测’，防止过度抄袭。点击‘公文对比’，我们可以双屏逐句核查修改痕迹，哪里是引用的，哪里是 AI 结合省局特色原创的，一目了然。",
    action: 'demo-imitation-generate'
  },
  {
    view: 'knowledge',
    title: '5. 知识中心与词库',
    text: "刚才 AI 审稿依赖的‘大脑’，都在‘知识中心’统一管理。这里已经最新导入了包含‘党史学习教育’等 14 项最新非标准表述的纠错词库，确保审核标准与时俱进。",
    action: 'demo-knowledge-intro'
  },
  {
    view: 'settings',
    title: '6. 数据安全与保密',
    text: "最后，作为国企办公系统，安全是底线。在‘系统设置’中可以看到，我们严格落实‘涉密不上网’原则，系统采用内网私有化部署和全链路数据加密，确保所有公文数据物理隔离、绝对安全。",
    action: 'demo-settings-security'
  },
  {
    view: 'dashboard',
    title: '7. 演示总结',
    text: "总结来说，这套平台通过 AI 赋能，实现了公文起草的‘降本增效’和审核的‘安全把关’。我的演示完毕，谢谢大家！",
    action: 'demo-end'
  }
];

export default function DemoController({ setCurrentView }: { setCurrentView: (view: string) => void }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentText, setCurrentText] = useState('');
  const [currentTitle, setCurrentTitle] = useState('');
  const isPlayingRef = useRef(false);
  const synth = window.speechSynthesis;

  // 尝试获取更自然的人类语音 (优先选择微软晓晓、Google等高质量语音)
  const getBestVoice = () => {
    const voices = synth.getVoices();
    const zhVoices = voices.filter(v => v.lang.includes('zh'));
    
    const preferredNames = ['Xiaoxiao', 'Natural', 'Premium', 'Google', 'Ting-Ting', 'Yating', 'Qianqian', 'Huihui', 'Yaoyao'];
    for (const name of preferredNames) {
      const voice = zhVoices.find(v => v.name.includes(name) || v.voiceURI.includes(name));
      if (voice) return voice;
    }
    
    return zhVoices.length > 0 ? zhVoices[0] : null;
  };

  const stopDemo = () => {
    setIsPlaying(false);
    isPlayingRef.current = false;
    synth.cancel();
    setCurrentText('');
    setCurrentTitle('');
    window.dispatchEvent(new CustomEvent('demo-reset'));
  };

  const playStep = (index: number) => {
    if (!isPlayingRef.current) return;
    if (index >= demoSteps.length) {
      stopDemo();
      return;
    }

    const step = demoSteps[index];
    setCurrentView(step.view);
    setCurrentText(step.text);
    setCurrentTitle(step.title);

    setTimeout(() => {
      if (isPlayingRef.current) {
        window.dispatchEvent(new CustomEvent(step.action));
      }
    }, 500);

    const utterance = new SpeechSynthesisUtterance(step.text);
    const bestVoice = getBestVoice();
    if (bestVoice) {
      utterance.voice = bestVoice;
    }
    
    utterance.lang = 'zh-CN';
    utterance.rate = 1.35; // 加快语速
    utterance.pitch = 1.05; // 稍微调整音调使其更自然
    
    utterance.onend = () => {
      if (isPlayingRef.current) {
        playStep(index + 1);
      }
    };
    
    utterance.onerror = (e) => {
      console.error('Speech synthesis error', e);
      if (isPlayingRef.current) {
        setTimeout(() => playStep(index + 1), 5000);
      }
    };

    synth.speak(utterance);
  };

  const startDemo = () => {
    synth.cancel();
    setIsPlaying(true);
    isPlayingRef.current = true;
    window.dispatchEvent(new CustomEvent('demo-reset'));
    
    // 确保语音列表已加载
    if (synth.getVoices().length === 0) {
      synth.onvoiceschanged = () => {
        setTimeout(() => playStep(0), 500);
        synth.onvoiceschanged = null;
      };
    } else {
      setTimeout(() => playStep(0), 500);
    }
  };

  useEffect(() => {
    // 预加载语音列表
    synth.getVoices();
    return () => {
      synth.cancel();
    };
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4 pointer-events-none">
      {isPlaying && currentText && (
        <div className="bg-slate-900/95 backdrop-blur-md text-white p-6 rounded-xl shadow-2xl max-w-lg border border-slate-700 pointer-events-auto animate-in slide-in-from-bottom-4">
          <div className="flex items-center justify-between mb-4 border-b border-slate-700/50 pb-3">
            <div className="flex items-center gap-2 text-blue-400">
              <Volume2 size={20} className="animate-pulse" />
              <span className="text-base font-bold tracking-wider">{currentTitle}</span>
            </div>
            <div className="flex items-center gap-1 text-xs text-slate-400 bg-slate-800 px-2 py-1 rounded">
              <Info size={12} /> 自动解说中
            </div>
          </div>
          <p className="text-lg leading-relaxed text-slate-200 font-medium tracking-wide">{currentText}</p>
        </div>
      )}
      
      <div className="pointer-events-auto">
        {!isPlaying ? (
          <button 
            onClick={startDemo}
            className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white px-6 py-3.5 rounded-full shadow-lg shadow-indigo-500/30 font-bold transition-all hover:scale-105 border border-indigo-400/30"
          >
            <MonitorPlay size={22} />
            <span className="text-lg">自动演示模式</span>
          </button>
        ) : (
          <button 
            onClick={stopDemo}
            className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white px-6 py-3.5 rounded-full shadow-lg border border-slate-600 font-bold transition-all"
          >
            <Square size={22} className="text-red-400 fill-red-400" />
            <span className="text-lg">停止演示</span>
          </button>
        )}
      </div>
    </div>
  );
}
