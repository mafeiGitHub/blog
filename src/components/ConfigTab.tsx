import { useState } from 'react';
import { 
  BlogConfig, 
  Post 
} from '../types';
import { 
  Folder, 
  File, 
  Copy, 
  Check, 
  Download, 
  Settings, 
  FileCode, 
  ExternalLink,
  ChevronRight,
  Sparkles,
  Info
} from 'lucide-react';
import JSZip from 'jszip';

interface ConfigTabProps {
  configs: BlogConfig;
  setConfigs: React.Dispatch<React.SetStateAction<BlogConfig>>;
  storedPosts: Post[];
}

export default function ConfigTab({ configs, setConfigs, storedPosts }: ConfigTabProps) {
  const [selectedFile, setSelectedFile] = useState<string>('docs/.vitepress/config.ts');
  const [copied, setCopied] = useState<boolean>(false);
  const [downloading, setDownloading] = useState<boolean>(false);

  // Configuration template selectors
  const themePresets = [
    { name: 'Indigo (优雅靛蓝)', color: '#4f46e5', ring: 'ring-indigo-500', bg: 'bg-indigo-600' },
    { name: 'Emerald (碧绿春意)', color: '#059669', ring: 'ring-emerald-500', bg: 'bg-emerald-600' },
    { name: 'Violet (极客深紫)', color: '#7c3aed', ring: 'ring-violet-500', bg: 'bg-violet-600' },
    { name: 'Rose (雅致清粉)', color: '#e11d48', ring: 'ring-rose-500', bg: 'bg-rose-600' },
    { name: 'Sky (纯净天空)', color: '#0284c7', ring: 'ring-sky-500', bg: 'bg-sky-600' },
    { name: 'Amber (经典复古)', color: '#d97706', ring: 'ring-amber-500', bg: 'bg-amber-600' },
  ];

  const handleConfigChange = (key: keyof BlogConfig, value: string) => {
    setConfigs(prev => ({
      ...prev,
      [key]: value
    }));
  };

  // --- Dynamic Content Generators ---
  
  const generatePackageJson = () => {
    return `{
  "name": "mafei-vitepress-blog",
  "version": "1.0.0",
  "description": "${configs.description}",
  "type": "module",
  "scripts": {
    "docs:dev": "vitepress dev docs --port 3000",
    "docs:build": "vitepress build docs",
    "docs:preview": "vitepress preview docs --port 3000"
  },
  "dependencies": {
    "vue": "^3.4.0"
  },
  "devDependencies": {
    "vitepress": "^1.2.0"
  }
}`;
  };

  const generateVitePressConfig = () => {
    // Dynamically build sidebars from custom posts to make the config accurate of current articles!
    const activePostsList = storedPosts.map(p => `          { text: '${p.title}', link: '/posts/${p.filename.replace('.md', '')}' }`).join(',\n');

    return `import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: '${configs.lang}',
  title: '${configs.title}',
  description: '${configs.description}',
  cleanUrls: true,

  themeConfig: {
    logo: 'https://img.icons8.com/color/96/000000/google-code.png',
    
    nav: [
      { text: '主页', link: '/' },
      { text: '博文归档', link: '/posts/guide' },
      { text: '关于我', link: '/about' }
    ],

    sidebar: [
      {
        text: '📖 经典指引',
        items: [
          { text: 'VitePress 自动部署指南', link: '/posts/guide' }
        ]
      },
      {
        text: '✍️ 创作文章目录',
        items: [
${activePostsList}
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: '${configs.githubRepo}' }
    ],

    footer: {
      message: '基于 VitePress 与 Cloudflare 极速驱动',
      copyright: 'Copyright © 2026-present ${configs.author}'
    },

    search: {
      provider: 'local'
    }
  }
})`;
  };

  const generateIndexMd = () => {
    return `---
layout: home

hero:
  name: "${configs.title}"
  text: "博客空间 | 数字化之旅"
  tagline: "${configs.description}"
  image:
    src: https://img.icons8.com/clouds/200/000000/laptop.png
    alt: Blog Logo
  actions:
    - theme: brand
      text: 🚀 开始阅读
      link: /posts/guide
    - theme: alt
      text: 📂 GitHub 仓库
      link: ${configs.githubRepo}

features:
  - icon: ⚡️
    title: Vite 毫秒极速构建
    details: 秒级页面切换，即时发布响应，带来无与伦比的优雅阅读体验。
  - icon: 🛠️
    title: 自动 GitOps 管道
    details: 每一次在 ${configs.githubRepo.replace('https://github.com/', '')} 推送代码，将自动重构部署，保持实时更新。
  - icon: 🎯
    title: 响应式与暗黑主题
    details: 原生支持开箱即用的暗黑模式和完美的手机端响应式排版适配。
---`;
  };

  const generateAboutMd = () => {
    return `# 关于我

👋 你好！我是 **${configs.author}**。

欢迎来到我的 VitePress 个人博客网站！这个空间是我记录技术沉淀、生活随笔和前沿探索的场所。

## 🪐 技术底座 & 核心关注
- **前端开发**: Vite / Vue3 / React / Tailwind CSS
- **自动部署**: Cloudflare Pages / GitOps CI/CD
- **云原生环境**: Web Serverless Architecture

## 📬 欢迎关注
- **GitHub**: [${configs.author}](${configs.githubRepo})
- **博客网站部署在**: [Cloudflare (推荐)](https://pages.cloudflare.com)

---
*本页面由 VitePress 自动化腳手架一键生成*`;
  };

  const generateDeployYml = () => {
    if (configs.deployProvider === 'cloudflare') {
      return `# GitHub Action 工作流：将编译后的纯静态站上传至 Cloudflare Pages 边缘节点
# 提示：如果您在 Cloudflare Pages 后台直接绑定了 GitHub 仓库，则不需要本项目文件。
# 该 Workflow 适用于需要进行复杂流水线、单元测试，或自定义编译后再推送到 Cloudflare Pages 的场景。

name: Cloudflare Docs Auto Build Deployment

on:
  push:
    branches:
      - main # 触发推送的分支

jobs:
  deploy:
    runs-on: ubuntu-latest
    name: Build & Publish to Cloudflare Edge
    steps:
      - name: Checkout Code Repository
        uses: actions/checkout@v4

      - name: Setup Node.js Environment
        uses: actions/setup-node@v4
        with:
          node-version: 18
          cache: 'npm'

      - name: Install Application Dependencies
        run: npm ci

      - name: Compile Markdown Assets to Static Site
        run: npm run docs:build

      - name: Publish to Cloudflare Pages Engine
        uses: cloudflare/pages-action@v1
        with:
          apiToken: \${{ secrets.CLOUDFLARE_API_TOKEN }}
          accountId: \${{ secrets.CLOUDFLARE_ACCOUNT_ID }}
          projectName: 'mafei-blog' # 替换为您的 Cloudflare Pages 项目名称
          directory: 'docs/.vitepress/dist'
          gitHubToken: \${{ secrets.GITHUB_TOKEN }}
`;
    } else {
      return `# GitHub Action 工作流：将 VitePress 静态博客编译并部署到 GitHub Pages (github.io)

name: Deploy VitePress Site to GitHub Pages

on:
  push:
    branches:
      - main

# 分配权限，使 GitHub Actions 运行容器能安全将打包后资产推送到 gh-pages 分支
permissions:
  contents: write

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout Code
        uses: actions/checkout@v4

      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: 18
          cache: 'npm'

      - name: Install Dependencies
        run: npm ci

      - name: Build Static Site
        run: npm run docs:build

      - name: Deploy static assets to GitHub Pages Branch
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: \${{ secrets.GITHUB_TOKEN }}
          publish_dir: docs/.vitepress/dist
          force_orphan: true
`;
    }
  };

  const getFileContent = (path: string) => {
    switch (path) {
      case 'package.json': return generatePackageJson();
      case 'docs/.vitepress/config.ts': return generateVitePressConfig();
      case 'docs/index.md': return generateIndexMd();
      case 'docs/about.md': return generateAboutMd();
      case '.github/workflows/deploy.yml': return generateDeployYml();
      default:
        // Handle markdown articles dynamically!
        const matchingPost = storedPosts.find(p => `docs/posts/${p.filename}` === path);
        if (matchingPost) {
          return `---
title: ${matchingPost.title}
description: ${matchingPost.description}
date: ${matchingPost.date}
tags: [${matchingPost.tags.join(', ')}]
---

# ${matchingPost.title}

*发布时间: ${matchingPost.date} | 作者: ${configs.author}*

${matchingPost.content}`;
        }
        return `// File ${path} not found.`;
    }
  };

  const handleCopy = () => {
    const code = getFileContent(selectedFile);
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // --- Dynamic ZIP Generation & Download ---
  const handleDownloadZip = async () => {
    try {
      setDownloading(true);
      const zip = new JSZip();

      // Core root files
      zip.file('package.json', generatePackageJson());
      zip.file('.gitignore', `node_modules/\ndocs/.vitepress/dist/\ndocs/.vitepress/cache/\n.DS_Store`);

      // .github/workflows
      const workflowsFolder = zip.folder('.github')?.folder('workflows');
      if (workflowsFolder) {
        workflowsFolder.file('deploy.yml', generateDeployYml());
      } else {
        zip.file('.github/workflows/deploy.yml', generateDeployYml());
      }

      // /docs
      const docsFolder = zip.folder('docs');
      if (docsFolder) {
        docsFolder.file('index.md', generateIndexMd());
        docsFolder.file('about.md', generateAboutMd());

        // .vitepress/
        const vitepressFolder = docsFolder.folder('.vitepress');
        if (vitepressFolder) {
          vitepressFolder.file('config.ts', generateVitePressConfig());
        }

        // posts/
        const postsFolder = docsFolder.folder('posts');
        if (postsFolder) {
          // Default VitePress deploy guide
          postsFolder.file('guide.md', `# VitePress 自动部署指南

本博客脚手架专为 \`${configs.githubRepo}\` 打造。在这里您能找到最完整的部署方法。

## 📍 方案：Cloudflare Pages 零配置导入
1. 注册/登录 [Cloudflare](https://dash.cloudflare.com/) 官方管理控制台。
2. 导航至 **Workers & Pages** -> 选择 **Pages** -> 点击 **Connect to Git**。
3. 授权您的 GitHub，并选择仓库：\`${configs.githubRepo.replace('https://github.com/', '')}\`。
4. 填充您的构建参数配置：
   - **Framework Preset**: \`VitePress\` (系统将自动检测，如果没有请选 None)
   - **Build command**: \`npm run docs:build\`
   - **Build output directory**: \`docs/.vitepress/dist\`
   - **Node.js Version**: 选择 \`18\` 或以上
5. 点击 **Save and Deploy** 按钮，系统就会开启云端极速打包，完成后即可看见永久公网URL！`);

          // User generated posts
          storedPosts.forEach(post => {
            postsFolder.file(post.filename, `---
title: ${post.title}
description: ${post.description}
date: ${post.date}
tags: [${post.tags.join(', ')}]
---

# ${post.title}

*发布时间: ${post.date} | 作者: ${configs.author}*

${post.content}`);
          });
        }
      }

      const blob = await zip.generateAsync({ type: 'blob' });
      const downloadUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = downloadUrl;
      link.download = `${configs.author}-vitepress-blog.zip`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(downloadUrl);
    } catch (err) {
      console.error("生成压缩包失败:", err);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fade-in">
      
      {/* 🎛️ Left Settings Form Editor Panel */}
      <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-6 self-start">
        
        <div className="flex items-center gap-2 pb-4 border-b border-slate-100">
          <Settings className="h-5 w-5 text-indigo-600 animate-spin" />
          <h3 className="font-bold text-slate-800 text-base">网站元数据及环境配置</h3>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              博客网站名称
            </label>
            <input
              type="text"
              value={configs.title}
              onChange={(e) => handleConfigChange('title', e.target.value)}
              className="w-full text-slate-800 text-sm border border-slate-200 hover:border-slate-300 focus:border-indigo-500 focus:outline-none rounded-lg px-3 py-2 transition-colors bg-slate-50/50"
              placeholder="e.g. 码飞的技术博客"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              网站口号 / 一句话简介 (Tagline)
            </label>
            <textarea
              rows={2}
              value={configs.description}
              onChange={(e) => handleConfigChange('description', e.target.value)}
              className="w-full text-slate-800 text-sm border border-slate-200 hover:border-slate-300 focus:border-indigo-500 focus:outline-none rounded-lg px-3 py-1.5 transition-colors bg-slate-50/50"
              placeholder="一句话介绍您的博客内容..."
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                作者姓名 (Author)
              </label>
              <input
                type="text"
                value={configs.author}
                onChange={(e) => handleConfigChange('author', e.target.value)}
                className="w-full text-slate-800 text-sm border border-slate-200 hover:border-slate-300 focus:border-indigo-500 focus:outline-none rounded-lg px-3 py-2 transition-colors bg-slate-50/50"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                语言版本 (Site Language)
              </label>
              <select
                value={configs.lang}
                onChange={(e) => handleConfigChange('lang', e.target.value)}
                className="w-full text-slate-800 text-sm border border-slate-200 hover:border-slate-300 focus:border-indigo-500 focus:outline-none rounded-lg px-3 py-2.5 transition-colors bg-slate-50/50"
              >
                <option value="zh-CN">简体中文 (zh-CN)</option>
                <option value="en-US">English (en-US)</option>
                <option value="ja">日本語 (ja)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              GitHub 目标博客仓库路经
            </label>
            <input
              type="text"
              value={configs.githubRepo}
              disabled
              className="w-full text-slate-500 text-sm border border-slate-200 rounded-lg px-3 py-2 bg-slate-100 font-mono"
            />
          </div>

          {/* Preset Theme Selection */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              站点主色调 (Brand Theme Preset)
            </label>
            <div className="grid grid-cols-3 gap-2">
              {themePresets.map((preset) => (
                <button
                  key={preset.color}
                  onClick={() => handleConfigChange('themeColor', preset.color)}
                  className={`flex flex-col items-center gap-1.5 p-2 rounded-lg border text-left transition-all ${
                    configs.themeColor === preset.color
                      ? 'border-slate-900 bg-slate-50 ring-2 ring-slate-900 ring-offset-1'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <span className={`w-6 h-6 rounded-full ${preset.bg} inline-block`} />
                  <span className="text-[10px] text-slate-600 font-medium truncate w-full text-center">{preset.name.split(' ')[0]}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Deployment Destination Web Option */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              自动化部署目标平台 (DevOps Workflow Target)
            </label>
            <div className="flex gap-3">
              <label className="flex-1 flex items-center justify-between p-2.5 border border-slate-200 hover:border-indigo-200 rounded-lg cursor-pointer bg-slate-50/20">
                <div className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="deployProvider"
                    checked={configs.deployProvider === 'cloudflare'}
                    onChange={() => handleConfigChange('deployProvider', 'cloudflare')}
                    className="text-indigo-600 focus:ring-indigo-500"
                  />
                  <div className="text-left">
                    <span className="block text-xs font-bold text-slate-800">Cloudflare Pages</span>
                  </div>
                </div>
              </label>

              <label className="flex-1 flex items-center justify-between p-2.5 border border-slate-200 hover:border-indigo-200 rounded-lg cursor-pointer bg-slate-50/20">
                <div className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="deployProvider"
                    checked={configs.deployProvider === 'github_pages'}
                    onChange={() => handleConfigChange('deployProvider', 'github_pages')}
                    className="text-indigo-600 focus:ring-indigo-500"
                  />
                  <div className="text-left">
                    <span className="block text-xs font-bold text-slate-800">GitHub Pages</span>
                  </div>
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* 🗃️ Single click bootstrap project */}
        <div className="pt-4 border-t border-slate-100">
          <button
            onClick={handleDownloadZip}
            disabled={downloading}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-400 text-white font-semibold rounded-lg shadow-sm transition-all focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 hover:scale-[1.01] cursor-pointer"
          >
            <Download className={`h-4 w-4 ${downloading ? 'animate-bounce' : ''}`} />
            <span>{downloading ? '正在生成模板...' : '下载完整 VitePress 工程压缩包'}</span>
          </button>
          <p className="text-[10px] text-slate-400 text-center mt-2.5 leading-normal">
            打包内容包括：package.json 配置文件、主页样式、关于我页面、您的自定义创作博文、以及自动运行的 Deploy.yml 工作流。
          </p>
        </div>

      </div>

      {/* 📁 Right Code Previewer & Simulated IDE */}
      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm flex flex-col h-[610px]">
        {/* IDE Header */}
        <div className="bg-slate-900 text-slate-200 px-4 py-3 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2">
            <span className="flex space-x-1">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
            </span>
            <span className="text-[11px] font-mono font-medium text-slate-400 ml-2">代码预览器 (Scaffold IDE)</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-semibold text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-md transition-all cursor-pointer border border-slate-700"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? '已复制!' : '复制代码'}</span>
            </button>
          </div>
        </div>

        <div className="flex-1 flex overflow-hidden">
          {/* File Explorer Sidebar */}
          <div className="w-52 border-r border-slate-200 bg-slate-50 overflow-y-auto p-3 shrink-0 flex flex-col justify-between">
            <div className="space-y-4">
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2 px-1">文件列表 (Tree)</span>
                
                {/* Simulated file folders */}
                <div className="space-y-1">
                  
                  {/* Root config */}
                  <button
                    onClick={() => setSelectedFile('package.json')}
                    className={`w-full flex items-center gap-2 px-2 py-1.5 text-left text-xs rounded transition-all ${
                      selectedFile === 'package.json' 
                        ? 'bg-indigo-100 text-indigo-700 font-semibold' 
                        : 'text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    <FileCode className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">package.json</span>
                  </button>

                  {/* github workflow */}
                  <div className="pt-1">
                    <div className="flex items-center gap-1 px-1 py-1 text-[10px] text-slate-400 font-semibold uppercase">
                      <Folder className="h-3 w-3 text-slate-400 shrink-0" />
                      <span className="truncate">.github/workflows</span>
                    </div>
                    <button
                      onClick={() => setSelectedFile('.github/workflows/deploy.yml')}
                      className={`w-full flex items-center gap-2 px-2 py-1.5 text-left text-xs rounded transition-all pl-5 ${
                        selectedFile === '.github/workflows/deploy.yml' 
                          ? 'bg-indigo-100 text-indigo-700 font-semibold' 
                          : 'text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      <File className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">deploy.yml</span>
                    </button>
                  </div>

                  {/* docs directory */}
                  <div className="pt-1">
                    <div className="flex items-center gap-1 px-1 py-1 text-[10px] text-slate-400 font-semibold uppercase">
                      <Folder className="h-3 w-3 text-indigo-400 shrink-0" />
                      <span className="truncate">docs</span>
                    </div>

                    {/* docs/index.md */}
                    <button
                      onClick={() => setSelectedFile('docs/index.md')}
                      className={`w-full flex items-center gap-2 px-2 py-1.5 text-left text-xs rounded transition-all pl-4 ${
                        selectedFile === 'docs/index.md' 
                          ? 'bg-indigo-100 text-indigo-700 font-semibold' 
                          : 'text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      <File className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                      <span className="truncate">index.md (主页)</span>
                    </button>

                    {/* docs/about.md */}
                    <button
                      onClick={() => setSelectedFile('docs/about.md')}
                      className={`w-full flex items-center gap-2 px-2 py-1.5 text-left text-xs rounded transition-all pl-4 ${
                        selectedFile === 'docs/about.md' 
                          ? 'bg-indigo-100 text-indigo-700 font-semibold' 
                          : 'text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      <File className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                      <span className="truncate">about.md (关于)</span>
                    </button>

                    {/* docs/.vitepress */}
                    <div className="pl-4 pt-1">
                      <div className="flex items-center gap-1 py-0.5 text-[9px] text-slate-400 font-bold uppercase">
                        <Folder className="h-2.5 w-2.5 text-slate-400" />
                        <span className="truncate">.vitepress</span>
                      </div>
                      <button
                        onClick={() => setSelectedFile('docs/.vitepress/config.ts')}
                        className={`w-full flex items-center gap-2 px-2 py-1 text-left text-xs rounded transition-all pl-2 ${
                          selectedFile === 'docs/.vitepress/config.ts' 
                            ? 'bg-indigo-100 text-indigo-700 font-semibold' 
                            : 'text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        <FileCode className="h-3.5 w-3.5 text-indigo-500 shrink-0" />
                        <span className="truncate">config.ts (核心)</span>
                      </button>
                    </div>

                    {/* docs/posts/ (dynamic and guide) */}
                    <div className="pl-4 pt-1">
                      <div className="flex items-center gap-1 py-0.5 text-[9px] text-slate-400 font-bold uppercase">
                        <Folder className="h-2.5 w-2.5 text-pink-400" />
                        <span className="truncate">posts (归档)</span>
                      </div>
                      
                      {/* Sub user content list */}
                      {storedPosts.map(p => (
                        <button
                          key={p.id}
                          onClick={() => setSelectedFile(`docs/posts/${p.filename}`)}
                          className={`w-full flex items-center gap-1 px-1 py-1 text-left text-xs rounded transition-all pl-2 ${
                            selectedFile === `docs/posts/${p.filename}`
                              ? 'bg-pink-50 text-pink-700 font-semibold' 
                              : 'text-slate-500 hover:bg-slate-200'
                          }`}
                        >
                          <ChevronRight className="h-3 w-3 text-pink-400 shrink-0" />
                          <span className="truncate">{p.filename}</span>
                        </button>
                      ))}
                    </div>

                  </div>

                </div>
              </div>
            </div>

            {/* Micro details banner */}
            <div className="bg-slate-100 p-2.5 rounded-lg border border-slate-200 space-y-1">
              <span className="text-[9px] font-bold text-slate-400 uppercase block">文件环境统计</span>
              <div className="flex justify-between text-[10px] text-slate-600 font-mono">
                <span>创作文章-</span>
                <span className="font-bold text-slate-800">{storedPosts.length} 篇</span>
              </div>
              <div className="flex justify-between text-[10px] text-slate-600 font-mono">
                <span>构建架构-</span>
                <span className="font-bold text-indigo-600">VitePress</span>
              </div>
            </div>

          </div>

          {/* Actual Code Viewer Screen */}
          <div className="flex-1 bg-slate-950 font-mono text-xs overflow-auto flex flex-col text-slate-300 relative">
            <div className="bg-slate-900 border-b border-slate-800 px-4 py-2 flex items-center justify-between text-[11px] text-slate-400 sticky top-0 shrink-0">
              <span>Path: {selectedFile}</span>
              {selectedFile.endsWith('.yml') && (
                <span className="text-pink-400 bg-pink-500/10 px-1 rounded text-[10px]">Action Workflows</span>
              )}
              {selectedFile.endsWith('.ts') && (
                <span className="text-indigo-400 bg-indigo-500/10 px-1 rounded text-[10px]">TypeScript Config</span>
              )}
            </div>

            {/* Code pane with simulated line numbers */}
            <pre className="flex-1 p-4 md:p-6 text-[11px] md:text-xs leading-relaxed select-all selection:bg-slate-700 overflow-y-auto">
              <code>
                {getFileContent(selectedFile).split('\n').map((line, idx) => (
                  <span key={idx} className="table-row">
                    <span className="table-cell text-slate-600 text-right select-none pr-4 w-8 text-xs">{idx + 1}</span>
                    <span className="table-cell whitespace-pre">{line}</span>
                  </span>
                ))}
              </code>
            </pre>
          </div>
        </div>
      </div>

    </div>
  );
}
