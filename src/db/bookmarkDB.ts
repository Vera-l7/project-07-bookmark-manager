import { openDB } from 'idb';
import type { DBSchema, IDBPDatabase } from 'idb';
import type { Bookmark, Tag } from '../types';
import { DEFAULT_TAGS } from '../types';

interface BookmarkDB extends DBSchema {
  bookmarks: {
    key: string;
    value: Bookmark;
    indexes: {
      'by-created': number;
      'by-visit': number;
    };
  };
  tags: {
    key: string;
    value: Tag;
  };
}

const DB_NAME = 'bookmark-manager-db';
const DB_VERSION = 1;

let dbPromise: Promise<IDBPDatabase<BookmarkDB>> | null = null;

export async function getDB(): Promise<IDBPDatabase<BookmarkDB>> {
  if (!dbPromise) {
    dbPromise = openDB<BookmarkDB>(DB_NAME, DB_VERSION, {
      upgrade(db: IDBPDatabase<BookmarkDB>) {
        const bookmarkStore = db.createObjectStore('bookmarks', { keyPath: 'id' });
        bookmarkStore.createIndex('by-created', 'createdAt');
        bookmarkStore.createIndex('by-visit', 'visitCount');
        
        db.createObjectStore('tags', { keyPath: 'id' });
      },
    });
  }
  return dbPromise;
}

export async function initDefaultTags(): Promise<void> {
  const db = await getDB();
  const existing = await db.getAll('tags');
  if (existing.length === 0) {
    for (const tag of DEFAULT_TAGS) {
      await db.put('tags', tag);
    }
  }
}

// ========== 书签操作 ==========

export async function addBookmark(bookmark: Bookmark): Promise<void> {
  const db = await getDB();
  await db.put('bookmarks', bookmark);
}

export async function getAllBookmarks(): Promise<Bookmark[]> {
  const db = await getDB();
  return db.getAll('bookmarks');
}

export async function updateBookmark(bookmark: Bookmark): Promise<void> {
  const db = await getDB();
  bookmark.updatedAt = Date.now();
  await db.put('bookmarks', bookmark);
}

export async function deleteBookmark(id: string): Promise<void> {
  const db = await getDB();
  await db.delete('bookmarks', id);
}

export async function incrementVisit(id: string): Promise<void> {
  const db = await getDB();
  const bookmark = await db.get('bookmarks', id);
  if (bookmark) {
    bookmark.visitCount += 1;
    bookmark.updatedAt = Date.now();
    await db.put('bookmarks', bookmark);
  }
}

export async function searchBookmarks(query: string): Promise<Bookmark[]> {
  const bookmarks = await getAllBookmarks();
  const lowerQuery = query.toLowerCase();
  return bookmarks.filter(b => 
    b.title.toLowerCase().includes(lowerQuery) ||
    b.url.toLowerCase().includes(lowerQuery) ||
    b.description?.toLowerCase().includes(lowerQuery) ||
    b.tags.some(t => t.toLowerCase().includes(lowerQuery))
  );
}

export async function getBookmarksByTag(tag: string): Promise<Bookmark[]> {
  const bookmarks = await getAllBookmarks();
  return bookmarks.filter(b => b.tags.includes(tag));
}

// ========== 标签操作 ==========

export async function getAllTags(): Promise<Tag[]> {
  const db = await getDB();
  return db.getAll('tags');
}

export async function addTag(tag: Tag): Promise<void> {
  const db = await getDB();
  await db.put('tags', tag);
}

export async function deleteTag(id: string): Promise<void> {
  const db = await getDB();
  await db.delete('tags', id);
}

// ========== 统计 ==========

export async function getStats(): Promise<{
  total: number;
  mostVisited: Bookmark[];
  recent: Bookmark[];
  tagStats: Record<string, number>;
}> {
  const bookmarks = await getAllBookmarks();
  const tags = await getAllTags();
  
  // 访问次数最多的
  const mostVisited = bookmarks
    .sort((a, b) => b.visitCount - a.visitCount)
    .slice(0, 10);
  
  // 最近添加的
  const recent = bookmarks
    .sort((a, b) => b.createdAt - a.createdAt)
    .slice(0, 10);
  
  // 标签统计
  const tagStats: Record<string, number> = {};
  for (const tag of tags) {
    tagStats[tag.name] = bookmarks.filter(b => b.tags.includes(tag.id)).length;
  }
  
  return { total: bookmarks.length, mostVisited, recent, tagStats };
}