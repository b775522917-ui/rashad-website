import Link from 'next/link';
import type { ReactNode, MouseEventHandler } from 'react';

/* In the preview build (static files behind an unknown base URL) every page carries <base href> pointing at the
   site root, so links are written relative to the root and point at index.html files. */
const PREVIEW = process.env.NEXT_PUBLIC_PREVIEW === '1';
export const to = (href: string) => {
  if (!PREVIEW || !href.startsWith('/')) return href;
  const [path, hash] = href.split('#');
  const p = path.replace(/^\//, '');
  const file = p === '' ? 'index.html' : (p.endsWith('/') ? p : p + '/') + 'index.html';
  return file + (hash ? '#' + hash : '');
};
export default function A({ href, children, className, onClick, ...rest }: { href: string; children: ReactNode; className?: string; onClick?: MouseEventHandler<HTMLAnchorElement>; 'aria-current'?: 'page' }) {
  if (PREVIEW || !href.startsWith('/')) return <a href={to(href)} className={className} onClick={onClick} {...rest}>{children}</a>;
  return <Link href={href} className={className} onClick={onClick} {...rest}>{children}</Link>;
}
