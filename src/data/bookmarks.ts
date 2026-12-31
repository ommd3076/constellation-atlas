import type { SavedBookmark } from "../types/astro";

const KEY = "constellation_atlas_bookmarks_v1";

export function loadBookmarks(): SavedBookmark[] {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveBookmarks(items: SavedBookmark[]): void {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(items.slice(0, 60)));
  } catch {
    // ignore storage quota errors
  }
}

export function toggleBookmark(
  items: SavedBookmark[],
  entry: Omit<SavedBookmark, "savedAt">
): SavedBookmark[] {
  const exists = items.some((b) => b.kind === entry.kind && b.id === entry.id);
  if (exists) {
    return items.filter((b) => !(b.kind === entry.kind && b.id === entry.id));
  }
  return [{ ...entry, savedAt: new Date().toISOString() }, ...items];
}
