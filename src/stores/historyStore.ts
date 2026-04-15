import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ReadingHistoryEntry } from '../types/reading';

interface HistoryState {
  entries: ReadingHistoryEntry[];
  addEntry: (entry: ReadingHistoryEntry) => void;
  removeEntry: (id: string) => void;
  clearHistory: () => void;
}

export const useHistoryStore = create<HistoryState>()(
  persist(
    (set) => ({
      entries: [],
      addEntry: (entry) =>
        set((s) => ({ entries: [entry, ...s.entries].slice(0, 100) })),
      removeEntry: (id) =>
        set((s) => ({ entries: s.entries.filter((e) => e.id !== id) })),
      clearHistory: () => set({ entries: [] }),
    }),
    {
      name: 'tarot-history',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
