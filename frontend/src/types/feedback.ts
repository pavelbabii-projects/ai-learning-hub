export type CompletionStatus =
  | 'completed'
  | 'partially_completed'
  | 'needs_revision';

export interface FeedbackItem {
  title: string;
  description: string;
}

export interface AiFeedback {
  summary: string;
  completionStatus: CompletionStatus;
  strengths: FeedbackItem[];
  improvementAreas: FeedbackItem[];
  recommendations: string[];
  nextStep: string;
}

export interface FeedbackResponse {
  lessonId: number;
  feedback: AiFeedback;
}

export interface SubmitAnswerRequest {
  lessonId: number;
  answer: string;
}
