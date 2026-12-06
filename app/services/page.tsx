import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import ServiceCats from '@/components/ServiceCats';
import { Services, Process, CtaBand } from '@/components/Sections';

export const metadata: Metadata = { title: 'الخدمات' };
export default function Page() {
  return (
    <>
      <PageHero crumbs={[['الخدمات']]} t="خدمات رقمية متكاملة تحت سقف واحد" d="تطوير المواقع والأنظمة، والتصميم الجرافيكي والموشن، والتسويق الرقمي. اختر التخصص لتعرف تفاصيله وباقاته." />
      <ServiceCats head={false} />
      <Services />
      <Process />
      <CtaBand />
    </>
  );
}
