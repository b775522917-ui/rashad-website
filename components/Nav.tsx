'use client';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import Icon from './Icon';
import A from './A';
import logo from './logo.png';

export const pages: [string, string][] = [['/', 'الرئيسية'], ['/about/', 'من أنا'], ['/services/', 'الخدمات'], ['/packages/', 'الباقات'], ['/work/', 'الأعمال'], ['/contact/', 'تواصل معي']];

export default function Nav() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [path, setPath] = useState('');
  const pn = usePathname();
  useEffect(() => { setPath(window.location.pathname); }, [pn]);
  const isOn = (h: string) => h === '/' ? !pages.slice(1).some(([p]) => path.includes(p.slice(0, -1))) : path.includes(h.slice(0, -1));
  const { scrollYProgress } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <>
      <header className={`nav${solid || open ? ' solid' : ''}`}>
        <div className="nav-in">
          <A className="brand" href="/"><img className="lg" src={logo.src} alt="" width={42} height={42} /><span className="bt2"><b>رشاد بكيل</b><span>تطوير، تصميم، تسويق</span></span></A>
          <nav className="menu" aria-label="القائمة الرئيسية">
            {pages.map(([h, l]) => (
              <A key={h} href={h} className={isOn(h) ? 'on' : ''} aria-current={isOn(h) ? 'page' : undefined}>
                {isOn(h) && <motion.span layoutId="navpill" className="pillbg" />}
                <span>{l}</span>
              </A>
            ))}
          </nav>
          <A className="btn gold nav-cta" href="/contact/">ابدأ مشروعك</A>
          <button className="burger" aria-label={open ? 'إغلاق القائمة' : 'فتح القائمة'} aria-expanded={open} onClick={() => setOpen(o => !o)}>
            <Icon n={open ? 'close' : 'grid'} />
          </button>
        </div>
        <motion.div className="progress" style={{ scaleX: bar }} />
      </header>
      <AnimatePresence>
        {open && (
          <motion.div className="drawer" initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: .25 }}>
            {pages.map(([h, l], i) => (
              <motion.div key={h} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * .04 }}>
                <A href={h} className={isOn(h) ? 'on' : ''} onClick={() => setOpen(false)}>{l}</A>
              </motion.div>
            ))}
            <A className="btn gold" href="/contact/" onClick={() => setOpen(false)}>ابدأ مشروعك</A>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
