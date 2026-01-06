
export enum AIModel {
  CHATGPT = 'CHATGPT',
  CLAUDE = 'CLAUDE',
  GEMINI = 'GEMINI',
  GROK = 'GROK',
  ALL = 'ALL',
  AUTO = 'AUTO'
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  model: AIModel;
  timestamp: number;
  isSynthesized?: boolean;
  comparisonResults?: Record<string, ComparisonResponse>;
  queryAnalysis?: QueryAnalysis;
}

export interface ComparisonResponse {
  model: AIModel;
  text: string;
  metrics: {
    accuracy: number;
    depth: number;
    creativity: number;
    clarity: number;
  };
  strengths: string[];
}

export interface QueryAnalysis {
  category: 'coding' | 'creative' | 'logical' | 'general';
  recommendedModel: AIModel;
  reason: string;
}

export interface ChatSession {
  id: string;
  title: string;
  messages: Message[];
  activeModel: AIModel;
  createdAt: number;
}
