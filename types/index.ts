export type Message = {
  id: string;
  text: string;
  sender: 'user' | 'assistant' | 'system';
  timestamp: number;
};

export type ConversationHistoryItem = {
  role: 'user' | 'assistant';
  content: string;
};

export type AddisAIResponse = {
  response_text: string;
  finish_reason?: string; // Optional field for finish reason
  modelVersion?: string; // Optional field for model version
  usage_metadata?: {
    candidates_token_count: number;
    prompt_token_count: number;
    total_token_count: number;
  }; // Optional metadata for usage
  error?: {
    message: string;
  };
};