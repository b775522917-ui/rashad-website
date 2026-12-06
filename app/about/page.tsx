import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import { AboutIntro, AboutTabs, MoreAbout, Process, CtaBand } from '@/components/Sections';
import Counter from '@/components/Counter';
import SectionHead from '@/components/SectionHead';
import Reveal from '@/components/Reveal';
import Icon from '@/components/Icon';
import { stats } from '@/lib/data';

export const metadata: Metadata = { title: 'من أنا' };
const values: [string, string, string][] = [
  ['code', 'أبني لأجل النتيجة', 'كل سطر كود وكل تصميم له هدف واضح: عميل أكثر لمشروعك.'],
  ['spark', 'أستخدم أدوات العصر', 'أوظّف وكلاء الذكاء الاصطناعي لتسريع العمل دون التنازل عن الجودة.'],
  ['users', 'أتواصل بوضوح', 'أشرح كل مرحلة بلغة بسيطة، وتعرف دائمًا أين وصل مشروعك.'],
  ['check', 'ألتزم بالموعد', 'تسليم في الوقت المتفق عليه، ودعم بعد التسليم.'],
];
export default function About() {
  return (
    <>
      <PageHero crumbs={[['من أنا']]} t="رشاد بكيل الشعثمي" d="مطوّر ويب Full‑Stack ومصمم جرافيك وموشن ومسوّق رقمي، أعمل من نجران مع شركات ومتاجر في السعودية واليمن." />
      <section className="band">
        <div className="wrap about"><AboutIntro /><AboutTabs /></div>
      </section>
      <section className="statband">
        <div className="wrap stats light">{stats.map(s => <div key={s.l}><b><Counter to={s.v} pre={s.pre} /></b><span>{s.l}</span></div>)}</div>
      </section>
      <MoreAbout />
      <section className="band">
        <div className="wrap">
          <SectionHead k="كيف أعمل" t="مبادئ أعمل بها مع كل عميل" />
          <div className="values">{values.map((v, i) => (
            <Reveal key={v[1]} delay={i * .08} className="val"><span className="ic"><Icon n={v[0]} s={26} /></span><h3>{v[1]}</h3><p>{v[2]}</p></Reveal>
          ))}</div>
        </div>
      </section>
      <Process />
      <CtaBand t="لنعمل معًا" />
    </>
  );
}
