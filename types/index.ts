export interface ModelAnswers {
  gpt4o: string;
  kimi: string;
  gemini: string;
}

export interface QueryResponse {
  question: string;
  context: string;
  answers: ModelAnswers;
}

export interface ModelState {
  response: string | null;
  isLoading: boolean;
  error: string | null;
}

export type VoiceState = "idle" | "recording" | "processing";