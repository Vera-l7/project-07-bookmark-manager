import { useState } from 'react';
import type { Bookmark, Tag } from '../types';
import { FAVICON_MAP } from '../types';

interface BookmarkCardProps {
  bookmark: Bookmark;
  tags: Tag[];
  onEdit: (bookmark: Bookmark) => void;
  onDelete: (id: string) => void;
  onVisit: (id: string) => void;
}

export function BookmarkCard({ bookmark, tags, onEdit, onDelete, onVisit }: BookmarkCardProps) {
  const [showActions, setShowActions] = useState(false);

  const getFavicon = (url: string) => {
    try {
      const domain = new URL(url).hostname.replace('www.', '');
      return FAVICON_MAP[domain] || '🔗';
    } catch {
      return '🔗';
    }
  };

  const getTagInfo = (tagId: string) => {
    return tags.find(t => t.id === tagId);
  };

  return (
    <div 
      className="bookmark-card"
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => setShowActions(false)}
    >
      <div className="card-header">
        <span className="favicon">{getFavicon(bookmark.url)}</span>
        <a 
          href={bookmark.url}
          target="_blank"
          rel="noopener noreferrer"
          className="card-title"
          onClick={() => onVisit(bookmark.id)}
        >
          {bookmark.title}
        </a>
        {showActions && (
          <div className="card-actions">
            <button className="btn-edit" onClick={() => onEdit(bookmark)}>✏️</button>
            <button className="btn-delete" onClick={() => onDelete(bookmark.id)}>🗑️</button>
          </div>
        )}
      </div>

      <div className="card-url">
        {bookmark.url}
      </div>

      {bookmark.description && (
        <p className="card-description">{bookmark.description}</p>
      )}

      <div className="card-tags">
        {bookmark.tags.map(tagId => {
          const tag = getTagInfo(tagId);
          return tag ? (
            <span 
              key={tagId}
              className="tag-badge"
              style={{ backgroundColor: tag.color }}
            >
              {tag.name}
            </span>
          ) : null;
        })}
      </div>

      <div className="card-meta">
        <span className="visit-count">访问 {bookmark.visitCount} 次</span>
      </div>
    </div>
  );
}