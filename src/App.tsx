import { useState } from 'react';
import { BlogConfig, Post } from './types';
import Header from './components/Header';
import AnalysisTab from './components/AnalysisTab';
import ConfigTab from './components/ConfigTab';
import MarkdownTab from './components/MarkdownTab';
import PipelineTab from './components/PipelineTab';
import { 
  Layers, 
  Settings2, 
  BookOpen, 
  TerminalSquare, 
  CornerDownRight, 
  CheckCircle,
  HelpCircle,
  Cpu
} from 'lucide-react';

export default function App() {
  // Preset github repository URL based on user prompt
  const githubRepo = 'https://github.com/mafeiGitHub/blog.git';

  // Dynamic configurations
  const [configs, setConfigs] = useState<BlogConfig>({
    title: '码飞的个人博客',
    description: '记录技术、分享生活，追求代码的最佳实践。',
    lang: 'zh-CN',
    author: 'mafeiGitHub',
    themeColor: '#4f46e5', // Indigo color
    githubRepo: githubRepo,
    deployProvider: 'cloudflare'
  });

  // Default pre-populated posts to make the blog feel real instantly
  const [storedPosts, setStoredPosts] = useState<Post[]>([
    {
      id: 'post-1',
      filename: 'welcome.md',
      title: '欢迎来到我的自建技术站！',
      date: '2026-06-05',
      description: '本博客主站正式通过自动化工作流部署上线，在这里我将不定期更新技术洞察与生活总结。',
      tags: ['随笔', '公告'],
      content: `# 欢迎来到我的自建技术站！

👋 你好！我是 **mafeiGitHub**。

这是我开启 VitePress 博客写作的第一篇公告！通过自建并且以 GitHub + Cloudflare Pages 自动编译的方式，不仅免去了传统的服务器租用费、维护费，更拥有了极速、安全、易于备份的现代 GitOps 体系。

## ✨ 技术栈选择背后的思考

为什么我没有选择传统的 WordPress 或 Hexo，而是选择拥抱 **VitePress** 体系？

1. **极致秒开体验**: 模块编译生成的是高性能静态 HTML，而后续页面切换直接通过 Vue3 SPA 客户端路由加载 JSON 数据，不重新渲染整页，快如闪电。
2. **内置开箱即用的美学设计**: 完美适配暗色/亮色切换、全站本地搜索、侧边栏自动高亮等。
3. **Markdown 渐进式扩展**: VitePress 允许在 Markdown 内直接编写 HTML 标签或引入 Vue 组件，这使它具备无限可能的交互式自定义能力。

希望大家多多关注，未来会有更多好玩的自动化技术、Go/Node 开发实践、DevOps 研讨论文出炉！`,
    },
    {
      id: 'post-2',
      filename: 'vite-esm-loader.md',
      title: '深度解析 Vite 的 ESM 动态打包黑魔法',
      date: '2026-05-28',
      description: '探讨 Vite 是如何通过浏览器原生的 ES Import 特性实现免构建、秒级热重载 (HMR) 研发体验的底层逻辑。',
      tags: ['前端', '工程化', 'Vite'],
      content: `# 深度解析 Vite 的 ESM 动态打包黑魔法

作为新一代前端构建引擎，**Vite** 彻底颠覆了传统以 Webpack 为代表的 Bundler 庞大而缓慢的加载体系。

## 🪵 Webpack 与 Vite 运作模型差异

在传统的 Webpack 模型下，当我们启动 dev server 调试时，它必须**先跑完所有静态模块的递归分析打包**，将多文件整合成一个巨无霸 bundle，加载进内存，你的浏览器页面才能正式跑起来：

\`\`\`
[Webpack] 入口 -> 各种引用关系解析 -> 递归预打包 bundle -> 开启 Dev Server -> 浏览器跑代码
\`\`\`

这就导致项目越大，冷启动和热重载耗时成指数级增加，开发过程体验较差。

而 **Vite** 则采用了截然相反的思路！它将开发时的应用模块区分为**第三方依赖**和**业务源码**：

- **第三方依赖**: 引入时在系统后台直接使用更快的 \`esbuild\` 预构建打包为标准的 ES Module 静态资产（如 React、Lodash）。
- **业务模块**: 完全不做任何打包，直接宿主在浏览器原生的 \`<script type="module">\` 请求中，在浏览器向调试服务器发出模块引用请求时，Vite 的 dev server 拦截请求并转譯，实现真正的按需按需服务（On-Demand Compilation）。

\`\`\`
[Vite] 点击冷启动 -> Dev Server 立即拉起 -> 浏览器发送 /App.tsx ES 动态请求 -> Vite 实时转译单文件 -> 完成加载
\`\`\`

## 🚀 研发启示
正是通过该 ESM 模块拦截转换哲学，Vite 具备极速启动和毫无迟滞的 HMR 特性，也直接加速了 VitePress 的构建体验。`,
    }
  ]);

  // Tab controller state
  const [selectedTab, setSelectedTab] = useState<'analysis' | 'config' | 'markdown' | 'pipeline'>('analysis');

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col antialiased">
      
      {/* 🚀 Top Header Component */}
      <Header githubRepo={githubRepo} />

      {/* 🛠️ Main App Workspace Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-6 py-8 space-y-6">
        
        {/* Navigation Tabs bar */}
        <div className="bg-white border border-slate-200 rounded-xl p-2.5 flex flex-wrap gap-2 shadow-xs">
          
          <button
            onClick={() => setSelectedTab('analysis')}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
              selectedTab === 'analysis'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <Layers className="h-4 w-4" />
            <span>需求分析 & 托管选型</span>
          </button>

          <button
            onClick={() => setSelectedTab('config')}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
              selectedTab === 'config'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <Settings2 className="h-4 w-4" />
            <span>一键脚手架生成</span>
          </button>

          <button
            onClick={() => setSelectedTab('markdown')}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
              selectedTab === 'markdown'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <BookOpen className="h-4 w-4" />
            <span>博客内容编辑台</span>
          </button>

          <button
            onClick={() => setSelectedTab('pipeline')}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
              selectedTab === 'pipeline'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <TerminalSquare className="h-4 w-4" />
            <span>CI / CD 沙箱部署测试</span>
          </button>

        </div>

        {/* 📟 Dynamic Tab Content Viewport */}
        <div className="min-h-[450px]">
          {selectedTab === 'analysis' && <AnalysisTab />}
          {selectedTab === 'config' && (
            <ConfigTab 
              configs={configs} 
              setConfigs={setConfigs} 
              storedPosts={storedPosts} 
            />
          )}
          {selectedTab === 'markdown' && (
            <MarkdownTab 
              storedPosts={storedPosts} 
              setStoredPosts={setStoredPosts} 
              author={configs.author}
            />
          )}
          {selectedTab === 'pipeline' && (
            <PipelineTab 
              configs={configs} 
              storedPosts={storedPosts} 
            />
          )}
        </div>

        {/* 📚 Static DevOps Quick Tips and Info Hub */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm text-left">
          <div className="flex items-center gap-2 mb-3">
            <Cpu className="h-5 w-5 text-indigo-600" />
            <h4 className="font-extrabold text-slate-800 text-sm">VitePress 核心架构特征小贴士 (DevOps Tech Stack Quick Info)</h4>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-slate-600 leading-relaxed">
            <div className="space-y-1.5 relative pl-4">
              <span className="absolute left-0 top-0 text-indigo-500 font-extrabold">▶</span>
              <h5 className="font-bold text-slate-800 text-[11px] uppercase">文件路由映射规则</h5>
              <p>VitePress 完全采用目录文件层级作为 URL 路由结构。例如在 /docs 文件夹内创建 <code className="bg-slate-100 px-1 py-0.2 rounded font-mono text-[10px]">posts/tech.md</code> 会自动编译投射到 <code className="bg-slate-100 px-1 py-0.2 rounded font-mono text-[10px]">/posts/tech.html</code>。一目了然，管理容易。</p>
            </div>
            <div className="space-y-1.5 relative pl-4">
              <span className="absolute left-0 top-0 text-indigo-500 font-extrabold">▶</span>
              <h5 className="font-bold text-slate-800 text-[11px] uppercase">一键式 SEO 默认优化</h5>
              <p>每次云端构建它会自动根据 md 原文内容预渲染静态 HTML 片段。博客在被 Google/Baidu 爬虫检索时能够得到最完整的基础标签树，有利于技术影响力沉淀。</p>
            </div>
            <div className="space-y-1.5 relative pl-4">
              <span className="absolute left-0 top-0 text-indigo-500 font-extrabold">▶</span>
              <h5 className="font-bold text-slate-800 text-[11px] uppercase">零维护托管 CDN</h5>
              <p>首选 Cloudflare Pages 托管，享受其原生抗 DDOS 屏蔽、超强容灾、多分支平行测试以及完全无限的访问流量，极客个人无门槛白嫖。</p>
            </div>
          </div>
        </div>

      </main>

      {/* 💚 Universal Minimal Footer */}
      <footer className="bg-white border-t border-slate-200 py-6 mt-12 text-center text-xs text-slate-400 font-medium">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 {configs.author} | mafeiGitHub 自动化博客工坊</p>
          <p className="flex items-center gap-1.5 justify-center">
            精细化研发交付驱动
          </p>
        </div>
      </footer>

    </div>
  );
}
