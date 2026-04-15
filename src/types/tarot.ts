export type Suit = 'wands' | 'cups' | 'swords' | 'pentacles';
export type Arcana = 'major' | 'minor';
export type SpreadType = 'single' | 'three' | 'celtic' | 'yesno';

export interface TarotCard {
  id: string;
  nameZh: string;
  nameEn: string;
  number: number;
  arcana: Arcana;
  suit?: Suit;
  symbolUnicode: string;
  keywordsZh: string[];
  keywordsReversedZh: string[];
  element?: '火' | '水' | '風' | '土' | '以太';
  gradientKey: string;
}

export interface DrawnCard {
  card: TarotCard;
  isReversed: boolean;
  positionIndex: number;
  positionNameZh: string;
  positionDescriptionZh: string;
  flipped: boolean;
}

export interface SpreadPosition {
  index: number;
  nameZh: string;
  descriptionZh: string;
  layoutHint: { row: number; col: number };
}

export interface SpreadConfig {
  type: SpreadType;
  labelZh: string;
  descriptionZh: string;
  cardCount: number;
  icon: string;
  positions: SpreadPosition[];
}
