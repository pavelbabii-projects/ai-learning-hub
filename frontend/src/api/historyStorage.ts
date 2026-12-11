import type { LearningHistoryItem } from '../types/history';

const STORAGE_KEY = 'ai.learningHistory';
const MAX_HISTORY_ITEMS = 20;

export const getHistory = (): LearningHistoryItem[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);

    if (!stored) {
      return [];
    }

    return JSON.parse(stored) as LearningHistoryItem[];
  } catch (error) {
    console.error('Failed to read learning history:', error);
    return [];
  }
};

export const saveHistoryItem = (item: LearningHistoryItem,): LearningHistoryItem[] => {
  const history = getHistory();

  const updatedHistory = [
    item,
    ...history,
  ].slice(0, MAX_HISTORY_ITEMS);

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(updatedHistory),
  );

  return updatedHistory;
};

export const clearHistory = (): void => {
  localStorage.removeItem(STORAGE_KEY);
};