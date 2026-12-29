import { useAppStore } from '../store';
import { languageName, PRIORITY_LANGUAGE_CODE, type TargetPhrase } from './languages';

export const SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 2];
export const BAR_COUNT = 44;
export const SAMPLE_RATE = 16000;
export const IDLE_LEVELS: number[] = Array.from({ length: BAR_COUNT }, (_, i) =>
  0.18 + 0.12 * Math.abs(Math.sin(i * 1.7)),
);
export const RICKY_GREETING =
  'Hai! Aku Ricky, tutor bahasa Inggris AI kamu. Kamu bisa ngobrol bebas denganku. Kalau bingung, aku bantu.';
export const RICKY_INTRO_IMAGE_URL =
  'https://d34c7q5wjf4spy.cloudfront.net/6b3021bd44177e3a73773c42/a1163d6d3f5d4ea4bf46de8e03807faf2fe9ae81eb234483aa516d7216c5895d/6b3021bd44177e3a73773c42_gpt_image_2_5_flare_create_1798537902068_0.webp';
export const INTRO_LINE_IDS = ['welcome', 'introduce', 'how-are-you', 'daily', 'thanks', 'closing'];

export const PRESENTER_NAME_REPLACEMENTS: [RegExp, string][] = [
  [/Bastian/g, 'Ricky'], [/Bas-ti-an/gi, 'Ri-ki'], [/Ba-seu-ti-an/gi, 'Ri-ki'], [/Bas-ti-yan/gi, 'Ri-ki'], [/Baas-ti-yan/gi, 'Ri-ki'],
  [/Бастиан/g, 'Рики'], [/바스티안/g, '리키'], [/バスティアン/g, 'リッキー'], [/باستيان/g, 'ريكي'],
  [/बास्टियन/g, 'रिकी'], [/บาสเตียน/g, 'ริกกี้'], [/巴斯蒂安/g, '里基'], [/Bāsītì'ān/g, 'Lǐjī'],
];

export function presenterName(text: string): string {
  return PRESENTER_NAME_REPLACEMENTS.reduce((acc, [re, name]) => acc.replace(re, name), text);
}

export function introLinesForPack(pack: TargetPhrase[] | null): TargetPhrase[] {
  if (!pack) return [];
  return INTRO_LINE_IDS.map((id) => pack.find((p) => p.id === id)).filter(
    (p): p is TargetPhrase => Boolean(p),
  ).map((p) => ({
    ...p,
    text: presenterName(p.text),
    idText: presenterName(p.idText),
    hint: p.hint ? presenterName(p.hint) : p.hint,
    pinyin: p.pinyin ? presenterName(p.pinyin) : p.pinyin,
    pronouncedLike: p.pronouncedLike ? presenterName(p.pronouncedLike) : p.pronouncedLike,
  }));
}

export function introLineDurationMs(text: string, speedValue: number): number {
  const words = text.split(/\s+/).filter(Boolean).length;
  const sec = Math.max(1.8, words / 2.2 + text.length / 110);
  return Math.round((sec / Math.max(0.25, speedValue)) * 1000) + 650;
}

export function introVocabForLines(lines: TargetPhrase[]): { word: string; lineIndex: number }[] {
  const seen = new Map<string, number>();
  lines.forEach((line, lineIndex) => {
    for (const raw of line.text.split(/[^\p{L}\p{N}'-]+/gu)) {
      const word = raw.trim();
      if (word.length < 3) continue;
      const key = word.toLowerCase();
      if (!seen.has(key)) seen.set(key, lineIndex);
    }
  });
  return [...seen.entries()]
    .map(([word, lineIndex]) => ({ word, lineIndex }))
    .sort((a, b) => a.word.localeCompare(b.word, 'id'));
}

export const DEFAULT_TRANSLATION_CODE = 'id';
export type TabId = 'belajar' | 'latihan' | 'tantangan' | 'panggilan' | 'profil';

export const TABS: { id: TabId; label: string; icon: string }[] = [
  { id: 'belajar', label: 'Belajar', icon: 'book-open' },
  { id: 'latihan', label: 'Latihan', icon: 'chat-circle' },
  { id: 'tantangan', label: 'Tantangan', icon: 'trophy' },
  { id: 'panggilan', label: 'Panggilan', icon: 'phone' },
  { id: 'profil', label: 'Profil', icon: 'user' },
];

export interface PracticeTopic {
  id: string;
  title: string;
  sub: string;
  phraseId: string;
  iconQuery: string;
}

export const TOPICS: PracticeTopic[] = [
  { id: 'introduction', title: 'Introduction', sub: "Let's know about you", phraseId: 'introduce', iconQuery: 'woman waving hello cartoon avatar' },
  { id: 'hobbies', title: 'Hobbies', sub: 'Hobi dan waktu luang', phraseId: 'hobbies', iconQuery: 'artist painting hobby cartoon avatar' },
  { id: 'movies', title: 'Movies', sub: 'Film favorit dan akhir pekan', phraseId: 'movies', iconQuery: 'eating popcorn watching movie cartoon avatar' },
  { id: 'travel', title: 'Travel', sub: 'Perjalanan dan reservasi', phraseId: 'station', iconQuery: 'traveler with suitcase cartoon avatar' },
  { id: 'restaurant', title: 'Restaurant', sub: 'Pesan makanan dan minuman', phraseId: 'restaurant', iconQuery: 'dining at restaurant cartoon avatar' },
  { id: 'work', title: 'Work', sub: 'Kerja dan aplikasi', phraseId: 'work', iconQuery: 'working on laptop cartoon avatar' },
];

export function fmtTime(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

export function CompactHome({ levels }: { levels: number[] }) {
  const sessions = useAppStore((s) => s.sessions);
  const targetCode = useAppStore((s) => s.targetCode);
  const speed = useAppStore((s) => s.speed);
  const latestScore = sessions[0]?.score;
  return (
    <div className="compactHome" data-wabi-block="Widget Polyglotis AI">
      <div className="compactBrand">Polyglotis AI</div>
      <div className="compactLang" dir="auto">{languageName(targetCode)}{targetCode === PRIORITY_LANGUAGE_CODE ? ' · prioritas' : ''}</div>
      <div className="compactMeta">{sessions.length} sesi · {speed}x{typeof latestScore === 'number' ? ` · skor ${latestScore}` : ''}</div>
      <div className="compactWave" aria-hidden="true">
        {levels.slice(0, 18).map((v, i) => (
          <span key={i} style={{ height: `${4 + v * 26}px` }} />
        ))}
      </div>
    </div>
  );
}
