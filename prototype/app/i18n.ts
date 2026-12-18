export type Locale = 'en' | 'zh';

export function translator(locale: Locale, copy: Record<string, string>) {
  return (text: string) => locale === 'zh' ? (copy[text] ?? text) : text;
}

export function localeHref(locale: Locale, path: string) {
  return locale === 'zh' ? `/zh${path === '/' ? '' : path.startsWith('/#') ? path.slice(1) : path}` : path;
}
