// Thin client for the PHP API (api/index.php?r=...). All data lives in MySQL.
let csrf = '';
let onUnauthorized: () => void = () => {};
export const setCsrf = (t: string) => { csrf = t; };
export const setUnauthorizedHandler = (fn: () => void) => { onUnauthorized = fn; };

export class ApiError extends Error {
  status: number;
  data: any;
  constructor(msg: string, status: number, data: any) { super(msg); this.status = status; this.data = data; }
}

export type Params = Record<string, string | number | boolean | null | undefined>;
export function qs(p?: Params): string {
  if (!p) return '';
  const parts = Object.entries(p).filter(([, v]) => v !== undefined && v !== null && v !== '').map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(String(v))}`);
  return parts.length ? '&' + parts.join('&') : '';
}
export const apiUrl = (route: string, p?: Params) => `api/index.php?r=${route}${qs(p)}`;

async function handle(res: Response) {
  let json: any;
  try { json = await res.json(); } catch { json = { ok: false, error: `Server error (${res.status}). Please try again.` }; }
  if (!res.ok || !json.ok) {
    if (res.status === 401) onUnauthorized();
    throw new ApiError(json.error || 'Something went wrong.', res.status, json);
  }
  return json.data;
}

export async function api<T = any>(method: string, route: string, body?: unknown, p?: Params): Promise<T> {
  const res = await fetch(apiUrl(route, p), {
    method,
    credentials: 'same-origin',
    headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': csrf },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  return handle(res);
}
export const get = <T = any>(route: string, p?: Params) => api<T>('GET', route, undefined, p);
export const post = <T = any>(route: string, body?: unknown) => api<T>('POST', route, body ?? {});
export const put = <T = any>(route: string, body?: unknown) => api<T>('PUT', route, body ?? {});
export const del = <T = any>(route: string, p?: Params) => api<T>('DELETE', route, undefined, p);

export async function upload<T = any>(route: string, file: File): Promise<T> {
  const fd = new FormData();
  fd.append('file', file);
  const res = await fetch(apiUrl(route), { method: 'POST', credentials: 'same-origin', headers: { 'X-CSRF-Token': csrf }, body: fd });
  return handle(res);
}
