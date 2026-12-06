'use client';
import { motion } from 'framer-motion';
import Icon from './Icon';
import A from './A';
import SectionHead from './SectionHead';
import { serviceCats, services } from '@/lib/data';

export default function ServiceCats({ head = true }: { head?: boolean }) {
  return (
    <section className="band">
      <div className="wrap">
        {head && <SectionHead k="ماذا أقدّم" t="ثلاثة تخصصات، رؤية واحدة" d="موقعك وهويتك وتسويقك عند شخص واحد يفهم الصورة كاملة." side={<A className="btn line" href="/services/">كل الخدمات</A>} />}
        <div className="cats">
          {serviceCats.map((c, i) => (
            <motion.div key={c.slug} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .1, duration: .7, ease: [0.22, 1, 0.36, 1] }} whileHover={{ y: -8 }}>
              <A className="cat" href={`/services/${c.slug}/`}>
                <span className="num">{String(i + 1).padStart(2, '0')}</span>
                <span className="ic"><Icon n={c.icon} s={30} /></span>
                <h3>{c.t}</h3>
                <p>{c.short}</p>
                <ul>{services.filter(s => s.c === c.c).map(s => <li key={s.t}>{s.t}</li>)}</ul>
                <span className="go">اكتشف الخدمة <Icon n="arrowL" s={18} /></span>
              </A>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
