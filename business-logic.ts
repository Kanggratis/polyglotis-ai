import type { TargetPhrase } from './web/languages';

export interface VoiceStats {
  frames: number;
  voiced: number;
  sum: number;
  sumSq: number;
  peak: number;
}

export const EMPTY_VOICE_STATS: VoiceStats = { frames: 0, voiced: 0, sum: 0, sumSq: 0, peak: 0 };

export type ScoreBand = 'unclear' | 'good' | 'native';

export interface ScoreResult {
  score: number;
  band: ScoreBand;
  label: string;
  feedback: string;
  tip: string;
  wordScore: number | null;
  paceScore: number;
  voiceScore: number | null;
  capped: boolean;
}

export interface BuilderLineDraft {
  speaker: 'A' | 'B';
  text: string;
  meaning: string;
  translationLanguageCode: string;
}

export function clampScore(value: number): number {
  return Math.max(0, Math.min(100, Math.round(value)));
}

function normalizeForScore(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()
    .replace(/\s+/g, ' ');
}

function scoreTokens(text: string): string[] {
  const normalized = normalizeForScore(text);
  return normalized ? normalized.split(' ') : [];
}

function diceFromCounts<T>(a: T[], b: T[]): number {
  if (a.length === 0 || b.length === 0) return 0;
  const counts = new Map<T, number>();
  for (const item of b) counts.set(item, (counts.get(item) ?? 0) + 1);
  let matched = 0;
  for (const item of a) {
    const available = counts.get(item) ?? 0;
    if (available > 0) {
      matched += 1;
      counts.set(item, available - 1);
    }
  }
  return (2 * matched) / (a.length + b.length);
}

function charBigrams(text: string): string[] {
  const compact = normalizeForScore(text).replace(/\s+/g, '');
  if (compact.length < 2) return compact ? [compact] : [];
  const grams: string[] = [];
  for (let i = 0; i < compact.length - 1; i += 1) grams.push(compact.slice(i, i + 2));
  return grams;
}

export function textSimilarity(target: string, spoken: string): number {
  const targetTokens = scoreTokens(target);
  const spokenTokens = scoreTokens(spoken);
  if (targetTokens.length >= 2 || spokenTokens.length >= 2) {
    return clampScore(diceFromCounts(targetTokens, spokenTokens) * 100);
  }
  return clampScore(diceFromCounts(charBigrams(target), charBigrams(spoken)) * 100);
}

function normalizeAlphabet(text: string): string {
  return text.toLowerCase().normalize('NFC').replace(/[^\p{L}\p{N}]+/gu, ' ').trim().replace(/\s+/g, ' ');
}

export function alphabetWordScore(accepted: string[], spoken: string): number {
  const spokenNorm = normalizeAlphabet(spoken);
  if (!spokenNorm) return 0;
  const spokenTokens = spokenNorm.split(' ');
  const acceptedNorm = accepted.map((form) => normalizeAlphabet(form)).filter(Boolean);
  if (acceptedNorm.some((form) => spokenTokens.includes(form))) return 100;
  const spokenStrippedTokens = scoreTokens(spoken);
  if (acceptedNorm.some((form) => scoreTokens(form).some((token) => spokenStrippedTokens.includes(token)))) return 88;
  let best = 0;
  for (const form of acceptedNorm) {
    best = Math.max(best, diceFromCounts(charBigrams(form), charBigrams(spoken)));
  }
  return clampScore(best * 100);
}

export function missingTargetWords(target: string, spoken: string): string[] {
  const targetTokens = scoreTokens(target);
  const spokenCounts = new Map<string, number>();
  for (const token of scoreTokens(spoken)) spokenCounts.set(token, (spokenCounts.get(token) ?? 0) + 1);
  const missing: string[] = [];
  for (const token of targetTokens) {
    const available = spokenCounts.get(token) ?? 0;
    if (available > 0) spokenCounts.set(token, available - 1);
    else if (!missing.includes(token)) missing.push(token);
  }
  return missing.slice(0, 4);
}

export function expectedDurationSec(text: string): number {
  const tokens = scoreTokens(text);
  if (tokens.length >= 2) return Math.max(1.2, tokens.length / 2.4);
  const chars = normalizeForScore(text).replace(/\s+/g, '').length;
  return Math.max(1.2, chars / 7);
}

export function paceScoreFor(actualSec: number, expectedSec: number): number {
  if (!actualSec || !expectedSec || actualSec <= 0 || expectedSec <= 0) return 0;
  const ratio = actualSec / expectedSec;
  const logRatio = Math.log(ratio);
  return clampScore(100 * Math.exp(-(logRatio * logRatio) / (2 * 0.38 * 0.38)));
}

export function voiceScoreFor(stats: VoiceStats): number | null {
  if (stats.frames === 0) return null;
  const mean = stats.sum / stats.frames;
  const variance = Math.max(0, stats.sumSq / stats.frames - mean * mean);
  const std = Math.sqrt(variance);
  const voicedRatio = stats.voiced / stats.frames;
  const cv = mean > 0 ? std / mean : 0;
  const voicedScore = voicedRatio >= 0.45 ? 100 : (voicedRatio / 0.45) * 72;
  let variationScore = 100;
  if (cv < 0.35) variationScore = 55 + (cv / 0.35) * 45;
  else if (cv > 0.95) variationScore = Math.max(60, 100 - (cv - 0.95) * 45);
  const peakScore = stats.peak >= 0.25 ? 100 : stats.peak >= 0.12 ? 78 : (stats.peak / 0.12) * 70;
  return clampScore(voicedScore * 0.45 + variationScore * 0.4 + peakScore * 0.15);
}

export function scoreBandFor(score: number): { band: ScoreBand; label: string; feedback: string } {
  if (score >= 85) {
    return {
      band: 'native',
      label: 'Mirip native speaker',
      feedback: 'Mirip native speaker — kata, tempo, dan kejernihan suaramu sudah sangat dekat dengan contoh.',
    };
  }
  if (score >= 70) {
    return {
      band: 'good',
      label: 'Nadanya sudah pas',
      feedback: 'Nadanya sudah pas, bisa ditingkatkan lagi.',
    };
  }
  return {
    band: 'unclear',
    label: 'Kurang jelas nadanya',
    feedback: 'Kurang jelas nadanya — perjelas kata dan buat tempo lebih stabil mengikuti contoh.',
  };
}

const EN_RESPELL: Record<string, string> = {
  i: 'ai', a: 'e', an: 'en', the: 'de', and: 'end', of: 'ov', to: 'tu', you: 'yu', your: 'yor', yours: 'yors',
  hello: 'he-lo', hi: 'hai', hey: 'hei', how: 'hau', are: 'ar', am: 'em', my: 'mai', me: 'mi', we: 'wi', day: 'dei', today: 'tu-dei',
  name: 'neim', nice: 'nais', meet: 'mit', welcome: 'wel-kam', please: 'plis', thank: 'teng', thanks: 'tengs', fine: 'fain',
  good: 'gud', morning: 'mor-ning', afternoon: 'af-ter-nun', evening: 'iv-ning', night: 'nait', yes: 'yes', wait: 'weit',
  hobby: 'ho-bi', hobbies: 'ho-bis', painting: 'pein-ting', weekend: 'wik-end', weekends: 'wik-ends', relax: 'ri-leks', relaxed: 'ri-lekst',
  this: 'dis', that: 'dat', with: 'wid', come: 'kam', love: 'lav', loves: 'lavs', loved: 'lavd', give: 'giv', gave: 'geiv', get: 'get', got: 'got', girl: 'gel',
  one: 'wan', two: 'tu', three: 'tri', four: 'for', five: 'faiv', six: 'siks', seven: 'se-ven', eight: 'eit', nine: 'nain', ten: 'ten',
  monday: 'man-dei', tuesday: 'tuz-dei', wednesday: 'wenz-dei', thursday: 'toz-dei', friday: 'frai-dei', saturday: 'sa-ter-dei', sunday: 'san-dei',
  january: 'ja-nyu-e-ri', march: 'marc', april: 'ei-pril', may: 'mei', june: 'jun', july: 'ju-lai', august: 'o-gast', september: 'sep-tem-ber', october: 'ok-tou-ber', november: 'nou-vem-ber', december: 'di-sem-ber',
  what: 'wat', when: 'wen', where: 'wer', why: 'wai', who: 'hu', which: 'wic', whose: 'huz',
  do: 'du', does: 'daz', done: 'dan', go: 'gou', goes: 'gous', gone: 'gon', went: 'went', going: 'gou-ing', know: 'nou', now: 'nau',
  down: 'daun', town: 'taun', show: 'syou', snow: 'snou', tomorrow: 'tu-mo-rou', flower: 'flau-er', power: 'pau-er',
  have: 'hev', has: 'hez', had: 'hed', having: 'ha-ving', can: 'ken', could: 'kud', will: 'wil', would: 'wud', shall: 'syal', should: 'syud',
  want: 'wont', wanted: 'won-ted', say: 'sei', says: 'sez', said: 'sed', tell: 'tel', speak: 'spik', talk: 'tok', talked: 'tok-t',
  think: 'tingk', thought: 'tot', buy: 'bai', bought: 'bot', bring: 'bring', brought: 'brot', teach: 'tic', taught: 'tot',
  catch: 'kac', caught: 'kot', see: 'si', saw: 'so', seen: 'sin', watch: 'woc', watched: 'woc-t', look: 'luk', read: 'rid',
  write: 'rait', eat: 'it', ate: 'et', drink: 'dringk', sleep: 'slip', work: 'werk', worked: 'werkt', play: 'plei', played: 'pleid',
  learn: 'lern', study: 'sta-di', make: 'meik', made: 'meid', take: 'teik', took: 'tuk', put: 'put', sit: 'sit', stand: 'stand',
  happy: 'ha-pi', sad: 'sed', tired: 'tai-erd', busy: 'bi-zi', hungry: 'hang-gri', thirsty: 'ter-sti', fun: 'fan', sun: 'san', up: 'ap',
  apple: 'a-pel', table: 'tei-bel', simple: 'sim-pel', example: 'ig-zam-pel', bottle: 'bo-tel', little: 'li-tel', middle: 'mi-del', gentle: 'jen-tel', people: 'pi-pel',
  more: 'mor', score: 'skor', before: 'bi-for', word: 'werd', world: 'weld', first: 'ferst', bird: 'berd', picture: 'pik-cer', future: 'fyu-cer', nature: 'nei-cer',
  music: 'myu-zik', movie: 'mu-vi', school: 'skul', english: 'ing-glis', family: 'fa-mi-li', friend: 'frend', friends: 'frends',
  father: 'fa-der', mother: 'ma-der', brother: 'bra-der', sister: 'sis-ter', money: 'ma-ni', home: 'houm', house: 'haus',
  food: 'fud', water: 'wo-ter', coffee: 'ko-fi', book: 'buk', phone: 'foun', cheese: 'cis', juice: 'jus', fruit: 'frut', awesome: 'o-som',
  laugh: 'laf', eye: 'ai', die: 'dai', tie: 'tai', lie: 'lai', pie: 'pai', flying: 'flai-ing', dying: 'dai-ing', lying: 'lai-ing', tying: 'tai-ing',
  seeing: 'si-ing', being: 'bi-ing', running: 'ra-ning', swimming: 'swi-ming', hour: 'au-er', honest: 'o-nest', honor: 'o-ner', heir: 'e-er', herb: 'erb',
  doctor: 'dok-ter', teacher: 'ti-cer', farmer: 'far-mer', worker: 'wer-ker', camera: 'ka-me-ra', computer: 'kom-pyur-ter',
  question: 'kwes-cen', answer: 'an-ser', repeat: 'ri-pit', slowly: 'slo-li', excuse: 'eks-kyus',
  delicious: 'de-li-syus', chef: 'syef', much: 'mac', very: 've-ri', really: 'ri-li', empty: 'em-ti', ready: 're-di',
  "don't": 'dount', "can't": 'kent', "won't": 'wount', "couldn't": 'ku-dent', "wouldn't": 'wu-dent', "shouldn't": 'syud-ent',
  "isn't": 'i-zent', "aren't": 'ar-ent', "wasn't": 'wo-zent', "weren't": 'wer-ent', "haven't": 'ha-vent', "hasn't": 'ha-zent', "didn't": 'di-dent', "doesn't": 'da-zent',
  "i'm": 'aim', "you're": 'yor', "we're": 'wir', "they're": 'deir', "he's": 'hiz', "she's": 'syiz', "it's": 'its', "that's": 'dats', "what's": 'wats', "let's": 'lets',
  "i'll": 'ail', "you'll": 'yul', "we'll": 'wil', "i've": 'aiv', "we've": 'wiv', "i'd": 'aid', "you'd": 'yud',
};

function syllabifyRespell(s: string): string {
  if (!s) return s;
  const nuclei: { start: number; end: number }[] = [];
  for (let i = 0; i < s.length;) {
    const two = s.slice(i, i + 2);
    if (['ai', 'ei', 'au', 'ou', 'oi', 'yu'].includes(two)) { nuclei.push({ start: i, end: i + 2 }); i += 2; }
    else if ('aeiou'.includes(s[i] ?? '')) { nuclei.push({ start: i, end: i + 1 }); i += 1; }
    else i += 1;
  }
  if (nuclei.length <= 1) return s;
  const cuts: number[] = [];
  for (let n = 0; n < nuclei.length - 1; n += 1) {
    const prev = nuclei[n]!;
    const next = nuclei[n + 1]!;
    const cluster = next.start - prev.end;
    if (cluster <= 0) cuts.push(next.start);
    else if (cluster === 1) cuts.push(next.start - 1);
    else cuts.push(prev.end + 1);
  }
  const parts: string[] = [];
  let last = 0;
  for (const cut of cuts) { parts.push(s.slice(last, cut)); last = cut; }
  parts.push(s.slice(last));
  return parts.filter(Boolean).join('-');
}

function englishLetters(raw: string): string {
  const dict = EN_RESPELL[raw];
  if (dict) return dict.replace(/-/g, '');
  let w = raw.replace(/'s$/, 's').replace(/'/g, '');
  if (w.length > 2 && w.endsWith('e') && !/(ee|oe|ye)$/.test(w)) {
    const beforeE = w[w.length - 2] ?? '';
    const beforeBefore = w[w.length - 3] ?? '';
    const isConsonantEnd = !/[aeiouy]/.test(beforeE);
    const isLeEnd = w.endsWith('le') && beforeBefore !== '' && !/[aeiouy]/.test(beforeBefore);
    if (isConsonantEnd && !isLeEnd) {
      w = w.slice(0, -1);
      if (w.endsWith('c')) w = w.slice(0, -1) + 's';
      else if (w.endsWith('g')) w = w.slice(0, -1) + 'j';
      let v = w.length - 2;
      while (v >= 0 && !/[aeiouy]/.test(w[v] ?? '')) v -= 1;
      if (v >= 0) {
        const prevChar = w[v - 1] ?? '';
        const nextChar = w[v + 1] ?? '';
        const singleVowel = (v === 0 || !/[aeiouy]/.test(prevChar)) && !/[aeiouy]/.test(nextChar);
        if (singleVowel) {
          const longMap: Record<string, string> = { a: 'ei', e: 'i', i: 'ai', o: 'ou', u: 'yu', y: 'ai' };
          const vowelChar = w[v]!;
          w = w.slice(0, v) + (longMap[vowelChar] ?? vowelChar) + w.slice(v + 1);
        }
      }
    }
  }
  let out = '';
  for (let i = 0; i < w.length;) {
    const c = w[i]!;
    const n = w[i + 1] ?? '';
    const n2 = w[i + 2] ?? '';
    const two = c + n;
    if (i === 0 && (w.startsWith('kn') || w.startsWith('wr'))) { i += 1; continue; }
    if (w.startsWith('tious', i)) { out += 'syus'; i += 5; continue; }
    if (w.startsWith('cious', i)) { out += 'syus'; i += 5; continue; }
    if (w.startsWith('tion', i)) { out += 'syen'; i += 4; continue; }
    if (w.startsWith('sion', i)) { out += 'syen'; i += 4; continue; }
    if (two === 'ph') { out += 'f'; i += 2; continue; }
    if (w.startsWith('sch', i)) { out += 'sk'; i += 3; continue; }
    if (two === 'ch') { out += 'c'; i += 2; continue; }
    if (two === 'sh') { out += 'sy'; i += 2; continue; }
    if (two === 'th') { out += 't'; i += 2; continue; }
    if (two === 'wh') { out += 'w'; i += 2; continue; }
    if (two === 'qu') { out += 'kw'; i += 2; continue; }
    if (two === 'ck') { out += 'k'; i += 2; continue; }
    if (two === 'gh') { if (i > 0) { i += 2; continue; } out += 'g'; i += 2; continue; }
    if (two === 'gn' && i + 2 === w.length) { out += 'n'; i += 2; continue; }
    if (two === 'mb' && i + 2 === w.length) { out += 'm'; i += 2; continue; }
    if (c === 'x') {
      if (i === 0) out += 'z';
      else if (/[aeiou]/.test(w[i - 1] ?? '') && /[aeiouy]/.test(n)) out += 'gz';
      else out += 'ks';
      i += 1; continue;
    }
    if (two === 'ou' || two === 'ow') {
      const after = w[i + 2] ?? '';
      if (after === 'r') out += 'o';
      else if (two === 'ou' && w.startsWith('ch', i + 2)) out += 'a';
      else if (two === 'ou' && w.startsWith('ng', i + 2)) out += 'a';
      else if (two === 'ow' && i + 2 < w.length) out += 'au';
      else if (two === 'ow') out += 'ou';
      else out += 'au';
      i += 2; continue;
    }
    if (two === 'ui') { out += n2 === 'l' ? 'i' : 'u'; i += 2; continue; }
    const digraphs: Record<string, string> = { ai: 'ei', ay: 'ei', ea: n2 === 'r' ? 'e' : 'i', ee: 'i', ei: 'ei', ey: 'ei', ie: 'i', oa: 'ou', oe: 'ou', oo: 'u', ue: 'u', au: 'o', aw: 'o', ew: 'yu', eu: 'yu', uy: 'ai', oy: 'oi', oi: 'oi' };
    const dig = digraphs[two];
    if (dig) { out += dig; i += 2; continue; }
    if ('aeiou'.includes(c)) {
      out += c === 'i' && n === 'r' ? 'e' : c;
      i += 1; continue;
    }
    if (c === 'y') {
      out += /[aeiou]/.test(n) ? 'y' : 'i';
      i += 1; continue;
    }
    if (c === 'c') { out += n === 'e' || n === 'i' || n === 'y' ? 's' : 'k'; i += 1; continue; }
    if (c === 'g') { out += n === 'e' || n === 'i' || n === 'y' ? 'j' : 'g'; i += 1; continue; }
    if (c === 'q') { out += 'k'; i += 1; continue; }
    if (out.endsWith(c)) { i += 1; continue; }
    out += c;
    i += 1;
  }
  return out;
}

function respellEnglishWord(rawWord: string): string {
  const word = rawWord.toLowerCase().replace(/’/g, "'");
  const dict = EN_RESPELL[word];
  if (dict) return dict;
  const clean = word.replace(/'s$/, 's').replace(/'/g, '');
  const cleanDict = EN_RESPELL[clean];
  if (cleanDict) return cleanDict;
  if (clean.length > 4 && clean.endsWith('ing')) {
    let stem = clean.slice(0, -3);
    if (stem.length > 1 && stem.endsWith('y') && !/[aeiou]/.test(stem[stem.length - 2] ?? '')) stem = stem.slice(0, -1) + 'ie';
    else if (stem.length > 3 && /(.)\1$/.test(stem) && !/[aeiou]/.test(stem[stem.length - 1] ?? '')) stem = stem.slice(0, -1);
    return syllabifyRespell(englishLetters(stem) + 'ing');
  }
  if (clean.length > 3 && clean.endsWith('ed') && !clean.endsWith('eed')) {
    let stem = clean.slice(0, -2);
    if (stem.length > 3 && /(.)\1$/.test(stem) && !/[aeiou]/.test(stem[stem.length - 1] ?? '')) stem = stem.slice(0, -1);
    const base = englishLetters(stem);
    if (base.endsWith('t') || base.endsWith('d')) return syllabifyRespell(base) + '-ed';
    if (/[pkfsx]$/.test(base)) return syllabifyRespell(base + 't');
    return syllabifyRespell(base + 'd');
  }
  return syllabifyRespell(englishLetters(clean));
}

function lightLatinWord(raw: string): string {
  let w = raw.toLowerCase().replace(/’/g, "'").replace(/'s$/, 's').replace(/'/g, '');
  w = w.replace(/(.)\1/g, (m, c: string) => (c === 'l' || c === 'r' ? m : c));
  if (w.endsWith('y') && w.length > 1 && !/[aeiou]/.test(w[w.length - 2] ?? '')) w = w.slice(0, -1) + 'i';
  return syllabifyRespell(w.replace(/qu/g, 'ku'));
}

function approximateLatinPronunciation(text: string, code: string): string {
  const isEnglish = /^en($|[-_])/i.test(code);
  const replaced = text.replace(/[\p{L}]+(?:['’][\p{L}]+)*/gu, (word) => {
    const w = word.toLowerCase().replace(/’/g, "'");
    return isEnglish ? respellEnglishWord(w) : lightLatinWord(w);
  });
  return replaced.replace(/\s+([?.!,;:])/g, '$1').replace(/\s+/g, ' ').trim();
}

export function autoPronunciation(text: string, code: string, pack: TargetPhrase[] | null): string {
  const t = text.trim();
  if (!t) return '';
  const key = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  const m = pack?.find((p) => key(p.text) === key(t));
  if (m) return (m.pronouncedLike || m.hint || '').replace(/^Bunyi kira-kira:\s*/i, '');
  if (code.startsWith('zh') && /[a-z]/i.test(t)) {
    const init: Record<string, string> = { b: 'p', p: 'ph', d: 't', t: 'th' };
    return t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\b([bdpt])([aeiou])/g, (_x, a: string, b: string) => (init[a] ?? a) + b);
  }
  return approximateLatinPronunciation(t, code);
}
