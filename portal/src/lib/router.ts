import { useEffect, useState } from 'react';
// Hash router: #/customers/5?tab=x
export function parseHash() {
  const h = window.location.hash.replace(/^#/, '') || '/';
  const [path, query = ''] = h.split('?');
  return { path, query: Object.fromEntries(new URLSearchParams(query)) as Record<string, string> };
}
export function useRoute() {
  const [r, setR] = useState(parseHash());
  useEffect(() => {
    const on = () => { setR(parseHash()); window.scrollTo(0, 0); };
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return r;
}
export const go = (to: string) => { window.location.hash = to; };
export const back = (fallback = '/') => { if (window.history.length > 1) window.history.back(); else go(fallback); };
