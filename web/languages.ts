import { FREE_TOPIC_CONVERSATION_DATA_EXTRA, LOCALIZED_CONVERSATION_DATA_EXTRA } from './conversation-units-data';

export interface LangDef {
  code: string;
  name: string;
}

// Target-learning languages: 100+ codes. The UI ships complete in the
// priority languages below and falls back to English for the rest, so the
// language bank can grow without blocking the interface.
const RAW =
  'id=Indonesia|en=Inggris|ms=Melayu|jv=Jawa|su=Sunda|min=Minangkabau|ace=Aceh|ban=Bali|bug=Bugis|mad=Madura|bbc=Batak Toba|nia=Nias|mak=Makassar|gor=Gorontalo|tet=Tetun|ceb=Cebuano|tl=Tagalog|ilo=Ilokano|hil=Hiligaynon|war=Waray|pam=Kapampangan|bik=Bikol|mrw=Maranao|mdh=Maguindanao|ja=Jepang|ko=Korea|zh=Mandarin|zh-Hans=Chinese Simplified|zh-Hant=Chinese Traditional|yue=Kantonis|nan=Hokkien|hak=Hakka|th=Thai|vi=Vietnam|km=Khmer|lo=Lao|my=Myanmar|mn=Mongolia|bo=Tibet|ug=Uyghur|kk=Kazakh|uz=Uzbek|ky=Kirgiz|tg=Tajik|az=Azerbaijan|ka=Georgia|hy=Armenia|hi=Hindi|bn=Benggala|ur=Urdu|pa=Punjabi|gu=Gujarat|mr=Marathi|ta=Tamil|te=Telugu|kn=Kannada|ml=Malayalam|or=Odia|as=Assam|ne=Nepali|si=Sinhala|fa=Persia|ar=Arab|he=Ibrani|tr=Turki|es=Spanyol|fr=Prancis|de=Jerman|pt=Portugis|it=Italia|nl=Belanda|pl=Polandia|uk=Ukraina|ru=Rusia|cs=Ceko|sk=Slovakia|hu=Hongaria|ro=Rumania|bg=Bulgaria|hr=Kroasia|sr=Serbia|bs=Bosnia|sl=Slovenia|mk=Makedonia|sq=Albania|el=Yunani|sv=Swedia|fi=Finlandia|da=Denmark|no=Norwegia|is=Islandia|et=Estonia|lv=Latvia|lt=Lituania|ga=Irlandia|cy=Wales|gd=Gaelik Skotlandia|eu=Basque|ca=Catalan|gl=Galicia|mt=Malta|lb=Luksemburg|fy=Frisia|eo=Esperanto|la=Latin|sw=Swahili|yo=Yoruba|ig=Igbo|ha=Hausa|zu=Zulu|xh=Xhosa|so=Somali|am=Amharik|om=Oromo|ti=Tigrinya|ak=Akan|ee=Ewe|ln=Lingala|lg=Luganda|rw=Kinyarwanda|rn=Kirundi|sn=Shona|st=Sesotho|mg=Malagasi|haw=Hawaii|mi=Maori|sm=Samoa|to=Tonga|fj=Fiji|tpi=Tok Pisin|bi=Bislama|ch=Chamorro|mh=Marshall|pau=Palau|qu=Quechua|gn=Guarani|ay=Aymara|nah=Nahuatl|yuc=Maya Yucatec|zap=Zapoteco|oto=Otomi|shp=Shipibo';

export const LANGUAGES: LangDef[] = Array.from(
  new Map<string, LangDef>(
    RAW.split('|').map((part) => {
      const eq = part.indexOf('=');
      const code = part.slice(0, eq);
      return [code, { code, name: part.slice(eq + 1) }] as const;
    }),
  ).values(),
);

export function languageName(code: string): string {
  return LANGUAGES.find((l) => l.code === code)?.name ?? code;
}

// BCP-47 speech locale per target language, used for dictation. Languages
// without an explicit mapping fall back to their own code.
const SPEECH_CODES: Record<string, string> = {
  en: 'en-US',
  id: 'id-ID',
  ms: 'ms-MY',
  ja: 'ja-JP',
  ko: 'ko-KR',
  zh: 'zh-CN',
  'zh-Hans': 'zh-Hans',
  'zh-Hant': 'zh-Hant',
  yue: 'yue-Hant-HK',
  ar: 'ar-SA',
  hi: 'hi-IN',
  th: 'th-TH',
  vi: 'vi-VN',
  tl: 'tl-PH',
  es: 'es-ES',
  fr: 'fr-FR',
  de: 'de-DE',
  pt: 'pt-PT',
  it: 'it-IT',
  nl: 'nl-NL',
  ru: 'ru-RU',
  jv: 'jv-ID',
  su: 'su-ID',
};

export function speechCodeFor(code: string): string {
  return SPEECH_CODES[code] ?? code;
}

// Target languages are always shown strictly A–Z by their displayed name.
// The priority language keeps its badge, but it no longer jumps to the top.
export function compareLanguageNames(a: LangDef, b: LangDef): number {
  const byName = a.name.toLowerCase().localeCompare(b.name.toLowerCase(), 'id');
  return byName !== 0 ? byName : a.code.localeCompare(b.code);
}

export function sortLanguagesAlphabetically(list: LangDef[]): LangDef[] {
  return [...list].sort(compareLanguageNames);
}

export const SORTED_LANGUAGES: LangDef[] = sortLanguagesAlphabetically(LANGUAGES);

export const SAMPLE_PHRASES: Record<string, string> = {
  id: 'Halo, selamat datang di Polyglotis AI. Hari ini kita belajar berbicara dengan percaya diri.',
  en: 'Hello, welcome to Polyglotis AI. Today we are learning to speak with confidence.',
  ms: 'Hai, selamat datang ke Polyglotis AI. Hari ini kita belajar bercakap dengan yakin.',
  jv: 'Halo, sugeng rawuh ing Polyglotis AI. Dinten menika kita sinau ngomong kanthi yakin.',
  su: 'Halo, wilujeng sumping di Polyglotis AI. Ieu dinten urang diajar nyarita kalawan yakin.',
  ja: 'こんにちは、Polyglotis AIへようこそ。今日は自信を持って話すことを学びましょう。',
  ko: '안녕하세요, Polyglotis AI에 오신 것을 환영합니다. 오늘은 자신 있게 말하는 법을 배워 봅시다.',
  zh: '你好，欢迎来到 Polyglotis AI。今天我们学习自信地说话。',
  'zh-Hans': '你好，欢迎来到 Polyglotis AI。今天我们学习自信地说话。',
  'zh-Hant': '你好，歡迎來到 Polyglotis AI。今天我們學習自信地說話。',
  ar: 'مرحبا، أهلاً بك في Polyglotis AI. اليوم نتعلم أن نتحدث بثقة.',
  hi: 'नमस्ते, Polyglotis AI में आपका स्वागत है। आज हम आत्मविश्वास से बोलना सीखेंगे।',
  th: 'สวัสดี ยินดีต้อนรับสู่ Polyglotis AI วันนี้เราจะเรียนรู้การพูดอย่างมั่นใจ',
  vi: 'Xin chào, chào mừng bạn đến với Polyglotis AI. Hôm nay chúng ta học nói tự tin.',
  tl: 'Kumusta, maligayang pagdating sa Polyglotis AI. Ngayon matututo tayong magsalita nang may kumpiyansa.',
  es: 'Hola, bienvenido a Polyglotis AI. Hoy aprendemos a hablar con confianza.',
  fr: 'Bonjour, bienvenue sur Polyglotis AI. Aujourd’hui, nous apprenons à parler avec confiance.',
  de: 'Hallo, willkommen bei Polyglotis AI. Heute lernen wir, selbstbewusst zu sprechen.',
  pt: 'Olá, bem-vindo ao Polyglotis AI. Hoje aprendemos a falar com confiança.',
  it: 'Ciao, benvenuto su Polyglotis AI. Oggi impariamo a parlare con fiducia.',
  nl: 'Hallo, welkom bij Polyglotis AI. Vandaag leren we zelfverzekerd spreken.',
  ru: 'Здравствуйте, добро пожаловать в Polyglotis AI. Сегодня мы учимся говорить уверенно.',
};

export function samplePhrase(code: string): { text: string; isFallback: boolean } {
  const hit = SAMPLE_PHRASES[code];
  if (hit) return { text: hit, isFallback: false };
  // Never pass English off as another language: unpacked languages return
  // no sample text and the UI steers the learner to the Builder instead.
  return { text: '', isFallback: true };
}

// English is the first-priority language: it ships with a fuller phrase
// pack (theme, Indonesian meaning, and an approximate pronunciation hint
// for Indonesian-speaking learners) while other languages deepen later.
export const PRIORITY_LANGUAGE_CODE = 'en';

export interface EnglishPhrase {
  id: string;
  category: string;
  en: string;
  idText: string;
  hint: string;
}

export const ENGLISH_PHRASES: EnglishPhrase[] = [
  {
    id: 'welcome',
    category: 'Sapaan',
    en: 'Hello, welcome to Polyglotis AI. Today we are learning to speak with confidence.',
    idText: 'Halo, selamat datang di Polyglotis AI. Hari ini kita belajar berbicara dengan percaya diri.',
    hint: 'Bunyi kira-kira: he-lo, wel-kam tu po-li-glo-tis ei-ai. tu-dei wi ar ler-ning tu spik wid kon-fi-dens.',
  },
  {
    id: 'introduce',
    category: 'Perkenalan',
    en: 'Hello, my name is Bastian. Nice to meet you.',
    idText: 'Halo, nama saya Bastian. Senang bertemu denganmu.',
    hint: 'Bunyi kira-kira: he-lo, mai neim is bas-ti-an. nais tu mit yu.',
  },
  {
    id: 'how-are-you',
    category: 'Sapaan',
    en: 'How are you today? I am fine, thank you.',
    idText: 'Apa kabar hari ini? Kabarku baik, terima kasih.',
    hint: 'Bunyi kira-kira: hau ar yu tu-dei? ai em fain, teng-kyu.',
  },
  {
    id: 'slowly',
    category: 'Konfirmasi',
    en: 'Could you please repeat that more slowly?',
    idText: 'Bisakah kamu mengulangnya lebih pelan?',
    hint: 'Bunyi kira-kira: kud yu plis ri-pi-it det mor slo-li?',
  },
  {
    id: 'station',
    category: 'Perjalanan',
    en: 'Excuse me, where is the nearest station?',
    idText: 'Permisi, di mana stasiun terdekat?',
    hint: 'Bunyi kira-kira: eks-kyus mi, wer is de ni-res ste-syen?',
  },
  {
    id: 'restaurant',
    category: 'Restoran',
    en: 'I would like a glass of water, please.',
    idText: 'Saya mau segelas air, tolong.',
    hint: 'Bunyi kira-kira: ai wud laik a glas of wo-ter, plis.',
  },
  {
    id: 'reservation',
    category: 'Perjalanan',
    en: 'I have a reservation under the name Bastian.',
    idText: 'Saya punya reservasi atas nama Bastian.',
    hint: 'Bunyi kira-kira: ai hef a re-ser-vei-syen an-der de neim bas-ti-an.',
  },
  {
    id: 'work',
    category: 'Kerja',
    en: 'I work on mobile apps and language learning products.',
    idText: 'Saya bekerja pada aplikasi seluler dan produk pembelajaran bahasa.',
    hint: 'Bunyi kira-kira: ai work on mo-bail eps end leng-gwij ler-ning pro-daks.',
  },
  {
    id: 'daily',
    category: 'Sehari-hari',
    en: 'I practise speaking English for ten minutes every day.',
    idText: 'Saya berlatih berbicara Inggris sepuluh menit setiap hari.',
    hint: 'Bunyi kira-kira: ai prek-tis spi-king ing-glish for ten mi-nits ev-ri dei.',
  },
  {
    id: 'weather',
    category: 'Obrolan ringan',
    en: 'The weather is nice today. Shall we go for a walk?',
    idText: 'Cuaca hari ini cerah. Mau jalan-jalan?',
    hint: 'Bunyi kira-kira: de we-der is nais tu-dei. syel wi go for a wok?',
  },
  {
    id: 'thanks',
    category: 'Sapaan',
    en: 'Thank you very much for your help.',
    idText: 'Terima kasih banyak atas bantuanmu.',
    hint: 'Bunyi kira-kira: teng-kyu ve-ri mach for yor help.',
  },
  {
    id: 'closing',
    category: 'Penutup',
    en: 'See you tomorrow. Have a great day!',
    idText: 'Sampai jumpa besok. Semoga harimu menyenangkan!',
    hint: 'Bunyi kira-kira: si yu tu-mo-ro. hef a greit dei!',
  },
  {
    id: 'hobbies',
    category: 'Hobi',
    en: 'My hobby is painting on weekends. It helps me relax.',
    idText: 'Hobiku melukis pada akhir pekan. Itu membantuku rileks.',
    hint: 'Bunyi kira-kira: mai ho-bi is pein-ting on wik-ends. it helps mi ri-leks.',
  },
  {
    id: 'movies',
    category: 'Hiburan',
    en: 'I love watching movies on Friday nights with my family.',
    idText: 'Saya suka menonton film pada Jumat malam bersama keluarga.',
    hint: 'Bunyi kira-kira: ai lav wo-ching mu-vis on frai-dei naits wid mai femi-li.',
  },
  {
    id: 'food',
    category: 'Restoran',
    en: 'This food is delicious. Thank you, chef!',
    idText: 'Makanan ini enak sekali. Terima kasih, koki!',
    hint: 'Bunyi kira-kira: dis fud is de-li-syus. teng-kyu, syef!',
  },
];

// Per-language practice packs. Selecting a target language switches the
// practice text, meanings, pronunciation hints, example voice text, and
// dictation locale to that language. English phrases are never shown as
// if they belonged to another language; languages without a pack here
// show an honest empty state and steer the learner to the Builder.
export interface TargetPhrase {
  id: string;
  category: string;
  text: string;
  idText: string;
  hint: string;
  pinyin?: string;
  pronouncedLike?: string;
}

const PHRASE_META: Record<string, { category: string; meaning: string }> = {
  welcome: { category: 'Sapaan', meaning: 'Halo, selamat datang di Polyglotis AI. Hari ini kita belajar berbicara dengan percaya diri.' },
  introduce: { category: 'Perkenalan', meaning: 'Halo, nama saya Bastian. Senang bertemu denganmu.' },
  'how-are-you': { category: 'Sapaan', meaning: 'Apa kabar hari ini? Kabarku baik, terima kasih.' },
  slowly: { category: 'Konfirmasi', meaning: 'Bisakah kamu mengulangnya lebih pelan?' },
  station: { category: 'Perjalanan', meaning: 'Permisi, di mana stasiun terdekat?' },
  restaurant: { category: 'Restoran', meaning: 'Saya mau segelas air, tolong.' },
  reservation: { category: 'Perjalanan', meaning: 'Saya punya reservasi atas nama Bastian.' },
  work: { category: 'Kerja', meaning: 'Saya bekerja pada aplikasi seluler dan produk pembelajaran bahasa.' },
  daily: { category: 'Sehari-hari', meaning: 'Saya berlatih berbicara Inggris sepuluh menit setiap hari.' },
  weather: { category: 'Obrolan ringan', meaning: 'Cuaca hari ini cerah. Mau jalan-jalan?' },
  thanks: { category: 'Sapaan', meaning: 'Terima kasih banyak atas bantuanmu.' },
  closing: { category: 'Penutup', meaning: 'Sampai jumpa besok. Semoga harimu menyenangkan!' },
  hobbies: { category: 'Hobi', meaning: 'Hobiku melukis pada akhir pekan. Itu membantuku rileks.' },
  movies: { category: 'Hiburan', meaning: 'Saya suka menonton film pada Jumat malam bersama keluarga.' },
  food: { category: 'Restoran', meaning: 'Makanan ini enak sekali. Terima kasih, koki!' },
};

type PhraseTuple = [id: string, text: string, hint?: string, pinyin?: string, pronouncedLike?: string];

function packOf(rows: PhraseTuple[]): TargetPhrase[] {
  return rows.map(([id, text, hint, pinyin, pronouncedLike]) => ({
    id,
    category: PHRASE_META[id]?.category ?? 'Umum',
    text,
    idText: PHRASE_META[id]?.meaning ?? '',
    hint: hint ?? '',
    ...(pinyin ? { pinyin } : {}),
    ...(pronouncedLike ? { pronouncedLike } : {}),
  }));
}

const VIETNAMESE_PHRASES: PhraseTuple[] = [
  ['welcome', 'Xin chào, chào mừng bạn đến với Polyglotis AI. Hôm nay chúng ta học nói tự tin.', 'Bunyi kira-kira: sin-chao, chao-mung ban den voi Po-ly-glo-tis Ai-Ai. hom-nay chung-ta hoc noi tu-tin.'],
  ['introduce', 'Xin chào, tên tôi là Bastian. Rất vui được gặp bạn.', 'Bunyi kira-kira: sin-chao, ten toi la Bas-ti-an. rat vui duoc gap ban.'],
  ['how-are-you', 'Hôm nay bạn có khỏe không? Tôi khỏe, cảm ơn bạn.', 'Bunyi kira-kira: hom-nay ban co khoe khong? toi khoe, cam-on ban.'],
  ['slowly', 'Bạn có thể nhắc lại chậm hơn được không?', 'Bunyi kira-kira: ban co the nhac lai cham hon duoc khong?'],
  ['station', 'Xin lỗi, ga gần nhất ở đâu?', 'Bunyi kira-kira: sin-loi, ga gan nhat o dau?'],
  ['restaurant', 'Cho tôi một ly nước, làm ơn.', 'Bunyi kira-kira: cho toi mot ly nuoc, lam-on.'],
  ['reservation', 'Tôi đã đặt chỗ dưới tên Bastian.', 'Bunyi kira-kira: toi da dat cho duoi ten Bas-ti-an.'],
  ['work', 'Tôi làm các ứng dụng di động và sản phẩm học ngôn ngữ.', 'Bunyi kira-kira: toi lam cac ung dung di dong va san pham hoc ngon-ngu.'],
  ['daily', 'Tôi luyện nói tiếng Anh mười phút mỗi ngày.', 'Bunyi kira-kira: toi luyen noi tieng Anh muoi phut moi ngay.'],
  ['weather', 'Hôm nay thời tiết đẹp. Chúng ta đi dạo nhé?', 'Bunyi kira-kira: hom-nay thoi-tiet dep. chung-ta di dao nhe?'],
  ['thanks', 'Cảm ơn bạn rất nhiều vì đã giúp đỡ.', 'Bunyi kira-kira: cam-on ban rat nhieu vi da giup-do.'],
  ['closing', 'Hẹn gặp bạn ngày mai. Chúc bạn một ngày vui vẻ!', 'Bunyi kira-kira: hen gap ban ngay mai. chuc ban mot ngay vui-ve!'],
  ['hobbies', 'Sở thích của tôi là vẽ tranh vào cuối tuần. Nó giúp tôi thư giãn.', 'Bunyi kira-kira: so-thich cua-toi la ve tranh vao cuoi-tuan. no giup-toi thu-gian.'],
  ['movies', 'Tôi thích xem phim vào tối thứ Sáu cùng gia đình.', 'Bunyi kira-kira: toi thich xem phim vao toi thu-sau cung gia-dinh.'],
  ['food', 'Món ăn này rất ngon. Cảm ơn đầu bếp!', 'Bunyi kira-kira: mon-an nay rat ngon. cam-on dau-bep!'],
];

const ZH_HANS_IDS = ['welcome', 'introduce', 'how-are-you', 'slowly', 'station', 'restaurant', 'reservation', 'work', 'daily', 'weather', 'thanks', 'closing', 'hobbies', 'movies', 'food'];
const ZH_HANS_TEXTS = [
  '你好，欢迎来到 Polyglotis AI。今天我们学习自信地说话。',
  '你好，我叫 Bastian。很高兴认识你。',
  '你今天怎么样？我很好，谢谢。',
  '你能再慢一点说一遍吗？',
  '请问，最近的车站在哪里？',
  '请给我一杯水，谢谢。',
  '我用 Bastian 的名字预订了。',
  '我做手机应用和语言学习产品。',
  '我每天练习说英语十分钟。',
  '今天天气很好。我们去散步吧？',
  '非常感谢你的帮助。',
  '明天见。祝你有美好的一天！',
  '我的爱好是周末画画。它让我放松。',
  '我喜欢周五晚上和家人一起看电影。',
  '这道菜很好吃。谢谢厨师！',
];
const ZH_HANS_HINTS = [
  'Bunyi kira-kira: ni-hao, huan-ying lai-dao Po-ly-glo-tis Ai-Ai. jin-tian wo-men xue-xi zi-xin de shuo-hua.',
  'Bunyi kira-kira: ni-hao, wo jiao Bas-ti-an. hen-gao-xing ren-shi ni.',
  'Bunyi kira-kira: ni jin-tian zen-me-yang? wo hen hao, xie-xie.',
  'Bunyi kira-kira: ni neng zai man yi-dian shuo yi-bian ma?',
  'Bunyi kira-kira: qing-wen, zui-jin de che-zhan zai na-li?',
  'Bunyi kira-kira: qing gei wo yi bei shui, xie-xie.',
  'Bunyi kira-kira: wo yong de ming-zi yu-ding le.',
  'Bunyi kira-kira: wo zuo shou-ji ying-yong he yu-yan xue-xi chan-pin.',
  'Bunyi kira-kira: wo mei-tian lian-xi shuo Ying-yu shi fen-zhong.',
  'Bunyi kira-kira: jin-tian tian-qi hen hao. wo-men qu san-bu ba?',
  'Bunyi kira-kira: fei-chang gan-xie ni de bang-zhu.',
  'Bunyi kira-kira: ming-tian jian. zhu ni you mei-hao de yi-tian!',
  'Bunyi kira-kira: wo de ai-hao shi zhou-mo hua-hua. ta rang wo fang-song.',
  'Bunyi kira-kira: wo xi-huan zhou-wu wan-shang he jia-ren yi-qi kan dian-ying.',
  'Bunyi kira-kira: zhe dao cai hen hao-chi. xie-xie chu-shi!',
];
const ZH_HANS_PINYIN = [
  'Nǐ hǎo, huānyíng láidào Polyglotis AI. Jīntiān wǒmen xuéxí zìxìn de shuōhuà.',
  'Nǐ hǎo, wǒ jiào Bastian. Hěn gāoxìng rènshi nǐ.',
  'Nǐ jīntiān zěnmeyàng? Wǒ hěn hǎo, xièxie.',
  'Nǐ néng zài màn yìdiǎn shuō yí biàn ma?',
  'Qǐngwèn, zuìjìn de chēzhàn zài nǎlǐ?',
  'Qǐng gěi wǒ yì bēi shuǐ, xièxie.',
  'Wǒ yòng Bastian de míngzi yùdìng le.',
  'Wǒ zuò shǒujī yìngyòng hé yǔyán xuéxí chǎnpǐn.',
  'Wǒ měitiān liànxí shuō Yīngyǔ shí fēnzhōng.',
  'Jīntiān tiānqì hěn hǎo. Wǒmen qù sànbù ba?',
  'Fēicháng gǎnxiè nǐ de bāngzhù.',
  'Míngtiān jiàn. Zhù nǐ yǒu měihǎo de yì tiān!',
  'Wǒ de àihào shì zhōumò huàhua. Tā ràng wǒ fàngsōng.',
  'Wǒ xǐhuan Zhōuwǔ wǎnshang hé jiārén yìqǐ kàn diànyǐng.',
  'Zhè dào cài hěn hǎochī. Xièxie chúshī!',
];
const ZH_HANS_PRONOUNCED = [
  'ni hao, huan ying lai tao Polyglotis AI. jin thian wo men sye si tse sin te shuo hua.',
  'ni hao, wo jiao Bastian. hen gao sing ren she ni.',
  'ni jin thian tsen me yang? wo hen hao, sye sye.',
  'ni neng tsai man yi tiyen shuo yi pian ma?',
  'tcing wen, tsui jin te ce chan tsai na li?',
  'tcing gei wo yi pei shui, sye sye.',
  'wo yung Bastian te ming tse yu ting le.',
  'wo cuo shou ji ying yung hke yu yan sye si chan phin.',
  'wo mei thian lyan si shuo ying yu shi fen chung.',
  'jin thian thian tci hen hao. wo men tcyu san pu pa?',
  'fei chang gan sye ni te pang ju.',
  'ming thian jian. ju ni you mei hao te yi thian!',
  'wo te ai hao shi chou mo hua hua. tha rang wo fang song.',
  'wo si huan chou wu wan shang hke cya ren yi tci khan tiyen ying.',
  'je tao cai hen hao chi. sye sye chu shi!',
];
const CHINESE_SIMPLIFIED_PHRASES: PhraseTuple[] = ZH_HANS_IDS.map((id, i) => [id, ZH_HANS_TEXTS[i]!, ZH_HANS_HINTS[i]!, ZH_HANS_PINYIN[i]!, ZH_HANS_PRONOUNCED[i]!] as PhraseTuple);

const ZH_HANT_TEXTS = [
  '你好，歡迎來到 Polyglotis AI。今天我們學習自信地說話。',
  '你好，我叫 Bastian。很高興認識你。',
  '你今天怎麼樣？我很好，謝謝。',
  '你能再慢一點說一遍嗎？',
  '請問，最近的車站在哪裡？',
  '請給我一杯水，謝謝。',
  '我用 Bastian 的名字預訂了。',
  '我做手機應用和語言學習產品。',
  '我每天練習說英語十分鐘。',
  '今天天氣很好。我們去散步吧？',
  '非常感謝你的幫助。',
  '明天見。祝你有美好的一天！',
  '我的愛好是週末畫畫。它讓我放鬆。',
  '我喜歡週五晚上和家人一起看電影。',
  '這道菜很好吃。謝謝廚師！',
];
const CHINESE_TRADITIONAL_PHRASES: PhraseTuple[] = ZH_HANS_IDS.map((id, i) => [id, ZH_HANT_TEXTS[i]!, ZH_HANS_HINTS[i]!, ZH_HANS_PINYIN[i]!, ZH_HANS_PRONOUNCED[i]!] as PhraseTuple);

// Starter packs (11 core phrases) for the other priority languages.
const STARTER_PACKS: Record<string, PhraseTuple[]> = {
  id: [
    ['welcome', 'Halo, selamat datang di Polyglotis AI. Hari ini kita belajar berbicara dengan percaya diri.', 'Dibaca sesuai tulisan.'],
    ['introduce', 'Halo, nama saya Bastian. Senang bertemu denganmu.'],
    ['how-are-you', 'Apa kabar hari ini? Kabarku baik, terima kasih.'],
    ['station', 'Permisi, di mana stasiun terdekat?'],
    ['restaurant', 'Saya mau segelas air, tolong.'],
    ['work', 'Saya bekerja pada aplikasi seluler dan produk pembelajaran bahasa.'],
    ['daily', 'Saya berlatih berbicara Inggris sepuluh menit setiap hari.'],
    ['hobbies', 'Hobiku melukis pada akhir pekan. Itu membantuku rileks.'],
    ['movies', 'Saya suka menonton film pada Jumat malam bersama keluarga.'],
    ['thanks', 'Terima kasih banyak atas bantuanmu.'],
    ['closing', 'Sampai jumpa besok. Semoga harimu menyenangkan!'],
  ],
  ms: [
    ['welcome', 'Hai, selamat datang ke Polyglotis AI. Hari ini kita belajar bercakap dengan yakin.'],
    ['introduce', 'Hai, nama saya Bastian. Senang berjumpa dengan awak.'],
    ['how-are-you', 'Apa khabar hari ini? Khabar saya baik, terima kasih.'],
    ['station', 'Maaf, di mana stesen terdekat?'],
    ['restaurant', 'Saya mahu segelas air, tolong.'],
    ['work', 'Saya bekerja pada aplikasi mudah alih dan produk pembelajaran bahasa.'],
    ['daily', 'Saya berlatih bercakap Inggeris sepuluh minit setiap hari.'],
    ['hobbies', 'Hobi saya melukis pada hujung minggu. Ia membantu saya berehat.'],
    ['movies', 'Saya suka menonton filem pada malam Jumaat bersama keluarga.'],
    ['thanks', 'Terima kasih banyak atas bantuan anda.'],
    ['closing', 'Jumpa esok. Semoga hari anda menyenangkan!'],
  ],
  jv: [
    ['welcome', 'Halo, sugeng rawuh ing Polyglotis AI. Dinten menika kita sinau ngomong kanthi yakin.'],
    ['introduce', 'Halo, nama kula Bastian. Seneng ketemu sampeyan.'],
    ['how-are-you', 'Pripun kabar sampeyan dinten menika? Kabar kula sae, matur nuwun.'],
    ['station', 'Nyuwun sewu, pundi stasiun paling celak?'],
    ['restaurant', 'Kula pengin segelas toya, mangga.'],
    ['work', 'Kula nyambut damel ing aplikasi seluler lan produk sinau basa.'],
    ['daily', 'Kula latihan ngomong Inggris sepuluh menit saben dinten.'],
    ['hobbies', 'Hobi kula nglukis ing akhir pekan. Menika maringi kula tentrem.'],
    ['movies', 'Kula seneng nonton film ing Jumat ndalu sareng kulawarga.'],
    ['thanks', 'Matur nuwun sanget pitulunganipun.'],
    ['closing', 'Sampun rumiyin, ngantos mbenjing. Mugi dinten sampeyan sae!'],
  ],
  su: [
    ['welcome', 'Halo, wilujeng sumping di Polyglotis AI. Ieu dinten urang diajar nyarita kalawan yakin.'],
    ['introduce', 'Halo, nami abdi Bastian. Bingah tepang sareng anjeun.'],
    ['how-are-you', 'Kumaha damang dinten ieu? Abdi damang, hatur nuhun.'],
    ['station', 'Punten, di mana setasion pangcaketna?'],
    ['restaurant', 'Abdi hoyong sagelas cai, punten.'],
    ['work', 'Abdi damel dina aplikasi seluler sareng produk diajar basa.'],
    ['daily', 'Abdi latihan nyarita Inggeris sapuluh menit unggal dinten.'],
    ['hobbies', 'Hobi abdi ngalukis dina tungtung minggu. Éta ngabantosan abdi santai.'],
    ['movies', 'Abdi resep nonton pilem dina peuting Jumaah sareng kulawarga.'],
    ['thanks', 'Hatur nuhun pisan kana bantosanana.'],
    ['closing', 'Nepang deui énjing. Wilujeng dinten anu saé!'],
  ],
  ja: [
    ['welcome', 'こんにちは、Polyglotis AIへようこそ。今日は自信を持って話すことを学びましょう。', 'Bunyi kira-kira: kon-ni-ci-wa, Po-ly-glo-tis Ai-Ai e yo-ko-so. kyo wa ji-shin o motte hanasu koto o manabimasho.'],
    ['introduce', 'こんにちは、私の名前はバスティアンです。会えてうれしいです。', 'Bunyi kira-kira: kon-ni-ci-wa, watashi no namae wa Basutian desu. ae-te ureshii desu.'],
    ['how-are-you', '今日は元気ですか？私は元気です、ありがとう。', 'Bunyi kira-kira: kyo wa genki desu ka? watashi wa genki desu, arigato.'],
    ['station', 'すみません、一番近い駅はどこですか？', 'Bunyi kira-kira: su-mi-ma-sen, ichiban chikai eki wa doko desu ka?'],
    ['restaurant', '水を一杯ください。', 'Bunyi kira-kira: mizu o ippai kudasai.'],
    ['work', 'モバイルアプリと言語学習プロダクトで働いています。'],
    ['daily', '私は毎日10分、英語を話す練習をします。'],
    ['hobbies', '週末は絵を描くのが趣味です。リラックスできます。'],
    ['movies', '金曜の夜に家族と映画を見るのが好きです。'],
    ['thanks', '助けてくれてありがとうございます。'],
    ['closing', 'また明日。良い一日を！'],
  ],
  ko: [
    ['welcome', '안녕하세요, Polyglotis AI에 오신 것을 환영합니다. 오늘은 자신 있게 말하는 법을 배워 봅시다.', 'Bunyi kira-kira: an-nyeong-ha-se-yo, Po-ly-glo-tis Ai-Ai-e o-sin geot-eul hwan-yeong-ham-ni-da.'],
    ['introduce', '안녕하세요, 제 이름은 바스티안입니다. 만나서 반갑습니다.', 'Bunyi kira-kira: je i-reum-eun Ba-seu-ti-an-im-ni-da. man-na-seo ban-gap-seum-ni-da.'],
    ['how-are-you', '오늘 기분은 어때요? 저는 잘 지내요, 감사합니다.'],
    ['station', '실례합니다, 가장 가까운 역은 어디예요?'],
    ['restaurant', '물 한 잔 주세요.'],
    ['work', '저는 모바일 앱과 언어 학습 제품을 만듭니다.'],
    ['daily', '저는 매일 10분씩 영어로 말하는 연습을 합니다.'],
    ['hobbies', '제 취미는 주말에 그림을 그리는 것입니다. 마음이 편해집니다.'],
    ['movies', '저는 금요일 밤에 가족과 영화를 보는 것을 좋아합니다.'],
    ['thanks', '도와주셔서 정말 감사합니다.'],
    ['closing', '내일 뵙겠습니다. 좋은 하루 보내세요!'],
  ],
  ar: [
    ['welcome', 'مرحبا، أهلاً بك في Polyglotis AI. اليوم نتعلم أن نتحدث بثقة.'],
    ['introduce', 'مرحبا، اسمي باستيان. سعيد بلقائك.'],
    ['how-are-you', 'هل أنت بخير اليوم؟ أنا بخير، شكرا لك.'],
    ['station', 'عفوا، أين أقرب محطة؟'],
    ['restaurant', 'أود كوبا من الماء من فضلك.'],
    ['work', 'أعمل على تطبيقات الجوال ومنتجات تعلم اللغة.'],
    ['daily', 'أمارس التحدث بالإنجليزية عشر دقائق كل يوم.'],
    ['hobbies', 'هوايتي الرسم في عطلات نهاية الأسبوع. تساعدني على الاسترخاء.'],
    ['movies', 'أحب مشاهدة الأفلام مساء الجمعة مع عائلتي.'],
    ['thanks', 'شكرا جزيلا لك على مساعدتك.'],
    ['closing', 'أراك غدا. أتمنى لك يوما سعيدا!'],
  ],
  hi: [
    ['welcome', 'नमस्ते, Polyglotis AI में आपका स्वागत है। आज हम आत्मविश्वास से बोलना सीखेंगे।'],
    ['introduce', 'नमस्ते, मेरा नाम बास्टियन है। आपसे मिलकर अच्छा लगा।'],
    ['how-are-you', 'आज आप कैसे हैं? मैं ठीक हूँ, धन्यवाद।'],
    ['station', 'माफ़ कीजिए, सबसे निकट स्टेशन कहाँ है?'],
    ['restaurant', 'कृपया मुझे एक गिलास पानी दीजिए।'],
    ['work', 'मैं मोबाइल ऐप और भाषा सीखने के उत्पादों पर काम करता हूँ।'],
    ['daily', 'मैं हर दिन दस मिनट अंग्रेज़ी बोलने का अभ्यास करता हूँ।'],
    ['hobbies', 'मेरा शौक सप्ताहांत पर चित्र बनाना है। इससे मुझे आराम मिलता है।'],
    ['movies', 'मुझे शुक्रवार की रात अपने परिवार के साथ फ़िल्म देखना पसंद है।'],
    ['thanks', 'आपकी मदद के लिए बहुत धन्यवाद।'],
    ['closing', 'कल मिलते हैं। आपका दिन शुभ हो!'],
  ],
  th: [
    ['welcome', 'สวัสดี ยินดีต้อนรับสู่ Polyglotis AI วันนี้เราจะเรียนรู้การพูดอย่างมั่นใจ'],
    ['introduce', 'สวัสดีครับ ผมชื่อบาสเตียน ยินดีที่ได้พบคุณ'],
    ['how-are-you', 'วันนี้คุณสบายดีไหม? ผมสบายดี ขอบคุณครับ'],
    ['station', 'ขอโทษครับ สถานีที่ใกล้ที่สุดอยู่ที่ไหน?'],
    ['restaurant', 'ขอน้ำหนึ่งแก้วครับ'],
    ['work', 'ผมทำงานเกี่ยวกับแอปมือถือและผลิตภัณฑ์เรียนภาษา'],
    ['daily', 'ผมฝึกพูดภาษาอังกฤษวันละสิบนาที'],
    ['hobbies', 'งานอดิเรกของผมคือวาดภาพในวันหยุดสุดสัปดาห์ ช่วยผ่อนคลาย'],
    ['movies', 'ผมชอบดูหนังคืนวันศุกร์กับครอบครัว'],
    ['thanks', 'ขอบคุณมากสำหรับความช่วยเหลือ'],
    ['closing', 'แล้วพบกันพรุ่งนี้ ขอให้เป็นวันที่ดี!'],
  ],
  tl: [
    ['welcome', 'Kumusta, maligayang pagdating sa Polyglotis AI. Ngayon matututo tayong magsalita nang may kumpiyansa.'],
    ['introduce', 'Kumusta, ako si Bastian. Ikinagagalak kitang makilala.'],
    ['how-are-you', 'Kumusta ka ngayon? Ayos lang ako, salamat.'],
    ['station', 'Paumanhin, saan ang pinakamalapit na istasyon?'],
    ['restaurant', 'Gusto ko ng isang basong tubig, pakiusap.'],
    ['work', 'Nagtatrabaho ako sa mga mobile app at produkto sa pagkatuto ng wika.'],
    ['daily', 'Nagsasanay akong magsalita ng Ingles ng sampung minuto araw-araw.'],
    ['hobbies', 'Ang libangan ko ay magpinta tuwing katapusan ng linggo. Nakakarelax ito.'],
    ['movies', 'Gusto kong manood ng mga pelikula tuwing Biyernes ng gabi kasama ang pamilya ko.'],
    ['thanks', 'Maraming salamat sa tulong mo.'],
    ['closing', 'Magkita-kita tayo bukas. Magandang araw!'],
  ],
  es: [
    ['welcome', 'Hola, bienvenido a Polyglotis AI. Hoy aprendemos a hablar con confianza.'],
    ['introduce', 'Hola, me llamo Bastian. Encantado de conocerte.'],
    ['how-are-you', '¿Cómo estás hoy? Estoy bien, gracias.'],
    ['station', 'Perdón, ¿dónde está la estación más cercana?'],
    ['restaurant', 'Quisiera un vaso de agua, por favor.'],
    ['work', 'Trabajo en aplicaciones móviles y productos de aprendizaje de idiomas.'],
    ['daily', 'Practico hablar inglés diez minutos cada día.'],
    ['hobbies', 'Mi pasatiempo es pintar los fines de semana. Me ayuda a relajarme.'],
    ['movies', 'Me encanta ver películas los viernes por la noche con mi familia.'],
    ['thanks', 'Muchas gracias por tu ayuda.'],
    ['closing', 'Hasta mañana. ¡Que tengas un gran día!'],
  ],
  fr: [
    ['welcome', 'Bonjour, bienvenue sur Polyglotis AI. Aujourd’hui, nous apprenons à parler avec confiance.'],
    ['introduce', 'Bonjour, je m’appelle Bastian. Enchanté de te rencontrer.'],
    ['how-are-you', 'Comment vas-tu aujourd’hui ? Je vais bien, merci.'],
    ['station', 'Excuse-moi, où est la gare la plus proche ?'],
    ['restaurant', 'Je voudrais un verre d’eau, s’il te plaît.'],
    ['work', 'Je travaille sur des applications mobiles et des produits d’apprentissage des langues.'],
    ['daily', 'Je pratique l’anglais dix minutes chaque jour.'],
    ['hobbies', 'Mon passe-temps, c’est peindre le week-end. Ça m’aide à me détendre.'],
    ['movies', 'J’adore regarder des films le vendredi soir avec ma famille.'],
    ['thanks', 'Merci beaucoup pour ton aide.'],
    ['closing', 'À demain. Passe une excellente journée !'],
  ],
  de: [
    ['welcome', 'Hallo, willkommen bei Polyglotis AI. Heute lernen wir, selbstbewusst zu sprechen.'],
    ['introduce', 'Hallo, ich heiße Bastian. Freut mich, dich kennenzulernen.'],
    ['how-are-you', 'Wie geht es dir heute? Mir geht es gut, danke.'],
    ['station', 'Entschuldigung, wo ist der nächste Bahnhof?'],
    ['restaurant', 'Ich hätte gern ein Glas Wasser, bitte.'],
    ['work', 'Ich arbeite an mobilen Apps und Sprachlernprodukten.'],
    ['daily', 'Ich übe jeden Tag zehn Minuten, Englisch zu sprechen.'],
    ['hobbies', 'Mein Hobby ist Malen am Wochenende. Das hilft mir, mich zu entspannen.'],
    ['movies', 'Ich schaue freitags abends gern Filme mit meiner Familie.'],
    ['thanks', 'Vielen Dank für deine Hilfe.'],
    ['closing', 'Bis morgen. Hab einen schönen Tag!'],
  ],
  pt: [
    ['welcome', 'Olá, bem-vindo ao Polyglotis AI. Hoje aprendemos a falar com confiança.'],
    ['introduce', 'Olá, meu nome é Bastian. Prazer em conhecê-lo.'],
    ['how-are-you', 'Como você está hoje? Estou bem, obrigado.'],
    ['station', 'Com licença, onde fica a estação mais próxima?'],
    ['restaurant', 'Eu gostaria de um copo de água, por favor.'],
    ['work', 'Trabalho com aplicativos móveis e produtos de aprendizagem de idiomas.'],
    ['daily', 'Pratico falar inglês dez minutos todos os dias.'],
    ['hobbies', 'Meu passatempo é pintar nos fins de semana. Isso me ajuda a relaxar.'],
    ['movies', 'Adoro assistir a filmes nas noites de sexta-feira com minha família.'],
    ['thanks', 'Muito obrigado pela sua ajuda.'],
    ['closing', 'Até amanhã. Tenha um ótimo dia!'],
  ],
  it: [
    ['welcome', 'Ciao, benvenuto su Polyglotis AI. Oggi impariamo a parlare con fiducia.'],
    ['introduce', 'Ciao, mi chiamo Bastian. Piacere di conoscerti.'],
    ['how-are-you', 'Come stai oggi? Sto bene, grazie.'],
    ['station', 'Scusa, dov’è la stazione più vicina?'],
    ['restaurant', 'Vorrei un bicchiere d’acqua, per favore.'],
    ['work', 'Lavoro su app mobili e prodotti per l’apprendimento delle lingue.'],
    ['daily', 'Mi alleno a parlare inglese dieci minuti al giorno.'],
    ['hobbies', 'Il mio hobby è dipingere nei fine settimana. Mi aiuta a rilassarmi.'],
    ['movies', 'Amo guardare film il venerdì sera con la mia famiglia.'],
    ['thanks', 'Grazie mille per il tuo aiuto.'],
    ['closing', 'A domani. Buona giornata!'],
  ],
  nl: [
    ['welcome', 'Hallo, welkom bij Polyglotis AI. Vandaag leren we zelfverzekerd spreken.'],
    ['introduce', 'Hallo, mijn naam is Bastian. Leuk je te ontmoeten.'],
    ['how-are-you', 'Hoe gaat het vandaag met je? Het gaat goed, dank je.'],
    ['station', 'Pardon, waar is het dichtstbijzijnde station?'],
    ['restaurant', 'Ik wil graag een glas water, alstublieft.'],
    ['work', 'Ik werk aan mobiele apps en taalproducten.'],
    ['daily', 'Ik oefen elke dag tien minuten Engels spreken.'],
    ['hobbies', 'Mijn hobby is schilderen in het weekend. Het helpt me ontspannen.'],
    ['movies', 'Ik kijk graag films op vrijdagavond met mijn familie.'],
    ['thanks', 'Heel erg bedankt voor je hulp.'],
    ['closing', 'Tot morgen. Fijne dag!'],
  ],
  ru: [
    ['welcome', 'Здравствуйте, добро пожаловать в Polyglotis AI. Сегодня мы учимся говорить уверенно.'],
    ['introduce', 'Здравствуйте, меня зовут Бастиан. Приятно познакомиться.'],
    ['how-are-you', 'Как ваши дела сегодня? У меня всё хорошо, спасибо.'],
    ['station', 'Извините, где ближайшая станция?'],
    ['restaurant', 'Я бы хотел стакан воды, пожалуйста.'],
    ['work', 'Я работаю над мобильными приложениями и языковыми продуктами.'],
    ['daily', 'Я каждый день практикую английский по десять минут.'],
    ['hobbies', 'Моё хобби — рисовать по выходным. Это помогает мне расслабиться.'],
    ['movies', 'Я люблю смотреть фильмы в пятницу вечером с семьёй.'],
    ['thanks', 'Большое спасибо за вашу помощь.'],
    ['closing', 'Увидимся завтра. Хорошего дня!'],
  ],
};

export const LANGUAGE_PACKS: Record<string, TargetPhrase[]> = {
  en: ENGLISH_PHRASES.map((p) => ({ id: p.id, category: p.category, text: p.en, idText: p.idText, hint: p.hint })),
  vi: packOf(VIETNAMESE_PHRASES),
  'zh-Hans': packOf(CHINESE_SIMPLIFIED_PHRASES),
  'zh-Hant': packOf(CHINESE_TRADITIONAL_PHRASES),
  zh: packOf(CHINESE_SIMPLIFIED_PHRASES),
  ...Object.fromEntries(Object.entries(STARTER_PACKS).map(([code, rows]) => [code, packOf(rows)])),
};

export function phrasePackFor(code: string): TargetPhrase[] | null {
  return LANGUAGE_PACKS[code] ?? null;
}

export function phraseFor(code: string, phraseId: string): TargetPhrase | null {
  const pack = phrasePackFor(code);
  if (!pack) return null;
  return pack.find((p) => p.id === phraseId) ?? pack[0]!;
}

// Two-speaker conversation units for the Belajar tab. The unit dialogues
// ship first for English (the priority language). For any other target
// language the UI shows an honest not-yet-available note and steers the
// learner to the Builder instead of presenting English as that language.
export interface ConversationUnitLine {
  speaker: 'A' | 'B';
  text: string;
  idText: string;
  pinyin?: string;
  pronouncedLike?: string;
}

export interface ConversationUnit {
  id: string;
  title: string;
  subtitleId: string;
  speakerA: string;
  speakerB: string;
  lines: ConversationUnitLine[];
}

function conversationLine(speaker: 'A' | 'B', text: string, idText: string): ConversationUnitLine {
  return { speaker, text, idText };
}

export const CONVERSATION_UNITS: ConversationUnit[] = [
  {
    id: 'greetings-introduction',
    title: 'Greetings & Introduction',
    subtitleId: 'Sapaan dan perkenalan',
    speakerA: 'Maya',
    speakerB: 'Rian',
    lines: [
      conversationLine('A', 'Hello! How are you today?', 'Halo! Apa kabarmu hari ini?'),
      conversationLine('B', "Hi! I'm Rian. Nice to meet you.", 'Hai! Saya Rian. Senang bertemu denganmu.'),
      conversationLine('A', "I'm Maya. Where are you from?", 'Saya Maya. Kamu dari mana?'),
      conversationLine('B', "I'm from Jakarta. And you?", 'Saya dari Jakarta. Kamu bagaimana?'),
    ],
  },
  {
    id: 'favorite-food',
    title: 'Favorite Food',
    subtitleId: 'About Favorite Food · Makanan favorit',
    speakerA: 'Maya',
    speakerB: 'Rian',
    lines: [
      conversationLine('A', "What's your favorite food?", 'Apa makanan favoritmu?'),
      conversationLine('B', "I love rendang. It's rich and spicy.", 'Saya suka rendang. Rasanya kaya dan pedas.'),
      conversationLine('A', 'Me too! I could eat rendang every day.', 'Saya juga! Saya bisa makan rendang setiap hari.'),
      conversationLine('B', 'Do you like it spicy or mild?', 'Kamu suka yang pedas atau tidak pedas?'),
      conversationLine('A', "Spicy, please. With warm rice, it's perfect!", 'Pedas, tolong. Dengan nasi hangat, sempurna!'),
    ],
  },
  {
    id: 'asking-for-help',
    title: 'Asking for Help',
    subtitleId: 'Meminta bantuan dengan sopan',
    speakerA: 'Maya',
    speakerB: 'Rian',
    lines: [
      conversationLine('A', 'Excuse me, could you help me, please?', 'Permisi, bisakah kamu membantuku?'),
      conversationLine('B', 'Of course. What do you need?', 'Tentu. Apa yang kamu butuhkan?'),
      conversationLine('A', 'Could you please repeat that more slowly?', 'Bisakah kamu mengulangnya lebih pelan?'),
      conversationLine('B', "Sure. Let's try again, slowly.", 'Tentu. Kita coba lagi, pelan-pelan.'),
      conversationLine('A', 'Thank you very much for your help.', 'Terima kasih banyak atas bantuanmu.'),
    ],
  },
  {
    id: 'daily-routine',
    title: 'Daily Routine',
    subtitleId: 'Rutinitas sehari-hari',
    speakerA: 'Maya',
    speakerB: 'Rian',
    lines: [
      conversationLine('A', 'What time do you wake up every day?', 'Jam berapa kamu bangun setiap hari?'),
      conversationLine('B', 'I wake up at five in the morning.', 'Saya bangun jam lima pagi.'),
      conversationLine('A', 'I practise speaking English for ten minutes every day.', 'Saya berlatih berbicara Inggris sepuluh menit setiap hari.'),
      conversationLine('B', "That's great. Small steps every day work.", 'Bagus sekali. Langkah kecil setiap hari itu berhasil.'),
    ],
  },
  {
    id: 'family',
    title: 'Family',
    subtitleId: 'Keluarga',
    speakerA: 'Maya',
    speakerB: 'Rian',
    lines: [
      conversationLine('A', 'Tell me about your family.', 'Ceritakan tentang keluargamu.'),
      conversationLine('B', 'I live with my parents and my sister.', 'Saya tinggal dengan orang tua dan adik saya.'),
      conversationLine('A', 'Do you often have dinner with your family?', 'Apakah kamu sering makan malam dengan keluargamu?'),
      conversationLine('B', 'Yes, we eat together every evening.', 'Ya, kami makan bersama setiap malam.'),
    ],
  },
  {
    id: 'hobbies',
    title: 'Hobbies',
    subtitleId: 'Hobi dan waktu luang',
    speakerA: 'Maya',
    speakerB: 'Rian',
    lines: [
      conversationLine('A', 'What is your hobby?', 'Apa hobimu?'),
      conversationLine('B', 'My hobby is painting on weekends. It helps me relax.', 'Hobiku melukis pada akhir pekan. Itu membantuku rileks.'),
      conversationLine('A', 'That sounds fun. Do you paint with friends?', 'Kedengarannya seru. Kamu melukis dengan teman?'),
      conversationLine('B', 'Sometimes. We paint in the park together.', 'Kadang-kadang. Kami melukis bersama di taman.'),
    ],
  },
  {
    id: 'travel-directions',
    title: 'Travel & Asking Directions',
    subtitleId: 'Perjalanan dan bertanya arah',
    speakerA: 'Maya',
    speakerB: 'Rian',
    lines: [
      conversationLine('A', 'Excuse me, where is the nearest station?', 'Permisi, di mana stasiun terdekat?'),
      conversationLine('B', "It's over there, next to the market.", 'Di sana, di sebelah pasar.'),
      conversationLine('A', 'Thank you. I have a reservation under the name Bastian.', 'Terima kasih. Saya punya reservasi atas nama Bastian.'),
      conversationLine('B', 'Welcome! Your room is ready.', 'Selamat datang! Kamarmu sudah siap.'),
    ],
  },
  {
    id: 'restaurant-ordering',
    title: 'Restaurant & Ordering Food',
    subtitleId: 'Di restoran dan memesan makanan',
    speakerA: 'Maya',
    speakerB: 'Rian',
    lines: [
      conversationLine('A', 'I would like a glass of water, please.', 'Saya mau segelas air, tolong.'),
      conversationLine('B', 'Would you like anything to eat?', 'Apakah kamu mau makanan juga?'),
      conversationLine('A', 'This food is delicious. Thank you, chef!', 'Makanan ini enak sekali. Terima kasih, koki!'),
      conversationLine('B', "You're welcome. Enjoy your meal!", 'Sama-sama. Selamat makan!'),
    ],
  },
  {
    id: 'shopping',
    title: 'Shopping',
    subtitleId: 'Belanja',
    speakerA: 'Maya',
    speakerB: 'Rian',
    lines: [
      conversationLine('A', 'How much is this bag?', 'Berapa harga tas ini?'),
      conversationLine('B', "It's one hundred thousand rupiah.", 'Harganya seratus ribu rupiah.'),
      conversationLine('A', 'Do you have this in a smaller size?', 'Apakah ada ukuran yang lebih kecil?'),
      conversationLine('B', 'Yes. Here you are. Please check it first.', 'Ada. Ini dia. Silakan periksa dulu.'),
    ],
  },
  {
    id: 'weekend-plans',
    title: 'Weekend Plans',
    subtitleId: 'Rencana akhir pekan',
    speakerA: 'Maya',
    speakerB: 'Rian',
    lines: [
      conversationLine('A', 'The weather is nice today. Shall we go for a walk?', 'Cuaca hari ini cerah. Mau jalan-jalan?'),
      conversationLine('B', "Great idea! Let's go on Saturday morning.", 'Ide bagus! Kita pergi Sabtu pagi.'),
      conversationLine('A', 'I love watching movies on Friday nights with my family.', 'Saya suka menonton film pada Jumat malam bersama keluarga.'),
      conversationLine('B', 'See you tomorrow. Have a great day!', 'Sampai jumpa besok. Semoga harimu menyenangkan!'),
    ],
  },
];

// Localized versions of the same 10 units, keyed by target-language code.
// `texts` (and `pronounced`/`pinyin` where present) are flat arrays in the
// exact line order of CONVERSATION_UNITS above: 42 lines per language
// (4+5+5+4+4+4+4+4+4+4). The builder below reuses each English unit's id,
// speakers, and Indonesian meaning per line, so a localized unit can never
// silently drift from the approved topic order or line meanings.
interface LocalizedConversationData {
  titles?: string[];
  texts: string[];
  pronounced?: string[];
  pinyin?: string[];
}

const ZH_UNIT_PINYIN: string[] = [
  'Nǐ hǎo! Nǐ jīntiān zěnmeyàng?', 'Hāi! Wǒ shì Lǐ\'ān. Hěn gāoxìng rènshi nǐ.', 'Wǒ jiào Mǎyǎ. Nǐ láizì nǎlǐ?', 'Wǒ láizì Yǎjiādá. Nǐ ne?',
  'Nǐ zuì xǐhuan de shíwù shì shénme?', 'Wǒ ài chī réndāng. Tā yòu xiāng yòu là.', 'Wǒ yě shì! Wǒ měitiān dōu néng chī réndāng.', 'Nǐ xǐhuan là de háishi bú là de?', 'Yào là de. Pèi rè mǐfàn, wánměi!',
  'Dǎrǎo yíxià, nǐ néng bāng wǒ yíxià ma?', 'Dāngrán. Nǐ xūyào shénme?', 'Nǐ néng zài màn yìdiǎn shuō yí biàn ma?', 'Hǎo a. Wǒmen mànmàn zài shì yí cì.', 'Fēicháng xièxie nǐ de bāngzhù.',
  'Nǐ měitiān jǐ diǎn qǐchuáng?', 'Wǒ zǎoshang wǔ diǎn qǐchuáng.', 'Wǒ měitiān liànxí shuō Yīngyǔ shí fēnzhōng.', 'Tài hǎo le. Měitiān yìdiǎn xiǎo jìnbù, jiānchí jiù huì yǒuxiào.',
  'Gēn wǒ shuōshuo nǐ de jiārén ba.', 'Wǒ hé fùmǔ hái yǒu mèimei zhù zài yìqǐ.', 'Nǐ jīngcháng hé jiārén yìqǐ chī wǎnfàn ma?', 'Shì de, wǒmen měitiān wǎnshang yìqǐ chīfàn.',
  'Nǐ de àihào shì shénme?', 'Wǒ de àihào shì zhōumò huàhua. Tā ràng wǒ fàngsōng.', 'Tīng qǐlái hěn yǒuyìsi. Nǐ jīngcháng hé péngyou yìqǐ huàhua ma?', 'Yǒu shíhou. Wǒmen yìqǐ zài gōngyuán huàhua.',
  'Qǐngwèn, zuìjìn de chēzhàn zài nǎlǐ?', 'Zài nàbiān, āi zhe shìchǎng.', 'Xièxie. Wǒ yòng Bastian de míngzi yùdìng le.', 'Huānyíng! Nín de fángjiān zhǔnbèi hǎo le.',
  'Qǐng gěi wǒ yì bēi shuǐ, xièxie.', 'Nín xiǎng chī diǎn shénme ma?', 'Zhè dào cài hěn hǎochī. Xièxie chúshī!', 'Bú kèqi. Qǐng màn yòng!',
  'Zhège bāo duōshao qián?', 'Shí wàn Yìnnídùn.', 'Yǒu xiǎo yìdiǎn de chǐmǎ ma?', 'Yǒude. Gěi nín. Qǐng xiān jiǎnchá yíxià.',
  'Jīntiān tiānqì hěn hǎo. Wǒmen qù sànbù ba?', 'Hǎo zhǔyi! Wǒmen xīngqíliù zǎoshang qù ba.', 'Wǒ xǐhuan Zhōuwǔ wǎnshang hé jiārén yìqǐ kàn diànyǐng.', 'Míngtiān jiàn. Zhù nǐ yǒu měihǎo de yì tiān!',
];

const ZH_UNIT_PRONOUNCED: string[] = [
  'ni hao! ni jin thian tsen me yang?', 'hai! wo she li an. hen gao sing ren she ni.', 'wo jiao ma ya. ni lai tse na li?', 'wo lai tse ya jia da. ni ne?',
  'ni tsui si huan te shi wu shi shen me?', 'wo ai chi ren tang. tha you syang you la.', 'wo ye she! wo mei thian tou neng chi ren tang.', 'ni si huan la te hai she pu la te?', 'yao la te. phei re mi fan, wan mei!',
  'ta rao yi sya, ni neng pang wo yi sya ma?', 'tang ran. ni syu yao shen me?', 'ni neng tsai man yi tiyen shuo yi pian ma?', 'hao a. wo men man man tsai she yi tse.', 'fei chang sye sye ni te pang ju.',
  'ni mei thian ji tiyen tci chuang?', 'wo tsao shang wu tiyen tci chuang.', 'wo mei thian lyan si shuo ying yu shi fen chung.', 'tai hao le. mei thian yi tiyen syao jin pu, jyan chi jiu hui you syao.',
  'gen wo shuo shuo ni te jya ren ba.', 'wo hke fu mu hai you mei mei ju tsai yi tci.', 'ni jing chang hke jya ren yi tci chi wan fan ma?', 'she te, wo men mei thian wan shang yi tci chi fan.',
  'ni te ai hao she shen me?', 'wo te ai hao she chou mo hua hua. tha rang wo fang song.', 'ting tci lai hen you yi se. ni jing chang hke peng you yi tci hua hua ma?', 'you shi hou. wo men yi tci tsai gong yuan hua hua.',
  'tcing wen, tsui jin te ce chan tsai na li?', 'tsai na pyen, ai je shi chang.', 'sye sye. wo yung Bastian te ming tse yu ting le.', 'huan ying! nin te fang jyan jun pei hao le.',
  'tcing gei wo yi pei shui, sye sye.', 'nin syaang chi tiyen shen me ma?', 'je tao cai hen hao chi. sye sye chu shi!', 'pu khe tci. tcing man yung!',
  'je ge pao tuo shao tcyan?', 'shi wan yin ni tun.', 'you syao yi tiyen te chi ma ma?', 'you te. gei nin. tcing syen jyen cha yi sya.',
  'jin thian thian tci hen hao. wo men tcyu san pu pa?', 'hao ju yi! wo men sing tci liu tsao shang tcyu ba.', 'wo si huan chou wu wan shang hke jya ren yi tci khan tiyen ying.', 'ming thian jyan. ju ni you mei hao te yi thian!',
];

const LOCALIZED_CONVERSATION_DATA_BASE: Record<string, LocalizedConversationData> = {
  'zh-Hans': {
    titles: ['问候与介绍', '最喜欢的食物', '请求帮助', '日常作息', '家人', '爱好', '旅行与问路', '餐厅点餐', '购物', '周末计划'],
    texts: [
      '你好！你今天怎么样？', '嗨！我是里安。很高兴认识你。', '我叫玛雅。你来自哪里？', '我来自雅加达。你呢？',
      '你最喜欢的食物是什么？', '我爱吃仁当。它又香又辣。', '我也是！我每天都能吃仁当。', '你喜欢辣的还是不辣的？', '要辣的。配热米饭，完美！',
      '打扰一下，你能帮我一下吗？', '当然。你需要什么？', '你能再慢一点说一遍吗？', '好啊。我们慢慢再试一次。', '非常谢谢你的帮助。',
      '你每天几点起床？', '我早上五点起床。', '我每天练习说英语十分钟。', '太好了。每天一点小进步，坚持就会有效。',
      '跟我说说你的家人吧。', '我和父母还有妹妹住在一起。', '你经常和家人一起吃晚饭吗？', '是的，我们每天晚上一起吃饭。',
      '你的爱好是什么？', '我的爱好是周末画画。它让我放松。', '听起来很有意思。你经常和朋友一起画画吗？', '有时候。我们一起在公园画画。',
      '请问，最近的车站在哪里？', '在那边，挨着市场。', '谢谢。我用 Bastian 的名字预订了。', '欢迎！您的房间准备好了。',
      '请给我一杯水，谢谢。', '您想吃点什么吗？', '这道菜很好吃。谢谢厨师！', '不客气。请慢用！',
      '这个包多少钱？', '十万印尼盾。', '有小一点的尺码吗？', '有的。给您。请先检查一下。',
      '今天天气很好。我们去散步吧？', '好主意！我们星期六早上去吧。', '我喜欢周五晚上和家人一起看电影。', '明天见。祝你有美好的一天！',
    ],
    pronounced: ZH_UNIT_PRONOUNCED,
    pinyin: ZH_UNIT_PINYIN,
  },
  'zh-Hant': {
    titles: ['問候與介紹', '最喜歡的食物', '請求幫助', '日常作息', '家人', '愛好', '旅行與問路', '餐廳點餐', '購物', '週末計劃'],
    texts: [
      '你好！你今天怎麼樣？', '嗨！我是里安。很高興認識你。', '我叫瑪雅。你來自哪裡？', '我來自雅加達。你呢？',
      '你最喜歡的食物是什麼？', '我愛吃仁當。它又香又辣。', '我也是！我每天都能吃仁當。', '你喜歡辣的還是不辣的？', '要辣的。配熱米飯，完美！',
      '打擾一下，你能幫我一下嗎？', '當然。你需要什麼？', '你能再慢一點說一遍嗎？', '好啊。我們慢慢再試一次。', '非常謝謝你的幫助。',
      '你每天幾點起床？', '我早上五點起床。', '我每天練習說英語十分鐘。', '太好了。每天一點小進步，堅持就會有效。',
      '跟我說說你的家人吧。', '我和父母還有妹妹住在一起。', '你經常和家人一起吃晚飯嗎？', '是的，我們每天晚上一起吃飯。',
      '你的愛好是什麼？', '我的愛好是週末畫畫。它讓我放鬆。', '聽起來很有意思。你經常和朋友一起畫畫嗎？', '有時候。我們一起在公園畫畫。',
      '請問，最近的車站在哪裡？', '在那邊，挨著市場。', '謝謝。我用 Bastian 的名字預訂了。', '歡迎！您的房間準備好了。',
      '請給我一杯水，謝謝。', '您想吃點什麼嗎？', '這道菜很好吃。謝謝廚師！', '不客氣。請慢用！',
      '這個包多少錢？', '十萬印尼盾。', '有小一點的尺碼嗎？', '有的。給您。請先檢查一下。',
      '今天天氣很好。我們去散步吧？', '好主意！我們星期六早上去吧。', '我喜歡週五晚上和家人一起看電影。', '明天見。祝你有美好的一天！',
    ],
    pronounced: ZH_UNIT_PRONOUNCED,
    pinyin: ZH_UNIT_PINYIN,
  },
  vi: {
    titles: ['Chào hỏi và giới thiệu', 'Món ăn yêu thích', 'Nhờ giúp đỡ', 'Thói quen hằng ngày', 'Gia đình', 'Sở thích', 'Du lịch và hỏi đường', 'Ở nhà hàng và gọi món', 'Mua sắm', 'Kế hoạch cuối tuần'],
    texts: [
      'Xin chào! Hôm nay bạn có khỏe không?', 'Chào! Tôi là Rian. Rất vui được gặp bạn.', 'Tôi là Maya. Bạn đến từ đâu?', 'Tôi đến từ Jakarta. Còn bạn?',
      'Món ăn yêu thích của bạn là gì?', 'Tôi thích món rendang. Nó đậm đà và cay.', 'Tôi cũng vậy! Tôi có thể ăn rendang mỗi ngày.', 'Bạn thích cay hay không cay?', 'Cay, làm ơn. Với cơm nóng thì hoàn hảo!',
      'Xin lỗi, bạn có thể giúp tôi được không?', 'Tất nhiên. Bạn cần gì?', 'Bạn có thể nhắc lại chậm hơn được không?', 'Chắc chắn rồi. Chúng ta thử lại, chậm thôi.', 'Cảm ơn bạn rất nhiều vì đã giúp đỡ.',
      'Mấy giờ bạn thức dậy mỗi ngày?', 'Tôi thức dậy lúc năm giờ sáng.', 'Tôi luyện nói tiếng Anh mười phút mỗi ngày.', 'Tuyệt quá. Những bước nhỏ mỗi ngày sẽ có hiệu quả.',
      'Kể cho tôi nghe về gia đình bạn đi.', 'Tôi sống với bố mẹ và em gái.', 'Bạn có thường ăn tối với gia đình không?', 'Có, chúng tôi ăn cùng nhau mỗi tối.',
      'Sở thích của bạn là gì?', 'Sở thích của tôi là vẽ tranh vào cuối tuần. Nó giúp tôi thư giãn.', 'Nghe vui đấy. Bạn có vẽ cùng bạn bè không?', 'Đôi khi. Chúng tôi cùng vẽ tranh trong công viên.',
      'Xin lỗi, ga gần nhất ở đâu?', 'Ở đằng kia, cạnh chợ.', 'Cảm ơn bạn. Tôi đã đặt chỗ dưới tên Bastian.', 'Chào mừng! Phòng của bạn đã sẵn sàng.',
      'Cho tôi một ly nước, làm ơn.', 'Bạn có muốn ăn gì không?', 'Món ăn này rất ngon. Cảm ơn đầu bếp!', 'Không có gì. Chúc bạn ăn ngon miệng!',
      'Cái túi này bao nhiêu tiền?', 'Một trăm nghìn rupiah.', 'Có cỡ nhỏ hơn không?', 'Có. Đây ạ. Xin bạn kiểm tra trước.',
      'Hôm nay thời tiết đẹp. Chúng ta đi dạo nhé?', 'Ý hay đấy! Chúng ta đi vào sáng thứ Bảy nhé.', 'Tôi thích xem phim vào tối thứ Sáu cùng gia đình.', 'Hẹn gặp bạn ngày mai. Chúc bạn một ngày vui vẻ!',
    ],
    pronounced: [
      'sin-chao! hom-nay ban co khoe khong?', 'chao! toi la Ri-an. rat vui duoc gap ban.', 'toi la Ma-ya. ban den tu dau?', 'toi den tu Ja-kar-ta. con ban?',
      'mon-an yeu-thich cua-ban la gi?', 'toi thich mon ren-dang. no dam-da va cay.', 'toi cung vay! toi co-the an ren-dang moi ngay.', 'ban thich cay hay khong cay?', 'cay, lam-on. voi com nong thi hoan-hao!',
      'sin-loi, ban co-the giup-toi duoc khong?', 'tat-nhien. ban can gi?', 'ban co-the nhac lai cham hon duoc khong?', 'chac-chan roi. chung-ta thu lai, cham thoi.', 'cam-on ban rat nhieu vi da giup-do.',
      'may gio ban thuc-day moi ngay?', 'toi thuc-day luc nam gio sang.', 'toi luyen-noi tieng Anh muoi phut moi ngay.', 'tuyet-qua. nhung buoc nho moi ngay se co hieu-qua.',
      'ke cho toi nghe ve gia-dinh ban di.', 'toi song voi bo-me va em-gai.', 'ban co thuong an toi voi gia-dinh khong?', 'co, chung-toi an cung-nhau moi toi.',
      'so-thich cua-ban la gi?', 'so-thich cua-toi la ve-tranh vao cuoi-tuan. no giup-toi thu-gian.', 'nghe vui day. ban co ve cung ban-be khong?', 'doi-khi. chung-toi cung ve-tranh trong cong-vien.',
      'sin-loi, ga gan-nhat o dau?', 'o dang kia, canh cho.', 'cam-on ban. toi da dat cho duoi ten Bas-ti-an.', 'chao-mung! phong cua-ban da san-sang.',
      'cho toi mot ly nuoc, lam-on.', 'ban co muon an gi khong?', 'mon-an nay rat ngon. cam-on dau-bep!', 'khong co gi. chuc ban an ngon-mieng!',
      'cai tui nay bao-nhieu tien?', 'mot tram nghin ru-pi-ah.', 'co co nho hon khong?', 'co. day a. xin ban kiem-tra truoc.',
      'hom-nay thoi-tiet dep. chung-ta di dao nhe?', 'y hay day! chung-ta di vao sang thu Bay nhe.', 'toi thich xem phim vao toi thu Sau cung gia-dinh.', 'hen gap ban ngay mai. chuc ban mot ngay vui-ve!',
    ],
  },
  ms: {
    titles: ['Salam dan perkenalan', 'Makanan kegemaran', 'Meminta bantuan', 'Rutin harian', 'Keluarga', 'Hobi', 'Perjalanan dan bertanya arah', 'Di restoran dan memesan makanan', 'Membeli-belah', 'Rancangan hujung minggu'],
    texts: [
      'Hai! Apa khabar hari ini?', 'Hai! Saya Rian. Senang berjumpa dengan awak.', 'Saya Maya. Awak dari mana?', 'Saya dari Jakarta. Awak pula?',
      'Apakah makanan kegemaran awak?', 'Saya suka rendang. Ia kaya dan pedas.', 'Saya pun sama! Saya boleh makan rendang setiap hari.', 'Awak suka pedas atau tidak pedas?', 'Pedas, tolong. Dengan nasi panas, memang sempurna!',
      'Maaf, bolehkah awak membantu saya?', 'Sudah tentu. Apa yang awak perlukan?', 'Bolehkah awak ulangi dengan lebih perlahan?', 'Baiklah. Mari kita cuba lagi, perlahan-lahan.', 'Terima kasih banyak atas bantuan awak.',
      'Pukul berapa awak bangun setiap hari?', 'Saya bangun pada pukul lima pagi.', 'Saya berlatih bercakap Inggeris sepuluh minit setiap hari.', 'Bagus sekali. Langkah kecil setiap hari memang berkesan.',
      'Ceritakan tentang keluarga awak.', 'Saya tinggal dengan ibu bapa dan adik perempuan saya.', 'Adakah awak selalu makan malam bersama keluarga?', 'Ya, kami makan bersama setiap malam.',
      'Apakah hobi awak?', 'Hobi saya melukis pada hujung minggu. Ia membantu saya berehat.', 'Kedengaran menyeronokkan. Adakah awak melukis dengan kawan-kawan?', 'Kadang-kadang. Kami melukis bersama di taman.',
      'Maaf, di mana stesen terdekat?', 'Di sana, di sebelah pasar.', 'Terima kasih. Saya mempunyai tempahan atas nama Bastian.', 'Selamat datang! Bilik awak sudah siap.',
      'Saya mahu segelas air, tolong.', 'Adakah awak mahu makan sesuatu?', 'Makanan ini sangat lazat. Terima kasih, cef!', 'Sama-sama. Selamat menjamu selera!',
      'Berapakah harga beg ini?', 'Harganya seratus ribu rupiah.', 'Adakah ada saiz yang lebih kecil?', 'Ada. Ini dia. Sila periksa dahulu.',
      'Cuaca hari ini cerah. Bolehkah kita berjalan-jalan?', 'Idea yang bagus! Mari kita pergi pada pagi Sabtu.', 'Saya suka menonton filem pada malam Jumaat bersama keluarga.', 'Jumpa esok. Semoga hari awak menyenangkan!',
    ],
  },
  ru: {
    titles: ['Приветствие и знакомство', 'Любимая еда', 'Просьба о помощи', 'Повседневная жизнь', 'Семья', 'Хобби', 'Путешествие и как добраться', 'В ресторане и заказ еды', 'Покупки', 'Планы на выходные'],
    texts: [
      'Здравствуйте! Как ваши дела сегодня?', 'Привет! Я Риан. Приятно познакомиться.', 'Я Майя. Откуда вы?', 'Я из Джакарты. А вы?',
      'Какая ваша любимая еда?', 'Я люблю ренданг. Он насыщенный и острый.', 'Я тоже! Я могла бы есть ренданг каждый день.', 'Вам нравится острое или неострое?', 'Острое, пожалуйста. С тёплым рисом — идеально!',
      'Извините, вы можете мне помочь?', 'Конечно. Что вам нужно?', 'Можете, пожалуйста, повторить это медленнее?', 'Конечно. Давайте попробуем ещё раз, медленно.', 'Большое спасибо за вашу помощь.',
      'Во сколько вы встаёте каждый день?', 'Я встаю в пять часов утра.', 'Я каждый день практикую английский по десять минут.', 'Замечательно. Маленькие шаги каждый день работают.',
      'Расскажите о вашей семье.', 'Я живу с родителями и младшей сестрой.', 'Вы часто ужинаете с семьёй?', 'Да, мы едим вместе каждый вечер.',
      'Какое у вас хобби?', 'Моё хобби — рисовать по выходным. Это помогает мне расслабиться.', 'Звучит весело. Вы рисуете с друзьями?', 'Иногда. Мы вместе рисуем в парке.',
      'Извините, где ближайшая станция?', 'Вон там, рядом с рынком.', 'Спасибо. У меня бронь на имя Бастиан.', 'Добро пожаловать! Ваш номер готов.',
      'Я бы хотела стакан воды, пожалуйста.', 'Вы хотите что-нибудь поесть?', 'Эта еда очень вкусная. Спасибо, шеф!', 'Пожалуйста. Приятного аппетита!',
      'Сколько стоит эта сумка?', 'Сто тысяч рупий.', 'Есть размер поменьше?', 'Да. Вот, пожалуйста. Сначала проверьте.',
      'Сегодня хорошая погода. Пойдём гулять?', 'Отличная идея! Пойдём в субботу утром.', 'Я люблю смотреть фильмы в пятницу вечером с семьёй.', 'Увидимся завтра. Хорошего дня!',
    ],
    pronounced: [
      'zdraft-vuy-tye! kak va-shi de-la se-god-nya?', 'pri-vyet! ya ri-an. pri-yat-na paz-na-ko-mit-sya.', 'ya mai-ya. ot-ku-da vy?', 'ya iz dzha-kar-ty. a vy?',
      'ka-ka-ya va-sha lyu-bi-ma-ya ye-da?', 'ya lyu-blyu ren-dang. on na-syish-chen-ny i os-try.', 'ya to-zhe! ya mog-la by yest ren-dang kazh-dy den.', 'vam nra-vit-sya os-tra-ye i-li ne-os-tra-ye?', 'os-tra-ye, pa-zha-luy-sta. s tyop-lym ri-som — i-de-al-na!',
      'iz-vi-ni-tye, vy ma-zhe-tye mnye pa-moch?', 'ka-nyesh-na. chto vam nuzh-na?', 'ma-zhe-tye, po-zha-luy-sta, pov-to-rit e-ta med-len-ne-ye?', 'ka-nyesh-na. da-vay-tye po-pro-bu-yem ye-shcho raz, med-len-na.', 'bal-sho-ye spa-si-ba za va-shu po-moshch.',
      'va skol-ka vy vstay-o-tye kazh-dy den?', 'ya vstayu f pyat cha-sov ut-ra.', 'ya kazh-dy den prak-ti-ku-yu ang-liys-kiy po de-syat mi-nut.', 'za-me-cha-tel-na. ma-len-ki-ye sha-gi kazh-dy den ra-bo-ta-yut.',
      'ras-ska-zhi-tye o va-shey se-mye.', 'ya zhi-vu s ro-di-te-lya-mi i mlad-shey se-stroy.', 'vy chas-ta u-zhi-na-ye-tye s se-myoy?', 'da, my ye-dyim vmes-tye kazh-dy ve-cher.',
      'ka-ko-ye u vas kho-bi?', 'ma-yo kho-bi — ri-so-vat po vy-khod-nym. e-ta po-ma-ga-yet mnye ras-sla-bit-sya.', 'zvu-chit ve-se-lo. vy ri-su-ye-tye s druz-ya-mi?', 'inog-da. my vmes-tye ri-su-yem f par-ke.',
      'iz-vi-ni-tye, gde bliz-hay-sha-ya stan-tsi-ya?', 'von tam, rya-dom s ryn-kom.', 'spa-si-bo. u me-nya bron na i-mya bas-ti-an.', 'dob-ro po-zha-lo-vat! vash no-mer go-tov.',
      'ya by kho-te-la sta-kan va-dy, po-zha-luy-sta.', 'vy kho-ti-tye chto-ni-bud po-yest?', 'e-ta ye-da o-chen vkus-na-ya. spa-si-bo, shef!', 'po-zha-luy-sta. pri-yat-no-go ap-pe-ti-ta!',
      'skol-ka sto-it e-ta sum-ka?', 'sto ty-syach ru-piy.', 'yest raz-mer po-men-she?', 'da. vot, po-zha-luy-sta. sna-cha-la pro-ver-tye.',
      'se-god-nya ha-ro-sha-ya po-go-da. poy-dyom gu-lyat?', 'ot-lich-na-ya i-de-ya! poy-dyom f sub-bo-tu ut-rom.', 'ya lyu-blyu smot-ret fil-my f pyat-ni-tsu ve-che-rom s se-myoy.', 'u-vi-dim-sya zav-tra. ha-ro-she-go dnya!',
    ],
  },
  ko: {
    titles: ['인사말과 소개', '좋아하는 음식', '도움 요청하기', '일상생활', '가족', '취미', '여행과 길 묻기', '식당에서 음식 주문하기', '쇼핑', '주말 계획'],
    texts: [
      '안녕하세요! 오늘 기분은 어때요?', '안녕하세요! 저는 리안입니다. 만나서 반갑습니다.', '저는 마야입니다. 어디에서 오셨어요?', '저는 자카르타에서 왔어요. 당신은요?',
      '좋아하는 음식이 무엇입니까?', '저는 렌당을 좋아합니다. 진하고 매워요.', '저도요! 저는 매일 렌당을 먹을 수 있어요.', '매운 것이 좋아요, 아니면 맵지 않은 것이 좋아요?', '매운 것으로 주세요. 따뜻한 밥과 함께 먹으면 완벽해요!',
      '실례합니다, 저를 도와주실 수 있나요?', '물론이죠. 무엇이 필요하세요?', '조금 더 천천히 반복해 주실 수 있나요?', '물론입니다. 천천히 다시 해 봐요.', '도와주셔서 정말 감사합니다.',
      '매일 몇 시에 일어나세요?', '저는 아침 다섯 시에 일어나요.', '저는 매일 십 분씩 영어로 말하는 연습을 합니다.', '정말 좋네요. 매일 작은 걸음이 효과가 있어요.',
      '가족에 대해 말씀해 주세요.', '저는 부모님과 여동생과 함께 살아요.', '가족과 저녁을 자주 같이 드세요?', '네, 우리는 매일 저녁 함께 먹어요.',
      '취미가 무엇입니까?', '제 취미는 주말에 그림을 그리는 것입니다. 마음이 편해집니다.', '재미있을 것 같네요. 친구들과 함께 그림을 그리나요?', '가끔요. 우리는 공원에서 함께 그림을 그려요.',
      '실례합니다, 가장 가까운 역은 어디예요?', '저기에요, 시장 옆에 있어요.', '감사합니다. 바스티안 이름으로 예약했어요.', '환영합니다! 방이 준비됐어요.',
      '물 한 잔 주세요.', '음식을 좀 드시겠어요?', '이 음식 정말 맛있어요. 감사합니다, 셰프님!', '천만에요. 맛있게 드세요!',
      '이 가방 얼마예요?', '십만 루피아입니다.', '더 작은 크기가 있나요?', '네, 여기 있어요. 먼저 확인해 보세요.',
      '오늘 날씨가 좋네요. 산책 갈까요?', '좋은 생각이에요! 토요일 아침에 가요.', '저는 금요일 밤에 가족과 영화를 보는 것을 좋아합니다.', '내일 뵙겠습니다. 좋은 하루 보내세요!',
    ],
    pronounced: [
      'an-nyeong-ha-se-yo! o-neul gi-bu-neun eo-ttae-yo?', 'an-nyeong-ha-se-yo! jeo-neun ri-an-im-ni-da. man-na-seo ban-gap-seum-ni-da.', 'jeo-neun ma-ya-im-ni-da. eo-di-e-seo o-syeo-sseo-yo?', 'jeo-neun ja-ka-reu-ta-e-seo wa-sseo-yo. dang-si-neun-yo?',
      'jo-a-ha-neun eum-si-gi mu-eo-sim-ni-kka?', 'jeo-neun ren-dang-eul jo-a-ham-ni-da. jin-ha-go mae-wo-yo.', 'jeo-do-yo! jeo-neun mae-il ren-dang-eul meo-geul su i-sseo-yo.', 'mae-un geo-si jo-a-yo, a-ni-myeon maep-ji a-neun geo-si jo-a-yo?', 'mae-un geo-seu-ro ju-se-yo. tta-tteu-tat-bap-gwa ham-kke meo-geo-myeon wan-byeo-khae-yo!',
      'sil-lye-ham-ni-da, jeo-reul do-wa-ju-sil su it-na-yo?', 'mul-ron-i-jo. mu-eo-si pi-ryo-ha-se-yo?', 'jo-geum deo cheon-cheon-hi ban-bok-hae ju-sil su it-na-yo?', 'mul-ron-im-ni-da. cheon-cheon-hi da-si hae bwa-yo.', 'do-wa-ju-syeo-seo jeong-mal gam-sa-ham-ni-da.',
      'mae-il myeot si-e i-reo-na-se-yo?', 'jeo-neun a-chim da-seot si-e i-reo-na-yo.', 'jeo-neun mae-il sip bun-sik yeong-eo-ro mal-ha-neun yeon-seu-beul ham-ni-da.', 'jeong-mal jon-ne-yo. mae-il ja-geun geo-reu-mi hyo-gwa-ga i-sseo-yo.',
      'ga-jok-e dae-hae mal-sseum-hae ju-se-yo.', 'jeo-neun bu-mo-nim-gwa yeo-dong-saeng-gwa ham-kke sa-ra-yo.', 'ga-jok-gwa jeo-nyeok-eul ja-ju ga-chi deu-se-yo?', 'ne, u-ri-neun mae-il jeo-nyeok ham-kke meo-geo-yo.',
      'chwi-mi-ga mu-eo-sim-ni-kka?', 'je chwi-mi-neun ju-mal-e geu-rim-eul geu-ri-neun geo-sim-ni-da. ma-eu-mi pyeon-hae-jim-ni-da.', 'jae-mi-i-sseul geot gat-ne-yo. chin-gu-deul-gwa ham-kke geu-rim-eul geu-ri-na-yo?', 'ga-kkeum-yo. u-ri-neun gong-won-e-seo ham-kke geu-rim-eul geu-ryeo-yo.',
      'sil-lye-ham-ni-da, ga-jang ga-kka-un yeo-geun eo-di-ye-yo?', 'jeo-gi-e-yo, si-jang yeop-e i-sseo-yo.', 'gam-sa-ham-ni-da. ba-seu-ti-an i-reu-m-eu-ro ye-yak-hae-sseo-yo.', 'hwan-yeong-ham-ni-da! bang-i jun-bi-dwae-sseo-yo.',
      'mul han jan ju-se-yo.', 'eum-si-geul jom deu-si-ge-sseo-yo?', 'i eum-sik jeong-mal ma-si-sseo-yo. gam-sa-ham-ni-da, sye-peu-nim!', 'cheon-ma-ne-yo. ma-si-tge deu-se-yo!',
      'i ga-bang eol-ma-ye-yo?', 'sim-man ru-pi-a-im-ni-da.', 'deo ja-geun keu-gi-ga it-na-yo?', 'ne, yeo-gi i-sseo-yo. meon-jeo hwa-gin-hae bo-se-yo.',
      'o-neul nal-ssi-ga jo-ne-yo. san-chaek gal-kka-yo?', 'jo-eun saeng-ga-gi-e-yo! to-yo-il a-chim-e ga-yo.', 'jeo-neun geum-yo-il bam-e ga-jok-gwa yeong-hwa-reul bo-neun geo-seul jo-a-ham-ni-da.', 'nae-il boep-ge-sseum-ni-da. jo-eun ha-ru bo-nae-se-yo!',
    ],
  },
  id: {
    texts: [
      'Halo! Apa kabarmu hari ini?', 'Hai! Saya Rian. Senang bertemu denganmu.', 'Saya Maya. Kamu dari mana?', 'Saya dari Jakarta. Kamu bagaimana?',
      'Apa makanan favoritmu?', 'Saya suka rendang. Rasanya kaya dan pedas.', 'Saya juga! Saya bisa makan rendang setiap hari.', 'Kamu suka yang pedas atau tidak pedas?', 'Pedas, tolong. Dengan nasi hangat, sempurna!',
      'Permisi, bisakah kamu membantuku?', 'Tentu. Apa yang kamu butuhkan?', 'Bisakah kamu mengulangnya lebih pelan?', 'Tentu. Kita coba lagi, pelan-pelan.', 'Terima kasih banyak atas bantuanmu.',
      'Jam berapa kamu bangun setiap hari?', 'Saya bangun jam lima pagi.', 'Saya berlatih berbicara Inggris sepuluh menit setiap hari.', 'Bagus sekali. Langkah kecil setiap hari itu berhasil.',
      'Ceritakan tentang keluargamu.', 'Saya tinggal dengan orang tua dan adik saya.', 'Apakah kamu sering makan malam dengan keluargamu?', 'Ya, kami makan bersama setiap malam.',
      'Apa hobimu?', 'Hobiku melukis pada akhir pekan. Itu membantuku rileks.', 'Kedengarannya seru. Kamu melukis dengan teman?', 'Kadang-kadang. Kami melukis bersama di taman.',
      'Permisi, di mana stasiun terdekat?', 'Di sana, di sebelah pasar.', 'Terima kasih. Saya punya reservasi atas nama Bastian.', 'Selamat datang! Kamarmu sudah siap.',
      'Saya mau segelas air, tolong.', 'Apakah kamu mau makanan juga?', 'Makanan ini enak sekali. Terima kasih, koki!', 'Sama-sama. Selamat makan!',
      'Berapa harga tas ini?', 'Harganya seratus ribu rupiah.', 'Apakah ada ukuran yang lebih kecil?', 'Ada. Ini dia. Silakan periksa dulu.',
      'Cuaca hari ini cerah. Mau jalan-jalan?', 'Ide bagus! Kita pergi Sabtu pagi.', 'Saya suka menonton film pada Jumat malam bersama keluarga.', 'Sampai jumpa besok. Semoga harimu menyenangkan!',
    ],
  },
  jv: {
    texts: [
      'Halo! Pripun kabar sampeyan dinten menika?', 'Hai! Kula Rian. Seneng ketemu sampeyan.', 'Kula Maya. Sampeyan saking pundi?', 'Kula saking Jakarta. Sampeyan piye?',
      'Panganan favorit sampeyan menapa?', 'Kula remen rendang. Rasane gurih lan pedhes.', 'Kula ugi! Kula saget nedha rendang saben dinten.', 'Sampeyan remen sing pedhes utawi boten pedhes?', 'Pedhes, mangga. Sareng sekul anget, sampurna!',
      'Nyuwun sewu, saget nulung kula?', 'Mesthi. Menapa ingkang sampeyan betahaken?', 'Saget ngulangi langkung alon?', 'Mesthi. Ayo kita cobi malih, alon-alon.', 'Matur nuwun sanget pitulunganipun.',
      'Jam pinten sampeyan tangi saben dinten?', 'Kula tangi jam lima enjing.', 'Kula latihan ngomong Inggris sepuluh menit saben dinten.', 'Sae sanget. Langkah alit saben dinten menika migunani.',
      'Critakna bab kulawarga sampeyan.', 'Kula manggen sareng tiyang sepuh lan adhi kula.', 'Punapa sampeyan asring dhahar ndalu sareng kulawarga?', 'Inggih, kula dhahar sesarengan saben ndalu.',
      'Menapa hobi sampeyan?', 'Hobi kula nglukis ing akhir pekan. Menika maringi kula tentrem.', 'Kadosipun seru. Sampeyan nglukis sareng rencang?', 'Kadang-kadang. Kula nglukis sesarengan ing taman.',
      'Nyuwun sewu, pundi stasiun paling celak?', 'Ing mrika, ing sisih pasar.', 'Matur nuwun. Kula gadhah reservasi atas nami Bastian.', 'Sugeng rawuh! Kamar sampeyan sampun siyap.',
      'Kula pengin segelas toya, mangga.', 'Punapa sampeyan purun nedha?', 'Panganan menika eco sanget. Matur nuwun, koki!', 'Sami-sami. Sugeng dhahar!',
      'Pinten reginipun tas menika?', 'Reginipun satus ewu rupiah.', 'Punapa wonten ukuran ingkang langkung alit?', 'Wonten. Menika. Mangga dipunpriksa rumiyin.',
      'Cuaca dinten menika cerah. Badhe mlampah-mlampah?', 'Ide sae! Ayo tindak Sabtu enjing.', 'Kula remen nonton film ing Jumat ndalu sareng kulawarga.', 'Ngantos mbenjing. Mugi dinten sampeyan sae!',
    ],
  },
  su: {
    texts: [
      'Halo! Kumaha damang dinten ieu?', 'Hai! Abdi Rian. Bingah tepang sareng anjeun.', 'Abdi Maya. Anjeun ti mana?', 'Abdi ti Jakarta. Anjeun kumaha?',
      'Naon kadaharan karesep anjeun?', 'Abdi resep rendang. Rasana beunghar sareng lada.', 'Abdi oge! Abdi tiasa tuang rendang unggal dinten.', 'Anjeun resep anu lada atanapi henteu lada?', 'Lada, mangga. Sareng sangu haneut, sampurna!',
      'Punten, naha anjeun tiasa ngabantosan abdi?', 'Tangtu. Naon anu dipikabutuh ku anjeun?', 'Naha anjeun tiasa ngulang deui langkung lalaunan?', 'Tangtu. Urang cobi deui, lalaunan.', 'Hatur nuhun pisan kana bantosanana.',
      'Tabuh sabaraha anjeun hudang unggal dinten?', 'Abdi hudang tabuh lima isuk.', 'Abdi latihan nyarita Inggeris sapuluh menit unggal dinten.', 'Saé pisan. Lengkah leutik unggal dinten téh hasil.',
      'Caritakeun ngeunaan kulawarga anjeun.', 'Abdi cicing sareng sepuh sareng adi abdi.', 'Naha anjeun sering tuang peuting sareng kulawarga?', 'Muhun, kami tuang babarengan unggal peuting.',
      'Naon hobi anjeun?', 'Hobi abdi ngalukis dina tungtung minggu. Éta ngabantosan abdi santai.', 'Kadéngé seru. Anjeun ngalukis sareng babaturan?', 'Sakapeung. Kami ngalukis babarengan di taman.',
      'Punten, di mana setasion pangcaketna?', 'Di dinya, di gigireun pasar.', 'Hatur nuhun. Abdi gaduh reservasi atas nami Bastian.', 'Wilujeng sumping! Kamar anjeun tos siap.',
      'Abdi hoyong sagelas cai, punten.', 'Naha anjeun hoyong tuangeun oge?', 'Kadaharan ieu raos pisan. Hatur nuhun, koki!', 'Sami-sami. Wilujeng tuang!',
      'Sabaraha harga tas ieu?', 'Hargana saratus rebu rupiah.', 'Naha aya ukuran anu langkung leutik?', 'Aya. Ieu. Mangga dipariksa heula.',
      'Cuaca dinten ieu cerah. Badé jalan-jalan?', 'Ide saé! Urang angkat dinten Saptu isuk.', 'Abdi resep nonton pilem dina peuting Jumaah sareng kulawarga.', 'Nepang deui énjing. Wilujeng dinten anu saé!',
    ],
  },
  tl: {
    texts: [
      'Kamusta! Kumusta ka ngayon?', 'Hi! Ako si Rian. Ikinagagalak kitang makilala.', 'Ako si Maya. Saan ka galing?', 'Galing ako sa Jakarta. Ikaw?',
      'Ano ang paborito mong pagkain?', 'Mahal ko ang rendang. Mayaman ito at maanghang.', 'Ako rin! Kaya kong kumain ng rendang araw-araw.', 'Gusto mo ba ng maanghang o hindi maanghang?', 'Maanghang, please. Perpekto kasama ang mainit na kanin!',
      'Paumanhin, maaari mo ba akong tulungan?', 'Siyempre. Ano ang kailangan mo?', 'Maaari mo bang ulitin nang mas mabagal?', 'Sige. Subukan natin ulit, dahan-dahan.', 'Maraming salamat sa tulong mo.',
      'Anong oras ka gumigising araw-araw?', 'Gumigising ako ng alas-singko ng umaga.', 'Nagsasanay akong magsalita ng Ingles ng sampung minuto araw-araw.', 'Magaling! Ang maliliit na hakbang araw-araw ay epektibo.',
      'Sabihin mo sa akin ang tungkol sa pamilya mo.', 'Nakatira ako kasama ang mga magulang ko at kapatid kong babae.', 'Madalas ka ba kumain ng hapunan kasama ang pamilya mo?', 'Oo, sabay-sabay kaming kumakain tuwing gabi.',
      'Ano ang libangan mo?', 'Ang libangan ko ay magpinta tuwing katapusan ng linggo. Nakakarelax ito.', 'Mukhang masaya. Nagpipinta ka ba kasama ang mga kaibigan?', 'Minsan. Nagpipinta kami nang magkasama sa parke.',
      'Paumanhin, saan ang pinakamalapit na istasyon?', 'Nandoon, sa tabi ng palengke.', 'Salamat. May reserbasyon ako sa pangalang Bastian.', 'Maligayang pagdating! Handa na ang kuwarto mo.',
      'Gusto ko ng isang basong tubig, pakiusap.', 'Gusto mo rin ba ng makakain?', 'Napakasasarap ng pagkaing ito. Salamat, chef!', 'Walang anuman. Kain na!',
      'Magkano ang bag na ito?', 'Isang daang libong rupiah.', 'Mayroon ba nito sa mas maliit na sukat?', 'Oo. Heto. Pakisuri muna.',
      'Maganda ang panahon ngayon. Maglakad-lakad tayo?', 'Magandang ideya! Pumunta tayo sa Sabado ng umaga.', 'Gusto kong manood ng mga pelikula tuwing Biyernes ng gabi kasama ang pamilya ko.', 'Magkita-kita tayo bukas. Magandang araw!',
    ],
  },
  es: {
    texts: [
      '¡Hola! ¿Cómo estás hoy?', '¡Hola! Soy Rian. Encantado de conocerte.', 'Soy Maya. ¿De dónde eres?', 'Soy de Yakarta. ¿Y tú?',
      '¿Cuál es tu comida favorita?', 'Me encanta el rendang. Es rico y picante.', '¡Yo también! Podría comer rendang todos los días.', '¿Te gusta picante o no picante?', '¡Picante, por favor! Con arroz caliente, ¡perfecto!',
      'Perdón, ¿podrías ayudarme, por favor?', 'Por supuesto. ¿Qué necesitas?', '¿Podrías repetir eso más despacio, por favor?', 'Claro. Lo intentamos otra vez, despacio.', 'Muchas gracias por tu ayuda.',
      '¿A qué hora te despiertas cada día?', 'Me despierto a las cinco de la mañana.', 'Practico hablar inglés diez minutos cada día.', '¡Qué bien! Los pasos pequeños cada día funcionan.',
      'Cuéntame sobre tu familia.', 'Vivo con mis padres y mi hermana.', '¿Sueles cenar con tu familia?', 'Sí, comemos juntos cada noche.',
      '¿Cuál es tu pasatiempo?', 'Mi pasatiempo es pintar los fines de semana. Me ayuda a relajarme.', 'Suena divertido. ¿Pintas con amigos?', 'A veces. Pintamos juntos en el parque.',
      'Perdón, ¿dónde está la estación más cercana?', 'Está allí, junto al mercado.', 'Gracias. Tengo una reserva a nombre de Bastian.', '¡Bienvenido! Tu habitación está lista.',
      'Quisiera un vaso de agua, por favor.', '¿Quieres algo de comer también?', 'Esta comida está deliciosa. ¡Gracias, chef!', 'De nada. ¡Que aproveche!',
      '¿Cuánto cuesta este bolso?', 'Cuesta cien mil rupias.', '¿Lo tienes en una talla más pequeña?', 'Sí. Aquí tienes. Por favor, revísalo primero.',
      'El tiempo está bonito hoy. ¿Damos un paseo?', '¡Buena idea! Vamos el sábado por la mañana.', 'Me encanta ver películas los viernes por la noche con mi familia.', 'Hasta mañana. ¡Que tengas un gran día!',
    ],
  },
};

const LOCALIZED_CONVERSATION_DATA: Record<string, LocalizedConversationData> = {
  ...LOCALIZED_CONVERSATION_DATA_BASE,
  ...LOCALIZED_CONVERSATION_DATA_EXTRA,
};

// Build the localized units for a target code from the English meta.
// Returns null when the language has no unit data, so the UI can show the
// honest Builder fallback instead of English pretending to be that language.
export function conversationUnitsFor(code: string): ConversationUnit[] | null {
  if (code === PRIORITY_LANGUAGE_CODE) return CONVERSATION_UNITS;
  const key = code === 'zh' ? 'zh-Hans' : code;
  const data = LOCALIZED_CONVERSATION_DATA[key];
  if (!data) return null;
  const expected = CONVERSATION_UNITS.reduce((sum, u) => sum + u.lines.length, 0);
  if (data.texts.length !== expected) return null;
  if (data.pronounced && data.pronounced.length !== expected) return null;
  if (data.pinyin && data.pinyin.length !== expected) return null;
  let flat = 0;
  return CONVERSATION_UNITS.map((unit, unitIndex) => ({
    ...unit,
    title: data.titles?.[unitIndex] ?? unit.title,
    lines: unit.lines.map((line) => {
      const i = flat;
      flat += 1;
      return {
        ...line,
        text: data.texts[i]!,
        ...(data.pronounced?.[i] ? { pronouncedLike: data.pronounced[i] } : {}),
        ...(data.pinyin?.[i] ? { pinyin: data.pinyin[i] } : {}),
      };
    }),
  }));
}

// Free Topics (tab Latihan) conversations without a Belajar unit of
// their own: Movies and Work. English meta lives here; localized texts
// reuse each English line's order and Indonesian meaning, exactly like
// conversationUnitsFor above.
export type FreeTopicConversationId = 'movies' | 'work';

export const FREE_TOPIC_CONVERSATIONS: ConversationUnit[] = [
  {
    id: 'movies',
    title: 'Movies',
    subtitleId: 'Film favorit dan akhir pekan',
    speakerA: 'Maya',
    speakerB: 'Rian',
    lines: [
      conversationLine('A', 'What movie would you like to watch this weekend?', 'Film apa yang ingin kamu tonton akhir pekan ini?'),
      conversationLine('B', 'I want to watch a comedy. I love feeling happy.', 'Saya ingin menonton komedi. Saya suka merasa senang.'),
      conversationLine('A', "Me too! Let's watch a funny movie on Friday night.", 'Saya juga! Ayo tonton film lucu Jumat malam.'),
      conversationLine('B', "Great! I'll bring popcorn for us.", 'Bagus! Nanti saya bawakan popcorn untuk kita.'),
    ],
  },
  {
    id: 'work',
    title: 'Work',
    subtitleId: 'Kerja dan aplikasi',
    speakerA: 'Maya',
    speakerB: 'Rian',
    lines: [
      conversationLine('A', 'What do you do for work?', 'Apa pekerjaanmu?'),
      conversationLine('B', 'I work on a laptop and check my applications every day.', 'Saya bekerja dengan laptop dan memeriksa aplikasi saya setiap hari.'),
      conversationLine('A', 'That sounds useful. Do you enjoy your work?', 'Kedengarannya bermanfaat. Apakah kamu menikmati pekerjaanmu?'),
      conversationLine('B', 'Yes, I learn new things every day.', 'Ya, saya belajar hal baru setiap hari.'),
    ],
  },
];

export function freeTopicConversationFor(code: string, id: FreeTopicConversationId): ConversationUnit | null {
  if (code === PRIORITY_LANGUAGE_CODE) return FREE_TOPIC_CONVERSATIONS.find((u) => u.id === id) ?? null;
  const key = code === 'zh' ? 'zh-Hans' : code;
  const data = FREE_TOPIC_CONVERSATION_DATA_EXTRA[key]?.[id];
  const en = FREE_TOPIC_CONVERSATIONS.find((u) => u.id === id);
  if (!data || !en) return null;
  if (data.texts.length !== en.lines.length) return null;
  if (data.pronounced && data.pronounced.length !== en.lines.length) return null;
  if (data.pinyin && data.pinyin.length !== en.lines.length) return null;
  return {
    ...en,
    lines: en.lines.map((line, i) => ({
      ...line,
      text: data.texts[i]!,
      ...(data.pronounced?.[i] ? { pronouncedLike: data.pronounced[i] } : {}),
      ...(data.pinyin?.[i] ? { pinyin: data.pinyin[i] } : {}),
    })),
  };
}

export type UiKey =
  | 'target'
  | 'ui'
  | 'search'
  | 'sample'
  | 'listen'
  | 'record'
  | 'stop'
  | 'simulate'
  | 'dictate'
  | 'transcript'
  | 'play'
  | 'pause'
  | 'stopPlay'
  | 'speed'
  | 'sessions'
  | 'empty'
  | 'delete'
  | 'save'
  | 'saved'
  | 'micError'
  | 'audioNote'
  | 'fallbackNote'
  | 'recording'
  | 'listening'
  | 'englishPack'
  | 'priorityFirst'
  | 'shadowSteps';

export const UI_LANG_NAMES: Record<string, string> = {
  id: 'Bahasa Indonesia',
  en: 'English',
  ms: 'Bahasa Melayu',
  es: 'Español',
  fr: 'Français',
  de: 'Deutsch',
  pt: 'Português',
  ja: '日本語',
  ko: '한국어',
  zh: '中文',
  ar: 'العربية',
  hi: 'हिन्दी',
};

// Complete for id/en/ms/es/fr/de/pt/ja; ko/zh/ar/hi fall back to English
// per-key until their full string tables land.
export const UI_STRINGS: Record<string, Partial<Record<UiKey, string>>> = {
  id: {
    target: 'Bahasa target', ui: 'Bahasa antarmuka', search: 'Cari bahasa…', sample: 'Contoh ucapan',
    listen: 'Dengar contoh', record: 'Rekam', stop: 'Berhenti', simulate: 'Simulasi 5 dtk',
    dictate: 'Dikte suara', transcript: 'Transkrip rekamanmu', play: 'Putar ulang', pause: 'Jeda',
    stopPlay: 'Stop putar', speed: 'Kecepatan putar', sessions: 'Sesi tersimpan',
    empty: 'Belum ada sesi. Rekam atau jalankan simulasi dulu.', delete: 'Hapus', save: 'Simpan sesi',
    saved: 'Sesi tersimpan', micError: 'Mikrofon tidak tersedia. Coba mode simulasi.',
    audioNote: 'Audio asli hanya diputar di sesi ini; bahasa, transkrip, durasi & kecepatan tersimpan.',
    fallbackNote: 'Paket frasa bahasa ini belum tersedia — buat study set pertamamu di Builder.',
    recording: 'Merekam…', listening: 'Mendengarkan…',
    englishPack: 'Paket Inggris prioritas', priorityFirst: 'Prioritas pertama',
    shadowSteps: 'Alurnya: dengar contoh, rekam suaramu mengikuti frasa, lalu putar ulang dengan kecepatan pilihanmu.',
  },
  en: {
    target: 'Target language', ui: 'Interface language', search: 'Search a language…', sample: 'Sample phrase',
    listen: 'Listen to sample', record: 'Record', stop: 'Stop', simulate: 'Simulate 5 sec',
    dictate: 'Dictate', transcript: 'Your recording transcript', play: 'Replay', pause: 'Pause',
    stopPlay: 'Stop playback', speed: 'Playback speed', sessions: 'Saved sessions',
    empty: 'No sessions yet. Record or run a simulation first.', delete: 'Delete', save: 'Save session',
    saved: 'Session saved', micError: 'Microphone unavailable. Try simulation mode.',
    audioNote: 'Original audio plays only in this session; language, transcript, duration & speed are saved.',
    fallbackNote: 'No phrase pack for this language yet — create your first study set in Builder.',
    recording: 'Recording…', listening: 'Listening…',
    englishPack: 'Priority English pack', priorityFirst: 'First priority',
    shadowSteps: 'Flow: listen to the sample, record yourself saying the phrase, then replay at your chosen speed.',
  },
  ms: {
    target: 'Bahasa sasaran', ui: 'Bahasa antara muka', search: 'Cari bahasa…', sample: 'Contoh ucapan',
    listen: 'Dengar contoh', record: 'Rakam', stop: 'Berhenti', simulate: 'Simulasi 5 saat',
    dictate: 'Dikte suara', transcript: 'Transkrip rakaman anda', play: 'Main semula', pause: 'Jeda',
    stopPlay: 'Berhenti main', speed: 'Kelajuan main', sessions: 'Sesi tersimpan',
    empty: 'Belum ada sesi. Rakam atau jalankan simulasi dahulu.', delete: 'Padam', save: 'Simpan sesi',
    saved: 'Sesi tersimpan', micError: 'Mikrofon tidak tersedia. Cuba mod simulasi.',
    audioNote: 'Audio asal hanya dimainkan dalam sesi ini; bahasa, transkrip, tempoh & kelajuan disimpan.',
    fallbackNote: 'Frasa contoh untuk bahasa ini masih dalam bahasa Inggeris.',
    recording: 'Merakam…', listening: 'Mendengar…',
  },
  es: {
    target: 'Idioma destino', ui: 'Idioma de la interfaz', search: 'Buscar un idioma…', sample: 'Frase de ejemplo',
    listen: 'Escuchar ejemplo', record: 'Grabar', stop: 'Detener', simulate: 'Simular 5 s',
    dictate: 'Dictar', transcript: 'Transcripción de tu grabación', play: 'Reproducir', pause: 'Pausar',
    stopPlay: 'Detener', speed: 'Velocidad', sessions: 'Sesiones guardadas',
    empty: 'Aún no hay sesiones. Graba o ejecuta una simulación primero.', delete: 'Eliminar', save: 'Guardar sesión',
    saved: 'Sesión guardada', micError: 'Micrófono no disponible. Prueba la simulación.',
    audioNote: 'El audio original solo suena en esta sesión; se guardan idioma, texto, duración y velocidad.',
    fallbackNote: 'La frase de ejemplo sigue en inglés.', recording: 'Grabando…', listening: 'Escuchando…',
  },
  fr: {
    target: 'Langue cible', ui: 'Langue de l’interface', search: 'Rechercher une langue…', sample: 'Phrase d’exemple',
    listen: 'Écouter l’exemple', record: 'Enregistrer', stop: 'Arrêter', simulate: 'Simuler 5 s',
    dictate: 'Dicter', transcript: 'Transcription de votre enregistrement', play: 'Réécouter', pause: 'Pause',
    stopPlay: 'Arrêter', speed: 'Vitesse de lecture', sessions: 'Sessions enregistrées',
    empty: 'Aucune session pour le moment. Enregistrez ou lancez une simulation.', delete: 'Supprimer', save: 'Enregistrer la session',
    saved: 'Session enregistrée', micError: 'Microphone indisponible. Essayez la simulation.',
    audioNote: 'L’audio d’origine n’est lu que dans cette session ; langue, texte, durée et vitesse sont conservés.',
    fallbackNote: 'La phrase d’exemple reste en anglais.', recording: 'Enregistrement…', listening: 'Écoute…',
  },
  de: {
    target: 'Zielsprache', ui: 'Oberflächensprache', search: 'Sprache suchen…', sample: 'Beispielsatz',
    listen: 'Beispiel anhören', record: 'Aufnehmen', stop: 'Stopp', simulate: '5-Sek.-Simulation',
    dictate: 'Diktieren', transcript: 'Transkript deiner Aufnahme', play: 'Wieder abspielen', pause: 'Pause',
    stopPlay: 'Wiedergabe stoppen', speed: 'Abspielgeschwindigkeit', sessions: 'Gespeicherte Sitzungen',
    empty: 'Noch keine Sitzungen. Nimm auf oder starte zuerst eine Simulation.', delete: 'Löschen', save: 'Sitzung speichern',
    saved: 'Sitzung gespeichert', micError: 'Mikrofon nicht verfügbar. Versuche die Simulation.',
    audioNote: 'Das Originalaudio läuft nur in dieser Sitzung; Sprache, Text, Dauer & Geschwindigkeit werden gespeichert.',
    fallbackNote: 'Der Beispielsatz ist für diese Sprache noch auf Englisch.',
    recording: 'Aufnahme läuft…', listening: 'Höre zu…',
  },
  pt: {
    target: 'Idioma de destino', ui: 'Idioma da interface', search: 'Pesquisar um idioma…', sample: 'Frase de exemplo',
    listen: 'Ouvir exemplo', record: 'Gravar', stop: 'Parar', simulate: 'Simular 5 s',
    dictate: 'Ditar', transcript: 'Transcrição da sua gravação', play: 'Reproduzir', pause: 'Pausar',
    stopPlay: 'Parar reprodução', speed: 'Velocidade de reprodução', sessions: 'Sessões guardadas',
    empty: 'Ainda sem sessões. Grave ou execute uma simulação primeiro.', delete: 'Eliminar', save: 'Guardar sessão',
    saved: 'Sessão guardada', micError: 'Microfone indisponível. Experimente a simulação.',
    audioNote: 'O áudio original só toca nesta sessão; idioma, texto, duração e velocidade ficam guardados.',
    fallbackNote: 'A frase de exemplo continua em inglês.', recording: 'A gravar…', listening: 'A ouvir…',
  },
  ja: {
    target: '学習する言語', ui: 'インターフェース言語', search: '言語を検索…', sample: '例文',
    listen: '例文を聞く', record: '録音', stop: '停止', simulate: '5秒シミュレーション',
    dictate: '音声入力', transcript: '録音の書き起こし', play: '再生', pause: '一時停止',
    stopPlay: '停止', speed: '再生速度', sessions: '保存したセッション',
    empty: 'セッションはまだありません。録音するか、まずシミュレーションを実行してください。', delete: '削除', save: 'セッションを保存',
    saved: '保存しました', micError: 'マイクが利用できません。シミュレーションをお試しください。',
    audioNote: '元の音声はこのセッションでのみ再生されます。言語・書き起こし・長さ・速度は保存されます。',
    fallbackNote: 'この言語の例文はまだ英語です。', recording: '録音中…', listening: '聞き取り中…',
  },
  ko: {
    target: '학습 언어', ui: '인터페이스 언어', search: '언어 검색…', sample: '예문',
    listen: '예문 듣기', record: '녹음', stop: '중지', simulate: '5초 시뮬레이션',
    dictate: '받아쓰기', transcript: '녹음 전사', play: '다시 듣기', pause: '일시 정지',
    stopPlay: '재생 중지', speed: '재생 속도', sessions: '저장된 세션',
    empty: '아직 세션이 없습니다. 먼저 녹음하거나 시뮬레이션을 실행하세요.', delete: '삭제', save: '세션 저장',
    saved: '저장됨', micError: '마이크를 사용할 수 없습니다. 시뮬레이션을 시도하세요.',
    audioNote: '원본 오디오는 이 세션에서만 재생됩니다. 언어, 전사, 길이, 속도는 저장됩니다.',
    fallbackNote: '이 언어의 예문은 아직 영어입니다.', recording: '녹음 중…', listening: '듣는 중…',
  },
  zh: {
    target: '目标语言', ui: '界面语言', search: '搜索语言…', sample: '示例句',
    listen: '听示例', record: '录音', stop: '停止', simulate: '模拟 5 秒',
    dictate: '听写', transcript: '录音转写', play: '播放', pause: '暂停',
    stopPlay: '停止播放', speed: '播放速度', sessions: '已保存的会话',
    empty: '还没有会话。先录音或运行模拟。', delete: '删除', save: '保存会话',
    saved: '已保存', micError: '麦克风不可用。请试试模拟模式。',
    audioNote: '原始音频仅在本会话播放；语言、转写、时长与速度会保存。',
    fallbackNote: '该语言的示例句仍是英文。', recording: '录音中…', listening: '聆听中…',
  },
  ar: {
    target: 'اللغة المستهدفة', ui: 'لغة الواجهة', search: 'ابحث عن لغة…', sample: 'عبارة مثال',
    listen: 'استمع إلى المثال', record: 'تسجيل', stop: 'إيقاف', simulate: 'محاكاة ٥ ثوانٍ',
    dictate: 'إملاء صوتي', transcript: 'نص التسجيل', play: 'تشغيل', pause: 'إيقاف مؤقت',
    stopPlay: 'إيقاف التشغيل', speed: 'سرعة التشغيل', sessions: 'الجلسات المحفوظة',
    empty: 'لا جلسات بعد. سجّل أو شغّل المحاكاة أولاً.', delete: 'حذف', save: 'حفظ الجلسة',
    saved: 'تم الحفظ', micError: 'الميكروفون غير متاح. جرّب وضع المحاكاة.',
    audioNote: 'يُشغَّل الصوت الأصلي في هذه الجلسة فقط؛ تُحفظ اللغة والنص والمدة والسرعة.',
    fallbackNote: 'عبارة المثال لهذه اللغة ما زالت بالإنجليزية.', recording: 'جارٍ التسجيل…', listening: 'جارٍ الاستماع…',
  },
  hi: {
    target: 'लक्ष्य भाषा', ui: 'इंटरफ़ेस भाषा', search: 'भाषा खोजें…', sample: 'नमूना वाक्य',
    listen: 'नमूना सुनें', record: 'रिकॉर्ड', stop: 'रोकें', simulate: '5 सेकंड सिमुलेशन',
    dictate: 'बोलकर लिखवाएँ', transcript: 'आपकी रिकॉर्डिंग का ट्रांसक्रिप्ट', play: 'फिर सुनें', pause: 'रोकें',
    stopPlay: 'प्लेबैक रोकें', speed: 'प्लेबैक गति', sessions: 'सहेजे गए सत्र',
    empty: 'अभी कोई सत्र नहीं। पहले रिकॉर्ड करें या सिमुलेशन चलाएँ।', delete: 'हटाएँ', save: 'सत्र सहेजें',
    saved: 'सहेज गया', micError: 'माइक उपलब्ध नहीं है। सिमुलेशन आज़माएँ।',
    audioNote: 'मूल ऑडियो केवल इसी सत्र में चलता है; भाषा, ट्रांसक्रिप्ट, अवधि और गति सहेजी जाती है।',
    fallbackNote: 'इस भाषा का नमूना वाक्य अभी अंग्रेज़ी में है।', recording: 'रिकॉर्ड हो रहा है…', listening: 'सुन रहे हैं…',
  },
};
