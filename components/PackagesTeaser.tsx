'use client';
import { motion } from 'framer-motion';
import A from './A';
import Icon from './Icon';
import SectionHead from './SectionHead';
import { packages } from '@/lib/data';

export default function PackagesTeaser() {
  return (
    <section className="band">
      <div className="wrap">
        <SectionHead k="الباقات" t="أسعار واضحة تبدأ من 300 ريال" d="تسع باقات في ثلاثة تخصصات، بلا رسوم مخفية." side={<A className="btn olive" href="/packages/">قارن كل الباقات</A>} />
        <div className="pkt">
          {packages.map((g, i) => {
            const min = Math.min(...g.plans.map(p => p.p));
            const hot = g.plans.find(p => p.hot)!;
            return (
              <motion.div key={g.key} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .1, duration: .7 }}>
                <A className={`pkt-c${i === 1 ? ' mid' : ''}`} href={`/packages/#${g.key}`}>
                  <span className="l">{g.l}</span>
                  <span className="from">يبدأ من</span>
                  <b>{min.toLocaleString('en')}</b>
                  <span className="u">{g.u}</span>
                  <span className="pop">الأكثر طلبًا: {hot.n}</span>
                  <span className="go">عرض الباقات <Icon n="arrowL" s={18} /></span>
                </A>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
