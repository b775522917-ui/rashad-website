'use client';
import { useEffect, useRef, useState } from 'react';
import { useInView, animate } from 'framer-motion';
export default function Counter({ to, pre = '' }: { to: number; pre?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [v, setV] = useState(to);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 1.6, ease: 'easeOut', onUpdate: x => setV(Math.round(x)) });
    return () => c.stop();
  }, [inView, to]);
  return <span ref={ref}>{pre}{v}</span>;
}
