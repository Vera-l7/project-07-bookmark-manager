import { useState } from 'react';
import type { Bookmark, Tag } from '../types';
import { BookmarkCard } from './BookmarkCard';

interface BookmarkListProps {
  bookmarks: Bookmark[];
  tags: Tag[];
  onEdit: (bookmark: Bookmark) => void;
  onDelete: (id: string) => void;
  onVisit: (id: string) => void;
}

export function BookmarkList({ bookmarks, tags, onEdit, onDelete, onVisit }: BookmarkListProps) {
  const [search, setSearch] = useState('');
  const [filterTag, setFilterTag] = useState('all');
  const [sortBy, setSortBy] = useState<'recent' | 'visited' | 'title'>('recent');

  const filteredBookmarks = bookmarks.filter(b => {
    if (filterTag !== 'all' && !b.tags.includes(filterTag)) return false;
    if (search && !b.title.toLowerCase().includes(search.toLowerCase()) &&
        !b.url.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const sortedBookmarks = [...filteredBookmarks].sort((a, b) => {
    if (sortBy === 'recent') return b.createdAt - a.createdAt;
    if (sortBy === 'visited') return b.visitCount - a.visitCount;
    if (sortBy === 'title') return a.title.localeCompare(b.title);
    return 0;
  });

  return (
    <div className="bookmark-list">
      <div className="list-controls">
        <input
          type="text"
          className="search-input"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="🔍 搜索书签..."
        />
        
        <select 
          className="filter-select"
          value={filterTag}
          onChange={e => setFilterTag(e.target.value)}
        >
          <option value="all">全部标签</option>
          {tags.map(tag => (
            <option key={tag.id} value={tag.id}>{tag.name}</option>
          ))}
        </select>
        
        <select
          className="sort-select"
          value={sortBy}
          onChange={e => setSortBy(e.target.value as 'recent' | 'visited' | 'title')}
        >
          <option value="recent">最近添加</option>
          <option value="visited">访问最多</option>
          <option value="title">按名称</option>
        </select>
      </div>

      <div className="result-count">
        {sortedBookmarks.length} / {bookmarks.length} 个书签
      </div>

      {sortedBookmarks.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📭</div>
          <p>暂无书签</p>
        </div>
      ) : (
        <div className="bookmarks-grid">
          {sortedBookmarks.map(bookmark => (
            <BookmarkCard
              key={bookmark.id}
              bookmark={bookmark}
              tags={tags}
              onEdit={onEdit}
              onDelete={onDelete}
              onVisit={onVisit}
            />
          ))}
        </div>
      )}
    </div>
  );
}