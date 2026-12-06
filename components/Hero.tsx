'use client';
import { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from './Icon';
import A from './A';
import Svg from './Svg';
import Counter from './Counter';
import logo from './logo.png';
import { mock, post } from '@/lib/mockups';
import { stats } from '@/lib/data';

const DELAY = 6500;
const slides = [
  { k: 'مرحبًا، أنا رشاد بكيل', t: ['أنا مطوّر ويب', 'ومصمم ومسوّق رقمي'], d: 'أحوّل الأفكار إلى مواقع وأنظمة وهويات وحملات متكاملة، من أول سطر كود إلى أول عميل يصل إليك.', cta: ['/contact/', 'ابدأ مشروعك معي'] },
  { k: 'تطوير المواقع والأنظمة', t: ['أبني مواقع وأنظمة', 'تعمل لصالح مشروعك'], d: 'مواقع ومتاجر وأنظمة ويب بـ React وNext.js وNode.js: سريعة، متجاوبة، وقابلة للتوسع مع نمو أعمالك.', cta: ['/services/web/', 'خدمات التطوير'] },
  { k: 'التصميم الجرافيكي والموشن', t: ['هوية تُعرف من', 'النظرة الأولى'], d: 'شعارات وهويات بصرية، وتصاميم سوشيال ميديا ثابتة ومتحركة، وفيديوهات موشن جرافيك جاهزة للنشر.', cta: ['/services/design/', 'خدمات التصميم'] },
  { k: 'التسويق الرقمي', t: ['حملات تُقاس', 'نتائجها بالأرقام'], d: 'إدارة حسابات، وخطط محتوى، وحملات ممولة وإعادة استهداف، مع تقارير أداء واضحة دون متابعة يومية منك.', cta: ['/services/marketing/', 'خدمات التسويق'] },
];

const enter = { initial: { opacity: 0, y: 40 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -20 } };

function Visual({ i }: { i: number }) {
  if (i === 0) return (
    <div className="vis me">
      <motion.div className="ring r1" initial={{ opacity: 0, scale: .7 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }} />
      <motion.div className="ring r2" initial={{ opacity: 0, scale: .6 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.1, delay: .1, ease: [0.22, 1, 0.36, 1] }} />
      <motion.img className="mark" src={logo.src} alt="" initial={{ opacity: 0, scale: .6, rotate: -12 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: .9, delay: .15, ease: [0.22, 1, 0.36, 1] }} />
      {[['code', 'Next.js و React', 't1'], ['pen', 'هوية بصرية', 't2'], ['target', 'حملات ممولة', 't3'], ['play', 'موشن جرافيك', 't4']].map(([ic, l, c], n) => (
        <motion.div key={c} className={`chip orb ${c}`} initial={{ opacity: 0, scale: .7 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: .45 + n * .12 }}><Icon n={ic} s={18} /> {l}</motion.div>
      ))}
    </div>
  );
  i -= 1;
  if (i === 0) return (
    <div className="vis">
      <motion.div className="laptop" initial={{ opacity: 0, y: 50, rotateX: 12 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ duration: .9, ease: [0.22, 1, 0.36, 1] }}>
        <div className="screen"><Svg html={mock.tea('hero-tea')} /></div><div className="base" />
      </motion.div>
      <motion.div className="codecard" initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .35, duration: .7 }}>
        <div className="dots"><i /><i /><i /></div>
        <code><b>const</b> project = <em>await</em> build({'{'}</code>
        <code>&nbsp;&nbsp;stack: [<s>&apos;Next.js&apos;</s>, <s>&apos;Node&apos;</s>],</code>
        <code>&nbsp;&nbsp;fast: <b>true</b>,</code>
        <code>{'}'});<span className="caret" /></code>
      </motion.div>
      <motion.div className="chip c1" initial={{ opacity: 0, scale: .8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: .6 }}><Icon n="bolt" s={18} /> أداء عالٍ</motion.div>
    </div>
  );
  if (i === 1) return (
    <div className="vis phones">
      {[0, 1, 2].map(n => (
        <motion.div key={n} className={`phone p${n}`} initial={{ opacity: 0, y: 80, rotate: 0 }} animate={{ opacity: 1, y: 0, rotate: [-10, 0, 10][n] }} transition={{ delay: n * .12, duration: .9, ease: [0.22, 1, 0.36, 1] }}>
          <Svg html={post(n)} vb="0 0 180 320" />
        </motion.div>
      ))}
      <motion.div className="swatch" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .5 }}>
        {['#08101A', '#0F1C28', '#1786B8', '#22A9E0', '#19F0C3'].map(c => <i key={c} style={{ background: c }} />)}
      </motion.div>
      <motion.div className="chip c2" initial={{ opacity: 0, scale: .8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: .7 }}><Icon n="play" s={18} /> موشن جرافيك</motion.div>
    </div>
  );
  return (
    <div className="vis">
      <motion.div className="browser" initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .9, ease: [0.22, 1, 0.36, 1] }}>
        <Svg html={mock.ads('hero-ads')} />
      </motion.div>
      <motion.div className="kpi k1" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .4 }}><small>الوصول</small><b>184K</b><span className="up">▲ نمو مستمر</span></motion.div>
      <motion.div className="kpi k2" initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .55 }}><small>معدل النقر</small><b>3.4%</b><svg viewBox="0 0 80 24"><path d="M0 20 L16 16 L32 18 L48 10 L64 8 L80 2" fill="none" stroke="#19F0C3" strokeWidth="3" strokeLinecap="round" /></svg></motion.div>
    </div>
  );
}

export default function Hero() {
  const [ref, api] = useEmblaCarousel({ loop: true, direction: 'rtl', duration: 32 }, [Autoplay({ delay: DELAY, stopOnInteraction: false, stopOnMouseEnter: true })]);
  const [sel, setSel] = useState(0);
  const onSel = useCallback(() => api && setSel(api.selectedScrollSnap()), [api]);
  useEffect(() => { if (!api) return; onSel(); api.on('select', onSel); return () => { api.off('select', onSel); }; }, [api, onSel]);
  const go = (i: number) => api?.scrollTo(i);

  return (
    <section className="hero" id="home">
      <div className="hero-bg" aria-hidden="true"><div className="glow g1" /><div className="glow g2" /><div className="grid-pat" /></div>
      <div className="embla" ref={ref}>
        <div className="embla__container">
          {slides.map((s, i) => (
            <div className="embla__slide" key={i} aria-roledescription="شريحة" aria-label={`${i + 1} من ${slides.length}`}>
              <div className="hero-in">
                <div className="hero-txt">
                  <AnimatePresence mode="wait">
                    {sel === i && (
                      <motion.div key={'t' + i} initial="initial" animate="animate" exit="exit" transition={{ staggerChildren: .1 }}>
                        <motion.span className="hero-k" variants={enter} transition={{ duration: .6 }}><i />{s.k}</motion.span>
                        <h1>
                          {s.t.map((l, j) => <motion.span key={j} className={(i === 0 ? !j : !!j) ? 'gold-t' : ''} variants={enter} transition={{ duration: .7, ease: [0.22, 1, 0.36, 1] }}>{l}</motion.span>)}
                        </h1>
                        <motion.p variants={enter} transition={{ duration: .7 }}>{s.d}</motion.p>
                        <motion.div className="hero-cta" variants={enter} transition={{ duration: .7 }}>
                          <A className="btn gold" href={s.cta[0]}>{s.cta[1]}</A>
                          <A className="btn ghost" href="/work/">شاهد أعمالي</A>
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
                {sel === i && <Visual i={i} />}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="hero-ctrl">
        <div className="hero-dots" role="tablist" aria-label="الشرائح">
          {slides.map((s, i) => (
            <button key={i} role="tab" aria-selected={sel === i} onClick={() => go(i)}>
              <span className="lbl">{s.k}</span>
              <span className="track">{sel === i && <span key={sel} className="fill" style={{ animationDuration: DELAY + 'ms' }} />}</span>
            </button>
          ))}
        </div>
        <div className="arrows">
          <button aria-label="السابق" onClick={() => api?.scrollPrev()}><Icon n="arrowR" /></button>
          <button aria-label="التالي" onClick={() => api?.scrollNext()}><Icon n="arrowL" /></button>
        </div>
      </div>
      <div className="stats">
        {stats.map(s => <div key={s.l}><b><Counter to={s.v} pre={s.pre} /></b><span>{s.l}</span></div>)}
      </div>
    </section>
  );
}
