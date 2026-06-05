import { useState, useMemo } from 'react';
import { Post } from '../types';
import { 
  Plus, 
  FileText, 
  Trash2, 
  Eye, 
  Edit3, 
  FileUp, 
  Tag, 
  Sparkles,
  ClipboardCheck,
  Check,
  Copy
} from 'lucide-react';
import Markdown from 'react-markdown';

interface MarkdownTabProps {
  storedPosts: Post[];
  setStoredPosts: React.Dispatch<React.SetStateAction<Post[]>>;
  author: string;
}

export default function MarkdownTab({ storedPosts, setStoredPosts, author }: MarkdownTabProps) {
  // Currently editing post ID
  const [activePostId, setActivePostId] = useState<string>(storedPosts[0]?.id || '');
  const [isEditingMode, setIsEditingMode] = useState<boolean>(true);
  const [copiedMd, setCopiedMd] = useState<boolean>(false);
  
  // State for tags input
  const [tagInput, setTagInput] = useState<string>('');

  // Find currently active post
  const activePost = useMemo(() => {
    return storedPosts.find(p => p.id === activePostId) || storedPosts[0];
  }, [activePostId, storedPosts]);

  const handleUpdateActivePost = (key: keyof Post, value: any) => {
    setStoredPosts(prev => prev.map(p => {
      if (p.id === activePostId) {
        let updated = { ...p, [key]: value };
        // If updating the title, auto-adjust the filename safely
        if (key === 'title') {
          const cleanName = value
            .trim()
            .toLowerCase()
            .replace(/[^\w\s-]/g, '') // remove special charts
            .replace(/\s+/g, '-');   // replace spaces with hyphens
          updated.filename = `${cleanName || 'untitled'}.md`;
        }
        return updated;
      }
      return p;
    }));
  };

  const handleCreateNewPost = () => {
    const newId = `post-${Date.now()}`;
    const newPost: Post = {
      id: newId,
      filename: 'my-first-post.md',
      title: '未命名文章',
      date: new Date().toISOString().split('T')[0],
      description: '关于本篇文章的简短提纲介绍。',
      tags: ['技术', '随笔'],
      content: `# 我的第一篇 VitePress 文章

*发布于: ${new Date().toISOString().split('T')[0]}*

在这里开始撰写您的技术洞察与生活随感！VitePress 原生支持完备的 Markdown 语法：

## 💡 代码高亮示例
\`\`\`typescript
// config.ts 示例
export default {
  title: 'My Custom Blog',
  lang: 'zh-CN'
}
\`\`\`

## 🚀 常用列表
- **模块化构建**: 通过 Vite + Vue 直接转化静态 HTML。
- **开箱即用**: 极易上手的默认主题，包含优雅的全局搜索与侧边栏。
- **极简加载**: 首屏渲染后，后续切换无需重新拉取完整页面，快如闪电！`,
      isCustom: true
    };

    setStoredPosts(prev => [...prev, newPost]);
    setActivePostId(newId);
  };

  const handleDeletePost = (idToDelete: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (storedPosts.length <= 1) {
      alert("对不起，系统至少需要保留一篇文章以编译博客侧边栏。");
      return;
    }
    const index = storedPosts.findIndex(p => p.id === idToDelete);
    const updated = storedPosts.filter(p => p.id !== idToDelete);
    setStoredPosts(updated);
    
    // Choose active post
    if (activePostId === idToDelete) {
      const nextActiveIndex = index > 0 ? index - 1 : 0;
      setActivePostId(updated[nextActiveIndex].id);
    }
  };

  const handleAddTag = () => {
    if (!tagInput.trim() || !activePost) return;
    if (activePost.tags.includes(tagInput.trim())) {
      setTagInput('');
      return;
    }
    const updatedTags = [...activePost.tags, tagInput.trim()];
    handleUpdateActivePost('tags', updatedTags);
    setTagInput('');
  };

  const handleRemoveTag = (tagToRemove: string) => {
    if (!activePost) return;
    const updatedTags = activePost.tags.filter(t => t !== tagToRemove);
    handleUpdateActivePost('tags', updatedTags);
  };

  const handleCopyMarkdownWithFrontmatter = () => {
    if (!activePost) return;
    const fullContent = `---
title: ${activePost.title}
description: ${activePost.description}
date: ${activePost.date}
tags: [${activePost.tags.join(', ')}]
layout: doc
---

${activePost.content}`;

    navigator.clipboard.writeText(fullContent);
    setCopiedMd(true);
    setTimeout(() => setCopiedMd(false), 2000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fade-in">
      
      {/* 📝 Left Pane: Articles Sidebar Switcher & Meta Forms */}
      <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-6 flex flex-col justify-between self-stretch lg:h-[650px] overflow-y-auto">
        
        <div>
          {/* Header */}
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">创作者控制面板</span>
            <button
              onClick={handleCreateNewPost}
              className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 rounded-md border border-indigo-100 transition-colors cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>新建创作</span>
            </button>
          </div>

          {/* Posts List */}
          <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1 mb-6">
            {storedPosts.map((p) => (
              <button
                key={p.id}
                onClick={() => setActivePostId(p.id)}
                className={`w-full flex items-center justify-between p-2.5 rounded-lg border text-left text-xs transition-all cursor-pointer ${
                  activePostId === p.id 
                    ? 'border-indigo-600 bg-indigo-50/40 text-indigo-950 font-bold' 
                    : 'border-slate-100 bg-slate-50 hover:bg-slate-100 text-slate-700'
                }`}
              >
                <div className="flex items-center gap-2 truncate pr-2">
                  <FileText className={`h-4 w-4 shrink-0 ${activePostId === p.id ? 'text-indigo-600' : 'text-slate-400'}`} />
                  <div className="truncate">
                    <span className="block truncate font-medium">{p.title}</span>
                    <span className="text-[9px] text-slate-400 font-mono font-normal block">{p.filename}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-[9px] text-slate-400 font-mono hidden sm:inline">{p.date}</span>
                  {p.isCustom && (
                    <button
                      onClick={(e) => handleDeletePost(p.id, e)}
                      className="p-1 text-slate-300 hover:text-rose-600 hover:bg-rose-50 rounded"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </button>
            ))}
          </div>

          {/* Metadata forms for active post */}
          {activePost && (
            <div className="space-y-4 pt-4 border-t border-slate-100">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  文章标题 (Title)
                </label>
                <input
                  type="text"
                  value={activePost.title}
                  onChange={(e) => handleUpdateActivePost('title', e.target.value)}
                  className="w-full text-slate-800 text-xs font-medium border border-slate-200 focus:border-indigo-500 focus:outline-none rounded-lg px-2.5 py-2 transition-colors bg-slate-50"
                  placeholder="e.g. 记一次Cloudflare的缓存机制研究"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  发布时间与关联名
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="date"
                    value={activePost.date}
                    onChange={(e) => handleUpdateActivePost('date', e.target.value)}
                    className="w-full text-slate-700 text-xs border border-slate-200 focus:border-indigo-500 focus:outline-none rounded-lg px-2.5 py-1.5 transition-colors bg-slate-50"
                  />
                  <div className="flex items-center border border-slate-200 px-2.5 rounded-lg bg-slate-100 text-[10px] text-slate-500 font-mono truncate py-1.5">
                    {activePost.filename}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  卡片摘要介绍 (Description / Abstract)
                </label>
                <textarea
                  rows={2}
                  value={activePost.description}
                  onChange={(e) => handleUpdateActivePost('description', e.target.value)}
                  className="w-full text-slate-700 text-xs border border-slate-200 focus:border-indigo-500 focus:outline-none rounded-lg px-2.5 py-1.5 transition-colors bg-slate-50"
                  placeholder="请输入用于 SEO 和列表卡片的简短描述..."
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  文章标签 / 分类 (Tags)
                </label>
                {/* Visual badge tags */}
                <div className="flex flex-wrap gap-1 mb-2">
                  {activePost.tags.map((tag) => (
                    <span 
                      key={tag} 
                      className="inline-flex items-center gap-1 px-2 py-0.5 bg-indigo-50 text-indigo-700 rounded-full text-[10px] font-semibold border border-indigo-100"
                    >
                      <span>{tag}</span>
                      <button 
                        onClick={() => handleRemoveTag(tag)}
                        className="text-indigo-400 hover:text-indigo-600 font-sans focus:outline-none text-[8px]"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                  {activePost.tags.length === 0 && (
                    <span className="text-[10px] text-slate-400 italic">暂无标签</span>
                  )}
                </div>
                {/* Add new tag field */}
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleAddTag()}
                    className="flex-1 text-slate-700 text-xs border border-slate-200 focus:border-indigo-500 focus:outline-none rounded-lg px-2.5 py-1.5 transition-colors bg-slate-50"
                    placeholder="输入标签并回车..."
                  />
                  <button
                    onClick={handleAddTag}
                    className="p-1 px-2.5 bg-slate-800 hover:bg-slate-900 border border-slate-800 text-white rounded-lg text-xs font-medium cursor-pointer"
                  >
                    添加
                  </button>
                </div>
              </div>

            </div>
          )}
        </div>

        {/* Action Button */}
        {activePost && (
          <div className="pt-4 border-t border-slate-100 space-y-2">
            <button
              onClick={handleCopyMarkdownWithFrontmatter}
              className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-slate-800 hover:bg-slate-900 duration-150 text-white text-xs font-semibold rounded-lg shadow-xs cursor-pointer"
            >
              {copiedMd ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copiedMd ? '已复制 Markdown 文章源码!' : '复制当前 Markdown 源码'}</span>
            </button>
            <span className="text-[9px] text-slate-400 leading-normal block text-center">
              复制的源码自带 Frontmatter 元数据头，可直接导入本地任意 VitePress、Hexo 或 Gitee/GitHub Wiki 系统。
            </span>
          </div>
        )}

      </div>

      {/* 🖼️ Right Pane: Rich Markdown Editor & Live Preview Panel */}
      <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm flex flex-col lg:h-[650px]">
        {/* Panel Header Settings */}
        <div className="bg-slate-50 border-b border-slate-200 px-4 py-2 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsEditingMode(true)}
              className={`flex items-center gap-1.5 py-1.5 px-3 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                isEditingMode 
                  ? 'bg-slate-900 text-white shadow-xs' 
                  : 'text-slate-600 hover:bg-slate-200'
              }`}
            >
              <Edit3 className="h-3.5 w-3.5" />
              <span>Markdown 源码编辑</span>
            </button>
            <button
              onClick={() => setIsEditingMode(false)}
              className={`flex items-center gap-1.5 py-1.5 px-3 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                !isEditingMode 
                  ? 'bg-slate-900 text-white shadow-xs' 
                  : 'text-slate-600 hover:bg-slate-200'
              }`}
            >
              <Eye className="h-3.5 w-3.5" />
              <span>VitePress 高度还原预览</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono text-slate-400 hidden sm:inline">AUTOSAVING TO WORKSPACE</span>
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
          </div>
        </div>

        {/* Main Content Area */}
        {activePost ? (
          <div className="flex-1 overflow-hidden flex flex-col bg-slate-50">
            {isEditingMode ? (
              <textarea
                className="w-full flex-1 p-6 font-mono text-xs text-slate-800 focus:outline-none bg-slate-50/50 resize-none font-medium leading-relaxed leading-7 h-full select-text"
                value={activePost.content}
                onChange={(e) => handleUpdateActivePost('content', e.target.value)}
                placeholder="# 开始在博客中创作吧..."
              />
            ) : (
              // VitePress Styling High-Fidelity preview
              <div className="flex-1 overflow-y-auto p-8 bg-white select-text">
                <div className="max-w-2xl mx-auto space-y-6">
                  {/* Frontmatter visualization banner */}
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-1 text-xs mb-8 text-slate-500">
                    <span className="text-[10px] font-bold text-indigo-600 tracking-wider block uppercase mb-1">=== Frontmatter Header (自动添加) ===</span>
                    <div><span className="font-semibold">title:</span> {activePost.title}</div>
                    <div><span className="font-semibold">description:</span> {activePost.description}</div>
                    <div><span className="font-semibold">date:</span> {activePost.date}</div>
                    <div><span className="font-semibold">tags:</span> [{activePost.tags.join(', ')}]</div>
                  </div>

                  {/* Markdown Renderer in correct style */}
                  <div className="markdown-body prose prose-slate max-w-none prose-headings:font-semibold prose-headings:tracking-tight prose-a:text-indigo-600 prose-code:font-mono prose-code:text-rose-600 prose-code:bg-rose-50 prose-code:px-1 prose-code:rounded">
                    <Markdown>{activePost.content}</Markdown>
                  </div>
                  
                  {/* Decorative feedback */}
                  <div className="border-t border-slate-200 pt-6 mt-12 flex justify-between items-center text-slate-400 text-[11px] font-mono">
                    <span>本文由 {author || 'mafei'} 撰写</span>
                    <span>最后同步时间: {activePost.date}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center p-6 bg-slate-50 text-slate-400 text-xs">
            <FileUp className="h-10 w-10 text-slate-300 mb-2 animate-bounce" />
            <span>暂无选中的创作文件，请在左侧点击新建。</span>
          </div>
        )}

      </div>

    </div>
  );
}
