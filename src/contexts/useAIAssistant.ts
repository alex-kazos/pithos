import { createContext, useContext } from 'react';

export interface Message {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export interface ChatSession {
  id: string;
  title: string;
  /** User/assistant turns only - the system prompt is rebuilt per store on load rather than stored. */
  messages: Message[];
  updatedAt: string;
}

export interface AIAssistantContextType {
  messages: Message[];
  isLoading: boolean;
  error: string | null;
  sendMessage: (content: string) => Promise<void>;
  startNewChat: () => void;
  /** Past conversations for the current store, most recently used first. */
  sessions: ChatSession[];
  activeSessionId: string;
  selectSession: (id: string) => void;
  deleteSession: (id: string) => void;
  isOpen: boolean;
  openAssistant: () => void;
  closeAssistant: () => void;
  toggleAssistant: () => void;
}

export const AIAssistantContext = createContext<AIAssistantContextType | undefined>(undefined);

export const useAIAssistant = () => {
  const context = useContext(AIAssistantContext);
  if (context === undefined) {
    throw new Error('useAIAssistant must be used within an AIAssistantProvider');
  }
  return context;
};
