import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import { Contact, Faq } from '@/components/Sections';
export const metadata: Metadata = { title: 'تواصل معي' };
export default function Page() {
  return (
    <>
      <PageHero crumbs={[['تواصل معي']]} t="لنتحدث عن مشروعك" d="املأ النموذج وسيُفتح واتساب برسالتك جاهزة، أو تواصل معي مباشرة عبر الهاتف أو البريد." />
      <Contact />
      <Faq />
    </>
  );
}
