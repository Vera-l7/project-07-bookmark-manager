import { useState, useEffect } from 'react';
import { BookmarkForm } from './components/BookmarkForm';
import { BookmarkList } from './components/BookmarkList';
import { StatsPanel } from './components/StatsPanel';
import type { Bookmark, Tag } from './types';
import { DEFAULT_TAGS } from './types';
import {
  getAllBookmarks,
  getAllTags,
  addBookmark,
  updateBookmark,
  deleteBookmark,
  incrementVisit,
  initDefaultTags,
  getStats,
} from './db/bookmarkDB';
import './App.css';

type TabType = 'bookmarks' | 'stats';

function App() {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [tags, setTags] = useState<Tag[]>(DEFAULT_TAGS);
  const [activeTab, setActiveTab] = useState<TabType>('bookmarks');
  const [showForm, setShowForm] = useState(false);
  const [editingBookmark, setEditingBookmark] = useState<Bookmark | null>(null);
  const [stats, setStats] = useState<{
    total: number;
    mostVisited: Bookmark[];
    recent: Bookmark[];
    tagStats: Record<string, number>;
  }>({ total: 0, mostVisited: [], recent: [], tagStats: {} });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    await initDefaultTags();
    const allBookmarks = await getAllBookmarks();
    const allTags = await getAllTags();
    const statsData = await getStats();
    setBookmarks(allBookmarks);
    setTags(allTags.length > 0 ? allTags : DEFAULT_TAGS);
    setStats(statsData);
  };

  const handleAddBookmark = async (bookmark: Bookmark) => {
    await addBookmark(bookmark);
    loadData();
    setShowForm(false);
    setEditingBookmark(null);
  };

  const handleUpdateBookmark = async (bookmark: Bookmark) => {
    await updateBookmark(bookmark);
    loadData();
    setShowForm(false);
    setEditingBookmark(null);
  };

  const handleDeleteBookmark = async (id: string) => {
    await deleteBookmark(id);
    loadData();
  };

  const handleVisitBookmark = async (id: string) => {
    await incrementVisit(id);
    loadData();
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">📚 网址收藏夹</h1>
        <button className="btn-add" onClick={() => setShowForm(true)}>
          ➕ 添加
        </button>
      </header>

      <nav className="tab-nav">
        <button
          className={`tab-btn ${activeTab === 'bookmarks' ? 'active' : ''}`}
          onClick={() => setActiveTab('bookmarks')}
        >
          🔖 书签
        </button>
        <button
          className={`tab-btn ${activeTab === 'stats' ? 'active' : ''}`}
          onClick={() => setActiveTab('stats')}
        >
          📊 统计
        </button>
      </nav>

      <main className="app-main">
        {showForm && (
          <div className="form-overlay">
            <div className="form-modal">
              <BookmarkForm
                onSubmit={editingBookmark ? handleUpdateBookmark : handleAddBookmark}
                onCancel={() => { setShowForm(false); setEditingBookmark(null); }}
                editBookmark={editingBookmark}
              />
            </div>
          </div>
        )}

        {activeTab === 'bookmarks' && (
          <BookmarkList
            bookmarks={bookmarks}
            tags={tags}
            onEdit={bookmark => { setEditingBookmark(bookmark); setShowForm(true); }}
            onDelete={handleDeleteBookmark}
            onVisit={handleVisitBookmark}
          />
        )}

        {activeTab === 'stats' && (
          <StatsPanel stats={stats} />
        )}
      </main>
    </div>
  );
}

export default App;