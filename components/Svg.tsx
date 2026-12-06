export default function Svg({ html, vb = '0 0 800 500', label, className }: { html: string; vb?: string; label?: string; className?: string }) {
  return <svg className={className} viewBox={vb} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true} dangerouslySetInnerHTML={{ __html: html }} />;
}
