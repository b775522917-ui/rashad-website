import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PageHero from '@/components/PageHero';
import SectionHead from '@/components/SectionHead';
import Reveal from '@/components/Reveal';
import Icon from '@/components/Icon';
import A from '@/components/A';
import { Services, Packages, Work, CtaBand } from '@/components/Sections';
import { serviceCats, wa } from '@/lib/data';

export const dynamicParams = false;
export function generateStaticParams() { return serviceCats.map(c => ({ slug: c.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; return { title: serviceCats.find(c => c.slug === slug)?.t };
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = serviceCats.find(x => x.slug === slug); if (!c) notFound();
  const others = serviceCats.filter(x => x.slug !== slug);
  return (
    <>
      <PageHero crumbs={[['الخدمات', '/services/'], [c.t]]} t={c.t} d={c.d}>
        <a className="btn gold" href={wa('مرحبًا رشاد، أرغب في خدمة: ' + c.t)} target="_blank" rel="noopener">اطلب الخدمة</a>
        <A className="btn ghost" href={`/services/${c.slug}/#packages`}>عرض الباقات</A>
      </PageHero>
      <section className="band">
        <div className="wrap">
          <SectionHead k="لماذا معي" t="ما الذي تحصل عليه" />
          <div className="values">{c.why.map((w, i) => (
            <Reveal key={w[0]} delay={i * .08} className="val"><span className="ic"><Icon n={['bolt', 'pen', 'grid', 'chart'][i]} s={26} /></span><h3>{w[0]}</h3><p>{w[1]}</p></Reveal>
          ))}</div>
        </div>
      </section>
      <Services only={c.c} />
      <section className="band">
        <div className="wrap">
          <SectionHead k="مراحل التنفيذ" t="كيف ننفذ المشروع" />
          <ol className="flow">{c.deliver.map((d, i) => (
            <Reveal key={d} delay={i * .08} className="fl"><b>{i + 1}</b><span>{d}</span></Reveal>
          ))}</ol>
        </div>
      </section>
      <Packages only={c.pk} extras={false} />
      {c.slug !== 'design' && <Work t="أعمال مرتبطة" />}
      <section className="band alt">
        <div className="wrap">
          <SectionHead k="تخصصات أخرى" t="أكمل الصورة" />
          <div className="others">{others.map(o => (
            <A key={o.slug} className="other" href={`/services/${o.slug}/`}><span className="ic"><Icon n={o.icon} s={26} /></span><div><h3>{o.t}</h3><p>{o.short}</p></div><Icon n="arrowL" /></A>
          ))}</div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
