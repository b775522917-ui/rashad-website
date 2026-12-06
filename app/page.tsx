import Hero from '@/components/Hero';
import { Marquee, About, MoreAbout, Work, Showcase, Process, CtaBand } from '@/components/Sections';
import ServiceCats from '@/components/ServiceCats';
import PackagesTeaser from '@/components/PackagesTeaser';

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <ServiceCats />
      <About teaser />
      <MoreAbout />
      <Work />
      <PackagesTeaser />
      <Showcase />
      <Process />
      <CtaBand />
    </>
  );
}
