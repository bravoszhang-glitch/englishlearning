// LocalStorage helpers for persistence

export interface TrainingRecord {
  date: string;
  module: string;
  score: number;
  total: number;
  duration: number; // seconds
}

export interface SpacedItem {
  id: string;
  front: string;
  back: string;
  level: number; // 0-5, SM-2 style
  nextReview: number; // timestamp
  lastReview: number;
  easeFactor: number;
  interval: number; // days
}

const RECORDS_KEY = 'kid_english_records';
const SPACED_KEY = 'kid_english_spaced';
const USER_QA_KEY = 'kid_english_user_qa';
const ACTIVE_FILTER_KEY = 'kid_english_active_filter';

// 用户自添加的 Q&A 条目
export interface UserQA {
  id: string;
  domain: string;          // 'animals' | 'food' | 'colors' | 'family'
  difficulty: 1 | 2 | 3;
  question: string;
  answer: string;
  createdAt: number;
}

export function getUserQAs(): UserQA[] {
  const raw = localStorage.getItem(USER_QA_KEY);
  return raw ? JSON.parse(raw) : [];
}

export function addUserQA(qa: Omit<UserQA, 'id' | 'createdAt'>): UserQA {
  const list = getUserQAs();
  const item: UserQA = {
    ...qa,
    id: `uqa-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    createdAt: Date.now(),
  };
  list.push(item);
  localStorage.setItem(USER_QA_KEY, JSON.stringify(list));
  return item;
}

export function deleteUserQA(id: string) {
  const list = getUserQAs().filter((q) => q.id !== id);
  localStorage.setItem(USER_QA_KEY, JSON.stringify(list));
}

// 全局筛选偏好（题库 / 训练模块共享）
export interface ActiveFilter {
  domain: string;             // 'all' | 'animals' | 'food' | 'colors' | 'family'
  difficulty: 1 | 2 | 3 | 'all';
}

export function getActiveFilter(): ActiveFilter {
  const raw = localStorage.getItem(ACTIVE_FILTER_KEY);
  return raw ? JSON.parse(raw) : { domain: 'all', difficulty: 'all' };
}

export function saveActiveFilter(f: ActiveFilter) {
  localStorage.setItem(ACTIVE_FILTER_KEY, JSON.stringify(f));
}

export function getRecords(): TrainingRecord[] {
  const raw = localStorage.getItem(RECORDS_KEY);
  return raw ? JSON.parse(raw) : [];
}

export function addRecord(record: TrainingRecord) {
  const records = getRecords();
  records.push(record);
  localStorage.setItem(RECORDS_KEY, JSON.stringify(records));
}

export function getSpacedItems(): SpacedItem[] {
  const raw = localStorage.getItem(SPACED_KEY);
  return raw ? JSON.parse(raw) : [];
}

export function saveSpacedItems(items: SpacedItem[]) {
  localStorage.setItem(SPACED_KEY, JSON.stringify(items));
}

export function getTodayStr(): string {
  return new Date().toISOString().slice(0, 10);
}

// SM-2 algorithm
export function calculateNextReview(
  item: SpacedItem,
  quality: number // 0-5
): SpacedItem {
  const newItem = { ...item };
  newItem.lastReview = Date.now();

  if (quality < 3) {
    // Failed: reset
    newItem.level = 0;
    newItem.interval = 1;
  } else {
    if (newItem.level === 0) {
      newItem.interval = 1;
    } else if (newItem.level === 1) {
      newItem.interval = 6;
    } else {
      newItem.interval = Math.round(newItem.interval * newItem.easeFactor);
    }
    newItem.level++;
  }

  newItem.easeFactor = Math.max(
    1.3,
    newItem.easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02))
  );

  newItem.nextReview = Date.now() + newItem.interval * 24 * 60 * 60 * 1000;
  return newItem;
}
