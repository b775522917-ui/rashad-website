import tea from './shots/tea.jpg';
import law from './shots/law.jpg';
import event from './shots/event.jpg';
import tour from './shots/tour.jpg';
import ads from './shots/ads.jpg';

export const shots = { tea, law, event, tour, ads } as const;
export type ShotId = keyof typeof shots;

export default function Shot({ id, label, chrome = true }: { id: ShotId; label?: string; chrome?: boolean }) {
  const s = shots[id];
  return (
    <div className="shot">
      {chrome && <div className="shot-bar" aria-hidden="true"><i /><i /><i /><span /></div>}
      <img src={s.src} width={s.width} height={s.height} alt={label || ''} loading="lazy" decoding="async" />
    </div>
  );
}
