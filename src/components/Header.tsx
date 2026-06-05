import { Github, CircleDot, Server, RefreshCw } from 'lucide-react';

interface HeaderProps {
  githubRepo: string;
}

export default function Header({ githubRepo }: HeaderProps) {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50 px-6 py-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        {/* Title & Slogan */}
        <div id="header-brand-container">
          <div className="flex items-center gap-2 mb-1">
            <span className="p-1.5 bg-indigo-600 text-white rounded-lg inline-flex">
              <Server className="h-5 w-5" />
            </span>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">
              VitePress + Cloudflare DevOps 自动化部署中心
            </h1>
          </div>
          <p className="text-xs text-slate-500 font-medium">
            全流程最佳实践、交互式代码脚手架与自动化 CI/CD 预览工作台
          </p>
        </div>

        {/* Github Repository & Online State Indicators */}
        <div className="flex flex-wrap items-center gap-3">
          {/* GitHub Status Badge */}
          <a
            href={githubRepo}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-medium rounded-lg border border-slate-200 transition-colors"
            id="github-repo-badge"
          >
            <Github className="h-4 w-4" />
            <span className="max-w-[180px] truncate">mafeiGitHub/blog</span>
          </a>

          {/* Connected state */}
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 text-emerald-700 text-xs font-semibold rounded-lg border border-emerald-100">
            <CircleDot className="h-3 w-3 animate-pulse text-emerald-500" />
            <span>配置就绪 (Live Preview)</span>
          </div>

          <button 
            onClick={() => window.location.reload()}
            className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-lg transition-colors border border-slate-200"
            title="刷新工作台"
          >
            <RefreshCw className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
