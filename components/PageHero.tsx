'use client';
import { motion } from 'framer-motion';
import A from './A';
import { hl } from './SectionHead';
import type { ReactNode } from 'react';
export default function PageHero({ crumbs, t, d, children }: { crumbs: [string, string?][]; t: string; d?: string; children?: ReactNode }) {
  const e = [0.22, 1, 0.36, 1] as const;
  return (
    <section className="phero">
      <div className="hero-bg" aria-hidden="true"><div className="glow g1" /><div className="grid-pat" /></div>
      <div className="wrap phero-in">
        <motion.nav className="crumbs" aria-label="مسار الصفحة" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .5 }}>
          <A href="/">الرئيسية</A>
          {crumbs.map(([l, h], i) => <span key={i}><i>/</i>{h ? <A href={h}>{l}</A> : <b>{l}</b>}</span>)}
        </motion.nav>
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, ease: e, delay: .05 }}>{hl(t)}</motion.h1>
        {d && <motion.p initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, ease: e, delay: .15 }}>{d}</motion.p>}
        {children && <motion.div className="phero-x" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, ease: e, delay: .25 }}>{children}</motion.div>}
      </div>
    </section>
  );
}
