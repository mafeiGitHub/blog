import { useState, useEffect, useRef } from 'react';
import { BlogConfig, Post, DeployStep } from '../types';
import { 
  Play, 
  Terminal, 
  CheckCircle2, 
  XCircle, 
  Loader2, 
  ArrowRight, 
  Heart, 
  Globe, 
  ShieldAlert,
  GitCommit,
  ExternalLink,
  Sparkles,
  Zap
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface PipelineTabProps {
  configs: BlogConfig;
  storedPosts: Post[];
}

export default function PipelineTab({ configs, storedPosts }: PipelineTabProps) {
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(-1);
  const [logs, setLogs] = useState<string[]>([]);
  const [deploySuccess, setDeploySuccess] = useState<boolean>(false);
  const [showLivePreview, setShowLivePreview] = useState<boolean>(false);
  const consoleEndRef = useRef<HTMLDivElement>(null);

  // Steps definition for CI/CD flow
  const [steps, setSteps] = useState<DeployStep[]>([
    {
      id: 'step1',
      label: '触发 Git Push 钩子',
      icon: 'GitCommit',
      description: 'GitHub 监听到 mafeiGitHub/blog.git 仓库有 Push 事件并唤起 Actions 容器。',
      status: 'idle',
      duration: 1.5,
      logs: [
        '🔄 Running webhook trigger on: push to refs/heads/main',
        '🔑 Verifying actor permissions: [mafeiGitHub] approved',
        '📦 Initializing runner: ubuntu-latest (GitHub-hosted runner)',
        '⬇️ Cloning git repository: https://github.com/mafeiGitHub/blog.git',
        '✓ Got commit: 6c7d2e0 (feat: update VitePress blog configs & articles)',
      ]
    },
    {
      id: 'step2',
      label: '校验云存储秘钥资质',
      icon: 'Shield',
      description: '校验 GitHub Secrets 是否配置了 Cloudflare 的 API 令牌或 Pages 密钥资质。',
      status: 'idle',
      duration: 1.5,
      logs: [
        '🔐 Locating workflow environment variables...',
        '✓ Found secret CLOUDFLARE_API_TOKEN (Length: 40, State: Encrypted)',
        '✓ Found secret CLOUDFLARE_ACCOUNT_ID (Length: 32, State: Encrypted)',
        '🛡️ Handshake test with Cloudflare Edge Server: SUCCESS.',
      ]
    },
    {
      id: 'step3',
      label: '部署 Node.js 及依赖缓存',
      icon: 'Node',
      description: '执行 npm install 并拉取全局依赖缓存，初始化编译需要的 Node 支撑栈。',
      status: 'idle',
      duration: 2.2,
      logs: [
        '⚙️ Setup Node.js v18.20.0 running in /home/runner/work/blog',
        '📁 Restore npm dependency cache from global key',
        '✓ Found cached node_modules folder (match key: linux-node18-7y65a)',
        '📦 Running: npm ci',
        'added 104 packages, audited 105 packages in 1.43s',
        '✓ VitePress & Vue3 package successfully validated.',
      ]
    },
    {
      id: 'step4',
      label: 'VitePress 核心静态编译',
      icon: 'Vite',
      description: '运行 npm run docs:build，调用 Vite 编译器将 Markdown 原文解析生成 HTML 打包资源。',
      status: 'idle',
      duration: 3,
      logs: [
        '🚀 Execute compile script: npm run docs:build',
        'vitepress v1.2.0 compiling documents (docs)...',
        '☄️ building client pages...',
        '✓ rendering 3 pages to static HTML...',
        '✓ compiling about.md ... Done',
        '✓ compiling posts/guide.md ... Done',
        '✓ compiling posts/custom.md ... Done',
        '✓ compiling index.md ... Done',
        '🎉 VitePress compile built. Output: docs/.vitepress/dist/',
      ]
    },
    {
      id: 'step5',
      label: '高可速边缘分发云端发布',
      icon: 'Cloud',
      description: '将编译好的 docs/.vitepress/dist 文件夹一键备份并推送到 Cloudflare CDN 边缘极速节点。',
      status: 'idle',
      duration: 2,
      logs: [
        '📡 Cloudflare Pages Direct-Uploader activated.',
        '📂 Reading files from output target: docs/.vitepress/dist',
        '⚡ Hash bundle chunks generated (4 js files, 3 stylesheets, 1 index)',
        '🚀 Uploading: [██████████████████████████████] 100% (Completed)',
        '✨ Build successfully deployed on Cloudflare Pages network!',
        '🔗 Live URL: https://mafei-blog.pages.dev',
      ]
    }
  ]);

  // Scroll to terminal bottom whenever new logs append
  useEffect(() => {
    if (consoleEndRef.current) {
      consoleEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs]);

  // Handle simulations progress
  const startSimulation = () => {
    if (isRunning) return;
    
    // Clear old state
    setIsRunning(true);
    setLogs([]);
    setDeploySuccess(false);
    setShowLivePreview(false);
    setCurrentStepIndex(0);

    // Reset status of all steps to idle
    setSteps(prev => prev.map(s => ({ ...s, status: 'idle' })));
  };

  useEffect(() => {
    if (!isRunning || currentStepIndex === -1) return;

    if (currentStepIndex >= steps.length) {
      // Completed all steps!
      setIsRunning(false);
      setDeploySuccess(true);
      setShowLivePreview(true);
      
      // Fire confetti
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 }
      });
      return;
    }

    const currentStep = steps[currentStepIndex];
    
    // Mark current step as running
    setSteps(prev => prev.map((s, idx) => idx === currentStepIndex ? { ...s, status: 'running' } : s));
    
    // Append step label to log terminal
    setLogs(prev => [...prev, `[INIT] === STEP ${currentStepIndex + 1}: ${currentStep.label} ===`]);

    // Append logs line layout dynamically with timeouts to look realistic
    let logLineIndex = 0;
    const intervalTime = (currentStep.duration * 1000) / currentStep.logs.length;

    const logTimer = setInterval(() => {
      if (logLineIndex < currentStep.logs.length) {
        setLogs(prev => [...prev, `   ${currentStep.logs[logLineIndex]}`]);
        logLineIndex++;
      } else {
        clearInterval(logTimer);
        
        // Mark step as success
        setSteps(prev => prev.map((s, idx) => idx === currentStepIndex ? { ...s, status: 'success' } : s));
        setLogs(prev => [...prev, `[SUCCESS] Step: ${currentStep.label} finished and exited safely.`]);
        
        // Proceed to next step
        setCurrentStepIndex(prev => prev + 1);
      }
    }, intervalTime);

    return () => clearInterval(logTimer);

  }, [isRunning, currentStepIndex]);

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Simulation triggers panel */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="max-w-2xl text-left">
          <div className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-rose-50 text-rose-700 rounded-full text-[10px] font-bold border border-rose-100 mb-2">
            <Zap className="h-3 w-3 text-rose-500" />
            <span>DEV WORKSPACE ACTIONS</span>
          </div>
          <h3 className="font-extrabold text-slate-800 text-lg">Git DevOps 自动化部署模拟沙箱</h3>
          <p className="text-slate-500 text-xs mt-1 leading-normal">
            点击下方按钮，模拟执行一套标准的<strong>构建-推送-编译-部署</strong>流程。系统会根据您当前的设置在内置的容器中开始编译 markdown 项目资产并发布到模拟的全球 CDN 中。
          </p>
        </div>

        <button
          onClick={startSimulation}
          disabled={isRunning}
          className={`flex items-center justify-center gap-2 px-6 py-3 font-semibold rounded-lg shadow-sm text-sm border transition-all cursor-pointer ${
            isRunning 
              ? 'bg-slate-100 border-slate-200 text-slate-400' 
              : 'bg-emerald-600 border-emerald-700 text-white hover:bg-emerald-700 hover:scale-[1.02]'
          }`}
        >
          {isRunning ? <Loader2 className="h-4 w-4 animate-spin text-emerald-600" /> : <Play className="h-4 w-4 fill-white" />}
          <span>{isRunning ? '部署测试中...' : '启动自动化部署模拟'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* 🪢 Left: Progress Tracking Nodes */}
        <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
          <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block border-b border-slate-100 pb-2">编译流水线状态</h4>
          
          <div className="space-y-4 relative pl-3">
            {/* vertical timeline rod */}
            <div className="absolute top-2 bottom-2 left-[15px] w-0.5 bg-slate-100 z-0"></div>

            {steps.map((step, idx) => (
              <div key={step.id} className="flex gap-3 relative z-10 select-none">
                {/* Node circle state indicator */}
                <div className={`w-8 h-8 rounded-full flex items-center justify-center border font-mono text-xs shrink-0 ${
                  step.status === 'success' 
                    ? 'bg-emerald-500 border-emerald-600 text-white' 
                    : step.status === 'running'
                    ? 'bg-indigo-600 border-indigo-700 text-white animate-pulse'
                    : 'bg-slate-50 border-slate-200 text-slate-400'
                }`}>
                  {step.status === 'success' ? '✓' : idx + 1}
                </div>

                <div className="text-left">
                  <div className="flex items-center gap-1.5">
                    <h5 className={`text-xs font-bold ${step.status === 'running' ? 'text-indigo-600' : 'text-slate-800'}`}>
                      {step.label}
                    </h5>
                    {step.status === 'running' && (
                      <span className="inline-flex items-center gap-1 px-1.5 py-0.2 bg-indigo-50 text-indigo-700 rounded text-[9px] font-bold border border-indigo-100">
                        运行中...
                      </span>
                    )}
                  </div>
                  <p className="text-[10px] text-slate-400 mt-0.5 leading-normal">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 📟 Right: Linux Terminal Shell Console */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          
          {/* Terminal Console */}
          <div className="bg-slate-950 rounded-xl border border-slate-800 overflow-hidden shadow-md flex flex-col h-[380px]">
            <div className="bg-slate-900 px-4 py-2 flex items-center justify-between border-b border-slate-800 shrink-0">
              <div className="flex items-center gap-2">
                <Terminal className="h-4 w-4 text-emerald-400" />
                <span className="text-[10px] text-slate-400 font-mono font-medium">devops@mafeigithub-runner:~</span>
              </div>
              <span className="text-[9px] font-bold text-slate-500 uppercase">Interactive Terminal Console</span>
            </div>

            <div className="flex-1 bg-slate-950 p-4 font-mono text-[10px] md:text-xs text-slate-300 overflow-y-auto leading-relaxed select-text">
              {logs.length === 0 ? (
                <div className="text-slate-500 italic py-6 text-center select-none">
                  [SYSTEM READY] 终端控制台已启动，等待点击「启动自动化部署模拟」执行任务。
                </div>
              ) : (
                <div className="space-y-1">
                  {logs.map((log, index) => (
                    <div 
                      key={index}
                      className={`${
                        log.startsWith('   🔄') || log.startsWith('[INIT]') 
                          ? 'text-indigo-400 font-bold mt-2' 
                          : log.includes('✓') || log.includes('SUCCESS') || log.startsWith('[SUCCESS]')
                          ? 'text-emerald-400 font-medium'
                          : log.startsWith('   ❌') || log.includes('failed')
                          ? 'text-rose-400 font-bold'
                          : 'text-slate-300'
                      }`}
                    >
                      {log}
                    </div>
                  ))}
                  <div ref={consoleEndRef} />
                </div>
              )}
            </div>
          </div>

          {/* Setup Credential instructions for user */}
          <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-5 text-left text-slate-700">
            <h4 className="text-xs font-bold text-slate-800 flex items-center gap-1.5 mb-2">
              <ShieldAlert className="h-4 w-4 text-indigo-700" />
              生产环境部署：如何向 GitHub 配置 Cloudflare Secrets？
            </h4>
            <ol className="text-xs text-slate-600 pl-4 list-decimal space-y-1.5 text-[11px] md:text-xs">
              <li>
                打开您的 GitHub 仓库 <a href={configs.githubRepo} target="_blank" rel="noopener noreferrer" className="font-mono text-indigo-600 underline font-semibold hover:text-indigo-800">mafeiGitHub/blog</a>。
              </li>
              <li>点击顶部导航的 **Settings** {"->"} 在左侧侧边栏依次点击 **Secrets and variables** {"->"} 选择 **Actions**。</li>
              <li>
                点击右侧 **New repository secret** 按钮添加以下两个凭证密钥，用来授予 Actions 部署您站点的文件到 Cloudflare 的权限：
                <ul className="list-disc pl-5 mt-1 space-y-1 text-[10px] text-slate-500">
                  <li>
                    <strong className="text-slate-700 font-mono">CLOUDFLARE_API_TOKEN</strong>: 您的 Cloudflare 账号 API 令牌令牌（在 Cloudflare 个人资料页 -&gt; API 令牌中获取，需要 Pages:Edit 权限）。
                  </li>
                  <li>
                    <strong className="text-slate-700 font-mono">CLOUDFLARE_ACCOUNT_ID</strong>: 您的 Cloudflare 账户 ID（在 Cloudflare 概览控制面板的主页右侧即可查询得到）。
                  </li>
                </ul>
              </li>
            </ol>
          </div>

        </div>

      </div>

      {/* 🖥️ Live Browser Site Preview Frame */}
      {showLivePreview && (
        <div className="bg-white border border-slate-200 rounded-2xl shadow-lg overflow-hidden animate-fade-in scroll-mt-24" id="live-site-preview">
          
          {/* Simulated browser navbar */}
          <div className="bg-slate-100 px-4 py-3 border-b border-slate-200 flex items-center justify-between gap-4">
            <div className="flex items-center gap-1.5 shrink-0">
              <span className="w-3 h-3 rounded-full bg-rose-400 inline-block"></span>
              <span className="w-3 h-3 rounded-full bg-amber-400 inline-block"></span>
              <span className="w-3 h-3 rounded-full bg-emerald-400 inline-block"></span>
            </div>

            <div className="flex-1 max-w-xl mx-auto">
              <div className="bg-white border border-slate-200 rounded-lg px-3 py-1 text-xs text-slate-500 font-mono flex items-center gap-1.5 justify-center">
                <Globe className="h-3.5 w-3.5 text-slate-400" />
                <span className="font-semibold text-slate-700">mafei-blog.pages.dev</span>
                <span className="text-[9px] bg-emerald-100 text-emerald-800 px-1 rounded font-bold uppercase tracking-wider scale-90">Live @ Edge</span>
              </div>
            </div>

            <div className="text-xs text-slate-400 font-mono shrink-0 font-medium">预览窗口 (Simulated Frame)</div>
          </div>

          {/* Preview Page Content Content (High Fidelity representation) */}
          <div className="p-8 md:p-12 bg-slate-50 text-left min-h-[350px]">
            <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 py-5">
              
              <div className="space-y-4 max-w-xl">
                <div className="inline-flex items-center gap-1 px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-xs font-semibold border border-indigo-100">
                  <Sparkles className="h-3 w-3 text-indigo-500" />
                  <span>自动化发布成功</span>
                </div>
                
                <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                  {configs.title || '码飞的个人博客'}
                </h1>
                
                <p className="text-slate-500 text-sm md:text-base leading-relaxed">
                  {configs.description || '记录技术、分享生活，追求代码的最佳实践。'}
                </p>

                <div className="flex flex-wrap gap-2 pt-2">
                  <a
                    href="https://pages.cloudflare.com" 
                    target="_blank" 
                    className="px-4 py-2 bg-indigo-600 text-white hover:bg-indigo-700 text-xs font-semibold rounded-lg shadow-xs flex items-center gap-1 transition-all cursor-pointer"
                  >
                    🚀 开始阅读博文 (posts/guide)
                    <ArrowRight className="h-3 w-3" />
                  </a>
                  <button className="px-4 py-2 bg-white text-slate-700 hover:bg-slate-100 text-xs font-semibold rounded-lg border border-slate-200 shadow-xs flex items-center gap-1.5">
                    关于作者 ({configs.author || 'mafei'})
                  </button>
                </div>
              </div>

              {/* Graphic Logo */}
              <div className="p-6 bg-white border border-slate-100 shadow-md rounded-2xl shrink-0">
                <img 
                  src="https://img.icons8.com/clouds/150/000000/laptop.png" 
                  alt="VitePress Logo Logo" 
                  className="w-32 h-32 animate-pulse"
                />
              </div>

            </div>

            {/* List of articles currently built in site */}
            <div className="max-w-4xl mx-auto mt-12 border-t border-slate-200 pt-8">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">当前最新发布的博文一言</h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-xs space-y-2 hover:border-indigo-100 hover:shadow-sm duration-150">
                  <div className="flex gap-2">
                    <span className="text-[10px] uppercase font-bold text-indigo-500 font-mono tracking-wider">GUIDE</span>
                  </div>
                  <h5 className="font-bold text-slate-900 text-sm">VitePress 自动部署指南</h5>
                  <p className="text-xs text-slate-500 line-clamp-2">详细介绍如何通过 GitHub Actions 与 Cloudflare Pages 构建零门槛、免运维的个人技术站点系统。</p>
                  <div className="text-[10px] text-slate-400">时间: 2026-06-05</div>
                </div>

                {storedPosts.slice(0, 3).map(post => (
                  <div key={post.id} className="bg-white p-5 rounded-xl border border-slate-100 shadow-xs space-y-2 hover:border-pink-100 hover:shadow-sm duration-150">
                    <div className="flex flex-wrap gap-1.5">
                      {post.tags.slice(0,2).map(t => (
                        <span key={t} className="text-[9px] uppercase font-bold text-pink-500 bg-pink-500/5 px-1.5 py-0.2 rounded font-mono select-none">{t}</span>
                      ))}
                    </div>
                    <h5 className="font-bold text-slate-900 text-sm truncate">{post.title}</h5>
                    <p className="text-xs text-slate-500 line-clamp-2">{post.description || '暂无描述。'}</p>
                    <div className="text-[10px] text-slate-400">时间: {post.date} | 作者: {configs.author}</div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      )}

    </div>
  );
}
