import type { AiFeedback } from './feedback';

export interface LearningHistoryItem {
  id: string;
  lessonId: number;
  lessonTitle: string;
  answer: string;
  feedback: AiFeedback;
  createdAt: string;
}