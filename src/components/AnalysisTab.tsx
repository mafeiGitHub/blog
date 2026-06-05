import { useState } from 'react';
import { 
  CheckCircle, 
  HelpCircle, 
  CloudLightning, 
  Zap, 
  FileText, 
  GitBranch, 
  ArrowRight,
  BookmarkCheck,
  CodeXml,
  Layers,
  Sparkles
} from 'lucide-react';

export default function AnalysisTab() {
  const [activeWorkflow, setActiveWorkflow] = useState<'cloudflare-direct' | 'github-actions'>('cloudflare-direct');
  const [checks, setChecks] = useState<Record<string, boolean>>({
    step1: true,
    step2: false,
    step3: false,
    step4: false,
    step5: false,
  });

  const toggleCheck = (key: string) => {
    setChecks(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* 🚀 Introduction Section */}
      <div className="bg-gradient-to-tr from-slate-900 via-indigo-950 to-slate-900 text-white rounded-2xl p-6 md:p-8 shadow-xl">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-500/20 text-indigo-300 rounded-full text-xs font-semibold mb-4 border border-indigo-500/30">
            <Sparkles className="h-3 w.5-3" />
            VitePress × Cloudflare (Cloudware) 最佳实践
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-3 tracking-tight">
            打造极致体验的自动化个人博客系统
          </h2>
          <p className="text-slate-300 text-sm md:text-base leading-relaxed mb-6">
            您的目标是将 GitHub 仓库 <span className="text-indigo-200 font-mono text-sm bg-slate-800/60 px-1.5 py-0.5 rounded border border-slate-700">https://github.com/mafeiGitHub/blog.git</span> 搭建为一个自动更新的 VitePress 博客网站。
            通过下方的 DevOps 方案，每一次您推送本地代码，云端平台将瞬时感知，自动编译并全网同步。
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-indigo-500/20 pt-6">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-indigo-500/20 text-indigo-400 rounded-lg">
                <Zap className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-semibold text-sm text-white">Vite 强劲驱动</h4>
                <p className="text-xs text-slate-400">毫秒级冷启动，Markdown 语法流畅编写，极速生成静态站点。</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="p-2 bg-pink-500/20 text-pink-400 rounded-lg">
                <CloudLightning className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-semibold text-sm text-white">Cloudflare 边缘分发</h4>
                <p className="text-xs text-slate-400">首选 Cloudware 托管提供商。全球多节点负载均衡，访问几乎零延迟。</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="p-2 bg-emerald-500/20 text-emerald-400 rounded-lg">
                <GitBranch className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-semibold text-sm text-white">GitOps 自动化推拉</h4>
                <p className="text-xs text-slate-400">完全免费的 CI/CD 管道，合并代码自动触发更新，不占用本地算力。</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 🛠️ Demand Grid and Architecture */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Requirement & Solution Analysis */}
        <div className="lg:col-span-7 bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center gap-2 pb-4 border-b border-slate-100">
            <Layers className="h-5 w-5 text-indigo-600" />
            <h3 className="font-bold text-slate-800 text-lg">方案一览：VitePress 自动化部署拓扑</h3>
          </div>

          <div className="space-y-4">
            <div className="flex gap-4">
              <button
                onClick={() => setActiveWorkflow('cloudflare-direct')}
                className={`flex-1 text-left p-4 rounded-xl border transition-all ${
                  activeWorkflow === 'cloudflare-direct'
                    ? 'border-indigo-600 bg-indigo-50/50 ring-1 ring-indigo-600'
                    : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className={`w-2 h-2 rounded-full ${activeWorkflow === 'cloudflare-direct' ? 'bg-indigo-600 animate-pulse' : 'bg-slate-400'}`} />
                  <h4 className="font-semibold text-slate-900 text-sm">方式 A：Cloudflare Pages 官方直接关联（推荐）</h4>
                </div>
                <p className="text-slate-500 text-xs">
                  授权 Cloudflare 直连您的 GitHub，选定 blog 仓库，Cloudflare 在云端拉取、打包并全自动托管。<strong>零需编写 GitHub Action Workflow 代码</strong>，维护成本极低。
                </p>
              </button>

              <button
                onClick={() => setActiveWorkflow('github-actions')}
                className={`flex-1 text-left p-4 rounded-xl border transition-all ${
                  activeWorkflow === 'github-actions'
                    ? 'border-indigo-600 bg-indigo-50/50 ring-1 ring-indigo-600'
                    : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className={`w-2 h-2 rounded-full ${activeWorkflow === 'github-actions' ? 'bg-indigo-600 animate-pulse' : 'bg-slate-400'}`} />
                  <h4 className="font-semibold text-slate-900 text-sm">方式 B：GitHub Actions 自定义流水线</h4>
                </div>
                <p className="text-slate-500 text-xs">
                  本地推送触发 GitHub Action，跑在 Ubuntu Container 中构建出静态 `.vitepress/dist` 资产，而后通过 Wrangler CLI 任务直接将静态资产推向 Cloudflare，或者直接推送到 GitHub Pages。
                </p>
              </button>
            </div>

            {/* Simulated topology preview */}
            <div className="bg-slate-50 rounded-xl p-5 border border-slate-200">
              <h5 className="font-semibold text-xs text-slate-400 uppercase tracking-wider mb-4">视觉拓扑图</h5>
              
              {activeWorkflow === 'cloudflare-direct' ? (
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-2">
                  <div className="flex flex-col items-center p-3 bg-white border border-slate-200 rounded-lg shadow-xs w-full sm:w-32 text-center">
                    <span className="text-xs font-bold text-slate-700">推送代码</span>
                    <span className="text-[10px] text-indigo-600 font-mono">Git Push</span>
                  </div>
                  <ArrowRight className="h-4 w-4 text-slate-400 rotate-90 sm:rotate-0" />
                  <div className="flex flex-col items-center p-3 bg-white border border-indigo-200 rounded-lg shadow-xs w-full sm:w-32 text-center relative overflow-hidden">
                    <div className="absolute top-0 left-0 right-0 h-1 bg-indigo-600"></div>
                    <span className="text-xs font-bold text-slate-700">GitHub库</span>
                    <span className="text-[10px] text-slate-400 font-mono">Webhooks触发</span>
                  </div>
                  <ArrowRight className="h-4 w-4 text-slate-400 rotate-90 sm:rotate-0" />
                  <div className="flex flex-col items-center p-3 bg-white border border-pink-200 rounded-lg shadow-xs w-full sm:w-32 text-center relative overflow-hidden">
                    <div className="absolute top-0 left-0 right-0 h-1 bg-pink-500"></div>
                    <span className="text-xs font-bold text-slate-700">Cloudflare Cloud</span>
                    <span className="text-[10px] text-slate-400 font-mono">自动云端构建</span>
                  </div>
                  <ArrowRight className="h-4 w-4 text-slate-400 rotate-90 sm:rotate-0" />
                  <div className="flex flex-col items-center p-3 bg-indigo-600 text-white rounded-lg shadow-xs w-full sm:w-32 text-center">
                    <span className="text-xs font-bold">正式站点</span>
                    <span className="text-[10px] text-indigo-200 font-mono">CDN 全球可访问</span>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-2">
                  <div className="flex flex-col items-center p-3 bg-white border border-slate-200 rounded-lg shadow-xs w-full sm:w-28 text-center">
                    <span className="text-xs font-bold text-slate-700">本地提交</span>
                    <span className="text-[10px] text-indigo-600 font-mono">Git Commit</span>
                  </div>
                  <ArrowRight className="h-4 w-4 text-slate-400 rotate-90 sm:rotate-0" />
                  <div className="flex flex-col items-center p-3 bg-white border border-violet-200 rounded-lg shadow-xs w-full sm:w-28 text-center relative overflow-hidden">
                    <div className="absolute top-0 left-0 right-0 h-1 bg-violet-600"></div>
                    <span className="text-xs font-bold text-slate-700">GitHub Actions</span>
                    <span className="text-[10px] text-violet-600 font-mono">编译 docs:build</span>
                  </div>
                  <ArrowRight className="h-4 w-4 text-slate-400 rotate-90 sm:rotate-0" />
                  <div className="flex flex-col items-center p-3 bg-white border border-pink-200 rounded-lg shadow-xs w-full sm:w-28 text-center relative overflow-hidden">
                    <div className="absolute top-0 left-0 right-0 h-1 bg-pink-500"></div>
                    <span className="text-xs font-bold text-slate-700">Wrangler API</span>
                    <span className="text-[10px] text-slate-400 font-mono">密钥鉴权发布</span>
                  </div>
                  <ArrowRight className="h-4 w-4 text-slate-400 rotate-90 sm:rotate-0" />
                  <div className="flex flex-col items-center p-3 bg-indigo-600 text-white rounded-lg shadow-xs w-full sm:w-28 text-center">
                    <span className="text-xs font-bold">正式站点</span>
                    <span className="text-[10px] text-indigo-200 font-mono">Cloudflare Pages</span>
                  </div>
                </div>
              )}
            </div>

            {/* Quick checklist rules */}
            <div className="space-y-2 bg-slate-50 rounded-xl p-4 border border-slate-200">
              <h4 className="font-semibold text-slate-800 text-xs flex items-center gap-1">
                <BookmarkCheck className="h-4 w-4 text-slate-600" />
                VitePress 基础配置文件目录规划建议:
              </h4>
              <ul className="text-xs text-slate-600 space-y-1.5 list-disc pl-5">
                <li><span className="font-semibold text-slate-700">package.json</span>: 添加依赖 <code className="font-mono text-[10px] bg-slate-200 px-1 rounded">"vitepress": "^1.2.0"</code> 及脚本指令。</li>
                <li><span className="font-semibold text-slate-700">/docs</span>: 所有的文章 Markdown 及主要的入口目录。</li>
                <li><span className="font-semibold text-slate-700">/docs/.vitepress/config.ts</span>: 网站标题、配置、侧边栏、分类及主题样式的核心配置文件。</li>
                <li><span className="font-semibold text-slate-700">/docs/index.md</span>: 博客网站主页，VitePress 提供了完美的 Hero Page 样式配置。</li>
              </ul>
            </div>
          </div>
        </div>

        {/* 📋 Interactive Roadmap Checklist */}
        <div className="lg:col-span-5 bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 pb-4 border-b border-slate-100 mb-4 animate-pulse">
              <CodeXml className="h-5 w-5 text-indigo-600" />
              <h3 className="font-bold text-slate-800 text-md">您的部署与构建落地图</h3>
            </div>
            <p className="text-xs text-slate-500 mb-5 leading-normal">
              使用下方的交互式任务卡片标记您的部署进度。点击各个节点以在本地和云端环境中进行代码配置：
            </p>

            <div className="space-y-4">
              {/* Step 1 */}
              <div 
                className={`flex items-start gap-3 p-3 rounded-xl border transition-all cursor-pointer ${
                  checks.step1 ? 'bg-indigo-50/50 border-indigo-200' : 'bg-white border-slate-200 hover:border-slate-300'
                }`}
                onClick={() => toggleCheck('step1')}
              >
                <div className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center transition-colors ${
                  checks.step1 ? 'bg-indigo-600 text-white' : 'border border-slate-300 text-transparent'
                }`}>
                  <CheckCircle className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-800">1. 配置博客关键元数据</h4>
                  <p className="text-[10px] text-slate-500 mt-0.5">在「脚手架配置」标签页配置您的网站个性化标题、作者和主题色。</p>
                </div>
              </div>

              {/* Step 2 */}
              <div 
                className={`flex items-start gap-3 p-3 rounded-xl border transition-all cursor-pointer ${
                  checks.step2 ? 'bg-indigo-50/50 border-indigo-200' : 'bg-white border-slate-200 hover:border-slate-300'
                }`}
                onClick={() => toggleCheck('step2')}
              >
                <div className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center transition-colors ${
                  checks.step2 ? 'bg-indigo-600 text-white' : 'border border-slate-300 text-transparent'
                }`}>
                  <CheckCircle className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-800">2. 生成 & 下载一键部署工程包</h4>
                  <p className="text-[10px] text-slate-500 mt-0.5">生成完整的根目录、代码文件及 Actions 的 YAML 流水线文件，并点击一键下载 ZIP 包。</p>
                </div>
              </div>

              {/* Step 3 */}
              <div 
                className={`flex items-start gap-3 p-3 rounded-xl border transition-all cursor-pointer ${
                  checks.step3 ? 'bg-indigo-50/50 border-indigo-200' : 'bg-white border-slate-200 hover:border-slate-300'
                }`}
                onClick={() => toggleCheck('step3')}
              >
                <div className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center transition-colors ${
                  checks.step3 ? 'bg-indigo-600 text-white' : 'border border-slate-300 text-transparent'
                }`}>
                  <CheckCircle className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-800">3. 代码推送到您的 GitHub 个人库</h4>
                  <p className="text-[10px] text-slate-500 mt-0.5">在本地将解压后的文件提交同步到 https://github.com/mafeiGitHub/blog.git 中。</p>
                </div>
              </div>

              {/* Step 4 */}
              <div 
                className={`flex items-start gap-3 p-3 rounded-xl border transition-all cursor-pointer ${
                  checks.step4 ? 'bg-indigo-50/50 border-indigo-200' : 'bg-white border-slate-200 hover:border-slate-300'
                }`}
                onClick={() => toggleCheck('step4')}
              >
                <div className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center transition-colors ${
                  checks.step4 ? 'bg-indigo-600 text-white' : 'border border-slate-300 text-transparent'
                }`}>
                  <CheckCircle className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-800">4. 创建 Cloudflare 绑定 GitHub 工程</h4>
                  <p className="text-[10px] text-slate-500 mt-0.5">打开 Cloudflare 控制台，进入 Pages 页面的 GitHub 认证，关联您的 blog 仓库。</p>
                </div>
              </div>

              {/* Step 5 */}
              <div 
                className={`flex items-start gap-3 p-3 rounded-xl border transition-all cursor-pointer ${
                  checks.step5 ? 'bg-indigo-50/50 border-indigo-200' : 'bg-white border-slate-200 hover:border-slate-300'
                }`}
                onClick={() => toggleCheck('step5')}
              >
                <div className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center transition-colors ${
                  checks.step5 ? 'bg-indigo-600 text-white' : 'border border-slate-300 text-transparent'
                }`}>
                  <CheckCircle className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-800">5. 验收发布</h4>
                  <p className="text-[10px] text-slate-500 mt-0.5">运行「流水线测试模拟」，校验构建成功率。测试通过后访问公网域名即可访问正式站点！</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2 text-slate-500 text-xs">
            <HelpCircle className="h-4 w-4" />
            <span>遇到任何部署疑难？在右侧实时模拟环境可预执行全部指令。</span>
          </div>
        </div>
      </div>
    </div>
  );
}
