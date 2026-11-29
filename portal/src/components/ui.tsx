import { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ApiError, get } from '../lib/api';
import { addDays, dmy, monthStart, n0, phone, rs, today, yearStart } from '../lib/format';
import { Icon } from './Icon';

// ---------- app context ----------
export type User = { id: number; name: string; username: string; role: 'admin' | 'manager' | 'employee'; staff_id: number | null };
export type Business = { business_name: string; business_tagline: string; business_phone: string; business_whatsapp: string; business_email: string; business_address: string; logo: string; invoice_footer: string; bottle_alert_days: number; enforce_stock: boolean; email_enabled: boolean };
export type Lookups = {
  areas: { id: number; name: string; active: number }[];
  bottle_types: { id: number; name: string; size_label: string; pack_size: number; default_price: string; bottle_price: string; returnable: number; active: number }[];
  has_returnable: boolean;
  categories: { id: number; name: string; is_direct_cost: number; active: number }[];
  staff: { id: number; name: string; job_role: string; phone: string; status: string }[];
  vendors: { id: number; name: string; phone: string; status: string }[];
  pay_methods: string[];
  customer_types: string[];
};
export type Ctx = { user: User; business: Business; lookups: Lookups; reloadLookups: () => Promise<void>; reloadMe: () => Promise<void>; can: (r: 'manager' | 'admin') => boolean; logout: () => void };
export const AppCtx = createContext<Ctx>(null as unknown as Ctx);
export const useApp = () => useContext(AppCtx);
const RANK = { employee: 1, manager: 2, admin: 3 };
export const canRole = (u: User, r: 'manager' | 'admin') => RANK[u.role] >= RANK[r];

// ---------- data loading ----------
export function useLoad<T = any>(fn: () => Promise<T>, deps: unknown[]) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const seq = useRef(0);
  const run = useCallback(async () => {
    const my = ++seq.current;
    setLoading(true); setError('');
    try { const d = await fn(); if (my === seq.current) setData(d); }
    catch (e: any) { if (my === seq.current) setError(e.message || 'Failed to load.'); }
    finally { if (my === seq.current) setLoading(false); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  useEffect(() => { run(); }, [run]);
  return { data, error, loading, reload: run, setData };
}

// ---------- toast ----------
type T = { id: number; msg: string; kind: string };
let pushToast: (msg: string, kind?: string) => void = () => {};
export const toast = (msg: string, kind: 'ok' | 'err' | 'info' = 'ok') => pushToast(msg, kind);
export const toastErr = (e: unknown) => toast(e instanceof Error ? e.message : String(e), 'err');
export function ToastHost() {
  const [list, setList] = useState<T[]>([]);
  useEffect(() => {
    pushToast = (msg, kind = 'ok') => {
      const id = Date.now() + Math.random();
      setList((l) => [...l, { id, msg, kind }]);
      setTimeout(() => setList((l) => l.filter((t) => t.id !== id)), kind === 'err' ? 6000 : 3500);
    };
  }, []);
  return <div className="toasts">{list.map((t) => <div key={t.id} className={'toast ' + t.kind}>{t.msg}</div>)}</div>;
}

// ---------- modal ----------
export function Modal({ title, onClose, children, footer, wide }: { title: ReactNode; onClose: () => void; children: ReactNode; footer?: ReactNode; wide?: boolean }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', k);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = ''; };
  }, [onClose]);
  return (
    <div className="overlay" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className={'modal' + (wide ? ' wide' : '')} role="dialog" aria-modal="true">
        <div className="modal-head"><h3>{title}</h3><button className="iconbtn" onClick={onClose} aria-label="Close"><Icon name="x" size={18} /></button></div>
        <div className="modal-body">{children}</div>
        {footer && <div className="modal-foot">{footer}</div>}
      </div>
    </div>
  );
}

/** Imperative dialog: confirm, or ask for a text (e.g. a cancel reason). Resolves null on cancel. */
export function ask(opts: { title: string; message?: ReactNode; input?: string; initial?: string; placeholder?: string; confirm?: string; danger?: boolean; required?: boolean }): Promise<string | null> {
  return new Promise((resolve) => {
    const host = document.createElement('div');
    document.body.appendChild(host);
    const root = createRoot(host);
    const done = (v: string | null) => { root.unmount(); host.remove(); resolve(v); };
    function D() {
      const [val, setVal] = useState(opts.initial || '');
      const need = opts.input && opts.required !== false;
      return (
        <Modal title={opts.title} onClose={() => done(null)} footer={<>
          <button className="btn ghost" onClick={() => done(null)}>Cancel</button>
          <button className={'btn ' + (opts.danger ? 'red' : '')} disabled={!!need && !val.trim()} onClick={() => done(opts.input ? val.trim() : 'yes')}>{opts.confirm || 'Confirm'}</button>
        </>}>
          {opts.message && <div style={{ marginBottom: opts.input ? 12 : 0, lineHeight: 1.5 }}>{opts.message}</div>}
          {opts.input && <Field label={opts.input} required={need || false}><input className="input" autoFocus value={val} placeholder={opts.placeholder} onChange={(e) => setVal(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter' && (!need || val.trim())) done(val.trim()); }} /></Field>}
        </Modal>
      );
    }
    root.render(<D />);
  });
}

/** Run a save call; if the server reports a possible duplicate (409), ask and retry with force. */
export async function withDuplicateCheck<R>(fn: (force: boolean) => Promise<R>): Promise<R | null> {
  try { return await fn(false); }
  catch (e) {
    if (e instanceof ApiError && e.status === 409 && e.data?.code === 'duplicate') {
      const ok = await ask({ title: 'Possible duplicate', message: e.message, confirm: 'Yes, save it' });
      if (!ok) return null;
      return fn(true);
    }
    throw e;
  }
}

// ---------- small pieces ----------
export function Field({ label, required, help, children, className }: { label: ReactNode; required?: boolean; help?: ReactNode; children: ReactNode; className?: string }) {
  return <div className={'field ' + (className || '')}><label>{label}{required && <span className="req"> *</span>}</label>{children}{help && <div className="help">{help}</div>}</div>;
}
export function MoneyInput({ value, onChange, ...rest }: { value: string | number; onChange: (v: string) => void } & Omit<React.InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange'>) {
  return <div className="input-group"><span className="pre">Rs.</span><input className="input num" inputMode="decimal" value={value} onChange={(e) => onChange(e.target.value.replace(/[^\d.]/g, ''))} {...rest} /></div>;
}
export const Badge = ({ s, children }: { s: string; children?: ReactNode }) => <span className={'badge ' + s}>{children ?? s}</span>;
export const Spinner = () => <div className="spin" />;
export function Empty({ icon = 'box', text, action }: { icon?: string; text: string; action?: ReactNode }) {
  return <div className="empty"><Icon name={icon} /><div>{text}</div>{action && <div style={{ marginTop: 12 }}>{action}</div>}</div>;
}
export function ErrorBox({ error, retry }: { error: string; retry?: () => void }) {
  return <div className="alert err"><Icon name="alert" size={18} /><div style={{ flex: 1 }}>{error}</div>{retry && <button className="btn sm ghost" onClick={retry}>Retry</button>}</div>;
}
export function Stat({ icon, label, value, hint, tone = '', href }: { icon: string; label: string; value: ReactNode; hint?: ReactNode; tone?: string; href?: string }) {
  const inner = <><div className="ic"><Icon name={icon} /></div><div><div className="lbl">{label}</div><div className="val num">{value}</div>{hint && <div className="hint">{hint}</div>}</div></>;
  return href ? <a className={'stat ' + tone} href={href}>{inner}</a> : <div className={'stat ' + tone}>{inner}</div>;
}
export function Seg<V extends string>({ value, options, onChange }: { value: V; options: [V, string][]; onChange: (v: V) => void }) {
  return <div className="seg">{options.map(([v, l]) => <button type="button" key={v} className={v === value ? 'on' : ''} onClick={() => onChange(v)}>{l}</button>)}</div>;
}
export function Tabs<V extends string>({ value, options, onChange }: { value: V; options: [V, string][]; onChange: (v: V) => void }) {
  return <div className="tabs">{options.map(([v, l]) => <button type="button" key={v} className={v === value ? 'on' : ''} onClick={() => onChange(v)}>{l}</button>)}</div>;
}

// ---------- date range ----------
export type Range = { from: string; to: string; preset: string };
export function presetRange(p: string): Range {
  const t = today();
  switch (p) {
    case 'today': return { from: t, to: t, preset: p };
    case 'yesterday': return { from: addDays(t, -1), to: addDays(t, -1), preset: p };
    case '7d': return { from: addDays(t, -6), to: t, preset: p };
    case 'month': return { from: monthStart(t), to: t, preset: p };
    case 'lastmonth': { const end = addDays(monthStart(t), -1); return { from: monthStart(end), to: end, preset: p }; }
    case 'year': return { from: yearStart(t), to: t, preset: p };
    case 'all': return { from: '2000-01-01', to: t, preset: p };
    default: return { from: monthStart(t), to: t, preset: 'month' };
  }
}
export function DateRange({ value, onChange, presets = ['today', '7d', 'month', 'lastmonth', 'year', 'all'] }: { value: Range; onChange: (r: Range) => void; presets?: string[] }) {
  const L: Record<string, string> = { today: 'Today', yesterday: 'Yesterday', '7d': '7 days', month: 'This month', lastmonth: 'Last month', year: 'This year', all: 'All time' };
  return (
    <div className="btns">
      <select className="input" style={{ width: 'auto' }} value={value.preset} onChange={(e) => onChange(e.target.value === 'custom' ? { ...value, preset: 'custom' } : presetRange(e.target.value))} aria-label="Date range">
        {presets.map((p) => <option key={p} value={p}>{L[p]}</option>)}
        <option value="custom">Custom dates</option>
      </select>
      {value.preset === 'custom' && <>
        <input type="date" className="input" style={{ width: 'auto' }} value={value.from} max={value.to} onChange={(e) => onChange({ ...value, from: e.target.value })} aria-label="From" />
        <span className="muted">to</span>
        <input type="date" className="input" style={{ width: 'auto' }} value={value.to} min={value.from} onChange={(e) => onChange({ ...value, to: e.target.value })} aria-label="To" />
      </>}
      {value.preset !== 'custom' && value.preset !== 'all' && <span className="muted small">{dmy(value.from)}{value.from !== value.to ? ' – ' + dmy(value.to) : ''}</span>}
    </div>
  );
}

// ---------- customer picker ----------
export type CustomerLite = { id: number; code: string; name: string; mobile: string; whatsapp?: string; address: string; area_name: string; bottle_type_id: number | null; bottle_price: string; balance: string; bottles_held: string; status: string };
let customerCache: { at: number; list: CustomerLite[] } | null = null;
export const invalidateCustomers = () => { customerCache = null; };
export async function loadCustomers(force = false): Promise<CustomerLite[]> {
  if (!force && customerCache && Date.now() - customerCache.at < 30000) return customerCache.list;
  const list = await get<CustomerLite[]>('customers');
  customerCache = { at: Date.now(), list };
  return list;
}
export function CustomerPicker({ value, onChange, includeInactive, autoFocus }: { value: CustomerLite | null; onChange: (c: CustomerLite | null) => void; includeInactive?: boolean; autoFocus?: boolean }) {
  const [list, setList] = useState<CustomerLite[]>([]);
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(false);
  const [hl, setHl] = useState(0);
  useEffect(() => { loadCustomers().then(setList).catch(toastErr); }, []);
  const matches = useMemo(() => {
    const t = q.trim().toLowerCase();
    const digits = t.replace(/\D/g, '').replace(/^0+/, '');
    return list.filter((c) => (includeInactive || c.status === 'active') && (!t || c.name.toLowerCase().includes(t) || c.code.toLowerCase().includes(t) || (digits.length >= 3 && ((c.mobile || '').includes(digits) || (c.whatsapp || '').includes(digits))))).slice(0, 30);
  }, [list, q, includeInactive]);
  if (value) {
    return (
      <div className="sel-card">
        <div className="dot">{value.name.slice(0, 1).toUpperCase()}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div className="b">{value.name} <span className="faint small">{value.code}</span></div>
          <div className="small muted">{phone(value.mobile)}{value.address ? ' · ' + value.address : ''}{value.area_name ? ' · ' + value.area_name : ''}</div>
          <div className="small" style={{ marginTop: 3 }}>Balance: <b className={Number(value.balance) > 0 ? 'red-t' : 'green-t'}>{rs(value.balance)}</b>{+value.bottles_held > 0 && <> · Bottles with customer: <b>{n0(value.bottles_held)}</b></>}</div>
        </div>
        <button type="button" className="btn sm ghost" onClick={() => onChange(null)}>Change</button>
      </div>
    );
  }
  return (
    <div className="picker">
      <input className="input" autoFocus={autoFocus} placeholder="Search customer by name, code or phone…" value={q}
        onChange={(e) => { setQ(e.target.value); setOpen(true); setHl(0); }} onFocus={() => setOpen(true)} onBlur={() => setTimeout(() => setOpen(false), 150)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown') { setHl((h) => Math.min(h + 1, matches.length - 1)); e.preventDefault(); }
          if (e.key === 'ArrowUp') { setHl((h) => Math.max(h - 1, 0)); e.preventDefault(); }
          if (e.key === 'Enter' && matches[hl]) { onChange(matches[hl]); setQ(''); e.preventDefault(); }
        }} />
      {open && (
        <div className="menu">
          {matches.length === 0 && <div className="opt muted">No customers found. <a href="#/customers/new">Add a new customer</a></div>}
          {matches.map((c, i) => (
            <div key={c.id} className={'opt' + (i === hl ? ' hl' : '')} onMouseDown={() => { onChange(c); setQ(''); }}>
              <b>{c.name}</b> <span className="faint small">{c.code}</span>
              <small>{phone(c.mobile)}{c.area_name ? ' · ' + c.area_name : ''} · Balance {rs(c.balance)}</small>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ---------- data table ----------
export type Col<R> = { key: string; label: string; type?: 'money' | 'int' | 'date' | 'text' | 'phone' | 'pct'; render?: (r: R) => ReactNode; className?: string; hideSm?: boolean; total?: boolean; text?: (r: R) => string | number };
export function cellText<R>(c: Col<R>, r: any): string | number {
  if (c.text) return c.text(r);
  const v = r[c.key];
  if (v === null || v === undefined) return '';
  if (c.type === 'money' || c.type === 'int' || c.type === 'pct') return Number(v);
  if (c.type === 'date') return dmy(v);
  if (c.type === 'phone') return phone(v);
  return String(v);
}
export function fmtCell(type: string | undefined, v: any): ReactNode {
  if (v === null || v === undefined || v === '') return type === 'money' ? rs(0) : '';
  switch (type) {
    case 'money': return rs(v);
    case 'int': return n0(v);
    case 'pct': return Number(v).toFixed(1) + '%';
    case 'date': return /^\d{4}-\d{2}-\d{2}/.test(String(v)) ? dmy(String(v)) : String(v);
    case 'phone': return phone(v);
    default: return String(v);
  }
}
export function DataTable<R extends Record<string, any>>({ cols, rows, onRow, empty = 'No records found.', foot, rowClass }: { cols: Col<R>[]; rows: R[]; onRow?: (r: R) => void; empty?: string; foot?: boolean; rowClass?: (r: R) => string }) {
  if (!rows.length) return <Empty text={empty} />;
  const right = (c: Col<R>) => c.type === 'money' || c.type === 'int' || c.type === 'pct';
  return (
    <div className="table-wrap">
      <table className="t stack-sm">
        <thead><tr>{cols.map((c) => <th key={c.key} className={(right(c) ? 'r ' : '') + (c.hideSm ? 'hide-sm' : '')}>{c.label}</th>)}</tr></thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={r.id ?? i} className={(onRow ? 'click ' : '') + (rowClass ? rowClass(r) : '')} onClick={onRow ? () => onRow(r) : undefined}>
              {cols.map((c) => <td key={c.key} data-label={c.label} className={(right(c) ? 'r num ' : '') + (c.type === 'date' ? 'nowrap ' : '') + (c.hideSm ? 'hide-sm ' : '') + (c.className || '')}>{c.render ? c.render(r) : fmtCell(c.type, r[c.key])}</td>)}
            </tr>
          ))}
        </tbody>
        {foot && (
          <tfoot><tr>{cols.map((c, i) => <td key={c.key} data-label={i === 0 ? '' : c.label} className={(right(c) ? 'r num ' : '') + (c.hideSm ? 'hide-sm ' : '') + (i > 0 && !c.total ? 'empty-sm' : '')}>
            {i === 0 ? `Total (${rows.length})` : c.total ? fmtCell(c.type, rows.reduce((s, r) => s + Number(r[c.key] || 0), 0)) : ''}
          </td>)}</tr></tfoot>
        )}
      </table>
    </div>
  );
}
