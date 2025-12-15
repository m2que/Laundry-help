export enum Tab {
  WIZARD = 'wizard',
  DRAWER = 'drawer',
  RULES = 'rules',
  ASSISTANT = 'assistant'
}

export enum DetergentType {
  CORAL = 'Coral',
  PERSIL = 'Persil'
}

export interface WashResult {
  temp: string;
  detergent: DetergentType;
  softener: boolean;
  notes: string[];
  program: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}