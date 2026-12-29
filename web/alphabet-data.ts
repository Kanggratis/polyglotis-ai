export interface AlphabetItem {
  symbol: string;
  speakText: string;
  guide: string;
  accepted: string[];
  pinyin?: string;
  meaning?: string;
}

type LetterRow = readonly [symbol: string, speakText: string, guide: string, accepted: readonly string[]];

const ENGLISH_ROWS: LetterRow[] = [
  ['A', 'A', 'ei', ['a', 'ay', 'ei', 'eh']],
  ['B', 'B', 'bi', ['b', 'bee', 'be', 'bi']],
  ['C', 'C', 'si', ['c', 'see', 'sea', 'si', 'cee']],
  ['D', 'D', 'di', ['d', 'dee', 'di', 'de']],
  ['E', 'E', 'i', ['e', 'ee', 'i']],
  ['F', 'F', 'ef', ['f', 'ef', 'eff']],
  ['G', 'G', 'ji', ['g', 'gee', 'ji', 'ge']],
  ['H', 'H', 'eic', ['h', 'aitch', 'ech', 'eich', 'eic']],
  ['I', 'I', 'ai', ['i', 'ai', 'eye', 'ay']],
  ['J', 'J', 'je', ['j', 'jay', 'jei', 'je']],
  ['K', 'K', 'kei', ['k', 'kay', 'kei', 'ke']],
  ['L', 'L', 'el', ['l', 'el', 'ell']],
  ['M', 'M', 'em', ['m', 'em']],
  ['N', 'N', 'en', ['n', 'en']],
  ['O', 'O', 'ou', ['o', 'oh', 'ou', 'owe']],
  ['P', 'P', 'pi', ['p', 'pee', 'pi']],
  ['Q', 'Q', 'kyu', ['q', 'cue', 'queue', 'kyu', 'kiu']],
  ['R', 'R', 'ar', ['r', 'ar', 'are']],
  ['S', 'S', 'es', ['s', 'ess', 'es']],
  ['T', 'T', 'ti', ['t', 'tee', 'ti']],
  ['U', 'U', 'yu', ['u', 'you', 'yu', 'y']],
  ['V', 'V', 'vi', ['v', 'vee', 'vi']],
  ['W', 'W', 'dabel-yu', ['w', 'double u', 'double-u', 'dabelyu', 'wu']],
  ['X', 'X', 'eks', ['x', 'ex', 'eks', 'ek']],
  ['Y', 'Y', 'wai', ['y', 'why', 'wai']],
  ['Z', 'Z', 'zi', ['z', 'zee', 'zi', 'zed']],
];

const MALAY_ROWS: LetterRow[] = [
  ['A', 'a', 'a', ['a', 'aa']],
  ['B', 'be', 'be', ['b', 'be', 'bee']],
  ['C', 'ce', 'ce', ['c', 'ce', 'se']],
  ['D', 'de', 'de', ['d', 'de']],
  ['E', 'e', 'e', ['e', 'ee']],
  ['F', 'ef', 'ef', ['f', 'ef', 'eef']],
  ['G', 'ge', 'ge', ['g', 'ge']],
  ['H', 'ha', 'ha', ['h', 'ha']],
  ['I', 'i', 'i', ['i', 'ii']],
  ['J', 'je', 'je', ['j', 'je']],
  ['K', 'ka', 'ka', ['k', 'ka']],
  ['L', 'el', 'el', ['l', 'el', 'al']],
  ['M', 'em', 'em', ['m', 'em', 'am']],
  ['N', 'en', 'en', ['n', 'en']],
  ['O', 'o', 'o', ['o', 'oh']],
  ['P', 'pe', 'pe', ['p', 'pe']],
  ['Q', 'kiu', 'kiu', ['q', 'kiu', 'kyu']],
  ['R', 'er', 'er', ['r', 'er', 'ar']],
  ['S', 'es', 'es', ['s', 'es', 'as']],
  ['T', 'te', 'te', ['t', 'te']],
  ['U', 'u', 'u', ['u', 'yu']],
  ['V', 've', 've', ['v', 've', 'vi']],
  ['W', 'wi', 'wi', ['w', 'wi']],
  ['X', 'eks', 'eks', ['x', 'eks', 'ex']],
  ['Y', 'wai', 'wai', ['y', 'wai', 'waii']],
  ['Z', 'zet', 'zet', ['z', 'zet', 'zed']],
];

const VIETNAMESE_ROWS: LetterRow[] = [
  ['A', 'a', 'a', ['a']],
  ['Ă', 'ă', 'a', ['ă', 'a']],
  ['Â', 'â', 'a', ['â', 'a']],
  ['B', 'bê', 'be', ['bê', 'be', 'b']],
  ['C', 'xê', 'se', ['xê', 'xe', 'c', 'se']],
  ['D', 'dê', 'de', ['dê', 'de', 'd']],
  ['Đ', 'đê', 'de', ['đê', 'de', 'đ']],
  ['E', 'e', 'e', ['e']],
  ['Ê', 'ê', 'e', ['ê', 'e']],
  ['G', 'giê', 'gi-e', ['giê', 'gie', 'g', 'gi']],
  ['H', 'hát', 'hat', ['hát', 'hat', 'h']],
  ['I', 'i', 'i', ['i']],
  ['K', 'ca', 'ka', ['ca', 'k', 'ka']],
  ['L', 'el', 'el', ['el', 'l']],
  ['M', 'em', 'em', ['em', 'm']],
  ['N', 'en', 'en', ['en', 'n']],
  ['O', 'o', 'o', ['o']],
  ['Ô', 'ô', 'o', ['ô', 'o']],
  ['Ơ', 'ơ', 'o', ['ơ', 'o']],
  ['P', 'pê', 'pe', ['pê', 'pe', 'p']],
  ['Q', 'quy', 'kui', ['quy', 'kui', 'q']],
  ['R', 'rờ', 'ro', ['rờ', 'ro', 'r']],
  ['S', 'sờ', 'so', ['sờ', 'so', 's']],
  ['T', 'tê', 'te', ['tê', 'te', 't']],
  ['U', 'u', 'u', ['u']],
  ['Ư', 'ư', 'u', ['ư', 'u']],
  ['V', 'vê', 've', ['vê', 've', 'v']],
  ['X', 'ích-xì', 'ik-si', ['ích xì', 'ich xi', 'iksi', 'ik si', 'x']],
  ['Y', 'i-dài', 'i-dai', ['i dài', 'idai', 'i dai', 'y']],
];

interface ChineseRow {
  hans: string;
  hant: string;
  pinyin: string;
  plain: string;
  guide: string;
  meaning: string;
  extra?: string[];
}

const CHINESE_ROWS: ChineseRow[] = [
  { hans: '爸', hant: '爸', pinyin: 'bà', plain: 'ba', guide: 'pa', meaning: 'ayah', extra: ['爸爸', 'baba'] },
  { hans: '爬', hant: '爬', pinyin: 'pá', plain: 'pa', guide: 'pha', meaning: 'memanjat' },
  { hans: '妈', hant: '媽', pinyin: 'mā', plain: 'ma', guide: 'ma', meaning: 'ibu', extra: ['妈妈', '媽媽', 'mama'] },
  { hans: '发', hant: '發', pinyin: 'fā', plain: 'fa', guide: 'fa', meaning: 'rambut; mengirim' },
  { hans: '大', hant: '大', pinyin: 'dà', plain: 'da', guide: 'ta', meaning: 'besar' },
  { hans: '他', hant: '他', pinyin: 'tā', plain: 'ta', guide: 'tha', meaning: 'dia (laki-laki)' },
  { hans: '你', hant: '你', pinyin: 'nǐ', plain: 'ni', guide: 'ni', meaning: 'kamu' },
  { hans: '来', hant: '來', pinyin: 'lái', plain: 'lai', guide: 'lai', meaning: 'datang' },
  { hans: '哥', hant: '哥', pinyin: 'gē', plain: 'ge', guide: 'ge', meaning: 'kakak laki-laki' },
  { hans: '看', hant: '看', pinyin: 'kàn', plain: 'kan', guide: 'khan', meaning: 'melihat' },
  { hans: '好', hant: '好', pinyin: 'hǎo', plain: 'hao', guide: 'hao', meaning: 'baik; bagus' },
  { hans: '家', hant: '家', pinyin: 'jiā', plain: 'jia', guide: 'jia', meaning: 'rumah; keluarga' },
  { hans: '七', hant: '七', pinyin: 'qī', plain: 'qi', guide: 'tci', meaning: 'tujuh' },
  { hans: '些', hant: '些', pinyin: 'xiē', plain: 'xie', guide: 'sie', meaning: 'beberapa' },
  { hans: '知', hant: '知', pinyin: 'zhī', plain: 'zhi', guide: 'ji', meaning: 'tahu' },
  { hans: '吃', hant: '吃', pinyin: 'chī', plain: 'chi', guide: 'chi', meaning: 'makan' },
  { hans: '是', hant: '是', pinyin: 'shì', plain: 'shi', guide: 'she', meaning: 'adalah' },
  { hans: '日', hant: '日', pinyin: 'rì', plain: 'ri', guide: 'ri', meaning: 'hari; matahari' },
  { hans: '字', hant: '字', pinyin: 'zì', plain: 'zi', guide: 'tsi', meaning: 'huruf; kata' },
  { hans: '菜', hant: '菜', pinyin: 'cài', plain: 'cai', guide: 'tsai', meaning: 'sayur; lauk' },
  { hans: '三', hant: '三', pinyin: 'sān', plain: 'san', guide: 'san', meaning: 'tiga' },
  { hans: '一', hant: '一', pinyin: 'yī', plain: 'yi', guide: 'yi', meaning: 'satu' },
  { hans: '我', hant: '我', pinyin: 'wǒ', plain: 'wo', guide: 'wo', meaning: 'saya' },
  { hans: '爱', hant: '愛', pinyin: 'ài', plain: 'ai', guide: 'ai', meaning: 'suka; cinta' },
  { hans: '饿', hant: '餓', pinyin: 'è', plain: 'e', guide: 'e', meaning: 'lapar' },
  { hans: '鱼', hant: '魚', pinyin: 'yú', plain: 'yu', guide: 'yu', meaning: 'ikan' },
  { hans: '有', hant: '有', pinyin: 'yǒu', plain: 'you', guide: 'yo', meaning: 'punya; ada' },
  { hans: '欧', hant: '歐', pinyin: 'ōu', plain: 'ou', guide: 'ou', meaning: 'Eropa' },
];

function rowsToItems(rows: LetterRow[]): AlphabetItem[] {
  return rows.map(([symbol, speakText, guide, accepted]) => ({
    symbol,
    speakText,
    guide,
    accepted: [...accepted],
  }));
}

export function alphabetItemsFor(code: string): AlphabetItem[] {
  const normalized = code === 'zh' ? 'zh-Hans' : code;
  switch (normalized) {
    case 'en':
      return rowsToItems(ENGLISH_ROWS);
    case 'ms':
      return rowsToItems(MALAY_ROWS);
    case 'vi':
      return rowsToItems(VIETNAMESE_ROWS);
    case 'zh-Hans':
      return CHINESE_ROWS.map((row) => ({
        symbol: row.hans,
        speakText: row.hans,
        guide: row.guide,
        pinyin: row.pinyin,
        meaning: row.meaning,
        accepted: [row.hans, row.hant, row.plain, row.pinyin, ...(row.extra ?? [])],
      }));
    case 'zh-Hant':
      return CHINESE_ROWS.map((row) => ({
        symbol: row.hant,
        speakText: row.hant,
        guide: row.guide,
        pinyin: row.pinyin,
        meaning: row.meaning,
        accepted: [row.hant, row.hans, row.plain, row.pinyin, ...(row.extra ?? [])],
      }));
    default:
      return [];
  }
}
