export type ActionType = 'ask' | 'reason';

/** Normalised response shape returned by frogApi.ts */
export interface FrogResponse {
  primaryText: string;
  reasoning?: string;
  scripture?: string;
  reference?: string;
  prayer?: string;
  sources?: string[];
  nextStepTitle?: string;
  nextStepContent?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  actionType?: ActionType;
  reasoning?: string;
  scripture?: string;
  reference?: string;
  prayer?: string;
  sources?: string[];

  nextStepTitle?: string;
  nextStepContent?: string;

  timestamp: Date;
  isLoading?: boolean;
  loadingAction?: ActionType;
  isError?: boolean;
}
