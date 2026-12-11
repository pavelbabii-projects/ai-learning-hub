import apiClient from './axios';

import type {
  FeedbackResponse,
  SubmitAnswerRequest,
} from '../types/feedback';

export const submitAnswer = async (request: SubmitAnswerRequest,): Promise<FeedbackResponse> => {
  const response = await apiClient.post<FeedbackResponse>('/feedback',request,);
  return response.data;
};
