import apiClient from './axios';
import type { Lesson } from '../types/lesson';

export const getLesson = async (id: number): Promise<Lesson> => {
  const response = await apiClient.get<Lesson>(`/lessons/${id}`);

  return response.data;
};