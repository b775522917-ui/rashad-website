import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PageHero from '@/components/PageHero';
import SectionHead from '@/components/SectionHead';
import Reveal from '@/components/Reveal';
import Svg from '@/components/Svg';
import Icon from '@/components/Icon';
import A from '@/components/A';
import { Work, CtaBand } from '@/components/Sections';
import { works, workMore, serviceCats, wa } from '@/lib/data';
import { mock } from '@/lib/mockups';

export const dynamicParams = false;
export function generateStaticParams() { return works.map(w => ({ id: w.id })); }
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params; return { title: works.find(w => w.id === id)?.t };
}
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const i = works.findIndex(x => x.id === id); if (i < 0) notFound();
  const w = works[i], m = workMore[w.id], svc = serviceCats.find(c => c.slug === m.svc)!, next = works[(i + 1) % works.length];
  return (
    <>
      <PageHero crumbs={[['الأعمال', '/work/'], [w.t]]} t={w.t} d={w.d}>
        <div className="tags big">{w.g.map(t => <span key={t}>{t}</span>)}</div>
      </PageHero>
      <section className="band case">
        <div className="wrap">
          <Reveal className="case-shot"><div className="screen"><Svg html={mock[w.id]('case-' + w.id)} label={'واجهة ' + w.t} /></div><div className="base" /></Reveal>
          <p className="note center">واجهة توضيحية ببيانات نموذجية.</p>
          <div className="case-g">
            <Reveal className="case-c"><h3><Icon n="grid" /> ماذا يقدم</h3><ul>{w.f.map(f => <li key={f}>{f}</li>)}</ul></Reveal>
            <Reveal delay={.08} className="case-c"><h3><Icon n="edit" /> ما قمت به</h3><ul>{m.role.map(f => <li key={f}>{f}</li>)}</ul></Reveal>
            <Reveal delay={.16} className="case-c dark"><h3><Icon n="spark" /> الخدمة</h3><p>{svc.t}</p><A className="btn gold" href={`/services/${svc.slug}/`}>تفاصيل الخدمة</A><a className="btn ghost" href={wa('مرحبًا رشاد، أريد نظامًا مشابهًا لـ ' + w.t)} target="_blank" rel="noopener">أريد مشروعًا مشابهًا</a></Reveal>
          </div>
          <A className="nextp" href={`/work/${next.id}/`}><span>المشروع التالي</span><b>{next.t}</b><Icon n="arrowL" s={28} /></A>
        </div>
      </section>
      <Work exclude={w.id} t="مشاريع أخرى" />
      <CtaBand />
    </>
  );
}
