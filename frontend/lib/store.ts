import { create } from 'zustand';

export interface Citation {
  paper_id: str;
  paper_title: str;
  chunk_id?: str;
  page_number?: number;
  snippet: str;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  mode: string;
  content: string;
  citations?: Citation[];
  timestamp: string;
}

interface AppState {
  activeProjectId: string;
  activeProjectTitle: string;
  activeDomain: string;
  setActiveProject: (id: string, title: string, domain: string) => void;

  // AI Mentor Panel state
  isMentorOpen: boolean;
  mentorMode: string; // ask, teach, summarize, compare, gap, roadmap, lit_review, explain
  messages: ChatMessage[];
  toggleMentor: () => void;
  setMentorMode: (mode: string) => void;
  addMessage: (msg: ChatMessage) => void;
  clearMessages: () => void;

  // Citation Evidence Modal state
  activeCitation: Citation | null;
  setActiveCitation: (citation: Citation | null) => void;
}

export const useAppStore = create<AppState>((set) => ({
  activeProjectId: 'demo-proj-1',
  activeProjectTitle: 'Deep Learning & Attention Strategies',
  activeDomain: 'Smart Education & AI Systems',
  setActiveProject: (id, title, domain) => set({ activeProjectId: id, activeProjectTitle: title, activeDomain: domain }),

  isMentorOpen: true,
  mentorMode: 'ask',
  messages: [
    {
      id: 'welcome-1',
      role: 'assistant',
      mode: 'ask',
      content: 'Welcome to ResearchPilot! I am your docked AI Mentor. Select any mode tab above or ask a question about your ingested papers.',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      citations: [
        {
          paper_id: 'p-demo-1',
          paper_title: 'Attention Mechanisms in Vision & NLP (2024)',
          page_number: 3,
          snippet: 'Multi-head spatial attention allows representation learning across heterogeneous domains without performance degradation.'
        }
      ]
    }
  ],
  toggleMentor: () => set((state) => ({ isMentorOpen: !state.isMentorOpen })),
  setMentorMode: (mode) => set({ mentorMode: mode }),
  addMessage: (msg) => set((state) => ({ messages: [...state.messages, msg] })),
  clearMessages: () => set({ messages: [] }),

  activeCitation: null,
  setActiveCitation: (citation) => set({ activeCitation: citation })
}));
