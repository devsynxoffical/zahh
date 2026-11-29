import { useMemo, useState } from 'react';
import { apiUrl, del, get, post, put, upload } from '../lib/api';
import { dmy, rs, today } from '../lib/format';
import { Icon } from '../components/Icon';
import { DonutChart } from '../components/Charts';
import { ExportBar } from '../components/Export';
import { ask, Col, DataTable, DateRange, ErrorBox, Field, Modal, MoneyInput, presetRange, Range, Seg, Spinner, toast, toastErr, useApp, useLoad } from '../components/ui';

export function Expenses({ q }: { q: Record<string, string> }) {
  const { lookups } = useApp();
  const [range, setRange] = useState<Range>(presetRange('month'));
  const [cat, setCat] = useState('');
  const [search, setSearch] = useState('');
  const [view, setView] = useState<'list' | 'category' | 'daily'>('list');
  const [edit, setEdit] = useState<any | null>(q.new ? {} : null);
  const { data, error, loading, reload } = useLoad(() => get<any[]>('expenses', { from: range.from, to: range.to, category_id: cat }), [range.from, range.to, cat]);
  const rows = useMemo(() => (data || []).filter((e) => !search || [e.title, e.paid_to, e.vendor_name, e.description].join(' ').toLowerCase().includes(search.toLowerCase())), [data, search]);
  const total = rows.reduce((s, r) => s + +r.amount, 0);
  const byCat = useMemo(() => {
    const m: Record<string, { name: string; amount: number; n: number }> = {};
    rows.forEach((r) => { m[r.category_name] = m[r.category_name] || { name: r.category_name, amount: 0, n: 0 }; m[r.category_name].amount += +r.amount; m[r.category_name].n++; });
    return Object.values(m).sort((a, b) => b.amount - a.amount).map((x) => ({ ...x, pct: total ? (x.amount / total) * 100 : 0 }));
  }, [rows, total]);
  const byDay = useMemo(() => {
    const m: Record<string, { date: string; amount: number; n: number }> = {};
    rows.forEach((r) => { m[r.expense_date] = m[r.expense_date] || { date: r.expense_date, amount: 0, n: 0 }; m[r.expense_date].amount += +r.amount; m[r.expense_date].n++; });
    return Object.values(m).sort((a, b) => b.date.localeCompare(a.date));
  }, [rows]);
  const remove = async (e: any) => {
    const reason = await ask({ title: `Delete "${e.title}"?`, message: 'The expense is removed from totals but kept in the audit history.', input: 'Reason', confirm: 'Delete', danger: true });
    if (!reason) return;
    try { await del(`expenses/${e.id}`, { reason }); toast('Expense deleted.'); reload(); } catch (er) { toastErr(er); }
  };
  const cols: Col<any>[] = [
    { key: 'expense_date', label: 'Date', type: 'date' },
    { key: 'title', label: 'Expense', render: (e) => <div><b>{e.title}</b><div className="small muted">{e.category_name}</div></div>, text: (e) => e.title },
    { key: 'paid_to', label: 'Paid to', render: (e) => e.vendor_name || e.staff_name || e.paid_to || '—', hideSm: true },
    { key: 'method', label: 'Method', hideSm: true },
    { key: 'attachment', label: 'Bill', render: (e) => e.attachment ? <a href={apiUrl(`expenses/${e.id}/attachment`)} target="_blank" rel="noopener" onClick={(ev) => ev.stopPropagation()}><Icon name="link" size={15} /></a> : '', hideSm: true },
    { key: 'amount', label: 'Amount', type: 'money', total: true },
    { key: 'act', label: '', render: (e) => <div className="btns" onClick={(ev) => ev.stopPropagation()}><button className="iconbtn" onClick={() => setEdit(e)} aria-label="Edit"><Icon name="edit" size={15} /></button><button className="iconbtn" onClick={() => remove(e)} aria-label="Delete"><Icon name="trash" size={15} /></button></div> },
  ];
  return (
    <div className="stack">
      <div className="card">
        <div className="toolbar">
          <DateRange value={range} onChange={setRange} presets={['today', 'yesterday', '7d', 'month', 'lastmonth', 'year', 'all']} />
          <select className="input" style={{ width: 'auto' }} value={cat} onChange={(e) => setCat(e.target.value)}><option value="">All categories</option>{lookups.categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select>
          <input className="input grow" placeholder="Search expenses…" value={search} onChange={(e) => setSearch(e.target.value)} />
          <button className="btn green" onClick={() => setEdit({})}><Icon name="plus" /> Add Expense</button>
        </div>
        <div className="card-head">
          <div className="btns"><Seg value={view} onChange={setView} options={[['list', 'All expenses'], ['daily', 'Daily report'], ['category', 'By category']]} /><b className="num">Total: {rs(total)}</b></div>
          {view === 'list' && <ExportBar title="Expenses" subtitle={`${dmy(range.from)} to ${dmy(range.to)}`} filename={`expenses-${range.from}-${range.to}`} rows={rows} totals={{ amount: total }}
            cols={[{ key: 'expense_date', label: 'Date', type: 'date' }, { key: 'title', label: 'Expense' }, { key: 'category_name', label: 'Category' }, { key: 'paid_to', label: 'Paid To', text: (e: any) => e.vendor_name || e.staff_name || e.paid_to || '' }, { key: 'method', label: 'Method' }, { key: 'description', label: 'Description' }, { key: 'amount', label: 'Amount', type: 'money' }]} />}
          {view === 'daily' && <ExportBar title="Daily Expenses" subtitle={`${dmy(range.from)} to ${dmy(range.to)}`} filename={`daily-expenses-${range.from}`} rows={byDay} totals={{ amount: total, n: rows.length }} cols={[{ key: 'date', label: 'Date', type: 'date' }, { key: 'n', label: 'Entries', type: 'int' }, { key: 'amount', label: 'Amount', type: 'money' }]} />}
          {view === 'category' && <ExportBar title="Expenses by Category" subtitle={`${dmy(range.from)} to ${dmy(range.to)}`} filename={`expense-categories-${range.from}`} rows={byCat} totals={{ amount: total, n: rows.length }} cols={[{ key: 'name', label: 'Category' }, { key: 'n', label: 'Entries', type: 'int' }, { key: 'amount', label: 'Amount', type: 'money' }, { key: 'pct', label: 'Share', type: 'pct' }]} />}
        </div>
        {error ? <ErrorBox error={error} retry={reload} /> : loading ? <Spinner /> : view === 'list' ? <DataTable cols={cols} rows={rows} foot onRow={(e) => setEdit(e)} empty="No expenses in this period." />
          : view === 'daily' ? <DataTable rows={byDay} foot cols={[{ key: 'date', label: 'Date', type: 'date' }, { key: 'n', label: 'Entries', type: 'int', total: true }, { key: 'amount', label: 'Amount', type: 'money', total: true }]} />
          : <div className="grid g2"><div className="chart-box">{byCat.length ? <DonutChart labels={byCat.map((c) => c.name)} data={byCat.map((c) => c.amount)} /> : null}</div>
            <DataTable rows={byCat} foot cols={[{ key: 'name', label: 'Category' }, { key: 'n', label: 'Entries', type: 'int', total: true }, { key: 'amount', label: 'Amount', type: 'money', total: true }, { key: 'pct', label: 'Share', type: 'pct' }]} /></div>}
      </div>
      {edit && <ExpenseModal e={edit} onClose={() => setEdit(null)} onSaved={() => { setEdit(null); reload(); }} />}
    </div>
  );
}

function ExpenseModal({ e, onClose, onSaved }: { e: any; onClose: () => void; onSaved: () => void }) {
  const { lookups } = useApp();
  const [f, setF] = useState({ title: e.title || '', category_id: e.category_id ? String(e.category_id) : '', amount: e.amount ? String(+e.amount) : '', expense_date: e.expense_date || today(), method: e.method || 'Cash',
    vendor_id: e.vendor_id ? String(e.vendor_id) : '', staff_id: e.staff_id ? String(e.staff_id) : '', paid_to: e.paid_to || '', description: e.description || '', notes: e.notes || '' });
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const set = (k: keyof typeof f, v: string) => setF((x) => ({ ...x, [k]: v }));
  const catName = lookups.categories.find((c) => String(c.id) === f.category_id)?.name || '';
  const save = async () => {
    setBusy(true); setErr('');
    try {
      const r = e.id ? await put(`expenses/${e.id}`, f) : await post('expenses', f);
      const id = e.id || r.id;
      if (file) await upload(`expenses/${id}/attachment`, file);
      toast(e.id ? 'Expense updated.' : 'Expense added.');
      onSaved();
    } catch (er: any) { setErr(er.message); } finally { setBusy(false); }
  };
  return (
    <Modal title={e.id ? 'Edit expense' : 'Add expense'} onClose={onClose} footer={<><button className="btn ghost" onClick={onClose}>Cancel</button><button className="btn green" disabled={busy} onClick={save}>{busy ? 'Saving…' : 'Save expense'}</button></>}>
      <div className="form">
        {err && <div className="alert err">{err}</div>}
        <div className="row2">
          <Field label="Expense title" required><input className="input" value={f.title} onChange={(ev) => set('title', ev.target.value)} autoFocus placeholder="e.g. Diesel for van" /></Field>
          <Field label="Category" required><select className="input" value={f.category_id} onChange={(ev) => set('category_id', ev.target.value)}><option value="">— Select —</option>{lookups.categories.filter((c) => c.active || String(c.id) === f.category_id).map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></Field>
        </div>
        <div className="row3">
          <Field label="Amount" required><MoneyInput value={f.amount} onChange={(v) => set('amount', v)} /></Field>
          <Field label="Date" required><input type="date" className="input" value={f.expense_date} onChange={(ev) => set('expense_date', ev.target.value)} /></Field>
          <Field label="Payment method"><select className="input" value={f.method} onChange={(ev) => set('method', ev.target.value)}>{lookups.pay_methods.map((m) => <option key={m}>{m}</option>)}</select></Field>
        </div>
        <div className="row3">
          <Field label="Vendor"><select className="input" value={f.vendor_id} onChange={(ev) => set('vendor_id', ev.target.value)}><option value="">—</option>{lookups.vendors.map((v) => <option key={v.id} value={v.id}>{v.name}</option>)}</select></Field>
          <Field label={catName === 'Staff salaries' ? 'Staff member' : 'Staff (optional)'}><select className="input" value={f.staff_id} onChange={(ev) => set('staff_id', ev.target.value)}><option value="">—</option>{lookups.staff.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</select></Field>
          <Field label="Paid to (other)"><input className="input" value={f.paid_to} onChange={(ev) => set('paid_to', ev.target.value)} /></Field>
        </div>
        <Field label="Description"><textarea className="input" value={f.description} onChange={(ev) => set('description', ev.target.value)} /></Field>
        <div className="row2">
          <Field label="Receipt / bill" help="JPG, PNG or PDF up to 5 MB">{e.attachment && !file && <div className="small" style={{ marginBottom: 6 }}><a href={apiUrl(`expenses/${e.id}/attachment`)} target="_blank" rel="noopener">View current file</a></div>}<input type="file" className="input" accept="image/*,application/pdf" onChange={(ev) => setFile(ev.target.files?.[0] || null)} /></Field>
          <Field label="Notes"><input className="input" value={f.notes} onChange={(ev) => set('notes', ev.target.value)} /></Field>
        </div>
      </div>
    </Modal>
  );
}
