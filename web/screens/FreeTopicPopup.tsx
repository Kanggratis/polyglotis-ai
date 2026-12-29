import { useEffect, useRef, useState, type ReactNode } from 'react';
import { WabiIconWeb } from '$wabi-web-components';
import { autoPronunciation } from '../../business-logic';
import { hobbiesGreetingFor } from '../hobbies-greeting';
import { languageName, type ConversationUnit, type ConversationUnitLine, type TargetPhrase } from '../languages';

export interface FreeTopicPopupTopic { id: string; title: string; sub: string; }

interface FreeTopicPopupProps {
  topic: FreeTopicPopupTopic;
  targetCode: string;
  unit: ConversationUnit | null;
  pack: TargetPhrase[] | null;
  greetingText: string;
  greetingMeaning: string;
  ttsPreparing: boolean;
  ttsSpeaking: boolean;
  selectedUnitLine: { unitId: string; lineIndex: number } | null;
  onClose: () => void;
  onSelectLine: (unit: ConversationUnit, lineIndex: number, line: ConversationUnitLine) => void;
  onListenText: (text: string, bubbleIndex: number) => void;
  onListenUnit: (unit: ConversationUnit) => void;
  onOpenBuilder: () => void;
  children?: ReactNode;
}

const RICKY_HOBBIES_AVATAR = 'https://d34c7q5wjf4spy.cloudfront.net/6b3021bd44177e3a73773c42/38f477eb60354e06a50c25d545aefd419b59d090421c4faeab203ad2a183bbc6/ricky-hobbies-avatar.webp';

export const FreeTopicPopup = (props: FreeTopicPopupProps) => {
  const { topic, targetCode, unit, pack, selectedUnitLine } = props;
  const greetingText = hobbiesGreetingFor(targetCode, pack);
  const greetingMeaning = 'Hai! Aku Ricky 👋';
  const [hiddenTranslations, setHiddenTranslations] = useState<number[]>([]);
  const isHobbies = topic.id === 'hobbies';
  const [activeBubbleIndex, setActiveBubbleIndex] = useState<number | null>(isHobbies ? 0 : null);
  const [autoPlaying, setAutoPlaying] = useState(isHobbies);
  const speakingSeenRef = useRef(false);
  const toggleTranslation = (bubbleIndex: number) => {
    setHiddenTranslations((current) => current.includes(bubbleIndex) ? current.filter((index) => index !== bubbleIndex) : [...current, bubbleIndex]);
  };
  const translationHidden = (bubbleIndex: number) => hiddenTranslations.includes(bubbleIndex);

  useEffect(() => {
    if (!isHobbies || !unit || !autoPlaying) return;
    if (props.ttsSpeaking) { speakingSeenRef.current = true; return; }
    if (!speakingSeenRef.current) return;
    speakingSeenRef.current = false;
    const nextIndex = (activeBubbleIndex ?? 0) + 1;
    if (nextIndex > unit.lines.length) { setAutoPlaying(false); setActiveBubbleIndex(null); return; }
    setActiveBubbleIndex(nextIndex);
    props.onListenText(unit.lines[nextIndex - 1].text, nextIndex);
  }, [activeBubbleIndex, autoPlaying, isHobbies, props.onListenText, props.ttsSpeaking, unit]);

  const handleListenBubble = (text: string, bubbleIndex: number) => {
    setAutoPlaying(false);
    setActiveBubbleIndex(bubbleIndex);
    speakingSeenRef.current = false;
    props.onListenText(text, bubbleIndex);
  };
  const replayConversation = () => {
    if (!unit) return;
    setAutoPlaying(true);
    setActiveBubbleIndex(0);
    speakingSeenRef.current = false;
    props.onListenText(greetingText, 0);
  };
  const handleSelectLine = (lineIndex: number, line: ConversationUnitLine) => {
    if (!unit) return;
    if (isHobbies) { setAutoPlaying(false); setActiveBubbleIndex(null); speakingSeenRef.current = false; }
    props.onSelectLine(unit, lineIndex, line);
    window.setTimeout(() => document.getElementById('free-topic-practice-anchor')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
  };

  if (isHobbies) {
    const bubbleCount = (unit?.lines.length ?? 0) + 1;
    const progress = activeBubbleIndex === null ? 0 : Math.round(((activeBubbleIndex + 1) / bubbleCount) * 100);
    return (
      <div className="freeTopicOverlay" data-wabi-block="Popup Mode Perbincangan Hobbies" onClick={props.onClose}>
        <section className="freeTopicDialog" id="free-topic-popup" role="dialog" aria-modal="true" aria-labelledby="hobbies-discussion-title" onClick={(event) => event.stopPropagation()}>
          <div className="hobbiesModeHead">
            <strong id="hobbies-discussion-title">Mode Perbincangan</strong>
            <div className="hobbiesProgressTrack" aria-label={`Progres percakapan ${progress}%`}><span style={{ width: `${progress}%` }} /></div>
            <button type="button" className="challengeCloseBtn" data-wabi-action="close-free-topic" aria-label="Tutup perbincangan dan kembali ke Hobbies" onClick={props.onClose}><span aria-hidden="true">×</span></button>
          </div>
          <div className="hobbiesDialogMeta"><span>{languageName(targetCode)}</span><strong>{topic.title}</strong></div>
          {unit ? (
            <>
              <div className="hobbiesRickyStage">
                <img className={props.ttsSpeaking ? 'hobbiesRickyAvatar speaking' : 'hobbiesRickyAvatar'} src={RICKY_HOBBIES_AVATAR} alt="Ricky, avatar cowok kartun yang melambai" />
                <article className={activeBubbleIndex === 0 ? 'hobbiesBubble active' : 'hobbiesBubble'} aria-live="polite">
                  <span className="hobbiesBubbleSpeaker">Ricky{props.ttsSpeaking && activeBubbleIndex === 0 ? ' · sedang bicara' : ''}</span>
                  <p className="hobbiesBubbleText" lang={targetCode} dir="auto">{greetingText}</p>
                  {!translationHidden(0) && <p className="hobbiesBubbleMeaning">Arti Indonesia: {greetingMeaning}</p>}
                  <div className="hobbiesBubbleControls">
                    <button type="button" className="hobbiesRoundControl" data-wabi-action="toggle-hobbies-translation" aria-label={translationHidden(0) ? 'Tampilkan arti sapaan Ricky' : 'Sembunyikan arti sapaan Ricky'} onClick={() => toggleTranslation(0)}><WabiIconWeb icon="translate" size={20} color="#c5c6d2" /></button>
                    <button type="button" className="hobbiesRoundControl" data-wabi-action="listen-hobbies-bubble" aria-label="Dengar sapaan Ricky" disabled={props.ttsPreparing} onClick={() => handleListenBubble(greetingText, 0)}><WabiIconWeb icon="speaker-high" size={20} color="#f7f2e7" /></button>
                  </div>
                </article>
              </div>
              <button type="button" className="hobbiesReplayButton" data-wabi-action="replay-hobbies-discussion" disabled={props.ttsPreparing} onClick={replayConversation}><WabiIconWeb icon="play" size={17} color="#f7f2e7" /> Putar ulang perbincangan</button>
              <div className="hobbiesBubbles" data-wabi-block="Percakapan dua orang Hobbies">
                {unit.lines.map((line, lineIndex) => {
                  const bubbleIndex = lineIndex + 1;
                  const lineSelected = selectedUnitLine?.unitId === unit.id && selectedUnitLine.lineIndex === lineIndex;
                  const active = activeBubbleIndex === bubbleIndex;
                  return (
                    <article className={`${line.speaker === 'A' ? 'hobbiesBubble speakerA' : 'hobbiesBubble speakerB'}${active ? ' active' : ''}${lineSelected ? ' trainingSelected' : ''}`} key={`${unit.id}-${lineIndex}`}>
                      <button type="button" className="hobbiesBubbleTrain" data-wabi-action="train-free-topic-line" aria-pressed={lineSelected} aria-label={`Latihan baris ${lineIndex + 1}: ${line.text}`} onClick={() => handleSelectLine(lineIndex, line)}>
                        <span className="hobbiesBubbleSpeaker">{line.speaker === 'A' ? unit.speakerA : unit.speakerB}{active && props.ttsSpeaking ? ' · sedang bicara' : ''}</span>
                        <strong lang={targetCode} dir="auto">{line.text}</strong>
                        {line.pinyin && <span className="unitPinyin" lang={targetCode} dir="auto">{line.pinyin}</span>}
                      </button>
                      {!translationHidden(bubbleIndex) && <p className="hobbiesBubbleMeaning" dir="auto">Arti Indonesia: {line.idText}</p>}
                      <small className="hobbiesBubblePronunciation" dir="auto">Pronounced like: {line.pronouncedLike ?? autoPronunciation(line.text, targetCode, pack)}</small>
                      <div className="hobbiesBubbleControls">
                        <button type="button" className="hobbiesRoundControl" data-wabi-action="toggle-hobbies-translation" aria-label={translationHidden(bubbleIndex) ? `Tampilkan arti baris ${lineIndex + 1}` : `Sembunyikan arti baris ${lineIndex + 1}`} onClick={() => toggleTranslation(bubbleIndex)}><WabiIconWeb icon="translate" size={20} color="#c5c6d2" /></button>
                        <button type="button" className="hobbiesRoundControl" data-wabi-action="listen-free-topic-line" aria-label={`Dengar baris ${lineIndex + 1}`} disabled={props.ttsPreparing} onClick={() => handleListenBubble(line.text, bubbleIndex)}><WabiIconWeb icon="speaker-high" size={20} color="#f7f2e7" /></button><button type="button" className="hobbiesRoundControl" data-wabi-action="mic-free-topic-line" aria-label={`Latihan mic baris ${lineIndex + 1}: ${line.text}`} aria-pressed={lineSelected} onClick={() => handleSelectLine(lineIndex, line)}><WabiIconWeb icon="microphone" size={20} color="#f7f2e7" /></button>{active && <span className="hobbiesTurnPrompt">Giliranmu ngomong — ketuk mic untuk latihan baris ini.</span>}
                      </div>
                    </article>
                  );
                })}
              </div>
              <div className="hobbiesPracticeArea">
                <p className="hint">Saat bubble menyala, itu giliranmu ngomong — ketuk tombol mic untuk latihan baris itu di sini. Kamu juga bisa ketuk bubble mana pun kapan saja.</p>
                {selectedUnitLine?.unitId === unit.id && <div id="free-topic-practice-anchor" className="freeTopicPractice">{props.children}</div>}
              </div>
            </>
          ) : (
            <div className="unitUnavailable"><p>Perbincangan {languageName(targetCode)} untuk {topic.title} belum tersedia. Buat study set pertamamu di Builder dalam bahasa ini — kosakata dan dialogmu langsung bisa dilatih di sana.</p><button type="button" className="btn gold smallBtn" data-wabi-action="open-builder" onClick={props.onOpenBuilder}><WabiIconWeb icon="plus" size={16} color="#241a05" /> Buat di Builder</button></div>
          )}
        </section>
      </div>
    );
  }

  return (
    <section className="panel freeTopicPopup" id="free-topic-popup" data-wabi-block="Popup percakapan Free Topic" aria-label={`Percakapan ${topic.title}`}>
      <div className="panelHead freeTopicPopupHead"><div className="freeTopicPopupTitle"><span>Free Topics · {languageName(targetCode)}</span><strong dir="auto">{topic.title} — {topic.sub}</strong></div><button type="button" className="challengeCloseBtn" data-wabi-action="close-free-topic" aria-label="Tutup percakapan dan kembali ke Free Topics" onClick={props.onClose}><span aria-hidden="true">×</span></button></div>
      {unit ? (<>
        <button type="button" className="btn secondary smallBtn" data-wabi-action="listen-free-topic" disabled={props.ttsPreparing} onClick={() => props.onListenUnit(unit)}><WabiIconWeb icon="play" size={16} color="#f7f2e7" /> Dengar percakapan</button>
        <div className="unitLines">{unit.lines.map((line, lineIndex) => {
          const lineSelected = selectedUnitLine?.unitId === unit.id && selectedUnitLine.lineIndex === lineIndex;
          return <div className={lineSelected ? 'unitLineRow selected' : 'unitLineRow'} key={`${unit.id}-${lineIndex}`}>
            <button type="button" className="unitLineMain" data-wabi-action="train-free-topic-line" aria-pressed={lineSelected} aria-label={`Latihan baris ${lineIndex + 1}: ${line.text}`} onClick={() => handleSelectLine(lineIndex, line)}>
              <span className={line.speaker === 'A' ? 'speakerChip speakerChipA' : 'speakerChip speakerChipB'}>{line.speaker === 'A' ? unit.speakerA : unit.speakerB}</span><strong lang={targetCode} dir="auto">{line.text}</strong>{line.pinyin && <span className="unitPinyin" lang={targetCode} dir="auto">{line.pinyin}</span>}<span dir="auto">Indonesia: {line.idText}</span><small dir="auto">Pronounced like: {line.pronouncedLike ?? autoPronunciation(line.text, targetCode, pack)}</small>
            </button>
            <button type="button" className="btn secondary smallBtn" data-wabi-action="listen-free-topic-line" aria-label={`Dengar baris ${lineIndex + 1}: ${line.text}`} disabled={props.ttsPreparing} onClick={() => props.onListenText(line.text, lineIndex)}><WabiIconWeb icon="play" size={16} color="#f7f2e7" /> Dengar</button><button type="button" className="btn gold smallBtn" data-wabi-action="mic-free-topic-line" aria-label={`Latihan mic baris ${lineIndex + 1}: ${line.text}`} aria-pressed={lineSelected} onClick={() => handleSelectLine(lineIndex, line)}><WabiIconWeb icon="microphone" size={16} color="#241a05" /> Mic</button>
          </div>;
        })}</div>
        <p className="hint">Ketuk baris atau tombol Mic untuk latihan rekam, putar ulang, kecepatan, dan skor bicara di panel bawah sini. Kamu tetap di tab Latihan.</p>
        {selectedUnitLine?.unitId === unit.id && <div id="free-topic-practice-anchor" className="freeTopicPractice">{props.children}</div>}
      </>) : <div className="unitUnavailable"><p>Percakapan {languageName(targetCode)} untuk {topic.title} belum tersedia. Buat study set pertamamu di Builder dalam bahasa ini — kosakata dan dialogmu langsung bisa dilatih di sana.</p><button type="button" className="btn gold smallBtn" data-wabi-action="open-builder" onClick={props.onOpenBuilder}><WabiIconWeb icon="plus" size={16} color="#241a05" /> Buat di Builder</button></div>}
    </section>
  );
};
