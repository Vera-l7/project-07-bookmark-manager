import { useState, useEffect } from 'react';
import type { Bookmark, Tag } from '../types';
import { DEFAULT_TAGS } from '../types';
import { getAllTags } from '../db/bookmarkDB';

interface BookmarkFormProps {
  onSubmit: (bookmark: Bookmark) => void;
  onCancel: () => void;
  editBookmark?: Bookmark | null;
}

export function BookmarkForm({ onSubmit, onCancel, editBookmark }: BookmarkFormProps) {
  const [title, setTitle] = useState(editBookmark?.title || '');
  const [url, setUrl] = useState(editBookmark?.url || '');
  const [description, setDescription] = useState(editBookmark?.description || '');
  const [selectedTags, setSelectedTags] = useState<string[]>(editBookmark?.tags || []);
  const [tags, setTags] = useState<Tag[]>(DEFAULT_TAGS);
  const [urlError, setUrlError] = useState('');

  useEffect(() => {
    getAllTags().then(t => {
      if (t.length > 0) setTags(t);
    });
  }, []);

  const validateUrl = (url: string) => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title.trim() || !url.trim()) return;
    
    if (!validateUrl(url)) {
      setUrlError('请输入有效的URL');
      return;
    }

    const now = Date.now();
    const bookmark: Bookmark = {
      id: editBookmark?.id || `bm-${now}-${Math.random().toString(36).slice(2)}`,
      title: title.trim(),
      url: url.trim(),
      description: description.trim() || undefined,
      tags: selectedTags,
      createdAt: editBookmark?.createdAt || now,
      updatedAt: now,
      visitCount: editBookmark?.visitCount || 0,
    };

    onSubmit(bookmark);
  };

  const toggleTag = (tagId: string) => {
    setSelectedTags(prev => 
      prev.includes(tagId) 
        ? prev.filter(t => t !== tagId)
        : [...prev, tagId]
    );
  };

  return (
    <div className="bookmark-form">
      <div className="form-header">
        <h3>{editBookmark ? '编辑书签' : '添加书签'}</h3>
        <button className="btn-cancel" onClick={onCancel}>✕</button>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>标题 *</label>
          <input
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="网站名称"
            autoFocus
          />
        </div>

        <div className="form-group">
          <label>网址 *</label>
          <input
            type="url"
            value={url}
            onChange={e => { setUrl(e.target.value); setUrlError(''); }}
            placeholder="https://..."
          />
          {urlError && <span className="error">{urlError}</span>}
        </div>

        <div className="form-group">
          <label>描述（可选）</label>
          <textarea
            value={description}
            onChange={e => setDescription(e.target.value)}
            placeholder="网站描述..."
            rows={2}
          />
        </div>

        <div className="form-group">
          <label>标签</label>
          <div className="tag-buttons">
            {tags.map(tag => (
              <button
                key={tag.id}
                type="button"
                className={`tag-btn ${selectedTags.includes(tag.id) ? 'active' : ''}`}
                style={{ borderColor: tag.color }}
                onClick={() => toggleTag(tag.id)}
              >
                {tag.name}
              </button>
            ))}
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-primary">
            {editBookmark ? '保存' : '添加'}
          </button>
          <button type="button" className="btn-secondary" onClick={onCancel}>
            取消
          </button>
        </div>
      </form>
    </div>
  );
}