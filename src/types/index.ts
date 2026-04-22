// 书签类型
export interface Bookmark {
  id: string;
  title: string;
  url: string;
  description?: string;
  tags: string[];
  favicon?: string;
  createdAt: number;
  updatedAt: number;
  visitCount: number;
}

// 标签类型
export interface Tag {
  id: string;
  name: string;
  color: string;
}

// 默认标签颜色
export const TAG_COLORS = [
  '#ff5353', '#ff9f43', '#ffc107', '#7dffa2', 
  '#558dff', '#b0c6ff', '#c2c6d7', '#8c90a0'
];

// 预设标签
export const DEFAULT_TAGS: Tag[] = [
  { id: 'work', name: '工作', color: '#558dff' },
  { id: 'learning', name: '学习', color: '#7dffa2' },
  { id: 'tools', name: '工具', color: '#ff9f43' },
  { id: 'news', name: '资讯', color: '#ff5353' },
  { id: 'social', name: '社交', color: '#b0c6ff' },
  { id: 'entertainment', name: '娱乐', color: '#ffc107' },
];

// 常用网站图标映射
export const FAVICON_MAP: Record<string, string> = {
  'github.com': '🐙',
  'google.com': '🔍',
  'youtube.com': '📺',
  'twitter.com': '🐦',
  'x.com': '✕',
  'facebook.com': '👤',
  'linkedin.com': '💼',
  'stackoverflow.com': '📚',
  'reddit.com': '🔴',
  'amazon.com': '📦',
  'netflix.com': '🎬',
  'spotify.com': '🎵',
  'medium.com': '📝',
  'dev.to': '👨‍💻',
};