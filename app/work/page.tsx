import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import { WorkGrid, Showcase, CtaBand } from '@/components/Sections';
import { clients } from '@/lib/data';

export const metadata: Metadata = { title: 'الأعمال' };
export default function Page() {
  return (
    <>
      <PageHero crumbs={[['الأعمال']]} t="أعمال ومشاريع" d="أنظمة ومنصات ويب بنيتها، وعلامات تجارية صممت هويتها وأدرت تسويقها.">
        <div className="clients-row">{clients.map(c => <span key={c}>{c}</span>)}</div>
      </PageHero>
      <WorkGrid />
      <Showcase />
      <CtaBand t="تريد نظامًا مشابهًا؟" />
    </>
  );
}
