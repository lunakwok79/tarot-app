import { DrawnCard, SpreadType } from './tarot';

export type ReadingStatus = 'drawing' | 'revealing' | 'interpreting' | 'complete' | 'error';

export interface Reading {
  id: string;
  spreadType: SpreadType;
  question: string;
  drawnCards: DrawnCard[];
  interpretation: string;
  yesNoAnswer?: '是' | '否' | '也許';
  createdAt: number;
  status: ReadingStatus;
  tokensUsed?: number;
}

export interface ReadingHistoryEntry {
  id: string;
  spreadType: SpreadType;
  spreadLabelZh: string;
  question: string;
  cardNames: string[];
  interpretationPreview: string;
  createdAt: number;
  yesNoAnswer?: '是' | '否' | '也許';
}
