import { SpreadConfig, SpreadType } from '../types/tarot';

export const spreadConfigs: Record<SpreadType, SpreadConfig> = {
  single: {
    type: 'single',
    labelZh: '每日一牌',
    descriptionZh: '以一張牌獲得今日指引',
    cardCount: 1,
    icon: '✦',
    positions: [
      { index: 0, nameZh: '核心訊息', descriptionZh: '宇宙今日最想告訴你的話', layoutHint: { row: 0, col: 0 } },
    ],
  },
  three: {
    type: 'three',
    labelZh: '時間之流',
    descriptionZh: '探索過去、現在與未來',
    cardCount: 3,
    icon: '⟁',
    positions: [
      { index: 0, nameZh: '過去', descriptionZh: '影響當前的過往能量', layoutHint: { row: 0, col: 0 } },
      { index: 1, nameZh: '現在', descriptionZh: '此刻圍繞你的核心能量', layoutHint: { row: 0, col: 1 } },
      { index: 2, nameZh: '未來', descriptionZh: '若維持現狀的可能走向', layoutHint: { row: 0, col: 2 } },
    ],
  },
  celtic: {
    type: 'celtic',
    labelZh: '凱爾特十字',
    descriptionZh: '十張牌深度探索你的處境',
    cardCount: 10,
    icon: '✙',
    positions: [
      { index: 0, nameZh: '現況', descriptionZh: '當前核心處境', layoutHint: { row: 1, col: 1 } },
      { index: 1, nameZh: '挑戰', descriptionZh: '交叉的挑戰或助力', layoutHint: { row: 1, col: 1 } },
      { index: 2, nameZh: '根基', descriptionZh: '潛意識的根源', layoutHint: { row: 2, col: 1 } },
      { index: 3, nameZh: '過去', descriptionZh: '正在消退的過去影響', layoutHint: { row: 1, col: 0 } },
      { index: 4, nameZh: '目標', descriptionZh: '有意識的目標', layoutHint: { row: 0, col: 1 } },
      { index: 5, nameZh: '近未來', descriptionZh: '即將到來的影響', layoutHint: { row: 1, col: 2 } },
      { index: 6, nameZh: '自我', descriptionZh: '你對自身的看法', layoutHint: { row: 3, col: 3 } },
      { index: 7, nameZh: '外部', descriptionZh: '外在環境與他人', layoutHint: { row: 2, col: 3 } },
      { index: 8, nameZh: '希望/恐懼', descriptionZh: '內心的希望與恐懼', layoutHint: { row: 1, col: 3 } },
      { index: 9, nameZh: '結果', descriptionZh: '事件的最終走向', layoutHint: { row: 0, col: 3 } },
    ],
  },
  yesno: {
    type: 'yesno',
    labelZh: '是否神諭',
    descriptionZh: '獲得宇宙的直接回應',
    cardCount: 1,
    icon: '◉',
    positions: [
      { index: 0, nameZh: '神諭之答', descriptionZh: '宇宙給你的直接回應', layoutHint: { row: 0, col: 0 } },
    ],
  },
};
