import type { Bookmark } from '../types';

interface StatsPanelProps {
  stats: {
    total: number;
    mostVisited: Bookmark[];
    recent: Bookmark[];
    tagStats: Record<string, number>;
  };
}

export function StatsPanel({ stats }: StatsPanelProps) {
  return (
    <div className="stats-panel">
      <div className="stat-overview">
        <div className="stat-card">
          <span className="stat-icon">📚</span>
          <div className="stat-info">
            <span className="stat-value">{stats.total}</span>
            <span className="stat-label">总书签</span>
          </div>
        </div>
      </div>

      <div className="stats-section">
        <h3>🔥 最常访问</h3>
        <div className="visited-list">
          {stats.mostVisited.slice(0, 5).map((bm, idx) => (
            <div key={bm.id} className="visited-item">
              <span className="rank">{idx + 1}</span>
              <a href={bm.url} target="_blank" rel="noopener noreferrer">
                {bm.title}
              </a>
              <span className="count">{bm.visitCount} 次</span>
            </div>
          ))}
        </div>
      </div>

      <div className="stats-section">
        <h3>⏰ 最近添加</h3>
        <div className="recent-list">
          {stats.recent.slice(0, 5).map(bm => (
            <a 
              key={bm.id} 
              href={bm.url}
              target="_blank"
              rel="noopener noreferrer"
              className="recent-item"
            >
              {bm.title}
            </a>
          ))}
        </div>
      </div>

      <div className="stats-section">
        <h3>🏷️ 标签分布</h3>
        <div className="tag-stats">
          {Object.entries(stats.tagStats)
            .filter(([, count]) => count > 0)
            .sort((a, b) => b[1] - a[1])
            .map(([tag, count]) => (
              <div key={tag} className="tag-stat-item">
                <span className="tag-name">{tag}</span>
                <div className="tag-bar">
                  <div 
                    className="tag-bar-fill"
                    style={{ width: `${(count / stats.total) * 100}%` }}
                  />
                </div>
                <span className="tag-count">{count}</span>
              </div>
            ))
          }
        </div>
      </div>
    </div>
  );
}