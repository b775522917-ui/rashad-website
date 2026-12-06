import type { Metadata, Viewport } from 'next';
import './globals.css';
import Nav from '@/components/Nav';
import { Footer, Floaters } from '@/components/Sections';

export const metadata: Metadata = {
  title: { default: 'رشاد بكيل | تطوير مواقع، تصميم، تسويق رقمي', template: '%s | رشاد بكيل' },
  description: 'رشاد بكيل الشعثمي: مطوّر ويب Full-Stack ومصمم جرافيك وموشن ومسوّق رقمي في نجران. مواقع وأنظمة ويب، هويات وتصاميم، وحملات تسويقية.',
};
export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#454B2B' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Noto+Kufi+Arabic:wght@500;600;700;800;900&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
        <Floaters />
      </body>
    </html>
  );
}
