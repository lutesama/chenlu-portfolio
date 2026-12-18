import Link from "next/link";
import type { ReactNode } from "react";
import { localeHref, type Locale } from './i18n';

export function SiteHeader({ locale = 'en', path = '/' }: { locale?: Locale; path?: string }) {
  const casePage = ['/interviewing-ai-manovich', '/nature', '/knowledge-in-place', '/platforms-fandom-public-knowledge', '/shaonian', '/aesop-cultural-collaborations'].includes(path) || path.startsWith('/nature/');
  return (
    <header className="site-header" data-site-header>
      {path !== '/' && <Link prefetch={false} className="brand" href={localeHref(locale, '/')}>Chen Lu</Link>}
      <nav aria-label={locale === 'zh' ? '主导航' : 'Primary navigation'}>
        <Link prefetch={false} href={localeHref(locale, '/#selected')} aria-current={path === '/' ? 'page' : casePage || undefined}>{locale === 'zh' ? '案例' : 'Cases'}</Link>
        <Link prefetch={false} href={localeHref(locale, '/publications')} aria-current={path === '/publications' ? 'page' : undefined}>{locale === 'zh' ? '文章与出版' : 'Publications'}</Link>
        <Link prefetch={false} href={localeHref(locale, '/photography')} aria-current={path === '/photography' ? 'page' : undefined}>{locale === 'zh' ? '摄影' : 'Photography'}</Link>
        <Link prefetch={false} href={localeHref(locale, '/about')} aria-current={path === '/about' ? 'page' : undefined}>{locale === 'zh' ? '关于' : 'About'}</Link>
        <span data-language-switch>
          {locale === 'en' && <><span aria-current="true">EN</span><span aria-hidden="true">/</span></>}
          <a href={localeHref(locale === 'zh' ? 'en' : 'zh', path)} aria-label={locale === 'zh' ? '切换至此页英文版' : 'Switch this page to Chinese'}>{locale === 'zh' ? '英文' : 'CN'}</a>
          {locale === 'zh' && <><span aria-hidden="true">/</span><span aria-current="true">中文</span></>}
        </span>
      </nav>
    </header>
  );
}

export function PageShell({ children, tone = "paper" }: { children: ReactNode; tone?: string }) {
  return <main className={`page-shell tone-${tone}`}>{children}</main>;
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="eyebrow">{children}</p>;
}

export function MediaPlaceholder({
  label,
  detail,
  className = "",
}: {
  label: string;
  detail?: string;
  className?: string;
}) {
  return (
    <figure className={`media-placeholder ${className}`}>
      <div className="placeholder-cross" aria-hidden="true" />
      <figcaption>
        <span>{label}</span>
        {detail && <small>{detail}</small>}
      </figcaption>
    </figure>
  );
}

export function AuthenticVideo({
  src,
  label,
  detail,
  className = "",
  autoPlay = true,
}: {
  src: string;
  label: string;
  detail: string;
  className?: string;
  autoPlay?: boolean;
}) {
  return (
    <figure className={`authentic-media ${className}`}>
      <video src={src} autoPlay={autoPlay} muted loop={autoPlay} playsInline controls preload="metadata" />
      <figcaption><b>{label}</b><span>{detail}</span></figcaption>
    </figure>
  );
}

export function Note({
  type,
  children,
}: {
  type: "SOURCE" | "EVIDENCE" | "ATTRIBUTION" | "STATUS";
  children: ReactNode;
}) {
  return (
    <aside className={`note note-${type.toLowerCase()}`}>
      <b>{type}</b>
      <div>{children}</div>
    </aside>
  );
}

export function ProjectFooter({ nextHref, nextLabel }: { nextHref: string; nextLabel: string }) {
  return (
    <footer className="project-footer">
      <p>End of first-pass wireframe</p>
      <Link prefetch={false} href={nextHref}>Next · {nextLabel} →</Link>
    </footer>
  );
}

export function Flow({ items, label }: { items: string[]; label?: string }) {
  return (
    <div className="flow" aria-label={label}>
      {items.map((item, index) => (
        <div className="flow-step" key={item}>
          <span>{String(index + 1).padStart(2, "0")}</span>
          <strong>{item}</strong>
        </div>
      ))}
    </div>
  );
}

export function RouteMap() {
  const stops = ["Kunming", "Wuding", "Yuanmou", "Dayao", "Dali / Jizu", "Heqing", "Lijiang"];
  return (
    <div className="route-map" aria-label="Documented research route from Kunming to Lijiang">
      <div className="route-water">JINSHA RIVER SYSTEM</div>
      <ol>
        {stops.map((stop, index) => (
          <li key={stop}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <strong>{stop}</strong>
          </li>
        ))}
      </ol>
      <p>PORTFOLIO VISUALIZATION · redrawn from the documented route</p>
    </div>
  );
}
