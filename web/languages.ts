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
  it: 'Ciao, bemvenuto su Polyglotis AI. Oggi impariamo a parlare con fiducia.',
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
