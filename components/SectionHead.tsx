import Reveal from './Reveal';
import type { ReactNode } from 'react';
export const hl = (t: string) => { const i = t.lastIndexOf(' '); return i < 0 ? t : <>{t.slice(0, i + 1)}<span className="hl">{t.slice(i + 1)}</span></>; };
export default function SectionHead({ k, t, d, side, light }: { k: string; t: string; d?: string; side?: ReactNode; light?: boolean }) {
  return (
    <div className={`shead${light ? ' light' : ''}`}>
      <Reveal>
        <span className="kick">{k}</span>
        <h2>{hl(t)}</h2>
        {d && <p className="sub">{d}</p>}
      </Reveal>
      {side && <Reveal delay={.1}>{side}</Reveal>}
    </div>
  );
}
