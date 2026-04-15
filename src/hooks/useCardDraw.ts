import { useReadingStore } from '../stores/readingStore';
import { useSettingsStore } from '../stores/settingsStore';
import { drawCards } from '../services/cardDrawer';
import { SpreadType } from '../types/tarot';

export function useCardDraw() {
  const initReading = useReadingStore((s) => s.initReading);
  const setDrawnCards = useReadingStore((s) => s.setDrawnCards);
  const reversedCardsEnabled = useSettingsStore((s) => s.reversedCardsEnabled);

  const startDraw = (spreadType: SpreadType, question: string): string => {
    const id = initReading(spreadType, question);
    const cards = drawCards(spreadType, reversedCardsEnabled);
    setDrawnCards(cards);
    return id;
  };

  return { startDraw };
}
