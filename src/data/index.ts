import { TarotCard } from '../types/tarot';
import { majorArcana } from './majorArcana';
import { minorArcana } from './minorArcana';

export const allCards: TarotCard[] = [...majorArcana, ...minorArcana];

export const cardById = Object.fromEntries(allCards.map((c) => [c.id, c]));

export { majorArcana, minorArcana };
