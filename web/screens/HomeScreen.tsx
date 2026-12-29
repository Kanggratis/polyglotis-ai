import { useEffect, useMemo, useRef, useState } from 'react';
import type { WebScreenProps } from '$wabi-web-components';
import { WabiIconWeb, WabiImageWeb, WabiUniversalIconWeb } from '$wabi-web-components';
import { triggerHaptic, useMicrophone, useSpeechToText, useTextToSpeech } from '$sdk';
import { useAppStore } from '../../store';
import type { DialogueLine, RecordingSession, StudySet, VocabItem } from '../types';
import { ConversationUnits } from './ConversationUnits';
import { FreeTopicPopup } from './FreeTopicPopup';
import { hobbiesGreetingFor } from '../hobbies-greeting';
import { alphabetItemsFor } from '../alphabet-data';
import { IntroMicPanel } from './IntroMicPanel';
import { AlphabetPractice } from './AlphabetPractice';
import { BAR_COUNT, CompactHome, DEFAULT_TRANSLATION_CODE, IDLE_LEVELS, RICKY_GREETING, RICKY_INTRO_IMAGE_URL, SAMPLE_RATE, SPEEDS, TABS, TOPICS, fmtTime, introLineDurationMs, introLinesForPack, introVocabForLines, type TabId } from '../home-helpers';
import {
  CONVERSATION_UNITS,
  LANGUAGES,
  PRIORITY_LANGUAGE_CODE,
  SORTED_LANGUAGES,
  UI_LANG_NAMES,
  UI_STRINGS,
  languageName,
  conversationUnitsFor,
  freeTopicConversationFor,
  phrasePackFor,
  sortLanguagesAlphabetically,
  speechCodeFor,
  type ConversationUnit,
  type ConversationUnitLine,
  type TargetPhrase,
  type UiKey,
} from '../languages';
import { EMPTY_VOICE_STATS, autoPronunciation, clampScore, expectedDurationSec, missingTargetWords, paceScoreFor, scoreBandFor, textSimilarity, alphabetWordScore, voiceScoreFor, type BuilderLineDraft, type ScoreResult, type VoiceStats } from '../../business-logic';



export const HomeScreen: React.FC<WebScreenProps> = () => {
  const sessions = useAppStore((s) => s.sessions);
  const studySets = useAppStore((s) => s.studySets);
  const uiLanguage = useAppStore((s) => s.uiLanguage);
  const targetCode = useAppStore((s) => s.targetCode);
  const speed = useAppStore((s) => s.speed);
  const addSession = useAppStore((s) => s.addSession);
  const deleteSession = useAppStore((s) => s.deleteSession);
  const addStudySet = useAppStore((s) => s.addStudySet);
  const deleteStudySet = useAppStore((s) => s.deleteStudySet);
  const setUiLanguage = useAppStore((s) => s.setUiLanguage);
  const setTargetCode = useAppStore((s) => s.setTargetCode);
  const setSpeed = useAppStore((s) => s.setSpeed);

  const [tab, setTab] = useState<TabId>('belajar');
  const [query, setQuery] = useState('');
  const [transcript, setTranscript] = useState('');
  const [levels, setLevels] = useState<number[]>(IDLE_LEVELS);
  const [recSeconds, setRecSeconds] = useState(0);
  const [hasAudio, setHasAudio] = useState(false);
  const [isSim, setIsSim] = useState(false);
  const [playPos, setPlayPos] = useState(0);
  const [playDur, setPlayDur] = useState(0);
  const [isPlayingUi, setIsPlayingUi] = useState(false);
  const [savedFlash, setSavedFlash] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);
  const [selectedEnglishId, setSelectedEnglishId] = useState('welcome');
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);
  const [hasSpun, setHasSpun] = useState(false);
  const [callActive, setCallActive] = useState(false);
  const [callLeft, setCallLeft] = useState(600);
  const [showBuilder, setShowBuilder] = useState(false);
  const [builderTitle, setBuilderTitle] = useState('');
  const [builderCategory, setBuilderCategory] = useState('');
  const [speakerAName, setSpeakerAName] = useState('Pembicara 1');
  const [speakerBName, setSpeakerBName] = useState('Pembicara 2');
  const [builderLines, setBuilderLines] = useState<BuilderLineDraft[]>([
    { speaker: 'A', text: '', meaning: '', translationLanguageCode: DEFAULT_TRANSLATION_CODE },
    { speaker: 'B', text: '', meaning: '', translationLanguageCode: DEFAULT_TRANSLATION_CODE },
  ]);
  const [builderError, setBuilderError] = useState<string | null>(null);
  const [builderDraftPracticeIndex, setBuilderDraftPracticeIndex] = useState<number | null>(null);
  const [selectedSetId, setSelectedSetId] = useState<string | null>(null);
  const [selectedBuilderItem, setSelectedBuilderItem] = useState<{
    setId: string;
    kind: 'vocab' | 'dialogue';
    itemId: string;
  } | null>(null);
  const [scoreResult, setScoreResult] = useState<ScoreResult | null>(null);
  const [hasDictation, setHasDictation] = useState(false);
  const [showIntro, setShowIntro] = useState(false);
  const [introIndex, setIntroIndex] = useState(0);
  const [introPlaying, setIntroPlaying] = useState(false);
  const [introPaused, setIntroPaused] = useState(false);
  const [showTranslation, setShowTranslation] = useState(true);
  const [showIntroVocab, setShowIntroVocab] = useState(false);
  const [showIntroMicPractice, setShowIntroMicPractice] = useState(false);
  const [alphabetIndex, setAlphabetIndex] = useState<number | null>(null);
  const [showChallengePractice, setShowChallengePractice] = useState(false);
  const [expandedUnitId, setExpandedUnitId] = useState<string | null>('favorite-food');
  const [selectedUnitLine, setSelectedUnitLine] = useState<{ unitId: string; lineIndex: number } | null>(null);
  const [freeTopicPopupTopicId, setFreeTopicPopupTopicId] = useState<string | null>(null);

  const chunksRef = useRef<Int16Array[]>([]);
  const bufferRef = useRef<AudioBuffer | null>(null);
  const bufferDurRef = useRef(0);
  const ctxRef = useRef<AudioContext | null>(null);
  const sourceRef = useRef<AudioBufferSourceNode | null>(null);
  const playStartedAtRef = useRef(0);
  const playOffsetRef = useRef(0);
  const simPosRef = useRef(0);
  const simBaseDurRef = useRef(0);
  const playModeRef = useRef<'buffer' | 'sim' | null>(null);
  const tickRef = useRef<number | null>(null);
  const recStartRef = useRef(0);
  const speedRef = useRef(speed);
  speedRef.current = speed;
  const voiceStatsRef = useRef<VoiceStats>({ ...EMPTY_VOICE_STATS });
  const dictationTextRef = useRef('');
  const dictationDurationRef = useRef(0);
  const dictationStartedAtRef = useRef(0);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const introTimerRef = useRef<number | null>(null);
  const introPlayingRef = useRef(false);
  const introLinesRef = useRef<TargetPhrase[]>([]);

  const dict = UI_STRINGS[uiLanguage] ?? {};
  const t = (key: UiKey): string => dict[key] ?? UI_STRINGS.en[key] ?? key;

  const pack = useMemo(() => phrasePackFor(targetCode), [targetCode]);
  const introLines = useMemo(() => introLinesForPack(pack), [pack]);
  introLinesRef.current = introLines;
  const introLine = introLines[introIndex] ?? introLines[0] ?? null;
  const introVocab = useMemo(() => introVocabForLines(introLines), [introLines]);
  const alphabetItems = useMemo(() => alphabetItemsFor(targetCode), [targetCode]);
  const alphabetItem = alphabetIndex !== null ? (alphabetItems[alphabetIndex] ?? null) : null;
  const selectedPhrase: TargetPhrase | null = pack
    ? (pack.find((p) => p.id === selectedEnglishId) ?? pack[0]!)
    : null;
  const phrase = {
    text: selectedPhrase?.text ?? '',
    isFallback: !pack,
    meaning: selectedPhrase?.idText ?? '',
    hint: selectedPhrase?.hint ?? '',
    pinyin: selectedPhrase?.pinyin ?? '',
    pronouncedLike: selectedPhrase?.pronouncedLike ?? '',
  };
  const tutorGreeting = !pack
    ? `Hai! Aku Ricky, tutor ${languageName(targetCode)} AI kamu. Buat study set pertamamu di Builder, lalu kita latih percakapannya bersama.`
    : targetCode === PRIORITY_LANGUAGE_CODE
      ? RICKY_GREETING
      : `Hai! Aku Ricky, tutor ${languageName(targetCode)} AI kamu. Sapaan pertamanya begini: "${pack.find((p) => p.id === 'welcome')?.text ?? selectedPhrase?.text ?? ''}"`;
  const currentStudySets = useMemo(
    () => studySets.filter((set) => set.languageCode === targetCode),
    [studySets, targetCode],
  );
  const selectedSet = selectedSetId
    ? (studySets.find((set) => set.id === selectedSetId) ?? null)
    : null;
  const selectedVocabItem: VocabItem | null =
    selectedBuilderItem?.kind === 'vocab'
      ? (selectedSet?.vocab.find((item) => item.id === selectedBuilderItem.itemId) ?? null)
      : null;
  const selectedDialogueLine: DialogueLine | null =
    selectedBuilderItem?.kind === 'dialogue'
      ? (selectedSet?.dialogue.find((item) => item.id === selectedBuilderItem.itemId) ?? null)
      : null;
  const activeDraftLine =
    builderDraftPracticeIndex !== null ? (builderLines[builderDraftPracticeIndex] ?? null) : null;
  const activeDraftText = activeDraftLine?.text.trim() ?? '';
  const activeDraftPronunciation = activeDraftLine
    ? autoPronunciation(activeDraftLine.text, targetCode, pack)
    : '';
  const selectedUnit = selectedUnitLine ? ((conversationUnitsFor(targetCode) ?? []).find((u) => u.id === selectedUnitLine.unitId) ?? (selectedUnitLine.unitId === 'movies' || selectedUnitLine.unitId === 'work' ? freeTopicConversationFor(targetCode, selectedUnitLine.unitId as 'movies' | 'work') : null)) : null;
  const selectedUnitTextLine: ConversationUnitLine | null = selectedUnit && selectedUnitLine ? (selectedUnit.lines[selectedUnitLine.lineIndex] ?? null) : null;
  const introPracticeLine = showIntroMicPractice ? introLine : null;
  const practiceText = activeDraftText || selectedVocabItem?.term || selectedDialogueLine?.text || selectedUnitTextLine?.text || introPracticeLine?.text || alphabetItem?.speakText || phrase.text;
  const practiceMeaning = activeDraftLine
    ? activeDraftLine.meaning.trim()
      ? `${languageName(activeDraftLine.translationLanguageCode)}: ${activeDraftLine.meaning.trim()}`
      : ''
    : (selectedVocabItem?.meaning
      ?? (selectedDialogueLine
        ? selectedDialogueLine.meaning
          ? `${selectedDialogueLine.translationLanguageName ?? 'Indonesia'}: ${selectedDialogueLine.meaning}`
          : ''
        : selectedUnitTextLine
          ? `Indonesia: ${selectedUnitTextLine.idText}`
          : !selectedBuilderItem
            ? (introPracticeLine ? `Indonesia: ${introPracticeLine.idText}` : alphabetItem ? (alphabetItem.meaning ? `Indonesia: ${alphabetItem.meaning}` : '') : phrase.meaning)
            : ''));
  const practiceHint = activeDraftLine && activeDraftPronunciation
    ? `Pronounced like: ${activeDraftPronunciation}`
    : selectedUnitTextLine
      ? `Pronounced like: ${selectedUnitTextLine.pronouncedLike ?? autoPronunciation(selectedUnitTextLine.text, targetCode, pack)}${selectedUnitTextLine.pinyin ? ` · Pinyin: ${selectedUnitTextLine.pinyin}` : ''}`
      : selectedVocabItem?.pronunciation
      ? `Bunyi kira-kira: ${selectedVocabItem.pronunciation}`
      : selectedDialogueLine?.pronunciation
        ? `Pronounced like: ${selectedDialogueLine.pronunciation}`
        : !selectedBuilderItem && !activeDraftLine
          ? (introPracticeLine ? `Pronounced like: ${introPracticeLine.pronouncedLike || introPracticeLine.hint || autoPronunciation(introPracticeLine.text, targetCode, pack)}` : alphabetItem ? `Pronounced like: ${alphabetItem.guide}${alphabetItem.pinyin ? ` · Pinyin: ${alphabetItem.pinyin}` : ''}` : phrase.hint)
          : '';
  const challengePronouncedLike = !selectedBuilderItem && !activeDraftLine && !selectedUnitTextLine ? phrase.pronouncedLike : '';
  const practiceSpeaker = activeDraftLine
    ? activeDraftLine.speaker === 'A'
      ? speakerAName
      : speakerBName
    : selectedSet && selectedDialogueLine
      ? selectedDialogueLine.speaker === 'A'
        ? selectedSet.speakerA
        : selectedSet.speakerB
      : selectedUnit && selectedUnitTextLine
        ? selectedUnitTextLine.speaker === 'A'
          ? selectedUnit.speakerA
          : selectedUnit.speakerB
        : '';
  const filteredLangs = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = !q
      ? SORTED_LANGUAGES
      : SORTED_LANGUAGES.filter(
          (l) => l.name.toLowerCase().includes(q) || l.code.toLowerCase().includes(q),
        );
    return sortLanguagesAlphabetically(list);
  }, [query]);
  const sortedLangs = SORTED_LANGUAGES;
  const selectedTopic = TOPICS.find((topic) => topic.id === selectedTopicId) ?? null;
  const freeTopicPopupTopic = freeTopicPopupTopicId ? (TOPICS.find((topic) => topic.id === freeTopicPopupTopicId) ?? null) : null;
  const topicPhrase = selectedTopic
    ? (pack?.find((p) => p.id === selectedTopic.phraseId) ?? null)
    : null;
  const sessionsToday = useMemo(() => {
    const today = new Date().toDateString();
    return sessions.filter((s) => new Date(s.createdAt).toDateString() === today).length;
  }, [sessions]);
  const totalPracticeSec = useMemo(
    () => sessions.reduce((acc, s) => acc + s.durationSec, 0),
    [sessions],
  );
  const isPhraseDone = (phraseId: string): boolean => {
    const p = pack?.find((item) => item.id === phraseId) ?? null;
    return p ? sessions.some((s) => s.transcript === p.text) : false;
  };

  const mic = useMicrophone({
    onAudioChunk: (chunk) => {
      const arr = new Int16Array(chunk);
      chunksRef.current.push(arr);
      let sum = 0;
      for (let i = 0; i < arr.length; i += 16) sum += Math.abs(arr[i]);
      const lvl = Math.min(1, (sum / Math.max(1, arr.length / 16)) / 9000);
      const stats = voiceStatsRef.current;
      stats.frames += 1;
      stats.sum += lvl;
      stats.sumSq += lvl * lvl;
      stats.peak = Math.max(stats.peak, lvl);
      if (lvl > 0.06) stats.voiced += 1;
      setLevels((prev) => [...prev.slice(-(BAR_COUNT - 1)), Math.max(0.06, lvl)]);
    },
    onError: () => setLocalError(t('micError')),
  });

  const speech = useSpeechToText({
    language: speechCodeFor(targetCode),
    onTranscript: () => {},
  });

  const tts = useTextToSpeech({ onError: () => setLocalError(t('micError')) });

  const clearIntroTimer = () => {
    if (introTimerRef.current !== null) {
      window.clearTimeout(introTimerRef.current);
      introTimerRef.current = null;
    }
  };

  const stopIntroSpeech = () => {
    clearIntroTimer();
    introPlayingRef.current = false;
    setIntroPlaying(false);
    setIntroPaused(false);
    tts.stop();
  };

  const speakIntroLine = (index: number, lines: TargetPhrase[] = introLinesRef.current) => {
    const line = lines[index];
    if (!line) return;
    clearIntroTimer();
    stopPlayback(true);
    setIntroIndex(index);
    introPlayingRef.current = true;
    setIntroPlaying(true);
    setIntroPaused(false);
    void tts.speak(line.text);
    introTimerRef.current = window.setTimeout(() => {
      introTimerRef.current = null;
      if (index + 1 < lines.length) {
        introPlayingRef.current = false;
        setIntroPlaying(false);
        introTimerRef.current = window.setTimeout(() => { introTimerRef.current = null; speakIntroLine(index + 1, lines); }, 550);
      } else {
        introPlayingRef.current = false;
        setIntroPlaying(false);
      }
    }, introLineDurationMs(line.text, speedRef.current));
  };

  const resetPracticeTake = (nextText?: string) => {
    bufferRef.current = null; bufferDurRef.current = 0; chunksRef.current = [];
    setHasAudio(false); setSavedFlash(false); setScoreResult(null); setHasDictation(false);
    dictationTextRef.current = ''; dictationDurationRef.current = 0;
    voiceStatsRef.current = { ...EMPTY_VOICE_STATS }; setRecSeconds(0); setLevels(IDLE_LEVELS);
    if (nextText !== undefined) setTranscript(nextText);
  };

  const openIntroMicPractice = () => {
    if (!introLine) return;
    stopIntroSpeech(); stopPlayback(true); tts.stop();
    if (speech.isListening) speech.stop();
    if (mic.isRecording) mic.stop();
    setAlphabetIndex(null); setSelectedBuilderItem(null); setSelectedSetId(null); setSelectedTopicId(null);
    setBuilderDraftPracticeIndex(null); setSelectedUnitLine(null); setSelectedEnglishId(introLine.id);
    setShowIntroMicPractice(true); resetPracticeTake(introLine.text); triggerHaptic('impactLight');
    window.setTimeout(() => document.getElementById('intro-mic-practice-anchor')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
  };

  const continueIntroAfterPractice = () => {
    setShowIntroMicPractice(false); resetPracticeTake();
    if (introIndex + 1 < introLinesRef.current.length) speakIntroLine(introIndex + 1);
    else speakIntroLine(0);
  };

  const selectAlphabet = (index: number) => {
    const item = alphabetItems[index]; if (!item) return;
    stopPlayback(true); tts.stop();
    if (speech.isListening) speech.stop();
    if (mic.isRecording) mic.stop();
    setShowIntroMicPractice(false); setSelectedBuilderItem(null); setSelectedSetId(null); setSelectedTopicId(null);
    setBuilderDraftPracticeIndex(null); setSelectedUnitLine(null); setAlphabetIndex(index);
    resetPracticeTake(item.speakText); triggerHaptic('impactLight');
    window.setTimeout(() => document.getElementById('alphabet-practice-anchor')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
  };

  const openAlphabetFromIntro = () => {
    if (showIntroMicPractice) { setShowIntroMicPractice(false); resetPracticeTake(); }
    stopIntroSpeech(); setShowIntro(false); setTab('latihan');
    window.setTimeout(() => document.getElementById('alphabet-practice')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120);
  };

  const openIntroPresenter = () => {
    const lines = introLinesForPack(pack);
    if (lines.length === 0) {
      setTab('latihan');
      setShowBuilder(true);
      return;
    }
    selectLanguagePhrase('welcome');
    setShowIntro(true);
    setShowIntroVocab(false);
    setIntroIndex(0);
    setShowIntroMicPractice(false); setAlphabetIndex(null); speakIntroLine(0, lines);
  };

  const closeIntroPresenter = () => {
    setShowIntroMicPractice(false);
    stopIntroSpeech();
    setShowIntro(false);
    setTab('belajar');
  };

  const toggleIntroPlay = () => {
    if (showIntroMicPractice) { setShowIntroMicPractice(false); resetPracticeTake(); }
    if (introPlaying) {
      clearIntroTimer();
      tts.pause();
      introPlayingRef.current = false;
      setIntroPlaying(false);
      setIntroPaused(true);
      return;
    }
    if (introPaused) {
      setIntroPaused(false);
      introPlayingRef.current = true;
      setIntroPlaying(true);
      tts.resume();
      const line = introLinesRef.current[introIndex];
      const lines = introLinesRef.current;
      const atIndex = introIndex;
      if (line) {
        clearIntroTimer();
        introTimerRef.current = window.setTimeout(() => {
          introTimerRef.current = null;
          if (atIndex + 1 < lines.length) {
            speakIntroLine(atIndex + 1, lines);
          } else {
            introPlayingRef.current = false;
            setIntroPlaying(false);
          }
        }, introLineDurationMs(line.text, speedRef.current));
      }
      return;
    }
    speakIntroLine(introIndex);
  };

  const goIntroLine = (index: number) => {
    const lines = introLinesRef.current;
    if (lines.length === 0) return;
    const target = Math.max(0, Math.min(lines.length - 1, index));
    if (introPlayingRef.current || introPaused) {
      speakIntroLine(target, lines);
    } else {
      setIntroIndex(target); if (showIntroMicPractice) resetPracticeTake(lines[target]?.text ?? '');
    }
  };

  const getCtx = (): AudioContext => {
    if (!ctxRef.current || ctxRef.current.state === 'closed') {
      ctxRef.current = new window.AudioContext();
    }
    if (ctxRef.current.state === 'suspended') void ctxRef.current.resume();
    return ctxRef.current;
  };

  const stopTick = () => {
    if (tickRef.current !== null) {
      window.clearInterval(tickRef.current);
      tickRef.current = null;
    }
  };

  const stopSourceOnly = () => {
    const src = sourceRef.current;
    sourceRef.current = null;
    if (src) {
      try { src.stop(); } catch { /* already stopped */ }
    }
  };

  const stopPlayback = (reset: boolean) => {
    stopTick();
    stopSourceOnly();
    if (playModeRef.current === 'sim') tts.stop();
    playModeRef.current = null;
    setIsPlayingUi(false);
    if (reset) {
      playOffsetRef.current = 0;
      simPosRef.current = 0;
      setPlayPos(0);
    }
  };

  const startTick = () => {
    stopTick();
    tickRef.current = window.setInterval(() => {
      if (playModeRef.current === 'buffer' && ctxRef.current) {
        const pos =
          playOffsetRef.current +
          (ctxRef.current.currentTime - playStartedAtRef.current) * speedRef.current;
        setPlayPos(pos);
        if (pos >= bufferDurRef.current) stopPlayback(true);
      } else if (playModeRef.current === 'sim') {
        simPosRef.current += speedRef.current * 0.1;
        setPlayPos(simPosRef.current);
        if (simPosRef.current >= simBaseDurRef.current) stopPlayback(true);
      }
    }, 100);
  };

  const playBufferFrom = (offset: number) => {
    const buf = bufferRef.current;
    if (!buf) return;
    const ctx = getCtx();
    stopSourceOnly();
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.playbackRate.value = speedRef.current;
    src.connect(ctx.destination);
    src.onended = () => {
      if (sourceRef.current === src) stopPlayback(true);
    };
    src.start(0, Math.min(offset, Math.max(0, bufferDurRef.current - 0.01)));
    sourceRef.current = src;
    playStartedAtRef.current = ctx.currentTime;
    playOffsetRef.current = offset;
    playModeRef.current = 'buffer';
    setPlayDur(bufferDurRef.current);
    setIsPlayingUi(true);
    startTick();
  };

  const playSimFrom = (fresh: boolean) => {
    const text = transcript.trim() || practiceText;
    const words = text.split(/\s+/).filter(Boolean).length;
    simBaseDurRef.current = Math.max(3, words / 2.4);
    if (fresh) simPosRef.current = 0;
    playModeRef.current = 'sim';
    setPlayDur(simBaseDurRef.current);
    setPlayPos(simPosRef.current);
    setIsPlayingUi(true);
    if (fresh) void tts.speak(text);
    else tts.resume();
    startTick();
  };

  const handlePlayToggle = async () => {
    triggerHaptic('impactLight');
    setLocalError(null);
    if (isPlayingUi) {
      if (playModeRef.current === 'buffer' && ctxRef.current) {
        playOffsetRef.current +=
          (ctxRef.current.currentTime - playStartedAtRef.current) * speedRef.current;
      }
      if (playModeRef.current === 'sim') tts.pause();
      stopTick();
      stopSourceOnly();
      setIsPlayingUi(false);
      return;
    }
    if (bufferRef.current) {
      playBufferFrom(playOffsetRef.current);
    } else {
      const pausedMid = simPosRef.current > 0 && simPosRef.current < simBaseDurRef.current;
      playSimFrom(!pausedMid);
    }
  };

  const handleSpeed = (value: number) => {
    setSpeed(value);
    speedRef.current = value;
    if (isPlayingUi && playModeRef.current === 'buffer' && ctxRef.current) {
      const pos =
        playOffsetRef.current +
        (ctxRef.current.currentTime - playStartedAtRef.current) * speedRef.current;
      playOffsetRef.current = pos;
      playBufferFrom(pos);
    }
  };

  const buildBuffer = (): boolean => {
    const chunks = chunksRef.current;
    const total = chunks.reduce((acc, c) => acc + c.length, 0);
    if (total === 0) return false;
    const ctx = getCtx();
    const buf = ctx.createBuffer(1, total, SAMPLE_RATE);
    const data = new Float32Array(total);
    let off = 0;
    for (const c of chunks) {
      for (let i = 0; i < c.length; i++) data[off + i] = c[i] / 32768;
      off += c.length;
    }
    buf.copyToChannel(data, 0);
    bufferRef.current = buf;
    bufferDurRef.current = total / SAMPLE_RATE;
    return true;
  };

  const handleRecordToggle = async () => {
    setLocalError(null);
    setSavedFlash(false);
    setScoreResult(null);
    if (mic.isRecording) {
      mic.stop();
      triggerHaptic('impactLight');
      const ok = buildBuffer();
      if (ok) {
        setHasAudio(true);
        setIsSim(false);
        setPlayDur(bufferDurRef.current);
        playOffsetRef.current = 0;
        simPosRef.current = 0;
        setPlayPos(0);
        if (!transcript.trim()) setTranscript(practiceText);
      } else {
        setLocalError(t('micError'));
      }
      return;
    }
    if (speech.isListening) speech.stop();
    stopPlayback(true);
    bufferRef.current = null;
    bufferDurRef.current = 0;
    chunksRef.current = [];
    setHasAudio(false);
    setIsSim(false);
    setRecSeconds(0);
    setLevels(IDLE_LEVELS);
    voiceStatsRef.current = { ...EMPTY_VOICE_STATS };
    dictationTextRef.current = '';
    dictationDurationRef.current = 0;
    setHasDictation(false);
    recStartRef.current = Date.now();
    triggerHaptic('impactMedium');
    await mic.start();
  };

  const handleSimulate = () => {
    triggerHaptic('impactLight');
    setScoreResult(null);
    voiceStatsRef.current = { ...EMPTY_VOICE_STATS };
    dictationTextRef.current = '';
    dictationDurationRef.current = 0;
    setHasDictation(false);
    stopPlayback(true);
    bufferRef.current = null;
    bufferDurRef.current = 0;
    setHasAudio(false);
    chunksRef.current = [];
    setIsSim(true);
    setRecSeconds(5);
    setLevels(IDLE_LEVELS.map((v, i) => Math.min(1, v * 2.4 + 0.18 * Math.abs(Math.sin(i)))));
    if (!transcript.trim()) setTranscript(practiceText);
    setLocalError(null);
  };

  const handleDictateToggle = async () => {
    setLocalError(null);
    setScoreResult(null);
    if (speech.isListening) {
      const spoken = speech.fullText.trim();
      speech.stop();
      if (spoken) {
        dictationTextRef.current = spoken;
        dictationDurationRef.current = dictationStartedAtRef.current
          ? (Date.now() - dictationStartedAtRef.current) / 1000
          : 0;
        setHasDictation(true);
        setTranscript((prev) => [prev.trim(), spoken].filter(Boolean).join(' '));
      }
      return;
    }
    if (mic.isRecording) {
      mic.stop();
      buildBuffer();
    }
    triggerHaptic('impactLight');
    dictationStartedAtRef.current = Date.now();
    await speech.start();
  };

  const estimatedDuration = (): number => {
    if (bufferDurRef.current > 0) return bufferDurRef.current;
    if (recSeconds > 0) return recSeconds;
    const words = (transcript.trim() || practiceText).split(/\s+/).filter(Boolean).length;
    return Math.max(3, Math.round(words / 2.4));
  };

  const handleSave = () => {
    const text = transcript.trim() || practiceText;
    const session: RecordingSession = {
      id: crypto.randomUUID(),
      languageCode: targetCode,
      languageName: languageName(targetCode),
      transcript: text,
      durationSec: Math.round(estimatedDuration() * 10) / 10,
      speed,
      mode: bufferRef.current ? 'mic' : 'simulation',
      score: scoreResult?.score,
      scoreBand: scoreResult?.band,
      createdAt: Date.now(),
    };
    addSession(session);
    setSavedFlash(true);
    triggerHaptic('notificationSuccess');
  };

  const loadSession = (session: RecordingSession) => {
    stopPlayback(true);
    setTargetCode(session.languageCode);
    const match = phrasePackFor(session.languageCode)?.find((p) => p.text === session.transcript) ?? null;
    if (match) setSelectedEnglishId(match.id);
    setSpeed(session.speed);
    speedRef.current = session.speed;
    setTranscript(session.transcript);
    setRecSeconds(session.durationSec);
    bufferRef.current = null;
    bufferDurRef.current = 0;
    setHasAudio(false);
    setIsSim(session.mode === 'simulation');
    setSelectedBuilderItem(null);
    setSelectedUnitLine(null);
    setBuilderDraftPracticeIndex(null);
    setScoreResult(null);
    dictationTextRef.current = '';
    dictationDurationRef.current = 0;
    setHasDictation(false);
    voiceStatsRef.current = { ...EMPTY_VOICE_STATS };
    setTab('belajar');
  };

  const selectLanguagePhrase = (phraseId: string) => {
    setAlphabetIndex(null);
    const item = phrasePackFor(targetCode)?.find((p) => p.id === phraseId) ?? null;
    if (!item) {
      setTab('latihan');
      setShowBuilder(true);
      return;
    }
    stopPlayback(true);
    setSelectedEnglishId(item.id);
    setTranscript(item.text);
    bufferRef.current = null;
    bufferDurRef.current = 0;
    setHasAudio(false);
    setSavedFlash(false);
    setSelectedBuilderItem(null);
    setSelectedUnitLine(null);
    setBuilderDraftPracticeIndex(null);
    setScoreResult(null);
    dictationTextRef.current = '';
    dictationDurationRef.current = 0;
    setHasDictation(false);
    voiceStatsRef.current = { ...EMPTY_VOICE_STATS };
    setRecSeconds(0);
    setLevels(IDLE_LEVELS);
  };

  const handleTargetChange = (code: string) => {
    setAlphabetIndex(null);
    setShowIntroMicPractice(false);
    stopPlayback(true);
    tts.stop();
    setTargetCode(code);
    stopIntroSpeech();
    setShowIntro(false);
    setShowIntroVocab(false);
    const nextPack = phrasePackFor(code);
    setSelectedEnglishId(nextPack?.[0]?.id ?? 'welcome');
    setTranscript(nextPack?.[0]?.text ?? '');
    setSelectedTopicId(null);
    setHasSpun(false);
    setShowChallengePractice(false);
    bufferRef.current = null;
    bufferDurRef.current = 0;
    chunksRef.current = [];
    setHasAudio(false);
    setSavedFlash(false);
    setSelectedBuilderItem(null);
    setSelectedUnitLine(null);
    setBuilderDraftPracticeIndex(null);
    setSelectedSetId(null);
    setScoreResult(null);
    dictationTextRef.current = '';
    dictationDurationRef.current = 0;
    setHasDictation(false);
    voiceStatsRef.current = { ...EMPTY_VOICE_STATS };
    setRecSeconds(0);
    setLevels(IDLE_LEVELS);
  };

  const selectBuilderVocab = (set: StudySet, item: VocabItem) => {
    stopPlayback(true);
    setTargetCode(set.languageCode);
    setSelectedSetId(set.id);
    setSelectedBuilderItem({ setId: set.id, kind: 'vocab', itemId: item.id });
    setSelectedUnitLine(null);
    setBuilderDraftPracticeIndex(null);
    setTranscript(item.term);
    bufferRef.current = null;
    bufferDurRef.current = 0;
    chunksRef.current = [];
    setHasAudio(false);
    setSavedFlash(false);
    setScoreResult(null);
    dictationTextRef.current = '';
    dictationDurationRef.current = 0;
    setHasDictation(false);
    voiceStatsRef.current = { ...EMPTY_VOICE_STATS };
    setRecSeconds(0);
    setLevels(IDLE_LEVELS);
    triggerHaptic('impactLight');
  };

  const selectBuilderLine = (set: StudySet, line: DialogueLine) => {
    stopPlayback(true);
    setTargetCode(set.languageCode);
    setSelectedSetId(set.id);
    setSelectedBuilderItem({ setId: set.id, kind: 'dialogue', itemId: line.id });
    setSelectedUnitLine(null);
    setBuilderDraftPracticeIndex(null);
    setTranscript(line.text);
    bufferRef.current = null;
    bufferDurRef.current = 0;
    chunksRef.current = [];
    setHasAudio(false);
    setSavedFlash(false);
    setScoreResult(null);
    dictationTextRef.current = '';
    dictationDurationRef.current = 0;
    setHasDictation(false);
    voiceStatsRef.current = { ...EMPTY_VOICE_STATS };
    setRecSeconds(0);
    setLevels(IDLE_LEVELS);
    triggerHaptic('impactLight');
  };

  const toggleUnit = (unitId: string) => {
    const next = expandedUnitId === unitId ? null : unitId;
    setExpandedUnitId(next);
    if (next !== unitId) setSelectedUnitLine(null);
  };

  const selectUnitLine = (unit: ConversationUnit, lineIndex: number, line: ConversationUnitLine) => {
    setAlphabetIndex(null);
    stopPlayback(true);
    tts.stop();
    if (speech.isListening) speech.stop();
    if (mic.isRecording) mic.stop();
    setSelectedBuilderItem(null);
    setSelectedSetId(null);
    setSelectedTopicId(null);
    setBuilderDraftPracticeIndex(null);
    setSelectedUnitLine({ unitId: unit.id, lineIndex });
    setTranscript(line.text);
    bufferRef.current = null;
    bufferDurRef.current = 0;
    chunksRef.current = [];
    setHasAudio(false);
    setSavedFlash(false);
    setScoreResult(null);
    dictationTextRef.current = '';
    dictationDurationRef.current = 0;
    setHasDictation(false);
    voiceStatsRef.current = { ...EMPTY_VOICE_STATS };
    setRecSeconds(0);
    setLevels(IDLE_LEVELS);
    triggerHaptic('impactLight');
    window.setTimeout(() => {
      document.getElementById('belajar-practice-anchor')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  };

  const freeTopicUnitFor = (topicId: string): ConversationUnit | null => {
    if (topicId === 'movies' || topicId === 'work') return freeTopicConversationFor(targetCode, topicId);
    const unitId = topicId === 'hobbies' ? 'hobbies' : topicId === 'travel' ? 'travel-directions' : topicId === 'restaurant' ? 'restaurant-ordering' : null;
    return unitId ? ((conversationUnitsFor(targetCode) ?? []).find((u) => u.id === unitId) ?? null) : null;
  };
  const freeTopicUnit: ConversationUnit | null = freeTopicPopupTopicId ? freeTopicUnitFor(freeTopicPopupTopicId) : null;
  const openFreeTopic = (topic: (typeof TOPICS)[number]) => {
    setAlphabetIndex(null);
    stopPlayback(true); tts.stop();
    if (speech.isListening) speech.stop();
    if (mic.isRecording) mic.stop();
    setSelectedTopicId(topic.id); setFreeTopicPopupTopicId(topic.id); setSelectedUnitLine(null); setShowBuilder(false);
    setSelectedBuilderItem(null); setSelectedSetId(null); setBuilderDraftPracticeIndex(null);
    bufferRef.current = null; bufferDurRef.current = 0; chunksRef.current = [];
    setHasAudio(false); setSavedFlash(false); setScoreResult(null); setHasDictation(false);
    dictationTextRef.current = ''; dictationDurationRef.current = 0;
    voiceStatsRef.current = { ...EMPTY_VOICE_STATS }; setRecSeconds(0); setLevels(IDLE_LEVELS);
    triggerHaptic('impactLight');
    if (topic.id === 'hobbies') {
      const greeting = hobbiesGreetingFor(targetCode, pack);
      void tts.speak(greeting);
    } else {
      window.setTimeout(() => { document.getElementById('free-topic-popup')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 80);
    }
  };
  const closeFreeTopic = () => {
    stopPlayback(true); tts.stop();
    if (speech.isListening) speech.stop();
    if (mic.isRecording) mic.stop();
    setFreeTopicPopupTopicId(null);
    setSelectedTopicId(null);
    setSelectedUnitLine(null);
  };

  const updateLineDraft = (index: number, field: keyof BuilderLineDraft, value: string) => {
    setBuilderLines((prev) =>
      prev.map((row, i) => (i === index ? { ...row, [field]: value } as BuilderLineDraft : row)),
    );
    if (field === 'text' && index === builderDraftPracticeIndex) {
      setTranscript(value);
      setScoreResult(null);
    }
  };

  const removeBuilderLine = (index: number) => {
    setBuilderLines((prev) => prev.filter((_, i) => i !== index));
    setBuilderDraftPracticeIndex((prev) => {
      if (prev === null || prev === index) return null;
      return prev > index ? prev - 1 : prev;
    });
  };

  const practiceBuilderDraftLine = (index: number) => {
    const row = builderLines[index];
    const text = row?.text.trim() ?? '';
    if (!row || !text) return;
    stopPlayback(true);
    tts.stop();
    if (speech.isListening) speech.stop();
    if (mic.isRecording) mic.stop();
    setSelectedBuilderItem(null);
    setSelectedSetId(null);
    setSelectedTopicId(null);
    setSelectedUnitLine(null);
    setBuilderDraftPracticeIndex(index);
    setTranscript(text);
    bufferRef.current = null;
    bufferDurRef.current = 0;
    chunksRef.current = [];
    setHasAudio(false);
    setSavedFlash(false);
    setScoreResult(null);
    dictationTextRef.current = '';
    dictationDurationRef.current = 0;
    setHasDictation(false);
    voiceStatsRef.current = { ...EMPTY_VOICE_STATS };
    setRecSeconds(0);
    setLevels(IDLE_LEVELS);
    triggerHaptic('impactLight');
  };

  const handleCreateStudySet = () => {
    const title = builderTitle.trim();
    const dialogue = builderLines
      .map((row) => ({ speaker: row.speaker, text: row.text.trim(), meaning: row.meaning.trim(), translationLanguageCode: row.translationLanguageCode || DEFAULT_TRANSLATION_CODE, pronunciation: autoPronunciation(row.text, targetCode, pack) }))
      .filter((row) => row.text);
    if (!title) { setBuilderError('Isi judul pembicaraan dulu.'); return; }
    if (dialogue.length === 0) { setBuilderError('Tambahkan minimal satu baris percakapan.'); return; }
    const studySet: StudySet = {
      id: crypto.randomUUID(), languageCode: targetCode, languageName: languageName(targetCode), title,
      category: builderCategory.trim() || 'Umum', speakerA: speakerAName.trim() || 'Pembicara 1', speakerB: speakerBName.trim() || 'Pembicara 2', vocab: [],
      dialogue: dialogue.slice(0, 20).map((row) => ({ id: crypto.randomUUID(), speaker: row.speaker, text: row.text, meaning: row.meaning || undefined, pronunciation: row.pronunciation || undefined, translationLanguageCode: row.translationLanguageCode, translationLanguageName: languageName(row.translationLanguageCode) })),
      createdAt: Date.now(),
    };
    addStudySet(studySet);
    setSelectedSetId(studySet.id);
    setBuilderDraftPracticeIndex(null);
    setBuilderError(null);
    setBuilderTitle('');
    setBuilderCategory('');
    setBuilderLines([
      { speaker: 'A', text: '', meaning: '', translationLanguageCode: DEFAULT_TRANSLATION_CODE },
      { speaker: 'B', text: '', meaning: '', translationLanguageCode: DEFAULT_TRANSLATION_CODE },
    ]);
    setShowBuilder(false);
    triggerHaptic('notificationSuccess');
  };

  const handleDeleteStudySet = (set: StudySet) => {
    deleteStudySet(set.id);
    if (selectedSetId === set.id) {
      setSelectedSetId(null);
      setSelectedBuilderItem(null);
      setScoreResult(null);
    }
    triggerHaptic('impactLight');
  };

  const handleScorePractice = () => {
    setLocalError(null);
    if (mic.isRecording || speech.isListening) return;
    const target = practiceText.trim();
    const spoken = dictationTextRef.current.trim();
    const hasMicAudio = Boolean(bufferRef.current);
    if (!target || (!spoken && !hasMicAudio)) {
      setLocalError('Rekam suara, Dikte suara, atau ketik manual dulu agar latihan bisa dinilai. Simulasi tidak dinilai.');
      return;
    }
    const wordScore = spoken ? (alphabetItem && target === alphabetItem.speakText ? alphabetWordScore(alphabetItem.accepted, spoken) : textSimilarity(target, spoken)) : null;
    const actualDuration =
      bufferDurRef.current > 0
        ? bufferDurRef.current
        : dictationDurationRef.current > 0
          ? dictationDurationRef.current
          : recSeconds > 0
            ? recSeconds
            : estimatedDuration();
    const expected = expectedDurationSec(target);
    const paceScore = paceScoreFor(actualDuration, expected);
    const voiceScore = hasMicAudio ? voiceScoreFor(voiceStatsRef.current) : null;
    let total: number;
    let capped = false;
    if (wordScore !== null) {
      const components: [number, number][] = [
        [wordScore, 0.55],
        [paceScore, 0.2],
      ];
      if (voiceScore !== null) components.push([voiceScore, 0.25]);
      const weightSum = components.reduce((acc, [, weight]) => acc + weight, 0);
      total = components.reduce((acc, [value, weight]) => acc + value * weight, 0) / weightSum;
    } else if (voiceScore !== null) {
      total = voiceScore * 0.55 + paceScore * 0.45;
      capped = total > 84;
      total = Math.min(total, 84);
    } else {
      total = paceScore;
      capped = total > 84;
      total = Math.min(total, 84);
    }
    const score = clampScore(total);
    const bandInfo = scoreBandFor(score);
    const missing = spoken ? missingTargetWords(target, spoken) : [];
    let tip = '';
    if (wordScore !== null && wordScore < 75 && missing.length > 0) {
      tip = `Kata yang belum terdengar sama: ${missing.join(', ')}.`;
    } else if (paceScore < 75) {
      tip =
        actualDuration > expected
          ? `Tempomu lebih lambat dari contoh (${fmtTime(actualDuration)} vs sekitar ${fmtTime(expected)}). Coba sedikit lebih mengalir.`
          : `Tempomu lebih cepat dari contoh (${fmtTime(actualDuration)} vs sekitar ${fmtTime(expected)}). Beri jeda singkat antarfrasa.`;
    } else if (voiceScore !== null && voiceScore < 75) {
      tip = 'Suaranya masih kurang jelas atau terlalu pelan di rekaman. Dekatkan mikrofon dan ulangi dengan volume stabil.';
    } else if (wordScore === null) {
      tip = 'Skor kata belum terukur karena belum ada dikte. Gunakan Dikte suara agar skor bisa mencapai 85+.';
    } else if (score >= 85) {
      tip = 'Pertahankan tempo dan kejelasan kata ini; ulangi sekali lagi untuk menstabilkan skor.';
    } else {
      tip = 'Ulangi satu kali lagi mengikuti contoh, terutama pada bagian yang paling lemah di bawah.';
    }
    setScoreResult({ score, ...bandInfo, tip, wordScore, paceScore, voiceScore, capped });
    triggerHaptic('notificationSuccess');
  };

  const handleSpin = () => {
    triggerHaptic('impactMedium');
    const pool = pack?.filter((p) => p.id !== selectedPhrase?.id) ?? [];
    if (pool.length === 0) {
      setTab('latihan');
      setShowBuilder(true);
      return;
    }
    const pick = pool[Math.floor(Math.random() * pool.length)]!;
    setShowChallengePractice(false);
    selectLanguagePhrase(pick.id);
    setHasSpun(true);
  };

  const openChallengePractice = () => {
    if (!selectedPhrase) { setTab('latihan'); setShowBuilder(true); return; }
    selectLanguagePhrase(selectedPhrase.id);
    setShowChallengePractice(true);
  };

  const closeChallengePractice = () => {
    stopPlayback(true); tts.stop();
    if (speech.isListening) speech.stop();
    if (mic.isRecording) mic.stop();
    setShowChallengePractice(false);
  };

  const handleCallToggle = () => {
    triggerHaptic('impactMedium');
    if (callActive) {
      setCallActive(false);
      tts.stop();
      return;
    }
    setCallLeft(600);
    setCallActive(true);
    void tts.speak(tutorGreeting);
  };

  // recording timer
  useEffect(() => {
    if (!mic.isRecording) return;
    const iv = window.setInterval(() => {
      setRecSeconds((Date.now() - recStartRef.current) / 1000);
    }, 200);
    return () => window.clearInterval(iv);
  }, [mic.isRecording]);

  // call countdown
  useEffect(() => {
    if (!callActive) return;
    const iv = window.setInterval(() => {
      setCallLeft((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => window.clearInterval(iv);
  }, [callActive]);

  useEffect(() => {
    if (callActive && callLeft === 0) {
      setCallActive(false);
      tts.stop();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [callLeft, callActive]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [tab]);

  // cleanup playback on unmount
  useEffect(() => {
    return () => {
      stopTick();
      const src = sourceRef.current;
      sourceRef.current = null;
      try { src?.stop(); } catch { /* noop */ }
      void ctxRef.current?.close().catch(() => undefined);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const progressPct = playDur > 0 ? Math.min(100, (playPos / playDur) * 100) : 0;
  const displayDur = playDur > 0 ? playDur : estimatedDuration();

  const renderPractice = (challengeMode = false) => (
    <>
      <section className="panel" data-wabi-block="Contoh ucapan">
        <div className="panelHead">
          <span>{t('sample')}</span>
          <strong dir="auto">{languageName(targetCode)}</strong>
        </div>
        {practiceText ? (
          <p className="sampleText" lang={targetCode} dir="auto">{practiceText}</p>
        ) : (
          <p className="hint">Paket frasa {languageName(targetCode)} belum tersedia. Buat study set pertamamu di Builder dalam bahasa ini — kosakata dan dialogmu langsung bisa dilatih di sini.</p>
        )}
        {(selectedBuilderItem || activeDraftLine) && practiceSpeaker && <p className="hint">Pembicara: {practiceSpeaker}</p>}
        {challengeMode && !selectedBuilderItem && phrase.pinyin && <p className="phrasePinyin" lang={targetCode} dir="ltr">{phrase.pinyin}</p>}
        {practiceMeaning && <p className="phraseMeaning" dir="auto">{practiceMeaning}</p>}
        {(practiceHint || challengePronouncedLike) && <p className={challengeMode ? 'challengePronounced' : 'phraseHint'}>{challengeMode ? <><strong>Pronounced like:</strong> {challengePronouncedLike || practiceHint.replace(/^Bunyi kira-kira:\s*/i, '')}</> : practiceHint}</p>}
        {!selectedBuilderItem && !activeDraftLine && phrase.isFallback && <p className="hint">{t('fallbackNote')}</p>}
        <button
          type="button"
          className="btn gold"
          data-wabi-action="listen-sample"
          disabled={tts.isPreparing}
          onClick={() => { stopPlayback(true); void tts.speak(practiceText); }}
        >
          <WabiIconWeb icon="play" size={18} color="#241a05" />
          {tts.isPreparing ? '…' : t('listen')}
        </button>
      </section>

      <section className="panel recorder" data-wabi-block="Rekam suara">
        <div className="wave" aria-hidden="true">
          {levels.map((v, i) => (
            <span key={i} style={{ height: `${6 + v * 52}px` }} className={mic.isRecording ? 'on' : ''} />
          ))}
        </div>
        <div className="recMeta">
          <span className="timer">{fmtTime(recSeconds)}</span>
          <span className="statusText">
            {mic.isRecording ? t('recording') : speech.isListening ? t('listening') : languageName(targetCode)}
          </span>
        </div>
        {localError && <p className="errorText" role="alert">{localError}</p>}
        {speech.error && <p className="errorText" role="alert">{speech.error}</p>}
        <div className="btnRow">
          <button
            type="button"
            className={mic.isRecording ? 'btn danger' : 'btn primary'}
            data-wabi-action="toggle-record"
            onClick={() => void handleRecordToggle()}
          >
            <WabiIconWeb icon="microphone" size={18} color="#fff" />
            {mic.isRecording ? t('stop') : t('record')}
          </button>
          <button
            type="button"
            className="btn secondary"
            data-wabi-action="run-simulation"
            onClick={handleSimulate}
          >
            {t('simulate')}
          </button>
          <button
            type="button"
            className={speech.isListening ? 'btn danger' : 'btn secondary'}
            data-wabi-action="toggle-dictation"
            onClick={() => void handleDictateToggle()}
          >
            {speech.isListening ? t('stop') : t('dictate')}
          </button>
        </div>
        <label className="fieldLabel" htmlFor="transcriptBox">{t('transcript')}</label>
        <textarea
          id="transcriptBox"
          className="transcriptBox"
          rows={3}
          lang={targetCode}
          dir="auto"
          value={speech.isListening ? [transcript.trim(), speech.fullText].filter(Boolean).join(' ') : transcript}
          readOnly={speech.isListening}
          onChange={(e) => { const v = e.target.value; setTranscript(v); setScoreResult(null); dictationTextRef.current = v; dictationDurationRef.current = 0; setHasDictation(Boolean(v.trim())); }}
        />
        <div className="btnRow">
          <button
            type="button"
            className="btn secondary"
            data-wabi-action="score-practice"
            disabled={mic.isRecording || speech.isListening || (!hasAudio && !hasDictation)}
            onClick={handleScorePractice}
          >
            Nilai latihan
          </button>
          <button
            type="button"
            className="btn gold"
            data-wabi-action="save-session"
            disabled={!transcript.trim() && !hasAudio}
            onClick={handleSave}
          >
            {t('save')}
          </button>
          {savedFlash && <span className="savedNote">{t('saved')}</span>}
        </div>
        {scoreResult && (
          <div className={`scoreCard band-${scoreResult.band}`} data-wabi-block="Skor latihan bicara" aria-live="polite">
            <div className="scoreTop">
              <span>Skor bicara</span>
              <strong>{scoreResult.score}</strong>
            </div>
            <div className="scoreBar" aria-hidden="true">
              <span style={{ width: `${scoreResult.score}%` }} />
            </div>
            <strong className="scoreLabel">{scoreResult.label}</strong>
            <p className="scoreFeedback">{scoreResult.feedback}</p>
            {scoreResult.tip && <p className="hint">{scoreResult.tip}</p>}
            <div className="scoreComponents">
              <span>Kata {scoreResult.wordScore === null ? 'belum ada' : scoreResult.wordScore}</span>
              <span>Tempo {scoreResult.paceScore}</span>
              <span>Suara {scoreResult.voiceScore === null ? 'tidak terukur' : scoreResult.voiceScore}</span>
            </div>
            <p className="hint">
              Skor prototipe dihitung dari dikte suara dibanding teks latihan, tempo durasi, dan kejernihan gelombang rekaman — bukan analisis fonetik penuh.
              {scoreResult.capped ? ' Tanpa dikte yang cocok, skor dibatasi di 84.' : ''}
            </p>
          </div>
        )}
        <p className="hint">{t('audioNote')}</p>
      </section>

      <section className="panel" data-wabi-block="Putar ulang dan kecepatan">
        <div className="panelHead">
          <span>{t('speed')}</span>
          <span className="speedReadout">{speed}x</span>
        </div>
        <div className="chipRow" role="radiogroup" aria-label={t('speed')}>
          {SPEEDS.map((s) => (
            <button
              key={s}
              type="button"
              role="radio"
              aria-checked={s === speed}
              className={s === speed ? 'speedChip selected' : 'speedChip'}
              data-wabi-action="set-speed"
              onClick={() => handleSpeed(s)}
            >
              {s}x
            </button>
          ))}
        </div>
        <div className="progressWrap" aria-hidden="true">
          <div className="progressFill" style={{ width: `${progressPct}%` }} />
        </div>
        <div className="timeRow">
          <span>{fmtTime(playPos)}</span>
          <span>{fmtTime(displayDur)}</span>
        </div>
        <div className="btnRow">
          <button
            type="button"
            className="btn gold"
            data-wabi-action="toggle-playback"
            disabled={tts.isPreparing}
            onClick={() => void handlePlayToggle()}
          >
            <WabiIconWeb icon={isPlayingUi ? 'pause' : 'play'} size={18} color="#241a05" />
            {isPlayingUi ? t('pause') : t('play')}
          </button>
          <button
            type="button"
            className="btn secondary"
            data-wabi-action="stop-playback"
            disabled={!isPlayingUi && playPos === 0}
            onClick={() => stopPlayback(true)}
          >
            {t('stopPlay')}
          </button>
        </div>
        {tts.error && <p className="errorText" role="alert">{tts.error}</p>}
      </section>
    </>
  );

  return (
    <main className="homeRoot">
      <section className="expandedHome" data-wabi-block="Polyglotis AI lengkap">
        <div className="appShell">
          <div className="appScroll" ref={scrollRef}>
            <div className="scrollInner">
              {showIntro ? (
                <section className="introStage" data-wabi-block="Presenter Pengenalan Ricky">
                  <div className="introTopRow">
                    <button
                      type="button"
                      className="iconCircle"
                      data-wabi-action="close-intro-presenter"
                      aria-label="Kembali ke Belajar"
                      onClick={closeIntroPresenter}
                    >
                      <WabiIconWeb icon="arrow-left" size={20} color="#fff" />
                    </button>
                    <span className="introTitlePill">Pengenalan</span>
                    <button
                      type="button"
                      className="introVocabBtn"
                      data-wabi-action="toggle-intro-vocab"
                      aria-expanded={showIntroVocab}
                      aria-label="Kosakata A-Z dari skrip Pengenalan"
                      onClick={() => setShowIntroVocab((prev) => !prev)}
                    >
                      <span className="introVocabGlyph">A–Z</span>
                      <span className="introVocabBadge">{introVocab.length}</span>
                    </button>
                  </div>
                  <div
                    className={introPlaying ? 'introCharacter speaking' : 'introCharacter'}
                    data-wabi-block="Karakter Ricky"
                  >
                    <WabiImageWeb
                      src={RICKY_INTRO_IMAGE_URL}
                      alt="Ricky, tutor AI Polyglotis AI"
                      aspectRatio={0.9}
                      width="100%"
                      height="100%"
                      renderError={() => <span className="imageFallback" aria-hidden="true" />}
                    />
                    {introPlaying && (
                      <span className="introSpeakingBadge">
                        <span className="introBars" aria-hidden="true"><i /><i /><i /></span>
                        Ricky sedang bicara
                      </span>
                    )}
                    <span className="introPrototypeTag">Avatar + TTS · bukan video AI real-time</span>
                    <span className="introNameBadge">Ricky · tutor AI</span>
                  </div>
                  {introLine ? (
                    <div className="introSubtitle" data-wabi-block="Subtitle dua bahasa">
                      <p className="introSubTarget" lang={targetCode} dir="auto">{introLine.text}</p>
                      {showTranslation && <p className="introSubId">{introLine.idText}</p>}
                      <div className="introSubMeta">
                        <span>{languageName(targetCode)}</span>
                        <span>Baris {introIndex + 1} dari {introLines.length}</span>
                      </div>
                    </div>
                  ) : (
                    <p className="hint">Paket frasa {languageName(targetCode)} belum tersedia — buat study set pertamamu di Builder.</p>
                  )}
                  {tts.error && <p className="errorText" role="alert">{tts.error}</p>}
                  <div className="introControls" data-wabi-block="Kontrol presenter">
                    <button
                      type="button"
                      className="introCtrlBtn"
                      data-wabi-action="intro-prev-line"
                      aria-label="Baris sebelumnya"
                      disabled={introIndex === 0}
                      onClick={() => goIntroLine(introIndex - 1)}
                    >
                      <WabiIconWeb icon="caret-left" size={22} color="#e8d5a8" />
                    </button>
                    <button
                      type="button"
                      className="introPlayBtn"
                      data-wabi-action="intro-toggle-play"
                      aria-label={introPlaying ? 'Jeda' : 'Putar'}
                      disabled={tts.isPreparing || introLines.length === 0}
                      onClick={toggleIntroPlay}
                    >
                      <WabiIconWeb icon={introPlaying ? 'pause' : 'play'} size={30} color="#241a05" />
                    </button>
                    <button
                      type="button"
                      className="introCtrlBtn"
                      data-wabi-action="intro-next-line"
                      aria-label="Baris berikutnya"
                      disabled={introIndex >= introLines.length - 1}
                      onClick={() => goIntroLine(introIndex + 1)}
                    >
                      <WabiIconWeb icon="caret-right" size={22} color="#e8d5a8" />
                    </button>
                    <button
                      type="button"
                      className="introCtrlBtn"
                      data-wabi-action="intro-restart"
                      aria-label="Ulangi dari awal"
                      disabled={introLines.length === 0}
                      onClick={() => speakIntroLine(0)}
                    >
                      <WabiIconWeb icon="refresh" size={20} color="#e8d5a8" />
                    </button>
                  </div>
                  <div className="introSpeedRow" role="group" aria-label="Kecepatan dan terjemahan presenter">
                    {SPEEDS.map((s) => (
                      <button
                        key={s}
                        type="button"
                        className={speed === s ? 'speedChip selected' : 'speedChip'}
                        data-wabi-action="intro-set-speed"
                        aria-pressed={speed === s}
                        aria-label={`Kecepatan ${s}x`}
                        onClick={() => { handleSpeed(s); if (introPlayingRef.current) speakIntroLine(introIndex); }}
                      >
                        {s}x
                      </button>
                    ))}
                    <button
                      type="button"
                      className={showTranslation ? 'speedChip selected' : 'speedChip'}
                      data-wabi-action="intro-toggle-translation"
                      aria-pressed={showTranslation}
                      onClick={() => setShowTranslation((prev) => !prev)}
                    >
                      Terjemahan {showTranslation ? 'Nyala' : 'Mati'}
                    </button>
                  </div>
                  <div className="introScript" data-wabi-block="Skrip Pengenalan">
                    {introLines.map((line, i) => (
                      <button
                        key={line.id}
                        type="button"
                        className={i === introIndex ? 'introScriptLine current' : 'introScriptLine'}
                        data-wabi-action="intro-jump-line"
                        aria-current={i === introIndex ? 'true' : undefined}
                        onClick={() => goIntroLine(i)}
                      >
                        <span className="introScriptNum" aria-hidden="true">{i + 1}</span>
                        <span className="introScriptText">
                          <span lang={targetCode} dir="auto">{line.text}</span>
                          {showTranslation && <small>{line.idText}</small>}
                        </span>
                      </button>
                    ))}
                  </div>
                  {introLine && (
                    <IntroMicPanel lineIndex={introIndex} lineCount={introLines.length} practiceOpen={showIntroMicPractice} onOpen={openIntroMicPractice} onContinue={continueIntroAfterPractice} onClose={() => { setShowIntroMicPractice(false); resetPracticeTake(); }} onOpenAlphabet={openAlphabetFromIntro}>
                      {showIntroMicPractice ? <div id="intro-mic-practice-anchor">{renderPractice()}</div> : undefined}
                    </IntroMicPanel>
                  )}
                  {showIntroVocab && (
                    <div className="introVocabPanel" data-wabi-block="Kosakata A-Z Pengenalan">
                      <h2 className="introVocabTitle">Kosakata A–Z · {languageName(targetCode)}</h2>
                      <p className="hint">Kata dari skrip Pengenalan, urut abjad. Ketuk kata untuk mendengarnya.</p>
                      <div className="introVocabList">
                        {introVocab.map((item) => (
                          <button
                            key={item.word}
                            type="button"
                            className="introVocabWord"
                            data-wabi-action="intro-speak-vocab"
                            onClick={() => { stopIntroSpeech(); void tts.speak(item.word); }}
                          >
                            <span lang={targetCode} dir="auto">{item.word}</span>
                            <small>baris {item.lineIndex + 1}</small>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </section>
              ) : tab === 'belajar' && (
                <>
                  <div className="greetRow" data-wabi-block="Sapaan dan streak">
                    <h1 className="greeting">Halo, Bastian!</h1>
                    <span className="streakPill" aria-label={`${sessionsToday} sesi hari ini`}>
                      <WabiUniversalIconWeb query="flame fire" library="3d_icons" size={20} />
                      {sessionsToday}
                    </span>
                  </div>
                  <label className="targetSelectRow">
                    <span>{t('target')}</span>
                    <select
                      aria-label={t('target')}
                      value={targetCode}
                      onChange={(e) => handleTargetChange(e.target.value)}
                    >
                      {sortedLangs.map((lang) => (
                        <option key={lang.code} value={lang.code}>
                          {lang.name}{lang.code === PRIORITY_LANGUAGE_CODE ? ' · prioritas' : ''}
                        </option>
                      ))}
                    </select>
                  </label>
                  <button
                    type="button"
                    className="builderShortcut"
                    data-wabi-action="open-builder"
                    onClick={() => { setTab('latihan'); setShowBuilder(true); }}
                  >
                    <WabiIconWeb icon="plus" size={18} color="#e8d5a8" />
                    <span className="builderShortcutText">
                      <span>Builder study set · {languageName(targetCode)}</span>
                      <small>Tambah percakapan 2 orang buatmu sendiri</small>
                    </span>
                  </button>

                  <button
                    type="button"
                    className="introEntry"
                    data-wabi-block="Kartu intro"
                    data-wabi-action="open-intro-presenter"
                    aria-label="Pengenalan — buka presenter tutor AI Ricky"
                    onClick={openIntroPresenter}
                  >
                    <WabiIconWeb icon="play" size={18} color="#d9b45b" />
                    <span className="introEntryText">
                      <strong>Pengenalan</strong>
                      <small>Presenter tutor AI Ricky · Intro</small>
                    </span>
                  </button>

                  <ConversationUnits
                    targetCode={targetCode}
                    expandedUnitId={expandedUnitId}
                    selectedUnitLine={selectedUnitLine}
                    ttsPreparing={tts.isPreparing}
                    onToggleUnit={toggleUnit}
                    onSelectUnitLine={selectUnitLine}
                    onListenText={(text) => { stopPlayback(true); void tts.speak(text); }}
                    onListenUnit={(unit) => { stopPlayback(true); void tts.speak(unit.lines.map((line) => `${line.speaker === 'A' ? unit.speakerA : unit.speakerB}: ${line.text}`).join(' ')); }}
                    onOpenBuilder={() => { setTab('latihan'); setShowBuilder(true); }}
                  />

                  <div id="belajar-practice-anchor">
                    {renderPractice()}
                  </div>
                </>
              )}

              {tab === 'latihan' && (
                <>
                  <div className="tabHeadRow">
                    <h1 className="tabTitle">Latihan</h1>
                    <button
                      type="button"
                      className="iconCircle"
                      data-wabi-action="open-history"
                      aria-label="Riwayat sesi"
                      onClick={() => setTab('profil')}
                    >
                      <WabiIconWeb icon="clock" size={20} color="#fff" />
                    </button>
                  </div>
                  {freeTopicPopupTopicId && freeTopicPopupTopic ? (
                    <FreeTopicPopup
                      topic={freeTopicPopupTopic}
                      targetCode={targetCode}
                      unit={freeTopicUnit}
                      pack={pack}
                      greetingText={hobbiesGreetingFor(targetCode, pack)}
                      greetingMeaning="Hai! Aku Ricky 👋"
                      ttsPreparing={tts.isPreparing}
                      ttsSpeaking={tts.isPreparing || tts.isPlaying}
                      selectedUnitLine={selectedUnitLine}
                      onClose={closeFreeTopic}
                      onSelectLine={selectUnitLine}
                      onListenText={(text) => { stopPlayback(true); void tts.speak(text); }}
                      onListenUnit={(listenUnit) => { stopPlayback(true); void tts.speak(listenUnit.lines.map((line) => `${line.speaker === 'A' ? listenUnit.speakerA : listenUnit.speakerB}: ${line.text}`).join(' ')); }}
                      onOpenBuilder={() => { closeFreeTopic(); setShowBuilder(true); }}
                    >
                      {renderPractice()}
                    </FreeTopicPopup>
                  ) : null}
                  {!freeTopicPopupTopicId && (
                    <AlphabetPractice targetCode={targetCode} items={alphabetItems} selectedIndex={alphabetIndex} selectedItem={alphabetItem} ttsPreparing={tts.isPreparing} onSelect={selectAlphabet} onListen={(text) => { stopPlayback(true); void tts.speak(text); }}>
                      {alphabetItem ? renderPractice() : undefined}
                    </AlphabetPractice>
                  )}
                  <section data-wabi-block="Topik latihan" style={freeTopicPopupTopic ? { display: 'none' } : undefined}>
                    <h2 className="sectionTitle">Introduction</h2>
                    <button
                      type="button"
                      className={selectedTopicId === 'introduction' ? 'topicRow selected' : 'topicRow'}
                      data-wabi-action="select-topic"
                      onClick={() => { setSelectedTopicId('introduction'); selectLanguagePhrase('introduce'); }}
                    >
                      <span className="topicAvatar ringGreen">
                        <WabiUniversalIconWeb query="woman waving hello cartoon avatar" library="3d_icons" size={76} />
                      </span>
                      <span className="topicText">
                        <strong>Introduction - let's know about you</strong>
                      </span>
                    </button>
                    <h2 className="sectionTitle">Free Topics</h2>
                    {TOPICS.filter((topic) => topic.id !== 'introduction').map((topic) => (
                      <button
                        key={topic.id}
                        type="button"
                        className={selectedTopicId === topic.id ? 'topicRow selected' : 'topicRow'}
                        data-wabi-action="select-topic"
                        onClick={() => openFreeTopic(topic)}
                      >
                        <span className="topicAvatar ringGold">
                          <WabiUniversalIconWeb query={topic.iconQuery} library="3d_icons" size={76} />
                        </span>
                        <span className="topicText">
                          <strong>{topic.title}</strong>
                          <small>{topic.sub}</small>
                        </span>
                      </button>
                    ))}
                  </section>
                  <section className="builderSection" data-wabi-block="Study sets dan Builder">
                    <div className="builderHead">
                      <div>
                        <h2 className="sectionTitle builderTitle">Study sets</h2>
                        <p className="hint">Belajar bahasa dengan percakapan yang Anda buat sendiri — untuk {languageName(targetCode)}.</p>
                      </div>
                      <button
                        type="button"
                        className="btn gold builderToggle"
                        data-wabi-action="toggle-builder"
                        aria-expanded={showBuilder}
                        onClick={() => { setShowBuilder((prev) => !prev); setBuilderError(null); }}
                      >
                        <WabiIconWeb icon="plus" size={18} color="#241a05" />
                        {showBuilder ? 'Tutup Builder' : 'Builder'}
                      </button>
                    </div>

                    {showBuilder && (
                      <div className="panel builderForm" data-wabi-block="Formulir Builder study set">
                        <label className="fieldLabel" htmlFor="studySetTitle">Judul pembicaraan</label>
                        <input
                          id="studySetTitle"
                          className="builderInput"
                          type="text"
                          placeholder="Contoh: Ngobrol di kafe"
                          value={builderTitle}
                          onChange={(e) => setBuilderTitle(e.target.value)}
                        />
                        <label className="fieldLabel" htmlFor="studySetCategory">Topik pembicaraan</label>
                        <input
                          id="studySetCategory"
                          className="builderInput"
                          type="text"
                          placeholder="Budaya, Pekerjaan, Makanan, Hubungan…"
                          value={builderCategory}
                          onChange={(e) => setBuilderCategory(e.target.value)}
                        />
                        <div className="builderTwoCol">
                          <label>
                            <span className="fieldLabel">Pembicara 1</span>
                            <input
                              className="builderInput"
                              type="text"
                              aria-label="Nama pembicara 1"
                              value={speakerAName}
                              onChange={(e) => setSpeakerAName(e.target.value)}
                            />
                          </label>
                          <label>
                            <span className="fieldLabel">Pembicara 2</span>
                            <input
                              className="builderInput"
                              type="text"
                              aria-label="Nama pembicara 2"
                              value={speakerBName}
                              onChange={(e) => setSpeakerBName(e.target.value)}
                            />
                          </label>
                        </div>

                        <div className="builderBlockHead">
                          <strong>Percakapan 2 orang</strong>
                          <span className="hint">kosakata, bunyi otomatis, dan translation</span>
                        </div>

                        {builderLines.map((row, index) => (
                          <div className="builderRow" key={`line-${index}`}>
                            <select
                              className="builderInput builderSelect"
                              aria-label={`Pembicara baris ${index + 1}`}
                              value={row.speaker}
                              onChange={(e) => updateLineDraft(index, 'speaker', e.target.value)}
                            >
                              <option value="A">{speakerAName.trim() || 'Pembicara 1'}</option>
                              <option value="B">{speakerBName.trim() || 'Pembicara 2'}</option>
                            </select>
                            <span className="fieldLabel">Kosakata</span>
                            <input
                              className="builderInput"
                              type="text"
                              aria-label={`Kosakata baris ${index + 1}`}
                              placeholder="Kosakata: hello how is your day?"
                              value={row.text}
                              onChange={(e) => updateLineDraft(index, 'text', e.target.value)}
                            />
                            <div className="builderAutoPron"><span>Bunyi pengucapan (otomatis)</span><strong dir="auto">{autoPronunciation(row.text, targetCode, pack) ? `Bunyi kira-kira: ${autoPronunciation(row.text, targetCode, pack)}` : 'Ketik kosakata dulu, bunyinya muncul otomatis di sini'}</strong></div>
                            <label className="builderTranslation"><span className="fieldLabel">Translation</span><select className="builderInput builderSelect" aria-label={`Bahasa translation baris ${index + 1}`} value={row.translationLanguageCode} onChange={(e) => updateLineDraft(index, 'translationLanguageCode', e.target.value)}>{SORTED_LANGUAGES.map((l) => <option key={l.code} value={l.code}>{l.name}</option>)}</select></label>
                            <input
                              className="builderInput"
                              type="text"
                              aria-label={`Terjemahan baris ${index + 1}`}
                              placeholder={`Terjemahan dalam ${languageName(row.translationLanguageCode)} (opsional)`}
                              value={row.meaning}
                              onChange={(e) => updateLineDraft(index, 'meaning', e.target.value)}
                            />
                            <button
                              type="button"
                              className="btn gold smallBtn builderPracticeBtn"
                              data-wabi-action="practice-builder-line"
                              aria-label={`Latihan baris kosakata ${index + 1}`}
                              aria-pressed={builderDraftPracticeIndex === index}
                              disabled={!row.text.trim()}
                              onClick={() => practiceBuilderDraftLine(index)}
                            >
                              <WabiIconWeb icon="microphone" size={16} color="#241a05" /> Latihan baris ini
                            </button>
                            {builderDraftPracticeIndex === index && row.text.trim() && (
                              <div className="builderDraftPractice" data-wabi-block="Latihan baris Builder">
                                {renderPractice()}
                              </div>
                            )}
                            <button
                              type="button"
                              className="btn ghost smallBtn"
                              data-wabi-action="remove-builder-line"
                              disabled={builderLines.length === 1}
                              aria-label={`Hapus baris percakapan ${index + 1}`}
                              onClick={() => removeBuilderLine(index)}
                            >
                              Hapus
                            </button>
                          </div>
                        ))}
                        <button
                          type="button"
                          className="btn secondary smallBtn"
                          data-wabi-action="add-builder-line"
                          disabled={builderLines.length >= 20}
                          onClick={() =>
                            setBuilderLines((prev) => [
                              ...prev,
                              {
                                speaker: prev[prev.length - 1]?.speaker === 'A' ? 'B' : 'A',
                                text: '',
                                meaning: '',
                                translationLanguageCode: DEFAULT_TRANSLATION_CODE,
                              },
                            ])
                          }
                        >
                          + Tambah baris percakapan
                        </button>

                        {builderError && <p className="errorText" role="alert">{builderError}</p>}
                        <button
                          type="button"
                          className="btn gold wideBtn"
                          data-wabi-action="save-study-set"
                          onClick={handleCreateStudySet}
                        >
                          Simpan study set {languageName(targetCode)}
                        </button>
                      </div>
                    )}

                    {currentStudySets.length === 0 ? (
                      <p className="hint studyEmpty">Belum ada study set untuk {languageName(targetCode)}. Tekan Builder untuk membuat percakapanmu sendiri.</p>
                    ) : (
                      <div className="studySetList">
                        {currentStudySets.map((set) => (
                          <article className="panel studySetCard" key={set.id} data-wabi-block="Study set buatan pengguna">
                            <div className="studySetHead">
                              <div>
                                <strong dir="auto">{set.title}</strong>
                                <span className="hint">{set.languageName} · {set.category || 'Umum'}{set.vocab.length > 0 ? ` · ${set.vocab.length} kosakata` : ''} · {set.dialogue.length} baris dialog</span>
                              </div>
                              <button
                                type="button"
                                className="btn ghost smallBtn"
                                data-wabi-action="delete-study-set"
                                aria-label={`Hapus study set ${set.title}`}
                                onClick={() => handleDeleteStudySet(set)}
                              >
                                Hapus
                              </button>
                            </div>
                            {set.vocab.length > 0 && (
                              <div className="builderItemList">
                                {set.vocab.map((item) => (
                                  <div className={`builderItemRow ${selectedBuilderItem?.kind === 'vocab' && selectedBuilderItem.itemId === item.id ? 'selected' : ''}`} key={item.id}>
                                    <button
                                      type="button"
                                      className="builderItemMain"
                                      data-wabi-action="train-vocab"
                                      onClick={() => selectBuilderVocab(set, item)}
                                    >
                                      <strong lang={set.languageCode} dir="auto">{item.term}</strong>
                                      <span dir="auto">{item.meaning}</span>
                                      {item.pronunciation && <small dir="auto">{item.pronunciation}</small>}
                                    </button>
                                    <button
                                      type="button"
                                      className="btn secondary smallBtn"
                                      data-wabi-action="listen-vocab"
                                      aria-label={`Dengar ${item.term}`}
                                      disabled={tts.isPreparing}
                                      onClick={() => { stopPlayback(true); void tts.speak(item.term); }}
                                    >
                                      <WabiIconWeb icon="play" size={16} color="#f7f2e7" /> Dengar
                                    </button>
                                  </div>
                                ))}
                              </div>
                            )}
                            {set.dialogue.length > 0 && (
                              <>
                                <button
                                  type="button"
                                  className="btn secondary smallBtn"
                                  data-wabi-action="listen-dialogue"
                                  disabled={tts.isPreparing}
                                  onClick={() => {
                                    stopPlayback(true);
                                    void tts.speak(
                                      set.dialogue
                                        .map((line) => `${line.speaker === 'A' ? set.speakerA : set.speakerB}: ${line.text}`)
                                        .join(' '),
                                    );
                                  }}
                                >
                                  <WabiIconWeb icon="play" size={16} color="#f7f2e7" /> Dengar percakapan
                                </button>
                                <div className="builderItemList">
                                  {set.dialogue.map((line, lineIndex) => (
                                    <div className={`builderItemRow ${selectedBuilderItem?.kind === 'dialogue' && selectedBuilderItem.itemId === line.id ? 'selected' : ''}`} key={line.id}>
                                      <button
                                        type="button"
                                        className="builderItemMain"
                                        data-wabi-action="train-dialogue-line"
                                        onClick={() => selectBuilderLine(set, line)}
                                      >
                                        <span className={line.speaker === 'A' ? 'speakerName speakerA' : 'speakerName speakerB'}>
                                          {lineIndex + 1}. {line.speaker === 'A' ? set.speakerA : set.speakerB}
                                        </span>
                                        <strong lang={set.languageCode} dir="auto">{line.text}</strong>
                                        {line.meaning && (
                                          <span dir="auto">{line.translationLanguageName ? `${line.translationLanguageName}: ` : ''}{line.meaning}</span>
                                        )}
                                        {line.pronunciation && <small dir="auto">Pronounced like: {line.pronunciation}</small>}
                                      </button>
                                      <button
                                        type="button"
                                        className="btn secondary smallBtn"
                                        data-wabi-action="listen-dialogue-line"
                                        aria-label={`Dengar baris ${lineIndex + 1}`}
                                        disabled={tts.isPreparing}
                                        onClick={() => { stopPlayback(true); void tts.speak(line.text); }}
                                      >
                                        <WabiIconWeb icon="play" size={16} color="#f7f2e7" /> Dengar
                                      </button>
                                    </div>
                                  ))}
                                </div>
                              </>
                            )}
                            <p className="hint">Pilih baris dialog untuk dilatih dengan rekam, putar ulang, kecepatan, dan skor bicara di panel latihan.</p>
                          </article>
                        ))}
                      </div>
                    )}
                  </section>
                  {!freeTopicPopupTopicId && selectedTopic && topicPhrase && (
                    <>
                      <section className="panel" data-wabi-block="Frasa topik terpilih">
                        <div className="panelHead">
                          <span>{selectedTopic.title}</span>
                          {targetCode === PRIORITY_LANGUAGE_CODE ? (
                            <span className="priorityBadge">{t('priorityFirst')}</span>
                          ) : (
                            <span>{languageName(targetCode)}</span>
                          )}
                        </div>
                        <p className="sampleText" lang={targetCode} dir="auto">{topicPhrase.text}</p>
                        <p className="phraseMeaning">{topicPhrase.idText}</p>
                        {topicPhrase.hint && <p className="phraseHint">{topicPhrase.hint}</p>}
                        <button
                          type="button"
                          className="btn gold"
                          data-wabi-action="listen-topic"
                          disabled={tts.isPreparing}
                          onClick={() => { stopPlayback(true); void tts.speak(topicPhrase.text); }}
                        >
                          <WabiIconWeb icon="play" size={18} color="#241a05" /> {t('listen')}
                        </button>
                      </section>
                      {renderPractice()}
                    </>
                  )}
                </>
              )}

              {tab === 'tantangan' && (
                <>
                  <h1 className="tabTitle centerTitle">Berbicara dalam {languageName(targetCode)}</h1>
                  {showChallengePractice ? (<>
                      <div className="panelHead challengePopupHead">
                        <span>Latihan frasa ini</span>
                        <button type="button" className="challengeCloseBtn" data-wabi-action="close-challenge-practice" aria-label="Tutup latihan dan kembali ke hasil Spin" onClick={closeChallengePractice}><span aria-hidden="true">×</span></button>
                      </div>
                      {renderPractice(true)}
                    </>) : (<>
                  <section className="spinCard" data-wabi-block="Kartu tantangan spin">
                    <span className="spinMic" aria-hidden="true">
                      <WabiIconWeb icon="microphone" size={30} color="#d9b45b" />
                    </span>
                    <div className="spinKicker">RANDOM TOPICS</div>
                    {hasSpun ? (
                      <>
                        {selectedPhrase ? (
                          <>
                            <p className="spinPhrase" lang={targetCode} dir="auto">{selectedPhrase.text}</p>
                            {selectedPhrase.pinyin && <p className="spinPinyin" lang={targetCode} dir="ltr">{selectedPhrase.pinyin}</p>}
                            <p className="spinSub">{selectedPhrase.idText}</p>
                          </>
                        ) : (
                          <p className="spinSub">Belum ada paket frasa {languageName(targetCode)}. Buat study set pertamamu di Builder dulu, ya.</p>
                        )}
                      </>
                    ) : (
                      <>
                        <p className="spinTitle">Click the Spin Button to get the Topic</p>
                        <p className="spinSub">One topic will be selected at random.</p>
                      </>
                    )}
                  </section>
                  <button
                    type="button"
                    className="spinButton"
                    data-wabi-action="spin-topic"
                    onClick={handleSpin}
                  >
                    <WabiIconWeb icon="arrow-clockwise" size={22} color="#fff" /> Spin
                  </button>
                  {hasSpun && (
                    <button
                      type="button"
                      className="btn gold wideBtn"
                      data-wabi-action="start-spun-practice"
                      onClick={openChallengePractice}
                    >
                      Mulai latihan frasa ini
                    </button>
                  )}
                    </>)}
                </>
              )}

              {tab === 'panggilan' && (
                <>
                  <div className="callTopRow">
                    <span className="callChip">
                      <WabiIconWeb icon="clock" size={16} color="#fff" />
                      Sisa {Math.ceil(callLeft / 60)} mnt
                    </span>
                    <button
                      type="button"
                      className="iconCircle"
                      data-wabi-action="open-history"
                      aria-label="Riwayat sesi"
                      onClick={() => setTab('profil')}
                    >
                      <WabiIconWeb icon="clock" size={20} color="#fff" />
                    </button>
                  </div>
                  <section className="callSection" data-wabi-block="Panggilan tutor Ricky">
                    <h1 className="callTitle">Call with Ricky</h1>
                    <div className="sarahPhoto">
                      <WabiImageWeb
                        src={RICKY_INTRO_IMAGE_URL}
                        alt="Ricky, tutor bahasa AI"
                        aspectRatio={1}
                        width="100%"
                        height="100%"
                        renderError={() => <span className="imageFallback" aria-hidden="true" />}
                      />
                    </div>
                    <h2 className="sarahName">Ricky</h2>
                    <p className="sarahRole">Tutor {languageName(targetCode)} AI kamu</p>
                    <div className="sarahBubble">
                      {callActive
                        ? `Sekarang dengarkan dan ulangi setelahku: "${selectedPhrase?.text ?? practiceText}"`
                        : tutorGreeting}
                    </div>
                    {callActive && selectedPhrase && (
                      <button
                        type="button"
                        className="btn gold wideBtn"
                        data-wabi-action="listen-sarah-phrase"
                        disabled={tts.isPreparing}
                        onClick={() => void tts.speak(selectedPhrase.text)}
                      >
                        <WabiIconWeb icon="play" size={18} color="#241a05" /> Dengar ucapan Ricky
                      </button>
                    )}
                    <button
                      type="button"
                      className="callButton"
                      data-wabi-action="toggle-call"
                      onClick={handleCallToggle}
                    >
                      <WabiIconWeb icon="phone" size={20} color="#111" />
                      {callActive ? 'Akhiri panggilan' : 'Mulai panggilan'}
                    </button>
                    {callActive && (
                      <button
                        type="button"
                        className="btn secondary wideBtn"
                        data-wabi-action="practice-after-call"
                        onClick={() => setTab('belajar')}
                      >
                        Rekam suaramu di tab Belajar
                      </button>
                    )}
                  </section>
                </>
              )}

              {tab === 'profil' && (
                <>
                  <h1 className="tabTitle">Profil</h1>
                  <section className="profileHead" data-wabi-block="Profil pengguna">
                    <span className="profileAvatar">
                      <WabiUniversalIconWeb query="smiling person avatar portrait" library="3d_icons" size={84} />
                    </span>
                    <div className="profileNameBlock">
                      <h2 className="profileName">Bastian</h2>
                      <p className="profileSub" dir="auto">Target: {languageName(targetCode)}</p>
                    </div>
                  </section>
                  <div className="statsGrid" data-wabi-block="Statistik latihan">
                    <div className="statCard">
                      <strong>{sessions.length}</strong>
                      <span>Sesi tersimpan</span>
                    </div>
                    <div className="statCard">
                      <strong>{fmtTime(totalPracticeSec)}</strong>
                      <span>Waktu latihan</span>
                    </div>
                    <div className="statCard">
                      <strong>{sessionsToday}</strong>
                      <span>Sesi hari ini</span>
                    </div>
                  </div>

                  <section className="panel" data-wabi-block="Pengaturan bahasa">
                    <label className="fieldGrow">
                      <span>{t('ui')}</span>
                      <select
                        aria-label={t('ui')}
                        value={uiLanguage}
                        onChange={(e) => setUiLanguage(e.target.value)}
                      >
                        {Object.entries(UI_LANG_NAMES).map(([code, name]) => (
                          <option key={code} value={code}>{name}</option>
                        ))}
                      </select>
                    </label>
                    <label className="fieldLabel">{t('target')} · {LANGUAGES.length}+</label>
                    <input
                      className="searchInput"
                      type="search"
                      placeholder={t('search')}
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      aria-label={t('search')}
                    />
                    <div className="langList" role="listbox" aria-label={t('target')}>
                      {filteredLangs.map((lang) => (
                        <button
                          key={lang.code}
                          type="button"
                          role="option"
                          aria-selected={lang.code === targetCode}
                          className={lang.code === targetCode ? 'langChip selected' : 'langChip'}
                          data-wabi-action="select-target-language"
                          onClick={() => handleTargetChange(lang.code)}
                        >
                          <strong dir="auto">{lang.name}</strong>
                          {lang.code === PRIORITY_LANGUAGE_CODE && (
                            <span className="priorityBadge">{t('priorityFirst')}</span>
                          )}
                          <span>{lang.code}</span>
                        </button>
                      ))}
                    </div>
                  </section>

                  <section className="panel" data-wabi-block="Sesi tersimpan">
                    <div className="panelHead">
                      <span>{t('sessions')}</span>
                      <span className="countBadge">{sessions.length}</span>
                    </div>
                    {sessions.length === 0 ? (
                      <p className="hint">{t('empty')}</p>
                    ) : (
                      <ul className="sessionList">
                        {sessions.map((session) => (
                          <li key={session.id} className="sessionRow">
                            <button
                              type="button"
                              className="sessionMain"
                              data-wabi-action="open-session"
                              onClick={() => loadSession(session)}
                            >
                              <span className="sessionTop">
                                <strong dir="auto">{session.languageName}</strong>
                                <span>{fmtTime(session.durationSec)} · {session.speed}x</span>
                              </span>
                              <span className="sessionText" dir="auto">{session.transcript}</span>
                              <span className="sessionDate">
                                {new Date(session.createdAt).toLocaleDateString(uiLanguage)}
                                {session.mode === 'simulation' ? ' · sim' : ''}
                                {typeof session.score === 'number' ? ` · Skor ${session.score}` : ''}
                              </span>
                            </button>
                            <button
                              type="button"
                              className="btn ghost deleteBtn"
                              data-wabi-action="delete-session"
                              aria-label={`${t('delete')} ${session.languageName}`}
                              onClick={() => { triggerHaptic('impactLight'); deleteSession(session.id); }}
                            >
                              {t('delete')}
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </section>
                </>
              )}
            </div>
          </div>
          {!showIntro && (
          <div className="bottomNavWrap">
            <nav className="bottomNav" aria-label="Navigasi utama" data-wabi-block="Navigasi bawah">
              {TABS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={tab === item.id ? 'navItem selected' : 'navItem'}
                  data-wabi-action="switch-tab"
                  aria-current={tab === item.id ? 'page' : undefined}
                  onClick={() => { if (item.id !== 'tantangan') setShowChallengePractice(false); setTab(item.id); }}
                >
                  <WabiIconWeb icon={item.icon} size={21} color={tab === item.id ? '#fff' : '#9aa3b8'} />
                  <span>{item.label}</span>
                </button>
              ))}
            </nav>
          </div>
          )}
        </div>
      </section>
      <CompactHome levels={IDLE_LEVELS} />
    </main>
  );
};
