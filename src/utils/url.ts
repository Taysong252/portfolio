export const BASE = import.meta.env.BASE_URL;

export function withBase(path: string): string {
  return `${BASE}${path.replace(/^\/+/, '')}`;
}

export function localizedPath(lang: 'es' | 'en', path = ''): string {
  const clean = path.replace(/^\/+/, '');
  if (lang === 'es') return withBase(clean);
  return withBase(clean ? `en/${clean}` : 'en/');
}
