import type { ReactNode } from 'react';
import { WabiIconWeb } from '$wabi-web-components';
import { languageName } from '../languages';
import type { AlphabetItem } from '../alphabet-data';

interface AlphabetPracticeProps {
  targetCode: string;
  items: AlphabetItem[];
  selectedIndex: number | null;
  selectedItem: AlphabetItem | null;
  ttsPreparing: boolean;
  onSelect: (index: number) => void;
  onListen: (text: string) => void;
  children?: ReactNode;
}

export const AlphabetPractice = (props: AlphabetPracticeProps) => {
  const item = props.selectedItem;
  const focusMic = () => document.getElementById('alphabet-practice-anchor')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  return (
    <section className="panel alphabetPanel" id="alphabet-practice" data-wabi-block="Latihan Alphabet">
      <div className="panelHead"><span>Alphabet · {languageName(props.targetCode)}</span><strong>{props.items.length ? `${props.items.length} huruf/aksara` : 'Belum tersedia'}</strong></div>
      {props.items.length ? (
        <>
          <p className="hint">Ketuk huruf/aksara untuk memilihnya, dengar contohnya, lalu latihan mic di bawahnya. Skor dihitung dari dikte bunyi huruf yang dikenali, tempo dibanding contoh, dan kejernihan/variasi suara rekaman — bukan analisis fonetik/intonasi penuh. Rekam mic lalu Dikte suara, baru Nilai latihan agar kata hurufnya ikut dinilai. Band skor: 50-an kurang jelas, 70-an nadanya pas dan bisa ditingkatkan, 85+ mirip native speaker.</p>
          <div className="alphabetGrid" role="group" aria-label={`Huruf dan aksara untuk ${languageName(props.targetCode)}`}>
            {props.items.map((cell, i) => (
              <button key={`${cell.symbol}-${i}`} type="button" className={i === props.selectedIndex ? 'alphabetCell selected' : 'alphabetCell'} data-wabi-action="select-alphabet-item" aria-pressed={i === props.selectedIndex} aria-label={`Huruf ${cell.symbol}${cell.pinyin ? `, pinyin ${cell.pinyin}` : ''}`} onClick={() => props.onSelect(i)}>
                <span className="alphabetCellSymbol" lang={props.targetCode} dir="auto">{cell.symbol}</span>
                {cell.pinyin && <small lang="zh-Latn">{cell.pinyin}</small>}
              </button>
            ))}
          </div>
          {item && (
            <div className="alphabetDetail" data-wabi-block="Detail huruf Alphabet">
              <span className="alphabetSymbol" lang={props.targetCode} dir="auto">{item.symbol}</span>
              <div className="alphabetDetailText">
                {item.pinyin && <p className="phrasePinyin" lang="zh-Latn" dir="ltr">{item.pinyin}</p>}
                <p className="phraseHint">Pronounced like: <strong>{item.guide}</strong></p>
                {item.meaning && <p className="phraseMeaning">Indonesia: {item.meaning}</p>}
              </div>
              <button type="button" className="btn secondary" data-wabi-action="listen-alphabet-item" disabled={props.ttsPreparing} onClick={() => props.onListen(item.speakText)}><WabiIconWeb icon="play" size={18} color="#f7f2e7" /> Dengar</button>
              <button type="button" className="btn gold" data-wabi-action="focus-alphabet-mic" onClick={focusMic}><WabiIconWeb icon="microphone" size={18} color="#241a05" /> Latihan mic</button>
            </div>
          )}
          {item && <div id="alphabet-practice-anchor">{props.children}</div>}
          {!item && <p className="hint">Pilih satu huruf di atas untuk membuka latihan mic-nya di sini.</p>}
        </>
      ) : (
        <p className="hint">Alphabet untuk {languageName(props.targetCode)} belum tersedia. Latihan Alphabet tersedia untuk Inggris, Chinese Simplified, Chinese Traditional, Vietnam, dan Melayu — ganti Bahasa target di tab Belajar untuk melatihnya.</p>
      )}
    </section>
  );
};
