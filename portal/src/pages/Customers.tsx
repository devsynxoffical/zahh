import { FormEvent, useEffect, useMemo, useState } from 'react';
import { del, get, post, put } from '../lib/api';
import { dmy, initials, n0, phone, rs, today } from '../lib/format';
import { go } from '../lib/router';
import { statementPdf } from '../lib/pdf';
import { Icon } from '../components/Icon';
import { DocActions, ExportBar } from '../components/Export';
import { ask, Badge, Col, DataTable, DateRange, Empty, ErrorBox, Field, invalidateCustomers, MoneyInput, presetRange, Range, Spinner, Tabs, toast, toastErr, useApp, useLoad, withDuplicateCheck } from '../components/ui';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export function Customers({ q }: { q: Record<string, string> }) {
  const { lookups } = useApp();
  const [search, setSearch] = useState('');
  const [area, setArea] = useState(q.area || '');
  const [status, setStatus] = useState('active');
  const [bal, setBal] = useState(q.balance || '');
  const [type, setType] = useState('');
  const { data, error, loading, reload } = useLoad(() => get<any[]>('customers', { area_id: area, status, balance: bal, type }), [area, status, bal, type]);
  const rows = useMemo(() => {
    const t = search.trim().toLowerCase(), digits = t.replace(/\D/g, '').replace(/^0+/, '');
    return (data || []).filter((c) => !t || c.name.toLowerCase().includes(t) || c.code.toLowerCase().includes(t) || (digits.length >= 3 && ((c.mobile || '') + (c.whatsapp || '')).includes(digits)));
  }, [data, search]);
  const cols: Col<any>[] = [
    { key: 'name', label: 'Customer', render: (c) => <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}><div className="dot">{initials(c.name)}</div><div><div className="b">{c.name}</div><div className="small muted">{c.code} · {c.customer_type}</div></div></div>, text: (c) => c.name },
    { key: 'mobile', label: 'Mobile', type: 'phone' },
    { key: 'area_name', label: 'Area', hideSm: true },
    ...(lookups.has_returnable ? [{ key: 'bottles_held', label: 'Bottles held', type: 'int' as const, total: true, hideSm: true }] : []),
    { key: 'last_sale', label: 'Last sale', type: 'date', hideSm: true },
    { key: 'balance', label: 'Balance', type: 'money', total: true, render: (c) => <b className={+c.balance > 0 ? 'red-t' : +c.balance < 0 ? 'green-t' : ''}>{rs(c.balance)}</b> },
    { key: 'status', label: 'Status', render: (c) => <Badge s={c.status} />, hideSm: true },
  ];
  return (
    <div className="card">
      <div className="toolbar">
        <input className="input grow" placeholder="Search by name, code or phone…" value={search} onChange={(e) => setSearch(e.target.value)} autoFocus />
        <select className="input" style={{ width: 'auto' }} value={area} onChange={(e) => setArea(e.target.value)}><option value="">All areas</option>{lookups.areas.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}</select>
        <select className="input" style={{ width: 'auto' }} value={type} onChange={(e) => setType(e.target.value)}><option value="">All types</option>{lookups.customer_types.map((t) => <option key={t}>{t}</option>)}</select>
        <select className="input" style={{ width: 'auto' }} value={bal} onChange={(e) => setBal(e.target.value)}><option value="">Any balance</option><option value="outstanding">Owes money</option><option value="advance">Advance paid</option><option value="clear">Clear</option></select>
        <select className="input" style={{ width: 'auto' }} value={status} onChange={(e) => setStatus(e.target.value)}><option value="active">Active</option><option value="inactive">Inactive</option><option value="">All</option></select>
        <a className="btn green" href="#/customers/new"><Icon name="plus" /> Add Customer</a>
      </div>
      <div className="card-head"><span className="sub">{rows.length} customers</span>
        <ExportBar title="Customers" filename={`customers-${today()}`} rows={rows}
          cols={[{ key: 'code', label: 'Code' }, { key: 'name', label: 'Name' }, { key: 'mobile', label: 'Mobile', type: 'phone' }, { key: 'whatsapp', label: 'WhatsApp', type: 'phone' }, { key: 'address', label: 'Address' }, { key: 'area_name', label: 'Area' }, { key: 'customer_type', label: 'Type' }, { key: 'bottle_name', label: 'Bottle' }, { key: 'bottle_price', label: 'Price', type: 'money' }, { key: 'security_deposit', label: 'Deposit', type: 'money' }, { key: 'bottles_held', label: 'Bottles Held', type: 'int' }, { key: 'balance', label: 'Balance', type: 'money' }, { key: 'status', label: 'Status' }]}
          totals={{ bottles_held: rows.reduce((s, r) => s + +r.bottles_held, 0), balance: rows.reduce((s, r) => s + +r.balance, 0) }} />
      </div>
      {error ? <ErrorBox error={error} retry={reload} /> : loading ? <Spinner /> : <DataTable cols={cols} rows={rows} foot onRow={(c) => go('/customers/' + c.id)} empty="No customers yet." />}
    </div>
  );
}

const blank = { name: '', mobile: '', whatsapp: '', address: '', area_id: '', customer_type: 'Home', bottle_type_id: '', bottle_price: '', opening_balance: '0', opening_bottles: '0', security_deposit: '0', delivery_days: [] as string[], notes: '', status: 'active' };

export function CustomerForm({ id }: { id?: number }) {
  const { lookups, can, reloadLookups } = useApp();
  const [f, setF] = useState({ ...blank, bottle_type_id: lookups.bottle_types[0] ? String(lookups.bottle_types[0].id) : '', bottle_price: lookups.bottle_types[0] ? String(+lookups.bottle_types[0].default_price) : '' });
  const [loaded, setLoaded] = useState(!id);
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const [sameWa, setSameWa] = useState(true);
  useEffect(() => {
    if (!id) return;
    get(`customers/${id}`).then((c) => {
      setF({ name: c.name, mobile: phone(c.mobile), whatsapp: phone(c.whatsapp), address: c.address || '', area_id: c.area_id ? String(c.area_id) : '', customer_type: c.customer_type,
        bottle_type_id: c.bottle_type_id ? String(c.bottle_type_id) : '', bottle_price: String(+c.bottle_price), opening_balance: String(+c.opening_balance), opening_bottles: String(c.opening_bottles),
        security_deposit: String(+c.security_deposit), delivery_days: c.delivery_days ? c.delivery_days.split(',') : [], notes: c.notes || '', status: c.status });
      setSameWa(!c.whatsapp || c.whatsapp === c.mobile);
      setLoaded(true);
    }).catch((e) => setErr(e.message));
  }, [id]);
  const set = (k: keyof typeof blank, v: any) => setF((x) => ({ ...x, [k]: v }));
  const addArea = async () => {
    const name = await ask({ title: 'New area / sector', input: 'Area name', confirm: 'Add area' });
    if (!name) return;
    try { const r = await post('areas', { name }); await reloadLookups(); set('area_id', String(r.id)); } catch (e) { toastErr(e); }
  };
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setErr(''); setBusy(true);
    const body = { ...f, whatsapp: sameWa ? f.mobile : f.whatsapp };
    try {
      const r = await withDuplicateCheck((force) => id ? put(`customers/${id}`, { ...body, force }) : post('customers', { ...body, force }));
      if (r === null) return;
      invalidateCustomers();
      toast(id ? 'Customer updated.' : 'Customer added.');
      go('/customers/' + (id || r.id));
    } catch (e: any) { setErr(e.message); } finally { setBusy(false); }
  };
  if (!loaded) return err ? <ErrorBox error={err} /> : <Spinner />;
  return (
    <form className="card form" onSubmit={submit} style={{ maxWidth: 820 }}>
      {err && <div className="alert err">{err}</div>}
      <div className="row2">
        <Field label="Customer name" required><input className="input" value={f.name} onChange={(e) => set('name', e.target.value)} required autoFocus /></Field>
        <Field label="Customer type"><select className="input" value={f.customer_type} onChange={(e) => set('customer_type', e.target.value)}>{lookups.customer_types.map((t) => <option key={t}>{t}</option>)}</select></Field>
      </div>
      <div className="row2">
        <Field label="Mobile number" help="Pakistani number, e.g. 0300 1234567 (saved as +92)"><input className="input" inputMode="tel" value={f.mobile} onChange={(e) => set('mobile', e.target.value)} placeholder="0300 1234567" /></Field>
        <Field label="WhatsApp number">
          <label className="check small" style={{ marginBottom: 6 }}><input type="checkbox" checked={sameWa} onChange={(e) => setSameWa(e.target.checked)} /> Same as mobile</label>
          {!sameWa && <input className="input" inputMode="tel" value={f.whatsapp} onChange={(e) => set('whatsapp', e.target.value)} placeholder="0300 1234567" />}
        </Field>
      </div>
      <Field label="Complete address"><textarea className="input" value={f.address} onChange={(e) => set('address', e.target.value)} placeholder="House, street, block…" /></Field>
      <div className="row2">
        <Field label="Area / Sector"><div className="btns" style={{ flexWrap: 'nowrap' }}><select className="input" value={f.area_id} onChange={(e) => set('area_id', e.target.value)}><option value="">— Select area —</option>{lookups.areas.filter((a) => a.active || String(a.id) === f.area_id).map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}</select><button type="button" className="btn ghost" onClick={addArea}><Icon name="plus" /></button></div></Field>
        <Field label="Account status">{can('manager') || !id ? <select className="input" value={f.status} onChange={(e) => set('status', e.target.value)}><option value="active">Active</option><option value="inactive">Inactive</option></select> : <input className="input" readOnly value={f.status} />}</Field>
      </div>
      <div className="row2">
        <Field label="Usual product"><select className="input" value={f.bottle_type_id} onChange={(e) => { const t = lookups.bottle_types.find((x) => String(x.id) === e.target.value); setF((x) => ({ ...x, bottle_type_id: e.target.value, bottle_price: t ? String(+t.default_price) : x.bottle_price })); }}><option value="">— None —</option>{lookups.bottle_types.map((t) => <option key={t.id} value={t.id}>{t.name} {t.size_label && `(${t.size_label})`}</option>)}</select></Field>
        <Field label="Price per pet for this customer" help="Used automatically on new sales of their usual product"><MoneyInput value={f.bottle_price} onChange={(v) => set('bottle_price', v)} /></Field>
      </div>
      <div className="row3">
        <Field label="Opening balance" help={id && !can('manager') ? 'Only a manager can change this.' : 'Amount already owed (negative = advance)'}><div className="input-group"><span className="pre">Rs.</span><input className="input num" inputMode="decimal" value={f.opening_balance} readOnly={!!id && !can('manager')} onChange={(e) => set('opening_balance', e.target.value.replace(/[^\d.-]/g, ''))} /></div></Field>
        {lookups.has_returnable ? <Field label="Bottles already with customer" help="Before using this system"><input className="input num" inputMode="numeric" value={f.opening_bottles} onChange={(e) => set('opening_bottles', e.target.value.replace(/\D/g, ''))} /></Field> : <div />}
        <Field label="Security deposit (if any)"><MoneyInput value={f.security_deposit} onChange={(v) => set('security_deposit', v)} /></Field>
      </div>
      <Field label="Regular delivery days" help="Used for the Day Schedule">
        <div className="chips">{DAYS.map((d) => <button type="button" key={d} className={'chip' + (f.delivery_days.includes(d) ? ' on' : '')} onClick={() => set('delivery_days', f.delivery_days.includes(d) ? f.delivery_days.filter((x) => x !== d) : [...f.delivery_days, d])}>{d}</button>)}</div>
      </Field>
      <Field label="Customer notes"><textarea className="input" value={f.notes} onChange={(e) => set('notes', e.target.value)} /></Field>
      <div className="btns"><button className="btn green lg" disabled={busy}><Icon name="check" /> {busy ? 'Saving…' : id ? 'Save changes' : 'Add customer'}</button><a className="btn ghost lg" href={id ? '#/customers/' + id : '#/customers'}>Cancel</a></div>
    </form>
  );
}

export function CustomerProfile({ id }: { id: number }) {
  const { can, business, lookups } = useApp();
  const [tab, setTab] = useState<'sales' | 'payments' | 'bottles' | 'statement'>('sales');
  const { data: c, error, loading, reload } = useLoad(() => get(`customers/${id}`), [id]);
  if (error) return <ErrorBox error={error} retry={reload} />;
  if (loading || !c) return <Spinner />;
  const held = c.bottles.reduce((s: number, b: any) => s + +b.held, 0);
  const petsBought = c.products.reduce((s: number, p: any) => s + +p.pets, 0);
  const remove = async () => {
    const ok = await ask({ title: `Delete ${c.name}?`, message: 'If this customer has any sales, payments or bottle history they will be deactivated instead, so accounting history is never lost.', confirm: 'Delete', danger: true });
    if (!ok) return;
    try { const r = await del(`customers/${id}`); invalidateCustomers(); toast(r.deactivated ? r.message : 'Customer deleted.', r.deactivated ? 'info' : 'ok'); r.deactivated ? reload() : go('/customers'); } catch (e) { toastErr(e); }
  };
  const toggle = async () => {
    try { await put(`customers/${id}`, { ...c, delivery_days: c.delivery_days, mobile: c.mobile, whatsapp: c.whatsapp, status: c.status === 'active' ? 'inactive' : 'active', force: true }); invalidateCustomers(); toast('Status updated.'); reload(); } catch (e) { toastErr(e); }
  };
  return (
    <div className="stack">
      <div className="card">
        <div className="profile-head">
          <div className="dot">{initials(c.name)}</div>
          <div style={{ flex: 1, minWidth: 200 }}>
            <h2 style={{ fontSize: 20 }}>{c.name} <Badge s={c.status} /></h2>
            <div className="muted small">{c.code} · {c.customer_type}{c.area_name ? ' · ' + c.area_name : ''}{c.delivery_days ? ' · Delivery: ' + c.delivery_days.replace(/,/g, ', ') : ''}</div>
            <div className="small" style={{ marginTop: 4 }}>
              {c.mobile && <a href={'tel:' + c.mobile}><Icon name="phone" size={13} /> {phone(c.mobile)}</a>}
              {(c.whatsapp || c.mobile) && <a style={{ marginLeft: 12 }} target="_blank" rel="noopener" href={`https://wa.me/${(c.whatsapp || c.mobile).replace('+', '')}`}><Icon name="whatsapp" size={13} /> WhatsApp</a>}
              {c.address && <span className="muted" style={{ marginLeft: 12 }}><Icon name="map" size={13} /> {c.address}</span>}
            </div>
          </div>
          <div className="btns">
            <a className="btn green" href={'#/sales/new?customer=' + id}><Icon name="cart" /> New Sale</a>
            <a className="btn" href={'#/payments/new?customer=' + id}><Icon name="cash" /> Receive Payment</a>
            {lookups.has_returnable && <a className="btn ghost" href={'#/returns?new=1&customer=' + id}><Icon name="return" /> Bottle Return</a>}
            <a className="btn ghost" href={`#/customers/${id}/edit`}><Icon name="edit" /> Edit</a>
            {can('manager') && <button className="btn ghost" onClick={toggle}>{c.status === 'active' ? 'Deactivate' : 'Activate'}</button>}
            {can('manager') && <button className="btn ghost" onClick={remove}><Icon name="trash" /></button>}
          </div>
        </div>
      </div>
      <div className="grid g4 stats">
        <div className={'stat ' + (+c.balance > 0 ? 'red' : 'green')}><div className="ic"><Icon name="wallet" /></div><div><div className="lbl">{+c.balance < 0 ? 'Advance balance' : 'Outstanding balance'}</div><div className="val num">{rs(Math.abs(c.balance))}</div><div className="hint">Opening {rs(c.opening_balance)}</div></div></div>
        <div className="stat"><div className="ic"><Icon name="cart" /></div><div><div className="lbl">Total purchases</div><div className="val num">{rs(c.totals.sales_total)}</div><div className="hint">{c.totals.sales_count} invoices</div></div></div>
        <div className="stat green"><div className="ic"><Icon name="cash" /></div><div><div className="lbl">Total paid</div><div className="val num">{rs(c.totals.paid_total)}</div></div></div>
        {lookups.has_returnable && held > 0
          ? <div className="stat amber"><div className="ic"><Icon name="bottle" /></div><div><div className="lbl">Bottles with customer</div><div className="val num">{n0(held)}</div></div></div>
          : <div className="stat navy"><div className="ic"><Icon name="box" /></div><div><div className="lbl">Pets bought</div><div className="val num">{n0(petsBought)}</div><div className="hint">{c.products.map((p: any) => `${p.name}: ${n0(p.pets)} pets${+p.loose ? ` + ${n0(p.loose)} loose` : ''}`).join(' · ') || 'Nothing yet'}</div></div></div>}
      </div>
      <div className="card">
        <Tabs value={tab} onChange={setTab} options={[['sales', `Sales (${c.sales.length})`], ['payments', `Payments (${c.payments.length})`], ['bottles', 'Products'], ['statement', 'Statement / Ledger']]} />
        {tab === 'sales' && <DataTable rows={c.sales} onRow={(s: any) => go('/sales/' + s.id)} foot rowClass={(s: any) => s.status === 'cancelled' ? 'void' : ''} empty="No sales yet."
          cols={[{ key: 'sale_date', label: 'Date', type: 'date' }, { key: 'invoice_no', label: 'Invoice' }, { key: 'pets', label: 'Pets', type: 'int', total: true }, { key: 'bottles', label: 'Bottles', type: 'int', total: true, hideSm: true }, { key: 'total', label: 'Total', type: 'money', total: true }, { key: 'paid_amount', label: 'Paid', type: 'money', total: true }, { key: 'balance', label: 'Balance', type: 'money', total: true }, { key: 'pay_status', label: 'Status', render: (s: any) => <Badge s={s.status === 'cancelled' ? 'cancelled' : s.pay_status} /> }]} />}
        {tab === 'payments' && <DataTable rows={c.payments} onRow={(p: any) => go('/payments/' + p.id)} foot rowClass={(p: any) => p.status === 'void' ? 'void' : ''} empty="No payments yet."
          cols={[{ key: 'payment_date', label: 'Date', type: 'date' }, { key: 'receipt_no', label: 'Receipt' }, { key: 'method', label: 'Method' }, { key: 'reference', label: 'Reference', hideSm: true }, { key: 'invoice_no', label: 'Invoice', hideSm: true }, { key: 'amount', label: 'Amount', type: 'money', total: true }, { key: 'status', label: 'Status', render: (p: any) => <Badge s={p.status} /> }]} />}
        {tab === 'bottles' && <>
          <div className="grid g3" style={{ marginBottom: 14 }}>
            {c.products.map((p: any) => (
              <div className="calc num" key={p.id}><b>{p.name}</b>
                <div className="line"><span>Pets bought</span><span className="b">{n0(p.pets)}</span></div>
                {+p.loose > 0 && <div className="line"><span>Loose bottles</span><span>{n0(p.loose)}</span></div>}
                <div className="line total"><span>Total bottles</span><span>{n0(p.bottles)}</span></div>
                <div className="small muted">1 pet = {p.pack_size} bottles · last bought {dmy(p.last_sale) || '—'}</div>
              </div>))}
            {c.bottles.map((b: any) => (
              <div className="calc" key={'r' + b.id}><b>{b.name} — empties</b>
                <div className="line"><span>Delivered</span><span>{b.delivered}</span></div>
                <div className="line"><span>Empty returned</span><span>{b.returned}</span></div>
                <div className="line total"><span>With customer now</span><span>{b.held}</span></div>
              </div>))}
          </div>
          {c.products.length === 0 && c.bottles.length === 0 && <div className="muted">This customer has not bought any products yet.</div>}
        </>}
        {tab === 'statement' && <Statement id={id} business={business} />}
      </div>
    </div>
  );
}

function Statement({ id, business }: { id: number; business: any }) {
  const [range, setRange] = useState<Range>(presetRange('all'));
  const { data: st, error, loading, reload } = useLoad(() => get(`customers/${id}/statement`, { from: range.from, to: range.to }), [id, range.from, range.to]);
  if (error) return <ErrorBox error={error} retry={reload} />;
  const c = st?.customer;
  const label = range.preset === 'all' ? 'All time' : `${dmy(range.from)} to ${dmy(range.to)}`;
  const text = c ? `Assalam-o-Alaikum ${c.name},\n\nYour ${business.business_name} account statement (${label}):\nOpening: ${rs(st.opening)}\nBilled: ${rs(st.total_debit)}\nPaid: ${rs(st.total_credit)}\nBalance due: ${rs(st.closing)}\nPets bought: ${st.bottles.pets}${+st.bottles.held > 0 ? `\nEmpty bottles with you: ${st.bottles.held}` : ''}\n\nShukriya!` : '';
  return (
    <div className="stack">
      <div className="toolbar"><DateRange value={range} onChange={setRange} presets={['month', 'lastmonth', 'year', 'all']} /></div>
      {loading || !st ? <Spinner /> : <>
        <DocActions make={() => statementPdf(st, business)} filename={`statement-${c.code}-${range.to}.pdf`} waPhone={c.whatsapp || c.mobile} waText={text} email={{ subject: `Account statement — ${business.business_name}`, message: text, entity: 'customer', id }} />
        <div className="table-wrap"><table className="t stack-sm">
          <thead><tr><th>Date</th><th>Type</th><th>Ref.</th><th className="hide-sm">Details</th><th className="r">Debit</th><th className="r">Credit</th><th className="r">Balance</th></tr></thead>
          <tbody>
            <tr><td colSpan={4} className="b">Opening balance</td><td className="r" /><td className="r" /><td data-label="Balance" className="r num b">{rs(st.opening)}</td></tr>
            {st.entries.map((e: any, i: number) => <tr key={i}><td className="nowrap">{dmy(e.date)} <span className="show-sm">· {e.ref}</span></td><td data-label="Type"><Badge s={e.type === 'Payment' ? 'green' : 'blue'}>{e.type}</Badge></td><td data-label="Ref." className="hide-sm">{e.ref}</td><td data-label="Details" className="hide-sm small muted">{e.description}</td><td data-label="Debit (billed)" className="r num">{e.debit ? rs(e.debit) : ''}</td><td data-label="Credit (paid)" className="r num green-t">{e.credit ? rs(e.credit) : ''}</td><td data-label="Balance" className="r num b">{rs(e.balance)}</td></tr>)}
          </tbody>
          <tfoot><tr><td colSpan={4}>Closing balance</td><td data-label="Total billed" className="r num">{rs(st.total_debit)}</td><td data-label="Total paid" className="r num">{rs(st.total_credit)}</td><td data-label="Balance due" className="r num">{rs(st.closing)}</td></tr></tfoot>
        </table></div>
        {st.entries.length === 0 && <Empty text="No transactions in this period." />}
      </>}
    </div>
  );
}
