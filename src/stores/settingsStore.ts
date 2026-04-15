import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface SettingsState {
  hasApiKey: boolean;
  reversedCardsEnabled: boolean;
  hapticFeedbackEnabled: boolean;
  showDailyOracle: boolean;
  setHasApiKey: (val: boolean) => void;
  setReversedCardsEnabled: (val: boolean) => void;
  setHapticFeedbackEnabled: (val: boolean) => void;
  setShowDailyOracle: (val: boolean) => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      hasApiKey: false,
      reversedCardsEnabled: true,
      hapticFeedbackEnabled: true,
      showDailyOracle: true,
      setHasApiKey: (val) => set({ hasApiKey: val }),
      setReversedCardsEnabled: (val) => set({ reversedCardsEnabled: val }),
      setHapticFeedbackEnabled: (val) => set({ hapticFeedbackEnabled: val }),
      setShowDailyOracle: (val) => set({ showDailyOracle: val }),
    }),
    {
      name: 'tarot-settings',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
