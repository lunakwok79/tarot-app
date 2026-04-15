import { create } from 'zustand';
import { Reading, ReadingStatus } from '../types/reading';
import { DrawnCard, SpreadType } from '../types/tarot';

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

interface ReadingState {
  currentReading: Reading | null;
  isStreaming: boolean;
  streamedText: string;
  initReading: (spreadType: SpreadType, question: string) => string;
  setDrawnCards: (cards: DrawnCard[]) => void;
  flipCard: (positionIndex: number) => void;
  setStatus: (status: ReadingStatus) => void;
  appendStreamChunk: (chunk: string) => void;
  finalizeReading: (interpretation: string, tokensUsed?: number) => void;
  setYesNoAnswer: (answer: '是' | '否' | '也許') => void;
  setError: (msg: string) => void;
  resetReading: () => void;
}

export const useReadingStore = create<ReadingState>()((set) => ({
  currentReading: null,
  isStreaming: false,
  streamedText: '',

  initReading: (spreadType, question) => {
    const id = generateId();
    set({
      currentReading: {
        id,
        spreadType,
        question,
        drawnCards: [],
        interpretation: '',
        createdAt: Date.now(),
        status: 'drawing',
      },
      streamedText: '',
      isStreaming: false,
    });
    return id;
  },

  setDrawnCards: (cards) =>
    set((s) => ({
      currentReading: s.currentReading ? { ...s.currentReading, drawnCards: cards } : null,
    })),

  flipCard: (positionIndex) =>
    set((s) => {
      if (!s.currentReading) return s;
      const drawnCards = s.currentReading.drawnCards.map((dc) =>
        dc.positionIndex === positionIndex ? { ...dc, flipped: true } : dc
      );
      return { currentReading: { ...s.currentReading, drawnCards } };
    }),

  setStatus: (status) =>
    set((s) => ({
      currentReading: s.currentReading ? { ...s.currentReading, status } : null,
    })),

  appendStreamChunk: (chunk) =>
    set((s) => ({ streamedText: s.streamedText + chunk, isStreaming: true })),

  finalizeReading: (interpretation, tokensUsed) =>
    set((s) => ({
      currentReading: s.currentReading
        ? { ...s.currentReading, interpretation, tokensUsed, status: 'complete' }
        : null,
      isStreaming: false,
    })),

  setYesNoAnswer: (answer) =>
    set((s) => ({
      currentReading: s.currentReading ? { ...s.currentReading, yesNoAnswer: answer } : null,
    })),

  setError: (msg) =>
    set((s) => ({
      currentReading: s.currentReading
        ? { ...s.currentReading, status: 'error', interpretation: msg }
        : null,
      isStreaming: false,
    })),

  resetReading: () => set({ currentReading: null, isStreaming: false, streamedText: '' }),
}));
