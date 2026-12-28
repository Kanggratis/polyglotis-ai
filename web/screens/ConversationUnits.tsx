import { WabiIconWeb } from '$wabi-web-components';
import { autoPronunciation } from '../../business-logic';
import {
  CONVERSATION_UNITS,
  conversationUnitsFor,
  languageName,
  phrasePackFor,
  type ConversationUnit,
  type ConversationUnitLine,
} from '../languages';

interface ConversationUnitsProps {
  targetCode: string;
  expandedUnitId: string | null;
  selectedUnitLine: { unitId: string; lineIndex: number } | null;
  ttsPreparing: boolean;
  onToggleUnit: (unitId: string) => void;
  onSelectUnitLine: (unit: ConversationUnit, lineIndex: number, line: ConversationUnitLine) => void;
  onListenText: (text: string) => void;
  onListenUnit: (unit: ConversationUnit) => void;
  onOpenBuilder: () => void;
}

export const ConversationUnits = (props: ConversationUnitsProps) => {
  const { targetCode, expandedUnitId, selectedUnitLine, ttsPreparing } = props;
  const pack = phrasePackFor(targetCode);
  const units = conversationUnitsFor(targetCode);
  const hasUnitData = units !== null;
  const listUnits = units ?? CONVERSATION_UNITS;
  const linePronounced = (line: ConversationUnitLine) =>
    line.pronouncedLike ?? autoPronunciation(line.text, targetCode, pack);
  return (
    <section className="unitsSection" data-wabi-block="Unit percakapan dua orang">
      <div className="panelHead">
        <span>Percakapan sehari-hari</span>
        <strong dir="auto">{hasUnitData ? 'Percakapan 2 orang' : languageName(targetCode)}</strong>
      </div>
      <p className="hint">Ketuk unit untuk membuka percakapan. Ketuk satu baris untuk dengar contoh, arti, dan bunyi kira-kiranya, lalu latihan rekam di panel bawah.</p>
      {listUnits.map((unit, unitIndex) => {
        const expanded = expandedUnitId === unit.id;
        return (
          <div className="unitBlock" key={unit.id} data-wabi-block={`Unit ${unitIndex + 1}`}>
            <button
              type="button"
              className="unitHeader"
              data-wabi-action="toggle-unit"
              aria-expanded={expanded}
              aria-label={`Unit ${unitIndex + 1}: ${unit.title}`}
              onClick={() => props.onToggleUnit(unit.id)}
            >
              <span className="unitBadge">Unit {unitIndex + 1}</span>
              <span className="unitText">
                <strong>{unit.title}</strong>
                <small>{unit.subtitleId}</small>
              </span>
              <span className="unitToggle" aria-hidden="true">{expanded ? '−' : '+'}</span>
            </button>
            {expanded && (hasUnitData ? (
              <div className="unitBody">
                <button
                  type="button"
                  className="btn secondary smallBtn"
                  data-wabi-action="listen-unit"
                  disabled={ttsPreparing}
                  onClick={() => props.onListenUnit(unit)}
                >
                  <WabiIconWeb icon="play" size={16} color="#f7f2e7" /> Dengar percakapan
                </button>
                <div className="unitLines">
                  {unit.lines.map((line, lineIndex) => {
                    const lineSelected = selectedUnitLine?.unitId === unit.id && selectedUnitLine.lineIndex === lineIndex;
                    return (
                      <div className={lineSelected ? 'unitLineRow selected' : 'unitLineRow'} key={`${unit.id}-${lineIndex}`}>
                        <button
                          type="button"
                          className="unitLineMain"
                          data-wabi-action="train-unit-line"
                          aria-pressed={lineSelected}
                          onClick={() => props.onSelectUnitLine(unit, lineIndex, line)}
                        >
                          <span className={line.speaker === 'A' ? 'speakerChip speakerChipA' : 'speakerChip speakerChipB'}>
                            {line.speaker === 'A' ? unit.speakerA : unit.speakerB}
                          </span>
                          <strong lang={targetCode} dir="auto">{line.text}</strong>
                          {line.pinyin && <span className="unitPinyin" lang={targetCode} dir="auto">{line.pinyin}</span>}
                          <span dir="auto">Indonesia: {line.idText}</span>
                          <small dir="auto">Pronounced like: {linePronounced(line)}</small>
                        </button>
                        <button
                          type="button"
                          className="btn secondary smallBtn"
                          data-wabi-action="listen-unit-line"
                          aria-label={`Dengar baris ${lineIndex + 1}: ${line.text}`}
                          disabled={ttsPreparing}
                          onClick={() => props.onListenText(line.text)}
                        >
                          <WabiIconWeb icon="play" size={16} color="#f7f2e7" /> Dengar
                        </button>
                      </div>
                    );
                  })}
                </div>
                <p className="hint">Ketuk baris untuk latihan rekam, putar ulang, kecepatan, dan skor bicara di panel bawah.</p>
              </div>
            ) : (
              <div className="unitUnavailable">
                <p>Unit percakapan {languageName(targetCode)} belum tersedia. Buat study set pertamamu di Builder dalam bahasa ini — kosakata dan dialogmu langsung bisa dilatih di sana.</p>
                <button
                  type="button"
                  className="btn gold smallBtn"
                  data-wabi-action="open-builder"
                  onClick={props.onOpenBuilder}
                >
                  <WabiIconWeb icon="plus" size={16} color="#241a05" /> Buat di Builder
                </button>
              </div>
            ))}
          </div>
        );
      })}
    </section>
  );
};
