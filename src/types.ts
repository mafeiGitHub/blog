export interface BlogConfig {
  title: string;
  description: string;
  lang: string;
  author: string;
  themeColor: string;
  githubRepo: string;
  deployProvider: 'cloudflare' | 'gconrun' | 'github_pages';
}

export interface Post {
  id: string;
  filename: string;
  title: string;
  date: string;
  description: string;
  tags: string[];
  content: string;
  isCustom?: boolean;
}

export type StepStatus = 'idle' | 'running' | 'success' | 'failed';

export interface DeployStep {
  id: string;
  label: string;
  icon: string;
  description: string;
  status: StepStatus;
  duration: number; // in seconds
  logs: string[];
}
