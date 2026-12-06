'use client';
import { useState, useRef, useCallback, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import Icon, { WaIcon } from './Icon';
import Svg from './Svg';
import Reveal from './Reveal';
import SectionHead from './SectionHead';
import { post } from '@/lib/mockups';
import * as D from '@/lib/data';
import A from './A';
import Shot, { type ShotId } from './Shot';

const ease = [0.22, 1, 0.36, 1] as const;

/* ---------- clients marquee ---------- */
export function Marquee() {
  const row = [...D.clients, ...D.clients];
  return (
    <div className="marquee" aria-label="جهات عملت معها">
      <div className="mq-track">{[0, 1].map(k => <div className="mq-row" key={k} aria-hidden={k === 1}>{row.map((c, i) => <span key={i}>{c}</span>)}</div>)}</div>
    </div>
  );
}

/* ---------- about ---------- */
export function AboutIntro() {
  return (
    <Reveal className="bio">
      <div className="namecard">
        <div className="mono">ر</div>
        <div><b>رشاد بكيل الشعثمي</b><span>مطوّر Full‑Stack، مصمم UI/UX، مسوّق رقمي</span></div>
      </div>
      <p>أعمل منذ أكثر من 5 سنوات على بناء مواقع وأنظمة ويب تفاعلية بـ React وNode.js، وإلى جانبها أصمم الهويات والمحتوى الإعلاني الثابت والمتحرك عبر Adobe Creative Suite، وأدير حملات على Google Ads وFacebook Ads.</p>
      <p>هذا المزيج يعني أن موقعك لا يُبنى بمعزل عن هويتك، وأن حملاتك تقود إلى صفحات صُممت لتحوّل الزائر إلى عميل. وأستعين بأدوات ووكلاء الذكاء الاصطناعي لأسلّم أسرع دون أن أتنازل عن الجودة.</p>
      <dl className="facts">
        <div><dt>المؤهل</dt><dd>بكالوريوس نظم المعلومات الحاسوبية</dd></div>
        <div><dt>الموقع</dt><dd>نجران، السعودية</dd></div>
        <div><dt>اللغات</dt><dd>العربية، الإنجليزية (ممتازة)</dd></div>
        <div><dt>متاح لـ</dt><dd>مشاريع جديدة وعقود شهرية</dd></div>
      </dl>
    </Reveal>
  );
}
export function AboutTabs() {
  const tabs = ['الخبرة', 'المهارات', 'التعليم والدورات'];
  const [t, setT] = useState(0);
  return (
    <Reveal delay={.1} className="tabsbox">
      <div className="tabs" role="tablist">
        {tabs.map((l, i) => (
          <button key={l} role="tab" aria-selected={t === i} onClick={() => setT(i)}>
            {t === i && <motion.span layoutId="abtab" className="tabbg" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
            <span>{l}</span>
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={t} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: .35 }} role="tabpanel">
          {t === 0 && <ol className="tl">{D.timeline.map((x, i) => (
            <motion.li key={i} className={x.now ? 'now' : ''} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * .08 }}>
              <span className="dot" /><span className="w">{x.w}</span><h3>{x.t}</h3>{x.c && <div className="c">{x.c}</div>}<p>{x.d}</p>
            </motion.li>))}</ol>}
          {t === 1 && <div className="skills">{D.skills.map(([h, l], i) => (
            <motion.div key={h} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * .07 }}>
              <h4>{h}</h4><div className="chips">{l.map(s => <span key={s}>{s}</span>)}</div>
            </motion.div>))}</div>}
          {t === 2 && <ul className="edu">{D.education.map((e, i) => (
            <motion.li key={i} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * .06 }}>
              <span className="ic"><Icon n="grad" /></span><div><b>{e.t}</b><span>{e.s}</span>{e.d && <p>{e.d}</p>}</div>
            </motion.li>))}</ul>}
        </motion.div>
      </AnimatePresence>
    </Reveal>
  );
}
export function About({ teaser }: { teaser?: boolean }) {
  return (
    <section className="band">
      <div className="wrap">
        <SectionHead k="من أنا" t="مطوّر يفكر كمصمم، ويقيس كمسوّق" side={teaser ? <A className="btn line" href="/about/">تعرّف عليّ أكثر</A> : undefined} />
        <div className="about"><AboutIntro /><AboutTabs /></div>
      </div>
    </section>
  );
}

/* ---------- more about (skills bars + education) ---------- */
export function MoreAbout() {
  return (
    <section className="band alt">
      <div className="wrap">
        <SectionHead k="المزيد عني" t="مهارات تُترجم إلى نتائج" d="خبرة تجمع البرمجة والتصميم والتسويق، مبنية على دراسة أكاديمية ودورات متخصصة." />
        <div className="more">
          <Reveal>
            <h3>التعليم والشهادات</h3>
            <ul className="edl">{D.education.map(e => (
              <li key={e.t}><small>{e.s}</small><b>{e.t}</b>{e.d && <p>{e.d}</p>}</li>))}</ul>
          </Reveal>
          <Reveal>
            <h3>مهاراتي</h3>
            <motion.div className="bars" initial="h" whileInView="s" viewport={{ once: true, amount: .2 }} transition={{ staggerChildren: .08 }}>{D.skillBars.map(([n, v]) => (
              <div className="bar" key={n}>
                <div className="bt"><span>{n}</span><span>{v}%</span></div>
                <div className="tr"><motion.i style={{ width: v + '%' }} variants={{ h: { scaleX: 0 }, s: { scaleX: 1 } }} transition={{ duration: 1.2, ease }} /></div>
              </div>))}</motion.div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- services ---------- */
function SvcCard({ s }: { s: typeof D.services[number] }) {
  const ref = useRef<HTMLElement>(null);
  const move = (e: React.MouseEvent) => {
    const r = ref.current!.getBoundingClientRect();
    ref.current!.style.setProperty('--mx', `${e.clientX - r.left}px`);
    ref.current!.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  return (
    <motion.article ref={ref} onMouseMove={move} className="sv" layout initial={{ opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: .94 }} transition={{ duration: .35, ease }}>
      <div className="top"><span className="ic"><Icon n={s.i} s={26} /></span><span className="cat">{D.catName[s.c]}</span></div>
      <h3>{s.t}</h3><p>{s.d}</p>
      <ul>{s.l.map(l => <li key={l}>{l}</li>)}</ul>
      <div className="sv-l"><A href={`/services/${D.catSlug[s.c]}/`}>التفاصيل <Icon n="arrowL" s={16} /></A><a href={D.wa('مرحبًا رشاد، أرغب في خدمة: ' + s.t)} target="_blank" rel="noopener">اطلب الخدمة</a></div>
    </motion.article>
  );
}
export function Services({ only }: { only?: D.Cat }) {
  const [f, setF] = useState<'all' | D.Cat>(only || 'all');
  const opts: [typeof f, string][] = [['all', 'الكل'], ['dev', 'تطوير'], ['des', 'تصميم'], ['mkt', 'تسويق']];
  const list = D.services.filter(s => f === 'all' || s.c === f);
  return (
    <section className="band alt">
      <div className="wrap">
        <SectionHead k="الخدمات" t={only ? 'الخدمات المشمولة' : 'كل ما يحتاجه مشروعك رقميًا'} d={only ? undefined : 'اثنتا عشرة خدمة في ثلاثة تخصصات، تطلبها منفردة أو ضمن باقة.'}
          side={only ? undefined : <div className="seg" role="group" aria-label="تصفية الخدمات">{opts.map(([v, l]) => (
            <button key={v} aria-pressed={f === v} onClick={() => setF(v)}>
              {f === v && <motion.span layoutId="svseg" className="segbg" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
              <span>{l}</span></button>))}</div>} />
        <motion.div layout className="svc">
          <AnimatePresence mode="popLayout">{list.map(s => <SvcCard key={s.t} s={s} />)}</AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------- packages ---------- */
const cell = (v: string) => v === '✓' ? <span className="yes"><Icon n="check" s={18} w={2.4} /></span> : v === '✗' ? <span className="no">—</span> : v;
export function Packages({ only, extras = true }: { only?: number; extras?: boolean }) {
  const [k, setK] = useState(only ?? 0);
  const [cmp, setCmp] = useState(false);
  const g = D.packages[k];
  useEffect(() => {
    const h = (e: Event) => { const i = (e as CustomEvent<number>).detail; if (typeof i === 'number') setK(i); };
    window.addEventListener('pk', h);
    const hk = D.packages.findIndex(p => '#' + p.key === window.location.hash);
    if (only === undefined && hk >= 0) setK(hk);
    return () => window.removeEventListener('pk', h);
  }, [only]);
  return (
    <section className="band" id="packages">
      <div className="wrap">
        <SectionHead k="الباقات" t={only !== undefined ? `باقات ${g.l}` : 'باقات واضحة، بلا رسوم مخفية'} d="اختر الباقة التي تناسب مرحلة مشروعك. الأسعار قابلة للتخصيص حسب طبيعة نشاطك عند التعاقد." />
        <Reveal className="pkbar">
          {only === undefined && <div className="seg big" role="tablist" aria-label="نوع الباقة">{D.packages.map((p, i) => (
            <button key={p.key} role="tab" aria-selected={k === i} onClick={() => setK(i)}>
              {k === i && <motion.span layoutId="pkseg" className="segbg" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
              <span>{p.l}</span></button>))}</div>}
          <p>{g.s}</p>
        </Reveal>
        <AnimatePresence mode="wait">
          <motion.div key={g.key} className="plans" role="tabpanel" initial="h" animate="s" exit="x" variants={{ s: { transition: { staggerChildren: .08 } } }}>
            {g.plans.map(p => (
              <motion.article key={p.n} className={`pl${p.hot ? ' hot' : ''}`} variants={{ h: { opacity: 0, y: 30 }, s: { opacity: 1, y: 0 }, x: { opacity: 0, y: -10 } }} transition={{ duration: .5, ease }} whileHover={{ y: -8 }}>
                <div className="nm"><h3>{p.n}</h3>{p.hot && <span className="tag">الأكثر طلبًا</span>}</div>
                <p className="for">{p.f}</p>
                <div className="pr">{p.from && <span>يبدأ من</span>}<b>{p.p.toLocaleString('en')}</b><span>{g.u}</span></div>
                <ul>{p.i.map(it => Array.isArray(it) ? <li key={it[0]}>{it[0]}<b>{it[1]}</b></li> : <li key={it}>{it}</li>)}</ul>
                <a className={`btn ${p.hot ? 'gold' : 'line'}`} href={D.wa(`مرحبًا رشاد، أرغب في ${g.l}: ${p.n}`)} target="_blank" rel="noopener">{g.cta}</a>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>
        <div className="cmp">
          <button className="cmp-t" aria-expanded={cmp} onClick={() => setCmp(c => !c)}>قارن باقات {g.l} بالتفصيل <motion.span animate={{ rotate: cmp ? 45 : 0 }}><Icon n="plus" s={20} /></motion.span></button>
          <AnimatePresence initial={false}>
            {cmp && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: .4, ease }} style={{ overflow: 'hidden' }}>
                <div className="scroll"><table>
                  <thead><tr><th>المقارنة</th>{g.plans.map(p => <th key={p.n} className="c">{p.n}</th>)}</tr></thead>
                  <tbody>{g.cmp.map(r => <tr key={r[0]}><td>{r[0]}</td>{r.slice(1).map((v, i) => <td key={i} className="c">{cell(v)}</td>)}</tr>)}</tbody>
                </table></div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        {extras && <div className="extra">
          <Reveal><h3>خدمات منفصلة</h3><p>تحتاج شعارًا أو صفحة هبوط فقط؟ اطلبها وحدها أو أضفها إلى أي باقة. السعر النهائي يتحدد حسب حجم العمل.</p><A className="btn olive" href="/contact/">اطلب خدمة منفصلة</A></Reveal>
          <Reveal delay={.1} className="xlist">{D.extras.map(([n, p]) => <div key={n}><span>{n}</span><i /><b>{p} ريال</b></div>)}</Reveal>
        </div>}
      </div>
    </section>
  );
}

/* ---------- work ---------- */
function WorkCard({ w, i }: { w: D.Work; i: number }) {
  return (
    <motion.div className="wk-w" whileHover={{ y: -6 }} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 3) * .08, duration: .6, ease }}>
      <A className="wk" href={`/work/${w.id}/`}>
        <div className="pic"><Shot id={w.id as ShotId} label={'واجهة ' + w.t} /></div>
        <div className="tx">
          <span className="k">{w.k}</span><h3>{w.t}</h3><p>{w.d}</p>
          <div className="tags">{w.g.map(t => <span key={t}>{t}</span>)}</div>
          <span className="more">عرض المشروع <Icon n="arrowL" s={16} /></span>
        </div>
      </A>
    </motion.div>
  );
}
export function Work({ exclude, t = 'أنظمة ومنصات بنيتها' }: { exclude?: string; t?: string }) {
  const list = D.works.filter(w => w.id !== exclude);
  const [ref, api] = useEmblaCarousel({ direction: 'rtl', align: 'start', loop: false, containScroll: 'trimSnaps' });
  const [prog, setProg] = useState(0);
  const [can, setCan] = useState({ p: false, n: true });
  const upd = useCallback(() => { if (!api) return; setProg(Math.max(0, Math.min(1, api.scrollProgress()))); setCan({ p: api.canScrollPrev(), n: api.canScrollNext() }); }, [api]);
  useEffect(() => { if (!api) return; upd(); api.on('scroll', upd).on('reInit', upd).on('select', upd); }, [api, upd]);
  return (
    <section className="band alt">
      <div className="wrap">
        <SectionHead k="الأعمال" t={t} d="اسحب لاستعراض المشاريع، واضغط على أي مشروع لعرض تفاصيله."
          side={<div className="arrows dark"><button aria-label="السابق" disabled={!can.p} onClick={() => api?.scrollPrev()}><Icon n="arrowR" /></button><button aria-label="التالي" disabled={!can.n} onClick={() => api?.scrollNext()}><Icon n="arrowL" /></button></div>} />
      </div>
      <div className="wk-embla" ref={ref}>
        <div className="wk-cont">{list.map((w, i) => <div className="wk-slide" key={w.id}><WorkCard w={w} i={i} /></div>)}</div>
      </div>
      <div className="wrap"><div className="wk-prog"><motion.i style={{ width: `${(prog * 100).toFixed(1)}%` }} /></div><p className="note">الصور واجهات توضيحية ببيانات نموذجية.</p></div>
    </section>
  );
}
export function WorkGrid() {
  const [f, setF] = useState('all');
  const opts: [string, string][] = [['all', 'الكل'], ['web', 'أنظمة ومنصات'], ['marketing', 'تسويق وبيانات']];
  const list = D.works.filter(w => f === 'all' || D.workMore[w.id].svc === f);
  return (
    <section className="band alt">
      <div className="wrap">
        <SectionHead k="المشاريع" t="مختارات من أعمالي" d="كل مشروع له صفحة تشرح ما يقدمه وما قمت به."
          side={<div className="seg" role="group" aria-label="تصفية الأعمال">{opts.map(([v, l]) => (
            <button key={v} aria-pressed={f === v} onClick={() => setF(v)}>
              {f === v && <motion.span layoutId="wkseg" className="segbg" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
              <span>{l}</span></button>))}</div>} />
        <motion.div layout className="wgrid">
          <AnimatePresence mode="popLayout">{list.map((w, i) => (
            <motion.div key={w.id} layout initial={{ opacity: 0, scale: .95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: .95 }} className={i === 0 && f === 'all' ? 'wide' : ''}><WorkCard w={w} i={i} /></motion.div>
          ))}</AnimatePresence>
        </motion.div>
        <p className="note">الصور واجهات توضيحية ببيانات نموذجية.</p>
      </div>
    </section>
  );
}

/* ---------- design showcase strip ---------- */
export function Showcase() {
  const [ref] = useEmblaCarousel({ direction: 'rtl', loop: true, align: 'center', dragFree: true }, [Autoplay({ delay: 2200, stopOnInteraction: false, stopOnMouseEnter: true })]);
  const items = [0, 1, 2, 0, 1, 2, 0, 1, 2];
  return (
    <section className="band showcase">
      <div className="wrap"><SectionHead light k="من استوديو التصميم" t="تصاميم ثابتة ومتحركة جاهزة للنشر" d="نماذج توضيحية لنوع التصاميم الشهرية التي تتضمنها باقات التصميم." /></div>
      <div className="sc-embla" ref={ref}>
        <div className="sc-cont">{items.map((v, i) => (
          <div className="sc-slide" key={i}><div className="sc-phone"><Svg html={post(v)} vb="0 0 180 320" /></div></div>
        ))}</div>
      </div>
    </section>
  );
}

/* ---------- process ---------- */
export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] });
  const w = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);
  return (
    <section className="band">
      <div className="wrap">
        <SectionHead k="طريقة العمل" t="من أول رسالة إلى الإطلاق" />
        <div className="steps" ref={ref}>
          <div className="rail"><motion.i style={{ width: w }} /></div>
          {D.steps.map((s, i) => (
            <Reveal key={s.t} delay={i * .1} className="st">
              <span className="n"><Icon n={s.i} s={24} /></span>
              <h3>{s.t}</h3><p>{s.d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- faq ---------- */
export function Faq({ items = D.faq }: { items?: [string, string][] }) {
  const [o, setO] = useState<number | null>(0);
  return (
    <section className="band alt">
      <div className="wrap faq">
        <Reveal>
          <span className="kick">أسئلة شائعة</span><h2>قبل أن تبدأ</h2>
          <p className="sub">لم تجد سؤالك؟ راسلني على واتساب وسأرد عليك.</p>
          <a className="btn olive" href={D.WA} target="_blank" rel="noopener"><WaIcon s={20} /> اسألني مباشرة</a>
        </Reveal>
        <div className="qa">{items.map(([q, a], i) => (
          <Reveal key={q} delay={i * .05} className={`q${o === i ? ' open' : ''}`}>
            <button aria-expanded={o === i} onClick={() => setO(o === i ? null : i)}>{q}<motion.span animate={{ rotate: o === i ? 45 : 0 }}><Icon n="plus" s={20} /></motion.span></button>
            <AnimatePresence initial={false}>{o === i && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: .35, ease }} style={{ overflow: 'hidden' }}><p>{a}</p></motion.div>
            )}</AnimatePresence>
          </Reveal>
        ))}</div>
      </div>
    </section>
  );
}

/* ---------- contact ---------- */
export function Contact() {
  const [n, setN] = useState(''); const [s, setS] = useState('تصميم وتطوير موقع'); const [b, setB] = useState('لم أحدد بعد'); const [m, setM] = useState('');
  const href = D.wa(`مرحبًا رشاد، أنا ${n.trim() || '-'}.\nالخدمة: ${s}\nالميزانية: ${b}\n${m.trim()}`);
  const ways: [string, string, string, string][] = [['chat', 'واتساب', '+966 57 372 8294', D.WA], ['phone', 'اتصال مباشر', D.contact.phone, 'tel:' + D.contact.phoneIntl], ['mail', 'البريد الإلكتروني', D.contact.email, 'mailto:' + D.contact.email], ['in', 'لينكدإن', 'rashad-bakeel', D.contact.linkedin], ['fb', 'فيسبوك', 'Facebook', D.contact.facebook]];
  return (
    <section className="band ct">
      <div className="hero-bg" aria-hidden="true"><div className="glow g2" /><div className="grid-pat" /></div>
      <div className="wrap ctg">
        <Reveal>
          <span className="kick light">تواصل معي</span>
          <h2>لنبدأ مشروعك</h2>
          <p className="sub">أخبرني عن فكرتك وسأعود إليك بعرض يناسبها. أستقبل عددًا محدودًا من العملاء شهريًا لأضمن جودة التسليم.</p>
          <div className="ways">{ways.map((w, i) => (
            <motion.a key={w[1]} href={w[3]} target={w[3].startsWith('http') ? '_blank' : undefined} rel="noopener" whileHover={{ x: -6 }} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * .07 }}>
              <span className="ic"><Icon n={w[0]} s={20} /></span><span><small>{w[1]}</small><b>{w[2]}</b></span>
            </motion.a>))}</div>
        </Reveal>
        <Reveal delay={.15}>
          <form className="form" onSubmit={e => e.preventDefault()}>
            <h3>اطلب عرض سعر</h3>
            <div className="two">
              <label>الاسم<input value={n} onChange={e => setN(e.target.value)} autoComplete="name" placeholder="اسمك أو اسم نشاطك" /></label>
              <label>الخدمة<select value={s} onChange={e => setS(e.target.value)}>{['تصميم وتطوير موقع', 'متجر إلكتروني', 'نظام أو لوحة تحكم', 'باقة تصميم شهرية', 'موشن جرافيك وفيديو', 'هوية بصرية وشعار', 'باقة تسويق شهرية', 'حملة إعلانية', 'أخرى'].map(o => <option key={o}>{o}</option>)}</select></label>
            </div>
            <label>الميزانية التقريبية<select value={b} onChange={e => setB(e.target.value)}>{['أقل من 1000 ريال', '1000 إلى 3000 ريال', '3000 إلى 7000 ريال', 'أكثر من 7000 ريال', 'لم أحدد بعد'].map(o => <option key={o}>{o}</option>)}</select></label>
            <label>تفاصيل المشروع<textarea value={m} onChange={e => setM(e.target.value)} placeholder="مثال: متجر عطور بحوالي 50 منتجًا، وأحتاج تصاميم شهرية للإطلاق" /></label>
            <a className="btn olive full" href={href} target="_blank" rel="noopener"><WaIcon s={20} /> أرسل الطلب عبر واتساب</a>
            <p className="fn">تُفتح محادثة واتساب وفيها رسالتك جاهزة، وأنت من يرسلها.</p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- CTA band ---------- */
export function CtaBand({ t = 'جاهز تبدأ مشروعك؟', d = 'أخبرني بفكرتك، وسأقترح عليك الباقة الأنسب لمشروعك.' }: { t?: string; d?: string }) {
  return (
    <section className="ctaband">
      <div className="wrap">
        <Reveal className="cta-in">
          <div><h2>{t}</h2><p>{d}</p></div>
          <div className="cta-b"><A className="btn gold" href="/contact/">اطلب عرض سعر</A><a className="btn ghost" href={D.WA} target="_blank" rel="noopener"><WaIcon s={20} /> واتساب</a></div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- footer ---------- */
export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="fg">
          <div><b className="fbrand">رشاد بكيل</b><p>مطوّر ويب ومصمم جرافيك وموشن ومسوّق رقمي. أبني مواقع وهويات وحملات تساعد الأعمال على النمو.</p></div>
          <div><h4>الصفحات</h4><A href="/about/">من أنا</A><A href="/services/">الخدمات</A><A href="/packages/">الباقات</A><A href="/work/">الأعمال</A><A href="/contact/">تواصل معي</A></div>
          <div><h4>الخدمات</h4>{D.serviceCats.map(c => <A key={c.slug} href={`/services/${c.slug}/`}>{c.t}</A>)}</div>
          <div><h4>تواصل</h4><a href={D.WA} target="_blank" rel="noopener">واتساب</a><a href={'tel:' + D.contact.phoneIntl}><bdi>{D.contact.phone}</bdi></a><a href={D.contact.linkedin} target="_blank" rel="noopener">لينكدإن</a><a href={D.contact.facebook} target="_blank" rel="noopener">فيسبوك</a></div>
        </div>
        <div className="bt"><span>© {new Date().getFullYear()} رشاد بكيل. جميع الحقوق محفوظة.</span><span>نجران، المملكة العربية السعودية</span></div>
      </div>
    </footer>
  );
}

export function Floaters() {
  const [show, setShow] = useState(false);
  useEffect(() => { const on = () => setShow(window.scrollY > 700); on(); window.addEventListener('scroll', on, { passive: true }); return () => window.removeEventListener('scroll', on); }, []);
  return (
    <>
      <motion.a className="wa-fab" href={D.WA} target="_blank" rel="noopener" aria-label="تواصل عبر واتساب" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.2, type: 'spring' }}><WaIcon /></motion.a>
      <AnimatePresence>{show && <motion.button className="top-fab" aria-label="العودة للأعلى" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}><Icon n="up" /></motion.button>}</AnimatePresence>
    </>
  );
}
