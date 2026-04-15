import { allCards } from '../data';
import { DrawnCard, SpreadType } from '../types/tarot';
import { spreadConfigs } from '../data/spreadConfigs';

function fisherYates<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function drawCards(spreadType: SpreadType, reversedEnabled: boolean): DrawnCard[] {
  const config = spreadConfigs[spreadType];
  const shuffled = fisherYates(allCards);
  const drawn = shuffled.slice(0, config.cardCount);

  return drawn.map((card, i) => ({
    card,
    isReversed: reversedEnabled ? Math.random() < 0.33 : false,
    positionIndex: i,
    positionNameZh: config.positions[i].nameZh,
    positionDescriptionZh: config.positions[i].descriptionZh,
    flipped: false,
  }));
}
