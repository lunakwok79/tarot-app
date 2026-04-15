// 每日靈訊 — 根據日期種子隨機選取，同一天顯示相同訊息

export interface DailyOracleMessage {
  message: string;
  affirmation: string;
  element: '火' | '水' | '風' | '土' | '以太';
  color: string;
}

export const dailyOracleMessages: DailyOracleMessage[] = [
  { message: '今日星辰排列為你開啟了一扇隱藏之門，留意那些看似偶然的相遇。', affirmation: '我對宇宙的指引保持開放。', element: '以太', color: '#A78BFA' },
  { message: '月亮正進入你的內心領域，是時候聆聽那些被你忽略已久的心聲。', affirmation: '我的直覺是最可靠的羅盤。', element: '水', color: '#67E8F9' },
  { message: '一顆新的種子正在你的命運土壤中悄然萌芽，請以耐心澆灌它。', affirmation: '我的努力正在化為現實。', element: '土', color: '#A3E635' },
  { message: '今日的風帶來了遠方的消息，讓思緒自由翱翔，答案在飛翔中浮現。', affirmation: '我在流動中找到我的路。', element: '風', color: '#CBD5E1' },
  { message: '你內心的火焰比你想象中更強大，讓它照亮前行的道路。', affirmation: '我擁有改變現實的力量。', element: '火', color: '#F59E0B' },
  { message: '水晶球中映出你的倒影，那個更完整的自己正在等待你的召喚。', affirmation: '我接納自己的全部面向。', element: '以太', color: '#A78BFA' },
  { message: '今日適合清理舊有的能量，為新的祝福騰出空間。', affirmation: '我輕鬆地放下不再服務我的一切。', element: '土', color: '#A3E635' },
  { message: '命運之輪在靜默中轉動，你站在一個轉折點上，每個選擇都是禮物。', affirmation: '我信任生命的完美時機。', element: '火', color: '#F59E0B' },
  { message: '深夜的星光告訴你：你所失去的，宇宙將以更美的形式歸還。', affirmation: '失去是更大禮物的前奏。', element: '以太', color: '#A78BFA' },
  { message: '今日的水能映出最深的真相，讓情感如河流般自然流動。', affirmation: '我的感受是神聖的指引。', element: '水', color: '#67E8F9' },
  { message: '古老的盧恩符文在你的能量場中震動，力量一直都在你之內。', affirmation: '我連接著古老的智慧。', element: '土', color: '#A3E635' },
  { message: '今日有一個靈魂課題等待你學習，保持好奇而非抗拒。', affirmation: '每個挑戰都是成長的禮物。', element: '風', color: '#CBD5E1' },
  { message: '你的守護天使在你的右肩輕語，那個突然的靈感，就是他們的訊息。', affirmation: '我被看見、被守護、被愛。', element: '以太', color: '#A78BFA' },
  { message: '新月的能量正在放大你的意圖，今日播下的種子將在滿月時開花。', affirmation: '我的意圖具有創造的力量。', element: '水', color: '#67E8F9' },
  { message: '今日的能量流動如同魔法師的手勢——優雅、精準、充滿可能性。', affirmation: '我是自己命運的創造者。', element: '火', color: '#F59E0B' },
  { message: '在寂靜中，你將聽見靈魂的低語，那比任何外部聲音都更真實。', affirmation: '我在靜默中找到答案。', element: '以太', color: '#A78BFA' },
  { message: '地球的能量今日特別強盛，讓雙腳接觸大地，感受那古老的支撐。', affirmation: '我植根於大地，充滿安全感。', element: '土', color: '#A3E635' },
  { message: '一個週期即將結束，不必悲傷——每個結局都是更美故事的序章。', affirmation: '我優雅地歡迎新的篇章。', element: '風', color: '#CBD5E1' },
  { message: '今日水星帶來溝通的禮物，說出那些一直藏在心底的話語。', affirmation: '我的真實表達受到歡迎。', element: '風', color: '#CBD5E1' },
  { message: '你的靈魂在此生帶著特別的使命，今日是你更靠近它一步的好日子。', affirmation: '我的存在本身就是一種禮物。', element: '以太', color: '#A78BFA' },
  { message: '火星的激情點燃你的創造力，讓那個被壓抑的夢想今日獲得一點呼吸。', affirmation: '我的熱情值得被表達。', element: '火', color: '#F59E0B' },
  { message: '今日的能量特別適合冥想，閉上眼睛，你將在內在宇宙中旅行。', affirmation: '我的內在世界豐盛無比。', element: '水', color: '#67E8F9' },
  { message: '宇宙正在重新排列你生命中的拼圖，混亂只是美麗的前一步。', affirmation: '我信任混亂背後的秩序。', element: '以太', color: '#A78BFA' },
  { message: '今日有人需要你的光，你的存在就是給予——不需要做任何特別的事。', affirmation: '我的光芒能照亮他人。', element: '火', color: '#F59E0B' },
  { message: '逆境中的玫瑰最為芬芳，你正在成為那朵最美的花。', affirmation: '我在挑戰中綻放。', element: '土', color: '#A3E635' },
  { message: '今日木星帶來擴展的能量，讓你的思維突破慣常的邊界。', affirmation: '我的可能性無邊無際。', element: '風', color: '#CBD5E1' },
  { message: '靈魂知道它的道路，有時心智需要安靜下來，讓靈魂帶路。', affirmation: '我信任更高智慧的引導。', element: '以太', color: '#A78BFA' },
  { message: '你過去的每一步都是完美的，即使它看起來不像——宇宙的設計從不出錯。', affirmation: '我接納我旅程的每一部分。', element: '土', color: '#A3E635' },
  { message: '今日金星帶來美麗的禮物，停下來感受生活中那些微小的奇蹟。', affirmation: '我被美麗所圍繞。', element: '水', color: '#67E8F9' },
  { message: '魔法不在別處，它藏在你每一次充滿愛意的呼吸之中。', affirmation: '我的生命充滿魔法。', element: '以太', color: '#A78BFA' },
];

export function getTodaysOracle(): DailyOracleMessage {
  const today = new Date();
  const dayOfYear = Math.floor(
    (today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 86400000
  );
  const index = dayOfYear % dailyOracleMessages.length;
  return dailyOracleMessages[index];
}

export function getMoonPhase(): { phase: string; emoji: string; description: string } {
  // Approximate moon phase based on date (29.53 day cycle)
  const epoch = new Date('2000-01-06').getTime(); // known new moon
  const now = Date.now();
  const daysSince = (now - epoch) / 86400000;
  const phase = ((daysSince % 29.53) / 29.53) * 8;
  const phaseIndex = Math.floor(phase) % 8;

  const phases = [
    { phase: '新月', emoji: '🌑', description: '播種意圖的時刻' },
    { phase: '眉月', emoji: '🌒', description: '行動的起點' },
    { phase: '上弦月', emoji: '🌓', description: '克服挑戰' },
    { phase: '盈凸月', emoji: '🌔', description: '精煉與調整' },
    { phase: '滿月', emoji: '🌕', description: '豐盛與顯化的高峰' },
    { phase: '虧凸月', emoji: '🌖', description: '感恩與分享' },
    { phase: '下弦月', emoji: '🌗', description: '放下與釋放' },
    { phase: '殘月', emoji: '🌘', description: '靜思與準備' },
  ];

  return phases[phaseIndex];
}
