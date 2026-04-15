// 靈性句子 — 在載入、等待AI解讀時隨機顯示

export interface SpiritualQuote {
  text: string;
  source?: string;
}

export const spiritualQuotes: SpiritualQuote[] = [
  { text: '你不是在尋找人生的意義，你本身就是意義的一部分。' },
  { text: '宇宙沒有錯誤，只有你尚未理解的課題。' },
  { text: '每一張牌都是一面鏡子，照見你內心深處的真相。' },
  { text: '占卜不是預言命運，而是喚醒你的內在智慧。' },
  { text: '在混沌之中，總有一顆北極星等待你發現。' },
  { text: '你的靈魂比你的頭腦更古老，也更智慧。', source: '古老神諭' },
  { text: '恐懼只是愛尚未照到的陰影。' },
  { text: '一切皆有其時，宇宙的鐘從不走慢。' },
  { text: '你所吸引的，正是你內心所振動的頻率。' },
  { text: '沉默是宇宙說話最清晰的語言。' },
  { text: '不必急著理解，有些答案需要用整個人生去感受。' },
  { text: '你已經擁有你所需要的一切，只是還未認出它。' },
  { text: '傷口是光進入你的地方。', source: '魯米' },
  { text: '宇宙總是在最完美的時機給予最完美的事物。' },
  { text: '你的直覺是神性在你內心的聲音，請學會聆聽。' },
  { text: '每一個結束，都是另一個開始的門檻。' },
  { text: '當你放下對結果的執著，奇蹟才有空間降臨。' },
  { text: '你的存在本身就是宇宙一個不可替代的奇蹟。' },
  { text: '最深的黑暗之後，總有最璀璨的黎明在等待。' },
  { text: '愛是唯一真實的魔法，其餘的只是工具。' },
  { text: '靈魂不受時間束縛，它知道什麼時候該來，什麼時候該離開。' },
  { text: '你越是信任宇宙，它越是慷慨地回應你。' },
  { text: '在每一片葉落之中，都藏著春天的承諾。' },
  { text: '蛻變從來都不舒適，但它總是值得的。' },
  { text: '你的眼淚是靈魂正在清洗的訊號，讓它流吧。' },
  { text: '靈感不是偶然的，它是宇宙通過你說話。' },
  { text: '你所迷路的地方，往往正是你最需要到達的地方。' },
  { text: '時間是最偉大的魔法師，它能將傷痛化為智慧。' },
  { text: '當門關上時，先感謝它把你保護在正確的路上。' },
  { text: '你內心那個最柔軟的部分，正是你力量最深的源泉。' },
];

export function getRandomQuote(): SpiritualQuote {
  return spiritualQuotes[Math.floor(Math.random() * spiritualQuotes.length)];
}

export function getLoadingQuotes(): SpiritualQuote[] {
  // Return 3 random quotes for rotation during loading
  const shuffled = [...spiritualQuotes].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 3);
}
