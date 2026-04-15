import { TarotCard } from '../types/tarot';

// ── WANDS (火) ──────────────────────────────────────────────────────────────
const wands: TarotCard[] = [
  { id: 'wands-01', nameZh: '權杖王牌', nameEn: 'Ace of Wands', number: 1, arcana: 'minor', suit: 'wands', symbolUnicode: '✦', element: '火', gradientKey: 'wands', keywordsZh: ['靈感', '新機遇', '創造力', '潛力', '熱情'], keywordsReversedZh: ['延遲', '缺乏動力', '創意阻塞'] },
  { id: 'wands-02', nameZh: '權杖二', nameEn: 'Two of Wands', number: 2, arcana: 'minor', suit: 'wands', symbolUnicode: '✦', element: '火', gradientKey: 'wands', keywordsZh: ['計劃', '遠見', '決策', '進展', '自信'], keywordsReversedZh: ['恐懼未知', '缺乏規劃', '安於現狀'] },
  { id: 'wands-03', nameZh: '權杖三', nameEn: 'Three of Wands', number: 3, arcana: 'minor', suit: 'wands', symbolUnicode: '✦', element: '火', gradientKey: 'wands', keywordsZh: ['擴展', '等待成果', '遠見', '旅行', '機遇'], keywordsReversedZh: ['延誤', '阻礙', '缺乏遠見'] },
  { id: 'wands-04', nameZh: '權杖四', nameEn: 'Four of Wands', number: 4, arcana: 'minor', suit: 'wands', symbolUnicode: '✦', element: '火', gradientKey: 'wands', keywordsZh: ['慶祝', '穩定', '家園', '成就', '里程碑'], keywordsReversedZh: ['家庭不和', '不穩定', '缺乏歸屬感'] },
  { id: 'wands-05', nameZh: '權杖五', nameEn: 'Five of Wands', number: 5, arcana: 'minor', suit: 'wands', symbolUnicode: '✦', element: '火', gradientKey: 'wands', keywordsZh: ['衝突', '競爭', '挑戰', '意見紛歧', '混亂'], keywordsReversedZh: ['迴避衝突', '內在矛盾', '協議'] },
  { id: 'wands-06', nameZh: '權杖六', nameEn: 'Six of Wands', number: 6, arcana: 'minor', suit: 'wands', symbolUnicode: '✦', element: '火', gradientKey: 'wands', keywordsZh: ['勝利', '認可', '進展', '自信', '成功'], keywordsReversedZh: ['失敗感', '缺乏認可', '自我懷疑'] },
  { id: 'wands-07', nameZh: '權杖七', nameEn: 'Seven of Wands', number: 7, arcana: 'minor', suit: 'wands', symbolUnicode: '✦', element: '火', gradientKey: 'wands', keywordsZh: ['捍衛', '挑戰', '堅持', '勇氣', '競爭'], keywordsReversedZh: ['放棄', '不知所措', '缺乏自信'] },
  { id: 'wands-08', nameZh: '權杖八', nameEn: 'Eight of Wands', number: 8, arcana: 'minor', suit: 'wands', symbolUnicode: '✦', element: '火', gradientKey: 'wands', keywordsZh: ['速度', '行動', '進展', '溝通', '旅行'], keywordsReversedZh: ['延誤', '挫折', '行動過快'] },
  { id: 'wands-09', nameZh: '權杖九', nameEn: 'Nine of Wands', number: 9, arcana: 'minor', suit: 'wands', symbolUnicode: '✦', element: '火', gradientKey: 'wands', keywordsZh: ['堅韌', '防衛', '接近終點', '疲憊', '準備好'], keywordsReversedZh: ['固執', '偏執', '精疲力竭'] },
  { id: 'wands-10', nameZh: '權杖十', nameEn: 'Ten of Wands', number: 10, arcana: 'minor', suit: 'wands', symbolUnicode: '✦', element: '火', gradientKey: 'wands', keywordsZh: ['負擔', '責任', '壓力', '辛苦', '完成'], keywordsReversedZh: ['放下重擔', '授權', '崩潰'] },
  { id: 'wands-page', nameZh: '權杖侍者', nameEn: 'Page of Wands', number: 11, arcana: 'minor', suit: 'wands', symbolUnicode: '✦', element: '火', gradientKey: 'wands', keywordsZh: ['熱忱', '探索', '好奇', '自由精神', '新訊息'], keywordsReversedZh: ['魯莽', '缺乏方向', '衝動'] },
  { id: 'wands-knight', nameZh: '權杖騎士', nameEn: 'Knight of Wands', number: 12, arcana: 'minor', suit: 'wands', symbolUnicode: '✦', element: '火', gradientKey: 'wands', keywordsZh: ['行動', '冒險', '衝勁', '魅力', '熱情'], keywordsReversedZh: ['衝動魯莽', '易怒', '散漫'] },
  { id: 'wands-queen', nameZh: '權杖女王', nameEn: 'Queen of Wands', number: 13, arcana: 'minor', suit: 'wands', symbolUnicode: '✦', element: '火', gradientKey: 'wands', keywordsZh: ['自信', '勇敢', '獨立', '充滿活力', '創造力'], keywordsReversedZh: ['自私', '善妒', '不安全感'] },
  { id: 'wands-king', nameZh: '權杖國王', nameEn: 'King of Wands', number: 14, arcana: 'minor', suit: 'wands', symbolUnicode: '✦', element: '火', gradientKey: 'wands', keywordsZh: ['遠見', '領袖', '企業家', '熱情', '魄力'], keywordsReversedZh: ['獨裁', '衝動', '高傲'] },
];

// ── CUPS (水) ──────────────────────────────────────────────────────────────
const cups: TarotCard[] = [
  { id: 'cups-01', nameZh: '聖杯王牌', nameEn: 'Ace of Cups', number: 1, arcana: 'minor', suit: 'cups', symbolUnicode: '⬡', element: '水', gradientKey: 'cups', keywordsZh: ['新愛情', '情感', '直覺', '靈性', '豐盛'], keywordsReversedZh: ['情感阻塞', '空虛', '壓抑'] },
  { id: 'cups-02', nameZh: '聖杯二', nameEn: 'Two of Cups', number: 2, arcana: 'minor', suit: 'cups', symbolUnicode: '⬡', element: '水', gradientKey: 'cups', keywordsZh: ['連結', '伴侶關係', '相互吸引', '和諧', '合作'], keywordsReversedZh: ['失衡關係', '誤解', '破裂'] },
  { id: 'cups-03', nameZh: '聖杯三', nameEn: 'Three of Cups', number: 3, arcana: 'minor', suit: 'cups', symbolUnicode: '⬡', element: '水', gradientKey: 'cups', keywordsZh: ['慶祝', '友誼', '社群', '快樂', '創意'], keywordsReversedZh: ['過度放縱', '八卦', '孤立'] },
  { id: 'cups-04', nameZh: '聖杯四', nameEn: 'Four of Cups', number: 4, arcana: 'minor', suit: 'cups', symbolUnicode: '⬡', element: '水', gradientKey: 'cups', keywordsZh: ['沉思', '冷漠', '內省', '重新評估', '不滿足'], keywordsReversedZh: ['新機遇', '走出自我', '接受幫助'] },
  { id: 'cups-05', nameZh: '聖杯五', nameEn: 'Five of Cups', number: 5, arcana: 'minor', suit: 'cups', symbolUnicode: '⬡', element: '水', gradientKey: 'cups', keywordsZh: ['失落', '悲傷', '遺憾', '後悔', '悼念'], keywordsReversedZh: ['接受失落', '走向前', '原諒'] },
  { id: 'cups-06', nameZh: '聖杯六', nameEn: 'Six of Cups', number: 6, arcana: 'minor', suit: 'cups', symbolUnicode: '⬡', element: '水', gradientKey: 'cups', keywordsZh: ['懷舊', '童年', '天真', '重逢', '給予'], keywordsReversedZh: ['活在過去', '不成熟', '天真過度'] },
  { id: 'cups-07', nameZh: '聖杯七', nameEn: 'Seven of Cups', number: 7, arcana: 'minor', suit: 'cups', symbolUnicode: '⬡', element: '水', gradientKey: 'cups', keywordsZh: ['幻想', '選擇', '夢想', '迷幻', '混亂'], keywordsReversedZh: ['清醒', '現實主義', '做出選擇'] },
  { id: 'cups-08', nameZh: '聖杯八', nameEn: 'Eight of Cups', number: 8, arcana: 'minor', suit: 'cups', symbolUnicode: '⬡', element: '水', gradientKey: 'cups', keywordsZh: ['離開', '轉型', '尋求更多', '放下', '旅程'], keywordsReversedZh: ['猶豫不決', '恐懼改變', '停滯'] },
  { id: 'cups-09', nameZh: '聖杯九', nameEn: 'Nine of Cups', number: 9, arcana: 'minor', suit: 'cups', symbolUnicode: '⬡', element: '水', gradientKey: 'cups', keywordsZh: ['願望成真', '滿足', '喜悅', '感恩', '富足'], keywordsReversedZh: ['物質主義', '貪婪', '不滿足'] },
  { id: 'cups-10', nameZh: '聖杯十', nameEn: 'Ten of Cups', number: 10, arcana: 'minor', suit: 'cups', symbolUnicode: '⬡', element: '水', gradientKey: 'cups', keywordsZh: ['幸福', '家庭和諧', '夢想成真', '情感圓滿', '和平'], keywordsReversedZh: ['家庭矛盾', '破碎理想', '失調'] },
  { id: 'cups-page', nameZh: '聖杯侍者', nameEn: 'Page of Cups', number: 11, arcana: 'minor', suit: 'cups', symbolUnicode: '⬡', element: '水', gradientKey: 'cups', keywordsZh: ['創意', '直覺', '好奇', '夢想家', '訊息'], keywordsReversedZh: ['情緒化', '逃避現實', '壞消息'] },
  { id: 'cups-knight', nameZh: '聖杯騎士', nameEn: 'Knight of Cups', number: 12, arcana: 'minor', suit: 'cups', symbolUnicode: '⬡', element: '水', gradientKey: 'cups', keywordsZh: ['浪漫', '魅力', '遵循心', '藝術', '理想主義'], keywordsReversedZh: ['情緒化', '善妒', '不切實際'] },
  { id: 'cups-queen', nameZh: '聖杯女王', nameEn: 'Queen of Cups', number: 13, arcana: 'minor', suit: 'cups', symbolUnicode: '⬡', element: '水', gradientKey: 'cups', keywordsZh: ['慈悲', '直覺', '感情豐富', '養育', '情感智慧'], keywordsReversedZh: ['情緒化', '依賴', '不安全感'] },
  { id: 'cups-king', nameZh: '聖杯國王', nameEn: 'King of Cups', number: 14, arcana: 'minor', suit: 'cups', symbolUnicode: '⬡', element: '水', gradientKey: 'cups', keywordsZh: ['情感成熟', '慈悲', '外交', '平衡', '智慧'], keywordsReversedZh: ['情緒操控', '不誠實', '不穩定'] },
];

// ── SWORDS (風) ─────────────────────────────────────────────────────────────
const swords: TarotCard[] = [
  { id: 'swords-01', nameZh: '寶劍王牌', nameEn: 'Ace of Swords', number: 1, arcana: 'minor', suit: 'swords', symbolUnicode: '△', element: '風', gradientKey: 'swords', keywordsZh: ['清晰', '突破', '真相', '新想法', '正義'], keywordsReversedZh: ['困惑', '殘酷', '混亂'] },
  { id: 'swords-02', nameZh: '寶劍二', nameEn: 'Two of Swords', number: 2, arcana: 'minor', suit: 'swords', symbolUnicode: '△', element: '風', gradientKey: 'swords', keywordsZh: ['僵局', '困難選擇', '迴避', '暫時和平', '猶豫'], keywordsReversedZh: ['揭露真相', '做出選擇', '缺乏資訊'] },
  { id: 'swords-03', nameZh: '寶劍三', nameEn: 'Three of Swords', number: 3, arcana: 'minor', suit: 'swords', symbolUnicode: '△', element: '風', gradientKey: 'swords', keywordsZh: ['心碎', '悲傷', '痛苦', '失落', '傷害'], keywordsReversedZh: ['走出悲傷', '原諒', '恢復'] },
  { id: 'swords-04', nameZh: '寶劍四', nameEn: 'Four of Swords', number: 4, arcana: 'minor', suit: 'swords', symbolUnicode: '△', element: '風', gradientKey: 'swords', keywordsZh: ['休養', '沉思', '冥想', '恢復', '靜思'], keywordsReversedZh: ['回到行動', '無法休息', '倦怠'] },
  { id: 'swords-05', nameZh: '寶劍五', nameEn: 'Five of Swords', number: 5, arcana: 'minor', suit: 'swords', symbolUnicode: '△', element: '風', gradientKey: 'swords', keywordsZh: ['衝突', '勝利有代價', '不光彩', '爭鬥', '失敗'], keywordsReversedZh: ['和解', '走向前', '後悔'] },
  { id: 'swords-06', nameZh: '寶劍六', nameEn: 'Six of Swords', number: 6, arcana: 'minor', suit: 'swords', symbolUnicode: '△', element: '風', gradientKey: 'swords', keywordsZh: ['過渡', '前進', '回復平靜', '旅行', '轉移'], keywordsReversedZh: ['無路可走', '拒絕移動', '延誤'] },
  { id: 'swords-07', nameZh: '寶劍七', nameEn: 'Seven of Swords', number: 7, arcana: 'minor', suit: 'swords', symbolUnicode: '△', element: '風', gradientKey: 'swords', keywordsZh: ['欺騙', '策略', '逃避', '秘密', '機靈'], keywordsReversedZh: ['良知覺醒', '揭露秘密', '退出策略'] },
  { id: 'swords-08', nameZh: '寶劍八', nameEn: 'Eight of Swords', number: 8, arcana: 'minor', suit: 'swords', symbolUnicode: '△', element: '風', gradientKey: 'swords', keywordsZh: ['自我限制', '困境', '束縛感', '受害者心態', '孤立'], keywordsReversedZh: ['解放', '重獲自由', '掌控'] },
  { id: 'swords-09', nameZh: '寶劍九', nameEn: 'Nine of Swords', number: 9, arcana: 'minor', suit: 'swords', symbolUnicode: '△', element: '風', gradientKey: 'swords', keywordsZh: ['焦慮', '噩夢', '絕望', '擔憂', '恐懼'], keywordsReversedZh: ['走出黑暗', '尋求幫助', '面對恐懼'] },
  { id: 'swords-10', nameZh: '寶劍十', nameEn: 'Ten of Swords', number: 10, arcana: 'minor', suit: 'swords', symbolUnicode: '△', element: '風', gradientKey: 'swords', keywordsZh: ['結束', '失敗', '危機', '觸底', '痛苦'], keywordsReversedZh: ['恢復', '無法接受', '抗拒結局'] },
  { id: 'swords-page', nameZh: '寶劍侍者', nameEn: 'Page of Swords', number: 11, arcana: 'minor', suit: 'swords', symbolUnicode: '△', element: '風', gradientKey: 'swords', keywordsZh: ['好奇', '尖銳', '機敏', '新想法', '警覺'], keywordsReversedZh: ['八卦', '衝動言語', '缺乏計劃'] },
  { id: 'swords-knight', nameZh: '寶劍騎士', nameEn: 'Knight of Swords', number: 12, arcana: 'minor', suit: 'swords', symbolUnicode: '△', element: '風', gradientKey: 'swords', keywordsZh: ['行動果斷', '雄心', '直接', '速度', '挑戰'], keywordsReversedZh: ['魯莽', '衝動', '粗魯'] },
  { id: 'swords-queen', nameZh: '寶劍女王', nameEn: 'Queen of Swords', number: 13, arcana: 'minor', suit: 'swords', symbolUnicode: '△', element: '風', gradientKey: 'swords', keywordsZh: ['獨立', '犀利', '公正', '直接', '分析'], keywordsReversedZh: ['苦澀', '冷漠', '殘酷'] },
  { id: 'swords-king', nameZh: '寶劍國王', nameEn: 'King of Swords', number: 14, arcana: 'minor', suit: 'swords', symbolUnicode: '△', element: '風', gradientKey: 'swords', keywordsZh: ['智識', '權威', '道德', '清晰思維', '決斷'], keywordsReversedZh: ['獨裁', '操控', '不公'] },
];

// ── PENTACLES (土) ──────────────────────────────────────────────────────────
const pentacles: TarotCard[] = [
  { id: 'pentacles-01', nameZh: '錢幣王牌', nameEn: 'Ace of Pentacles', number: 1, arcana: 'minor', suit: 'pentacles', symbolUnicode: '◇', element: '土', gradientKey: 'pentacles', keywordsZh: ['新機遇', '財富', '繁榮', '物質起點', '安全'], keywordsReversedZh: ['機遇失去', '財務損失', '不安全'] },
  { id: 'pentacles-02', nameZh: '錢幣二', nameEn: 'Two of Pentacles', number: 2, arcana: 'minor', suit: 'pentacles', symbolUnicode: '◇', element: '土', gradientKey: 'pentacles', keywordsZh: ['平衡', '適應', '靈活', '時間管理', '多任務'], keywordsReversedZh: ['失衡', '過度忙碌', '財務混亂'] },
  { id: 'pentacles-03', nameZh: '錢幣三', nameEn: 'Three of Pentacles', number: 3, arcana: 'minor', suit: 'pentacles', symbolUnicode: '◇', element: '土', gradientKey: 'pentacles', keywordsZh: ['合作', '技術', '學習', '成就', '協作'], keywordsReversedZh: ['缺乏協調', '技術不足', '不認可'] },
  { id: 'pentacles-04', nameZh: '錢幣四', nameEn: 'Four of Pentacles', number: 4, arcana: 'minor', suit: 'pentacles', symbolUnicode: '◇', element: '土', gradientKey: 'pentacles', keywordsZh: ['穩固', '安全感', '保守', '控制', '守財'], keywordsReversedZh: ['吝嗇', '物質依附', '貪婪'] },
  { id: 'pentacles-05', nameZh: '錢幣五', nameEn: 'Five of Pentacles', number: 5, arcana: 'minor', suit: 'pentacles', symbolUnicode: '◇', element: '土', gradientKey: 'pentacles', keywordsZh: ['財務困難', '貧困感', '孤立', '困頓', '挫折'], keywordsReversedZh: ['走出困境', '財務恢復', '接受幫助'] },
  { id: 'pentacles-06', nameZh: '錢幣六', nameEn: 'Six of Pentacles', number: 6, arcana: 'minor', suit: 'pentacles', symbolUnicode: '◇', element: '土', gradientKey: 'pentacles', keywordsZh: ['慷慨', '給予與接受', '公平', '付出', '援助'], keywordsReversedZh: ['不平等', '自私', '附帶條件的給予'] },
  { id: 'pentacles-07', nameZh: '錢幣七', nameEn: 'Seven of Pentacles', number: 7, arcana: 'minor', suit: 'pentacles', symbolUnicode: '◇', element: '土', gradientKey: 'pentacles', keywordsZh: ['耐心', '投資', '等待收穫', '評估', '長遠眼光'], keywordsReversedZh: ['急躁', '缺乏耐心', '回報不足'] },
  { id: 'pentacles-08', nameZh: '錢幣八', nameEn: 'Eight of Pentacles', number: 8, arcana: 'minor', suit: 'pentacles', symbolUnicode: '◇', element: '土', gradientKey: 'pentacles', keywordsZh: ['技藝', '精進', '努力', '細心', '學習'], keywordsReversedZh: ['缺乏動力', '粗心', '追求捷徑'] },
  { id: 'pentacles-09', nameZh: '錢幣九', nameEn: 'Nine of Pentacles', number: 9, arcana: 'minor', suit: 'pentacles', symbolUnicode: '◇', element: '土', gradientKey: 'pentacles', keywordsZh: ['富足', '獨立', '成就', '自我滿足', '享受'], keywordsReversedZh: ['過度依賴', '物質主義', '虛偽'] },
  { id: 'pentacles-10', nameZh: '錢幣十', nameEn: 'Ten of Pentacles', number: 10, arcana: 'minor', suit: 'pentacles', symbolUnicode: '◇', element: '土', gradientKey: 'pentacles', keywordsZh: ['傳承', '家族財富', '穩定', '圓滿', '長久'], keywordsReversedZh: ['家族糾紛', '財務損失', '不穩定基礎'] },
  { id: 'pentacles-page', nameZh: '錢幣侍者', nameEn: 'Page of Pentacles', number: 11, arcana: 'minor', suit: 'pentacles', symbolUnicode: '◇', element: '土', gradientKey: 'pentacles', keywordsZh: ['上進心', '學習', '新目標', '努力', '可靠'], keywordsReversedZh: ['缺乏進展', '空想', '不切實際'] },
  { id: 'pentacles-knight', nameZh: '錢幣騎士', nameEn: 'Knight of Pentacles', number: 12, arcana: 'minor', suit: 'pentacles', symbolUnicode: '◇', element: '土', gradientKey: 'pentacles', keywordsZh: ['可靠', '勤奮', '穩健', '耐心', '負責'], keywordsReversedZh: ['固執', '缺乏彈性', '停滯'] },
  { id: 'pentacles-queen', nameZh: '錢幣女王', nameEn: 'Queen of Pentacles', number: 13, arcana: 'minor', suit: 'pentacles', symbolUnicode: '◇', element: '土', gradientKey: 'pentacles', keywordsZh: ['務實', '養育', '豐盛', '可靠', '溫暖'], keywordsReversedZh: ['自我懷疑', '嫉妒', '缺乏安全感'] },
  { id: 'pentacles-king', nameZh: '錢幣國王', nameEn: 'King of Pentacles', number: 14, arcana: 'minor', suit: 'pentacles', symbolUnicode: '◇', element: '土', gradientKey: 'pentacles', keywordsZh: ['財富', '商業頭腦', '安全', '務實', '成功'], keywordsReversedZh: ['固執', '物質主義', '腐敗'] },
];

export const minorArcana: TarotCard[] = [...wands, ...cups, ...swords, ...pentacles];
