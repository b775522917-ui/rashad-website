import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import { Packages, Faq, CtaBand } from '@/components/Sections';

export const metadata: Metadata = { title: 'الباقات والأسعار' };
export default function Page() {
  return (
    <>
      <PageHero crumbs={[['الباقات']]} t="الباقات والأسعار" d="تسع باقات واضحة في التطوير والتصميم والتسويق، مع جدول مقارنة لكل تخصص وخدمات منفصلة تطلبها وحدها." />
      <Packages />
      <Faq />
      <CtaBand t="لم تجد الباقة المناسبة؟" d="أخبرني باحتياجك وسأجهز لك عرضًا مخصصًا." />
    </>
  );
}
