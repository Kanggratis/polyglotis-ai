import type { ReactNode } from 'react';
import { WabiIconWeb } from '$wabi-web-components';

interface IntroMicPanelProps {
  lineIndex: number;
  lineCount: number;
  practiceOpen: boolean;
  onOpen: () => void;
  onContinue: () => void;
  onClose: () => void;
  onOpenAlphabet: () => void;
  children?: ReactNode;
}

export const IntroMicPanel = (props: IntroMicPanelProps) => (
  <div className="introMicPanel" data-wabi-block="Giliran mic Pengenalan">
    <div className="introMicHead"><strong>Giliranmu ngomong</strong><span>Baris {props.lineIndex + 1}</span></div>
    <p className="hint">Dengarkan Ricky, lalu tirukan baris ini langsung pakai mic. Rekam, dikte suara, lalu nilai latihan — bisa diulang sampai pas, baru lanjut.</p>
    {!props.practiceOpen && (
      <button type="button" className="btn gold" data-wabi-action="open-intro-mic-practice" onClick={props.onOpen}>
        <WabiIconWeb icon="microphone" size={18} color="#241a05" /> Latihan mic baris ini
      </button>
    )}
    {props.practiceOpen && (
      <>
        {props.children}
        <div className="introMicActions">
          <button type="button" className="btn gold" data-wabi-action="continue-intro-after-practice" onClick={props.onContinue}>
            <WabiIconWeb icon="play" size={18} color="#241a05" /> {props.lineIndex + 1 >= props.lineCount ? 'Putar ulang Pengenalan' : 'Lanjut baris berikutnya'}
          </button>
          <button type="button" className="btn secondary" data-wabi-action="close-intro-mic-practice" onClick={props.onClose}>Tutup latihan mic</button>
        </div>
      </>
    )}
    <button type="button" className="btn secondary" data-wabi-action="open-alphabet-from-intro" onClick={props.onOpenAlphabet}>Buka latihan Alphabet</button>
  </div>
);
