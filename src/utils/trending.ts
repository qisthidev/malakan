export interface TrendingRecord {
  slug: string;
  title: string;
  count: number;
  lastViewed: number;
}

export interface SearchQueryRecord {
  term: string;
  count: number;
  lastSearched: number;
}

const STORAGE_KEY = "kelas_pakar_trending_v1";
const SEARCH_KEY = "kelas_pakar_search_terms_v1";

export function incrementTrending(slug: string, title: string) {
  if (typeof window === "undefined") return;
  const now = Date.now();
  const raw = window.localStorage.getItem(STORAGE_KEY);
  const data: TrendingRecord[] = raw ? JSON.parse(raw) : [];
  const idx = data.findIndex(r => r.slug === slug);
  if (idx >= 0) {
    data[idx].count += 1;
    data[idx].lastViewed = now;
  } else {
    data.push({ slug, title, count: 1, lastViewed: now });
  }
  data.sort((a, b) => b.count - a.count || b.lastViewed - a.lastViewed);
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data.slice(0, 50)));
}

export function getTrending(limit = 10): TrendingRecord[] {
  if (typeof window === "undefined") return [];
  const raw = window.localStorage.getItem(STORAGE_KEY);
  const data: TrendingRecord[] = raw ? JSON.parse(raw) : [];
  return data.slice(0, limit);
}

export function recordSearchQuery(term: string) {
  if (typeof window === "undefined") return;
  const now = Date.now();
  const raw = window.localStorage.getItem(SEARCH_KEY);
  const data: SearchQueryRecord[] = raw ? JSON.parse(raw) : [];
  const normalized = term.trim().toLowerCase();
  if (!normalized) return;
  const idx = data.findIndex(r => r.term === normalized);
  if (idx >= 0) {
    data[idx].count += 1;
    data[idx].lastSearched = now;
  } else {
    data.push({ term: normalized, count: 1, lastSearched: now });
  }
  data.sort((a, b) => b.count - a.count || b.lastSearched - a.lastSearched);
  window.localStorage.setItem(SEARCH_KEY, JSON.stringify(data.slice(0, 100)));
}

export function getTopSearchQueries(limit = 10): SearchQueryRecord[] {
  if (typeof window === "undefined") return [];
  const raw = window.localStorage.getItem(SEARCH_KEY);
  const data: SearchQueryRecord[] = raw ? JSON.parse(raw) : [];
  return data.slice(0, limit);
}