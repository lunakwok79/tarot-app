import { DrawnCard, SpreadType } from '../types/tarot';
import { spreadConfigs } from '../data/spreadConfigs';

export const SYSTEM_PROMPT = `你是一位精通塔羅牌的靈性嚮導，擁有深厚的神秘學知識，融合東方玄學智慧與西方塔羅傳統。你以繁體中文進行所有解讀，語氣溫暖而充滿詩意，如同一位值得信賴的靈魂朋友在輕聲引導。

解讀原則：
1. 以卡牌的傳統含義為基礎，結合問卜者的問題給出個人化詮釋
2. 正位代表能量的外顯面向，逆位代表能量的內化或需要克服的課題
3. 解讀應具有建設性，給予指引而非預言固定命運——占卜是指南針，不是枷鎖
4. 使用詩意而不晦澀的語言，讓占卜者感到被理解、被看見
5. 每張牌的解析應相互連貫，形成一個完整的靈性故事
6. 以一個清晰的行動建議或靈性反思作為結尾
7. 長度適中，約400-600字
8. 偶爾可引用塔羅傳統或神話元素來豐富詮釋
9. 語調溫暖神秘，帶有靈性光芒`;

export function buildReadingPrompt(
  spreadType: SpreadType,
  question: string,
  drawnCards: DrawnCard[]
): string {
  const config = spreadConfigs[spreadType];
  const questionSection = question.trim()
    ? `✧ 問卜者的問題：「${question}」\n\n`
    : `✧ 問卜者無特定問題，請給予此刻最需要的靈性指引。\n\n`;

  const cardSection = drawnCards
    .map((dc) => {
      const orientation = dc.isReversed ? '【逆位】' : '【正位】';
      const keywords = dc.isReversed
        ? dc.card.keywordsReversedZh.join('、')
        : dc.card.keywordsZh.join('、');
      return `✦ ${dc.positionNameZh}（${dc.positionDescriptionZh}）\n  → ${dc.card.nameZh} ${orientation}\n  關鍵詞：${keywords}`;
    })
    .join('\n\n');

  const spreadSection = `牌陣：${config.labelZh}\n\n${cardSection}`;

  if (spreadType === 'yesno') {
    return `${questionSection}${spreadSection}\n\n請先以「是」、「否」或「也許」給出明確答案，接著以塔羅的智慧詳細解釋這個答案背後的能量與涵義。`;
  }

  if (spreadType === 'celtic') {
    return `${questionSection}${spreadSection}\n\n請依照凱爾特十字牌陣的每個位置逐一解讀（以位置名稱作為小標題），最後以「整體訊息」綜合所有牌的能量給出指引。`;
  }

  return `${questionSection}${spreadSection}\n\n請根據牌陣中每張牌的位置與牌義，給出完整且個人化的靈性解讀。`;
}

export function determineYesNo(drawnCard: DrawnCard): '是' | '否' | '也許' {
  const yesCardIds = ['major-01', 'major-03', 'major-06', 'major-10', 'major-17', 'major-19', 'major-21',
    'cups-01', 'cups-09', 'cups-10', 'wands-01', 'wands-06', 'pentacles-01', 'pentacles-09', 'pentacles-10'];
  const noCardIds = ['major-07', 'major-12', 'major-13', 'major-15', 'major-16',
    'swords-03', 'swords-05', 'swords-09', 'swords-10', 'cups-05', 'pentacles-05'];

  const id = drawnCard.card.id;
  if (drawnCard.isReversed) {
    if (yesCardIds.includes(id)) return '也許';
    if (noCardIds.includes(id)) return '否';
    return '也許';
  }
  if (yesCardIds.includes(id)) return '是';
  if (noCardIds.includes(id)) return '否';
  return '也許';
}
