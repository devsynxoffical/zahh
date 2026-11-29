import { useEffect, useState } from 'react';
import { get, post } from '../lib/api';
import { dmy, n0, phone, today } from '../lib/format';
import { openWhatsApp } from '../lib/share';
import { Icon } from '../components/Icon';
import { ExportBar } from '../components/Export';
import { ask, Badge, CustomerLite, CustomerPicker, DataTable, DateRange, ErrorBox, Field, invalidateCustomers, loadCustomers, Modal, presetRange, Range, Spinner, Tabs, toast, toastErr, useApp, useLoad, withDuplicateCheck } from '../components/ui';

const TYPE_LABEL: Record<string, string> = { opening: 'Opening stock', customer_opening: 'Customer opening', purchase: 'Purchased', fill: 'Filled', delivery: 'Delivered', return: 'Returned', damage: 'Damaged', lost: 'Lost', adjust: 'Adjustment' };
const TONE: Record<string, string> = { delivery: 'blue', return: 'green', fill: 'green', purchase: 'blue', damage: 'red', lost: 'red' };

export function Inventory() {
  const { can } = useApp();
  const [range, setRange] = useState<Range>(presetRange('month'));
  const [modal, setModal] = useState('');
  const { data, error, loading, reload } = useLoad(() => get('bottles/inventory', { from: range.from, to: range.to }), [range.from, range.to]);
  if (error) return <ErrorBox error={error} retry={reload} />;
  if (loading || !data) return <Spinner />;
  const t = data.totals;
  return (
    <div className="stack">
      <div className="grid g4 stats">
        <div className={'stat ' + (t.full < 0 ? 'red' : 'green')}><div className="ic"><Icon name="bottle" /></div><div><div className="lbl">Filled &amp; ready</div><div className="val">{n0(t.full)}</div><div className="hint">Full bottles in stock</div></div></div>
        <div className="stat"><div className="ic"><Icon name="box" /></div><div><div className="lbl">Empty in stock</div><div className="val">{n0(t.empty)}</div><div className="hint">Need filling</div></div></div>
        <div className="stat amber"><div className="ic"><Icon name="users" /></div><div><div className="lbl">With customers</div><div className="val">{n0(t.customer)}</div><div className="hint">Not yet returned</div></div></div>
        <div className="stat red"><div className="ic"><Icon name="alert" /></div><div><div className="lbl">Damaged / Lost</div><div className="val">{n0(t.damaged)} / {n0(t.lost)}</div></div></div>
      </div>
      {t.full < 0 && <div className="alert warn"><Icon name="alert" size={18} />More bottles were delivered than were recorded as filled. Record today's filling (or opening stock) so the stock is correct.</div>}
      {can('manager') && <div className="btns">
        <button className="btn green" onClick={() => setModal('fill')}><Icon name="drop" /> Record filling</button>
        <button className="btn" onClick={() => setModal('purchase')}><Icon name="plus" /> Bottles purchased</button>
        <button className="btn ghost" onClick={() => setModal('damage')}>Damaged</button>
        <button className="btn ghost" onClick={() => setModal('lost')}>Lost</button>
        <button className="btn ghost" onClick={() => setModal('opening')}>Opening stock</button>
        <button className="btn ghost" onClick={() => setModal('adjust')}>Adjust / correct</button>
      </div>}
      <div className="card">
        <div className="card-head"><h3>Stock by bottle size</h3><DateRange value={range} onChange={setRange} /></div>
        <DataTable rows={data.types.map((x: any) => ({ id: x.id, name: x.name + (x.size_label ? ` (${x.size_label})` : ''), ...x.stock, ...Object.fromEntries(Object.entries(x.period).map(([k, v]) => ['p_' + k, v])) }))}
          cols={[{ key: 'name', label: 'Bottle' }, { key: 'full', label: 'Full', type: 'int' }, { key: 'empty', label: 'Empty', type: 'int' }, { key: 'customer', label: 'With customers', type: 'int' }, { key: 'damaged', label: 'Damaged', type: 'int', hideSm: true }, { key: 'lost', label: 'Lost', type: 'int', hideSm: true },
            { key: 'p_purchased', label: 'Purchased*', type: 'int', hideSm: true }, { key: 'p_filled', label: 'Filled*', type: 'int', hideSm: true }, { key: 'p_delivered', label: 'Delivered*', type: 'int' }, { key: 'p_returned', label: 'Returned*', type: 'int' }]} />
        <div className="help" style={{ marginTop: 8 }}>* in the selected period. Other columns are current stock.</div>
      </div>
      <MovementLog />
      {modal && <MovementModal type={modal} onClose={() => setModal('')} onSaved={() => { setModal(''); reload(); }} />}
    </div>
  );
}

function MovementLog({ customerId, type }: { customerId?: number; type?: string }) {
  const { can, lookups } = useApp();
  const [range, setRange] = useState<Range>(presetRange('month'));
  const [t, setT] = useState(type || '');
  const [bt, setBt] = useState('');
  const { data, error, loading, reload } = useLoad(() => get<any[]>('bottles/movements', { from: range.from, to: range.to, type: t, bottle_type_id: bt, customer_id: customerId }), [range.from, range.to, t, bt, customerId]);
  const voidIt = async (m: any) => {
    const reason = await ask({ title: 'Void this bottle entry?', input: 'Reason', danger: true, confirm: 'Void' });
    if (!reason) return;
    try { await post('bottles/void-movement', { id: m.id, reason }); invalidateCustomers(); toast('Entry voided.'); reload(); } catch (e) { toastErr(e); }
  };
  const rows = data || [];
  return (
    <div className="card">
      <div className="card-head"><h3>{type === 'return' ? 'Return history' : 'Bottle movement log'}</h3>
        <ExportBar title={type === 'return' ? 'Bottle Returns' : 'Bottle Movements'} subtitle={`${dmy(range.from)} to ${dmy(range.to)}`} filename={`bottles-${t || 'all'}-${range.from}`} rows={rows}
          cols={[{ key: 'movement_date', label: 'Date', type: 'date' }, { key: 'type', label: 'Type', text: (m: any) => TYPE_LABEL[m.type] }, { key: 'bottle_name', label: 'Bottle' }, { key: 'customer_name', label: 'Customer' }, { key: 'qty', label: 'Qty', type: 'int' }, { key: 'staff_name', label: 'Staff' }, { key: 'invoice_no', label: 'Invoice' }, { key: 'notes', label: 'Notes' }]} /></div>
      <div className="toolbar">
        <DateRange value={range} onChange={setRange} />
        {!type && <select className="input" style={{ width: 'auto' }} value={t} onChange={(e) => setT(e.target.value)}><option value="">All types</option>{Object.entries(TYPE_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>}
        <select className="input" style={{ width: 'auto' }} value={bt} onChange={(e) => setBt(e.target.value)}><option value="">All sizes</option>{lookups.bottle_types.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}</select>
      </div>
      {error ? <ErrorBox error={error} retry={reload} /> : loading ? <Spinner /> : <DataTable rows={rows} foot empty="No entries in this period."
        cols={[{ key: 'movement_date', label: 'Date', type: 'date' }, { key: 'type', label: 'Type', render: (m: any) => <Badge s={TONE[m.type] || ''}>{TYPE_LABEL[m.type]}</Badge> }, { key: 'bottle_name', label: 'Bottle', hideSm: true },
          { key: 'customer_name', label: 'Customer', render: (m: any) => m.customer_id ? <a href={'#/customers/' + m.customer_id}>{m.customer_name}</a> : <span className="muted">{m.sale_id ? 'Walk-in' : 'Company stock'}</span> },
          { key: 'qty', label: 'Qty', type: 'int', total: true }, { key: 'staff_name', label: 'By', hideSm: true }, { key: 'notes', label: 'Notes', hideSm: true, render: (m: any) => <span className="small muted">{m.invoice_no ? m.invoice_no + ' ' : ''}{m.notes}</span> },
          ...(can('manager') ? [{ key: 'act', label: '', render: (m: any) => !m.sale_id && !m.purchase_id && m.type !== 'customer_opening' ? <button className="iconbtn" onClick={() => voidIt(m)} aria-label="Void"><Icon name="x" size={15} /></button> : null }] : [])]} />}
    </div>
  );
}

function MovementModal({ type, onClose, onSaved }: { type: string; onClose: () => void; onSaved: () => void }) {
  const { lookups } = useApp();
  const [f, setF] = useState({ bottle_type_id: lookups.bottle_types[0] ? String(lookups.bottle_types[0].id) : '', movement_date: today(), qty: '', d_full: '', d_empty: '', from: type === 'lost' ? 'customer' : 'empty', stock_state: 'empty', staff_id: '', notes: '' });
  const [cust, setCust] = useState<CustomerLite | null>(null);
  const [busy, setBusy] = useState(false);
  const titles: Record<string, string> = { fill: 'Record bottle filling', purchase: 'Bottles purchased (no vendor bill)', damage: 'Record damaged bottles', lost: 'Record lost bottles', opening: 'Set opening stock', adjust: 'Adjust / correct stock' };
  const save = async () => {
    setBusy(true);
    try { await post('bottles/movements', { ...f, type, customer_id: cust?.id }); invalidateCustomers(); toast('Saved.'); onSaved(); } catch (e) { toastErr(e); } finally { setBusy(false); }
  };
  const two = type === 'opening' || type === 'adjust';
  return (
    <Modal title={titles[type]} onClose={onClose} footer={<><button className="btn ghost" onClick={onClose}>Cancel</button><button className="btn green" disabled={busy} onClick={save}>Save</button></>}>
      <div className="form">
        <div className="row2">
          <Field label="Bottle size"><select className="input" value={f.bottle_type_id} onChange={(e) => setF({ ...f, bottle_type_id: e.target.value })}>{lookups.bottle_types.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}</select></Field>
          <Field label="Date"><input type="date" className="input" value={f.movement_date} onChange={(e) => setF({ ...f, movement_date: e.target.value })} /></Field>
        </div>
        {two ? <div className="row2">
          <Field label={type === 'adjust' ? 'Change in FULL bottles (+/−)' : 'Full bottles'}><input className="input num" value={f.d_full} onChange={(e) => setF({ ...f, d_full: e.target.value.replace(/[^\d-]/g, '') })} /></Field>
          <Field label={type === 'adjust' ? 'Change in EMPTY bottles (+/−)' : 'Empty bottles'}><input className="input num" value={f.d_empty} onChange={(e) => setF({ ...f, d_empty: e.target.value.replace(/[^\d-]/g, '') })} /></Field>
        </div> : <Field label="Number of bottles" required><input className="input num" inputMode="numeric" value={f.qty} autoFocus onChange={(e) => setF({ ...f, qty: e.target.value.replace(/\D/g, '') })} /></Field>}
        {type === 'fill' && <div className="help">Moves empty bottles to filled &amp; ready for delivery.</div>}
        {type === 'purchase' && <Field label="Bottles arrive"><select className="input" value={f.stock_state} onChange={(e) => setF({ ...f, stock_state: e.target.value })}><option value="empty">Empty</option><option value="full">Filled</option></select></Field>}
        {(type === 'damage' || type === 'lost') && <>
          <Field label="Where were these bottles?"><select className="input" value={f.from} onChange={(e) => setF({ ...f, from: e.target.value })}><option value="empty">Empty stock</option><option value="full">Filled stock</option><option value="customer">With a customer</option></select></Field>
          {f.from === 'customer' && <Field label="Customer" required><CustomerPicker value={cust} onChange={setCust} includeInactive /></Field>}
        </>}
        {type === 'fill' && <Field label="Filled by"><select className="input" value={f.staff_id} onChange={(e) => setF({ ...f, staff_id: e.target.value })}><option value="">—</option>{lookups.staff.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</select></Field>}
        <Field label={type === 'adjust' ? 'Reason (required)' : 'Notes'}><input className="input" value={f.notes} onChange={(e) => setF({ ...f, notes: e.target.value })} /></Field>
      </div>
    </Modal>
  );
}

export function BottleReturns({ q }: { q: Record<string, string> }) {
  const { business } = useApp();
  const [tab, setTab] = useState<'record' | 'alerts' | 'history'>((q.tab as any) || 'record');
  return (
    <div className="stack">
      <div className="card" style={{ paddingBottom: 4 }}><Tabs value={tab} onChange={setTab} options={[['record', 'Record return'], ['alerts', 'Not returned (alerts)'], ['history', 'Return history']]} /></div>
      {tab === 'record' && <ReturnForm customerId={q.customer ? +q.customer : undefined} />}
      {tab === 'alerts' && <Alerts bizName={business.business_name} />}
      {tab === 'history' && <MovementLog type="return" />}
    </div>
  );
}

function ReturnForm({ customerId }: { customerId?: number }) {
  const { lookups } = useApp();
  const returnable = lookups.bottle_types.filter((t) => +t.returnable);
  const [cust, setCust] = useState<CustomerLite | null>(null);
  const [bt, setBt] = useState(returnable[0] ? String(returnable[0].id) : '');
  const [held, setHeld] = useState<any[] | null>(null);
  const [qty, setQty] = useState('');
  const [date, setDate] = useState(today());
  const [cond, setCond] = useState('good');
  const [staff, setStaff] = useState('');
  const [notes, setNotes] = useState('');
  const [busy, setBusy] = useState(false);
  const [last, setLast] = useState<any>(null);
  useEffect(() => { if (customerId) loadCustomers(true).then((l) => setCust(l.find((c) => c.id === customerId) || null)); }, [customerId]);
  useEffect(() => {
    setHeld(null);
    if (cust) get(`customers/${cust.id}`).then((c) => { setHeld(c.bottles); if (c.bottle_type_id && c.bottles.some((b: any) => String(b.id) === String(c.bottle_type_id))) setBt(String(c.bottle_type_id)); }).catch(toastErr);
  }, [cust]);
  const holding = held?.find((b) => String(b.id) === bt);
  const h = holding ? +holding.held : 0;
  const n = +qty || 0;
  const save = async () => {
    if (!cust) return toastErr('Select a customer.');
    setBusy(true);
    try {
      const r = await withDuplicateCheck((force) => post('bottles/return', { customer_id: cust.id, bottle_type_id: bt, qty, movement_date: date, condition: cond, staff_id: staff || null, notes, force }));
      if (!r) return;
      invalidateCustomers();
      setLast({ name: cust.name, qty: n, before: r.held_before, after: r.held_after });
      toast(`${n} empty bottles returned. ${r.held_after} still with ${cust.name}.`);
      setQty(''); setNotes('');
      const c = await get(`customers/${cust.id}`); setHeld(c.bottles);
    } catch (e) { toastErr(e); } finally { setBusy(false); }
  };
  return (
    <div className="grid g2">
      <div className="card form">
        <h3>Record empty bottle return</h3>
        <Field label="Customer" required><CustomerPicker value={cust} onChange={(c) => { setCust(c); setLast(null); }} includeInactive autoFocus={!customerId} /></Field>
        <div className="row2">
          <Field label="Bottle size"><select className="input" value={bt} onChange={(e) => setBt(e.target.value)}>{returnable.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}</select></Field>
          <Field label="Return date"><input type="date" className="input" value={date} max={today()} onChange={(e) => setDate(e.target.value)} /></Field>
        </div>
        <div className="row2">
          <Field label="Empty bottles returned" required help={cust ? `Customer has ${h} of these` : ''}><input className="input num" inputMode="numeric" value={qty} onChange={(e) => setQty(e.target.value.replace(/\D/g, ''))} /></Field>
          <Field label="Condition"><select className="input" value={cond} onChange={(e) => setCond(e.target.value)}><option value="good">Good (back to empty stock)</option><option value="damaged">Damaged</option></select></Field>
        </div>
        <div className="row2">
          <Field label="Collected by"><select className="input" value={staff} onChange={(e) => setStaff(e.target.value)}><option value="">—</option>{lookups.staff.filter((s) => s.status === 'active').map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</select></Field>
          <Field label="Notes"><input className="input" value={notes} onChange={(e) => setNotes(e.target.value)} /></Field>
        </div>
        {n > h && cust && <div className="alert err">Cannot return {n}: the customer only has {h} bottles of this size.</div>}
        <button className="btn green lg" disabled={busy || !cust || n <= 0 || n > h} onClick={save}><Icon name="return" /> Save return</button>
      </div>
      <div className="card">
        <h3 style={{ marginBottom: 12 }}>Bottle balance</h3>
        {!cust ? <div className="muted">Select a customer to see how many bottles they have.</div> : !held ? <Spinner /> : <>
          {held.length === 0 && <div className="muted">This customer has no bottle records.</div>}
          {held.map((b) => <div className="calc" key={b.id} style={{ marginBottom: 10 }}>
            <b>{b.name}</b>
            <div className="line"><span>Delivered (incl. opening)</span><span>{+b.delivered + +b.opening}</span></div>
            <div className="line"><span>Returned</span><span>{b.returned}</span></div>
            {String(b.id) === bt && n > 0 && <div className="line"><span>Returning now</span><span className="green-t">− {n}</span></div>}
            <div className="line total"><span>{String(b.id) === bt && n > 0 ? 'Will remain with customer' : 'With customer now'}</span><span>{String(b.id) === bt ? Math.max(0, +b.held - n) : b.held}</span></div>
          </div>)}
          {last && <div className="alert ok">Saved: {last.name} returned {last.qty}. Before {last.before} → now {last.after} outstanding.</div>}
        </>}
      </div>
    </div>
  );
}

function Alerts({ bizName }: { bizName: string }) {
  const [onlyOverdue, setOnly] = useState(true);
  const { data, error, loading, reload } = useLoad(() => get('bottles/alerts'), []);
  if (error) return <ErrorBox error={error} retry={reload} />;
  if (loading || !data) return <Spinner />;
  const rows = data.customers.filter((c: any) => !onlyOverdue || c.overdue);
  return (
    <div className="card">
      <div className="toolbar"><label className="check"><input type="checkbox" checked={onlyOverdue} onChange={(e) => setOnly(e.target.checked)} /> Only customers with no return for {data.alert_days}+ days</label><div className="grow" />
        <ExportBar title="Bottles Not Returned" filename={`bottle-alerts-${today()}`} rows={rows} cols={[{ key: 'code', label: 'Code' }, { key: 'name', label: 'Customer' }, { key: 'mobile', label: 'Mobile', type: 'phone' }, { key: 'area_name', label: 'Area' }, { key: 'held', label: 'Bottles Held', type: 'int' }, { key: 'last_delivery', label: 'Last Delivery', type: 'date' }, { key: 'last_return', label: 'Last Return', type: 'date' }, { key: 'days_since_return', label: 'Days', type: 'int' }]} totals={{ held: rows.reduce((s: number, r: any) => s + r.held, 0) }} /></div>
      <DataTable rows={rows} foot empty="No customers are holding bottles past the limit."
        cols={[{ key: 'name', label: 'Customer', render: (c: any) => <a href={'#/customers/' + c.id}><b>{c.name}</b><div className="small muted">{c.code} · {phone(c.mobile)}</div></a> }, { key: 'area_name', label: 'Area', hideSm: true }, { key: 'held', label: 'Bottles held', type: 'int', total: true },
          { key: 'last_return', label: 'Last return', type: 'date', render: (c: any) => c.last_return ? dmy(c.last_return) : <span className="red-t">Never</span> }, { key: 'days_since_return', label: 'Days', type: 'int', render: (c: any) => <Badge s={c.overdue ? 'red' : 'amber'}>{c.days_since_return} days</Badge> },
          { key: 'act', label: '', render: (c: any) => <div className="btns"><a className="btn sm ghost" href={`#/returns?new=1&customer=${c.id}`}>Record</a><button className="btn sm wa" onClick={() => openWhatsApp(c.whatsapp || c.mobile, `Assalam-o-Alaikum ${c.name},\n\nYou currently have ${c.held} empty ${bizName} bottle(s). Kindly return the empty bottles on our next visit.\n\nShukriya!`)}><Icon name="whatsapp" /></button></div> }]} />
    </div>
  );
}
