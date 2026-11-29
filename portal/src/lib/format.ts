// Pakistan formatting: Rs., DD-MM-YYYY, Asia/Karachi, +92 phones.
export const TZ = 'Asia/Karachi';

export function rs(v: number | string | null | undefined, opts: { sign?: boolean } = {}): string {
  const n = Number(v || 0);
  const abs = Math.abs(n);
  const s = abs.toLocaleString('en-US', { minimumFractionDigits: abs % 1 ? 2 : 0, maximumFractionDigits: 2 });
  return (n < 0 ? '-' : opts.sign && n > 0 ? '+' : '') + 'Rs. ' + s;
}
export const n0 = (v: number | string | null | undefined) => Number(v || 0).toLocaleString('en-US', { maximumFractionDigits: 1 });

/** Today in Pakistan as YYYY-MM-DD. */
export function today(): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
}
export function addDays(iso: string, days: number): string {
  const d = new Date(iso + 'T12:00:00Z');
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}
export const monthStart = (iso = today()) => iso.slice(0, 8) + '01';
export const yearStart = (iso = today()) => iso.slice(0, 5) + '01-01';

/** YYYY-MM-DD → DD-MM-YYYY */
export function dmy(iso?: string | null): string {
  if (!iso) return '';
  const [d, t] = String(iso).split(' ');
  const [y, m, dd] = d.split('-');
  if (!dd) return iso;
  return `${dd}-${m}-${y}` + (t ? ' ' + t.slice(0, 5) : '');
}
export function monthLabel(ym: string): string {
  const [y, m] = ym.split('-');
  return ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][Number(m) - 1] + ' ' + y.slice(2);
}
export function periodLabel(p: string): string {
  if (/^\d{4}-\d{2}-\d{2}$/.test(p)) return dmy(p);
  if (/^\d{4}-\d{2}$/.test(p)) return monthLabel(p);
  return p;
}

/** +923001234567 → 0300 1234567 */
export function phone(p?: string | null): string {
  if (!p) return '';
  const d = p.replace(/^\+92/, '0');
  return d.length === 11 ? d.slice(0, 4) + ' ' + d.slice(4) : d;
}
/** Any PK number → 92XXXXXXXXXX for wa.me */
export function waNumber(p?: string | null): string {
  if (!p) return '';
  let d = p.replace(/\D/g, '');
  if (d.startsWith('0092')) d = d.slice(4);
  else if (d.startsWith('92')) d = d.slice(2);
  else if (d.startsWith('0')) d = d.slice(1);
  return d ? '92' + d : '';
}
export const initials = (name = '') => name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase() || '?';
export const toNum = (v: unknown) => { const n = parseFloat(String(v ?? '')); return isFinite(n) ? n : 0; };
export const round2 = (v: number) => Math.round((v + Number.EPSILON) * 100) / 100;
export const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** 64 bottles, pack 6 → "10 pets + 4 bottles" (pack 1 → "64 bottles") */
export function fmtPack(bottles: number | string, pack: number | string): string {
  const b = Math.round(Number(bottles || 0)), p = Math.max(1, Number(pack || 1));
  const plural = (n: number, w: string) => `${n.toLocaleString('en-US')} ${w}${n === 1 ? '' : 's'}`;
  if (p <= 1) return plural(b, 'bottle');
  const sign = b < 0 ? '-' : '', a = Math.abs(b), pets = Math.floor(a / p), rest = a % p;
  const parts = [];
  if (pets || !rest) parts.push(plural(pets, 'pet'));
  if (rest) parts.push(plural(rest, 'bottle'));
  return sign + parts.join(' + ');
}
export const unitWord = (u: string, n: number | string) => (u === 'pet' ? (Number(n) === 1 ? 'pet' : 'pets') : u === 'bottle' ? (Number(n) === 1 ? 'bottle' : 'bottles') : '');
