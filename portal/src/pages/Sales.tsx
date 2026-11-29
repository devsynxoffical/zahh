import { FormEvent, useEffect, useMemo, useState } from 'react';
import { get, post, put } from '../lib/api';
import { dmy, n0, phone, rs, round2, today, toNum, unitWord } from '../lib/format';
import { go } from '../lib/router';
import { invoicePdf } from '../lib/pdf';
import { invoiceLink } from '../lib/share';
import { Icon } from '../components/Icon';
import { DocActions, ExportBar } from '../components/Export';
import { ask, Badge, Col, CustomerLite, CustomerPicker, DataTable, DateRange, ErrorBox, Field, invalidateCustomers, loadCustomers, MoneyInput, presetRange, Range, Seg, Spinner, toast, toastErr, useApp, useLoad } from '../components/ui';

type Item = { bottle_type_id: string; description: string; unit: 'pet' | 'bottle'; qty: string; unit_price: string; empties_collected: string };
type Product = { id: number; pack_size: number; default_price: string; bottle_price: string; returnable: number };
const blankItem = (bt = '', price = '', unit: 'pet' | 'bottle' = 'pet'): Item => ({ bottle_type_id: bt, description: '', unit, qty: '1', unit_price: price, empties_collected: '0' });
/** price for a product line: per pet (customer's own price if this is their usual product) or per loose bottle */
function priceFor(t: Product | undefined, unit: 'pet' | 'bottle', c?: CustomerLite | null): string {
  if (!t) return '';
  if (unit === 'pet' || +t.pack_size <= 1) {
    if (c && String(c.bottle_type_id) === String(t.id) && +c.bottle_price > 0) return String(+c.bottle_price);
    return String(+t.default_price);
  }
  return String(+t.bottle_price > 0 ? +t.bottle_price : Math.round((+t.default_price / +t.pack_size) * 100) / 100);
}
const defaultUnit = (t?: Product) => (t && +t.pack_size > 1 ? 'pet' : 'bottle') as 'pet' | 'bottle';

export function SaleForm({ id, q }: { id?: number; q: Record<string, string> }) {
  const { lookups, business } = useApp();
  const types = lookups.bottle_types.filter((t) => t.active);
  const [loaded, setLoaded] = useState(!id);
  const [customer, setCustomer] = useState<CustomerLite | null>(null);
  const [walkIn, setWalkIn] = useState(false);
  const [walkName, setWalkName] = useState('');
  const [walkPhone, setWalkPhone] = useState('');
  const [date, setDate] = useState(today());
  const [items, setItems] = useState<Item[]>([blankItem(types[0] ? String(types[0].id) : '', priceFor(types[0], defaultUnit(types[0])), defaultUnit(types[0]))]);
  const [discount, setDiscount] = useState('0');
  const [delivery, setDelivery] = useState('0');
  const [received, setReceived] = useState('');
  const [method, setMethod] = useState('Cash');
  const [reference, setReference] = useState('');
  const [rider, setRider] = useState('');
  const [notes, setNotes] = useState('');
  const [orderId, setOrderId] = useState<string>(q.order || '');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [oldTotal, setOldTotal] = useState(0);

  // prefill: edit, or from a customer / delivery order link
  useEffect(() => {
    (async () => {
      try {
        if (id) {
          const s = await get(`sales/${id}`);
          if (s.status === 'cancelled') { setErr('This sale is cancelled and cannot be edited.'); }
          const list = await loadCustomers(true);
          setWalkIn(!!+s.is_walk_in); setWalkName(s.walk_in_name || ''); setWalkPhone(phone(s.walk_in_phone));
          setCustomer(s.customer_id ? list.find((c) => c.id === +s.customer_id) || null : null);
          setDate(s.sale_date);
          setItems(s.items.map((it: any) => ({ bottle_type_id: it.bottle_type_id ? String(it.bottle_type_id) : '', description: it.bottle_type_id ? '' : it.description, unit: it.unit === 'bottle' ? 'bottle' : 'pet', qty: String(it.qty), unit_price: String(+it.unit_price), empties_collected: String(it.empties_collected) })));
          setDiscount(String(+s.discount)); setDelivery(String(+s.delivery_charges)); setReceived(String(+s.received_at_sale));
          setMethod(s.sale_payment?.method || 'Cash'); setReference(s.sale_payment?.reference || ''); setRider(s.rider_id ? String(s.rider_id) : ''); setNotes(s.notes || '');
          setOldTotal(+s.total);
          setLoaded(true);
        } else if (q.customer) {
          const list = await loadCustomers(true);
          const c = list.find((x) => x.id === +q.customer);
          if (c) pickCustomer(c, q.qty ? +q.qty : undefined, q.bottle, q.unit);
          if (q.rider) setRider(q.rider);
        }
      } catch (e) { toastErr(e); }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  function pickCustomer(c: CustomerLite | null, qty?: number, bottle?: string, unit?: string) {
    setCustomer(c);
    if (!c) return;
    const bt = bottle || (c.bottle_type_id ? String(c.bottle_type_id) : items[0]?.bottle_type_id || '');
    const t = types.find((x) => String(x.id) === bt);
    const u = unit === 'bottle' ? 'bottle' : defaultUnit(t);
    setItems((list) => [{ ...(list[0] ?? blankItem()), bottle_type_id: bt, unit: u, unit_price: priceFor(t, u, c), qty: qty ? String(qty) : list[0]?.qty || '1' }, ...list.slice(1)]);
  }

  const setItem = (i: number, patch: Partial<Item>) => setItems((l) => l.map((it, j) => (j === i ? { ...it, ...patch } : it)));
  const onType = (i: number, bt: string) => {
    const t = types.find((x) => String(x.id) === bt);
    const u = defaultUnit(t);
    setItem(i, { bottle_type_id: bt, unit: u, unit_price: t ? priceFor(t, u, customer) : items[i].unit_price, empties_collected: '0' });
  };
  const onUnit = (i: number, u: 'pet' | 'bottle') => setItem(i, { unit: u, unit_price: priceFor(typeOf(items[i].bottle_type_id), u, customer) });

  const calc = useMemo(() => {
    const lines = items.map((it) => round2(toNum(it.qty) * toNum(it.unit_price)));
    const subtotal = round2(lines.reduce((a, b) => a + b, 0));
    const final = round2(subtotal - toNum(discount) + toNum(delivery));
    const rec = toNum(received);
    const prev = toNum(customer?.balance);
    const remaining = round2(final - rec);
    const status = rec <= 0 ? 'unpaid' : rec + 0.004 >= final ? 'paid' : 'partial';
    return { lines, subtotal, final, rec, prev, remaining, status, after: round2(prev + final - rec) };
  }, [items, discount, delivery, received, customer, id, oldTotal]);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setErr('');
    if (!walkIn && !customer) return setErr('Select a customer, or switch to Walk-in sale.');
    if (calc.final < 0) return setErr('Discount is more than the sale amount.');
    if (walkIn && Math.abs(calc.rec - calc.final) > 0.004) return setErr(`Walk-in sales must be paid in full: ${rs(calc.final)}.`);
    const body = {
      customer_id: walkIn ? null : customer!.id, is_walk_in: walkIn ? 1 : 0, walk_in_name: walkName, walk_in_phone: walkPhone, sale_date: date,
      items: items.map((it) => ({ bottle_type_id: it.bottle_type_id || null, description: it.bottle_type_id ? '' : it.description, unit: it.unit, qty: it.qty, unit_price: it.unit_price || 0, empties_collected: it.empties_collected || 0 })),
      discount: discount || 0, delivery_charges: delivery || 0, amount_received: received || 0, payment_method: method, payment_reference: reference,
      rider_id: rider || null, order_id: orderId || null, notes,
    };
    setBusy(true);
    try {
      const r = id ? await put(`sales/${id}`, body) : await post('sales', body);
      invalidateCustomers();
      (r.warnings || []).forEach((w: string) => toast(w, 'info'));
      toast(id ? 'Sale updated.' : `Sale saved · Invoice ${r.invoice_no}`);
      go('/sales/' + (id || r.id));
    } catch (e: any) { setErr(e.message); } finally { setBusy(false); }
  };

  if (!loaded) return <Spinner />;
  const typeOf = (bt: string) => types.find((t) => String(t.id) === bt) || lookups.bottle_types.find((t) => String(t.id) === bt);

  return (
    <form className="stack" onSubmit={submit}>
      {err && <div className="alert err">{err}</div>}
      {id && <div className="alert info">Editing updates the invoice, customer balance and bottle records. The change is saved in the sale's history.</div>}
      <div className="card">
        <div className="card-head"><h3>Customer</h3><Seg value={walkIn ? 'walk' : 'cust'} options={[['cust', 'Customer account'], ['walk', 'Walk-in sale']]} onChange={(v) => { setWalkIn(v === 'walk'); if (v === 'walk') setCustomer(null); }} /></div>
        {walkIn ? (
          <div className="form"><div className="row2">
            <Field label="Name (optional)"><input className="input" value={walkName} onChange={(e) => setWalkName(e.target.value)} placeholder="Walk-in customer" /></Field>
            <Field label="Phone (optional)"><input className="input" inputMode="tel" value={walkPhone} onChange={(e) => setWalkPhone(e.target.value)} placeholder="0300 1234567" /></Field>
          </div><div className="help">Walk-in sales have no account, so they must be paid in full.</div></div>
        ) : <CustomerPicker value={customer} onChange={(c) => pickCustomer(c)} autoFocus={!id && !q.customer} />}
      </div>

      <div className="card">
        <div className="card-head"><h3>Products</h3>
          <div className="btns"><Field label="Sale date" className=""><input type="date" className="input" value={date} max={today()} onChange={(e) => setDate(e.target.value)} required /></Field></div>
        </div>
        <div className="items">
          {items.map((it, i) => {
            const t = typeOf(it.bottle_type_id);
            return (
              <div className="item-row" key={i}>
                <Field label="Product" className="span2">
                  <select className="input" value={it.bottle_type_id} onChange={(e) => onType(i, e.target.value)}>
                    {types.map((t) => <option key={t.id} value={t.id}>{t.name}{t.size_label ? ` (${t.size_label})` : ''}</option>)}
                    <option value="">Custom product…</option>
                  </select>
                  {!it.bottle_type_id && <input className="input" style={{ marginTop: 6 }} placeholder="Product name" value={it.description} onChange={(e) => setItem(i, { description: e.target.value })} required />}
                </Field>
                <Field label="Sold as">{t && +t.pack_size > 1
                  ? <select className="input" value={it.unit} onChange={(e) => onUnit(i, e.target.value as 'pet' | 'bottle')}><option value="pet">Pet ({t.pack_size} bottles)</option><option value="bottle">Loose bottle</option></select>
                  : <input className="input" value={t ? 'Bottle' : 'Item'} readOnly />}
                  {t && +t.returnable ? <input className="input num" style={{ marginTop: 6 }} inputMode="numeric" placeholder="Empties back" value={it.empties_collected} onChange={(e) => setItem(i, { empties_collected: e.target.value.replace(/\D/g, '') })} /> : null}</Field>
                <Field label={t ? (it.unit === 'pet' && +t.pack_size > 1 ? 'Pets' : 'Bottles') : 'Quantity'}><input className="input num" inputMode="numeric" value={it.qty} onChange={(e) => setItem(i, { qty: e.target.value.replace(/\D/g, '') })} required /></Field>
                <Field label={t ? (it.unit === 'pet' && +t.pack_size > 1 ? 'Price / pet' : 'Price / bottle') : 'Price'}><MoneyInput value={it.unit_price} onChange={(v) => setItem(i, { unit_price: v })} required /></Field>
                <div><div className="small muted b" style={{ fontSize: 11 }}>Amount</div><div className="line-total num">{rs(calc.lines[i])}</div>{t && it.unit === 'pet' && +t.pack_size > 1 && <div className="small muted">= {(+it.qty || 0) * +t.pack_size} bottles</div>}</div>
                <button type="button" className="iconbtn" disabled={items.length === 1} onClick={() => setItems((l) => l.filter((_, j) => j !== i))} aria-label="Remove item"><Icon name="trash" size={16} /></button>
              </div>
            );
          })}
        </div>
        <button type="button" className="btn ghost sm" style={{ marginTop: 10 }} onClick={() => setItems((l) => [...l, blankItem(types[0] ? String(types[0].id) : '', priceFor(types[0], defaultUnit(types[0]), customer), defaultUnit(types[0]))])}><Icon name="plus" /> Add another product</button>
      </div>

      <div className="grid g2">
        <div className="card form">
          <h3>Payment</h3>
          <div className="row2">
            <Field label="Discount"><MoneyInput value={discount} onChange={setDiscount} /></Field>
            <Field label="Delivery charges"><MoneyInput value={delivery} onChange={setDelivery} /></Field>
          </div>
          <Field label="Amount received now" help={walkIn ? 'Must equal the final amount.' : 'Leave 0 if the customer will pay later. Extra money is kept as advance.'}>
            <div className="btns" style={{ flexWrap: 'nowrap' }}><div style={{ flex: 1 }}><MoneyInput value={received} onChange={setReceived} placeholder="0" /></div><button type="button" className="btn ghost" onClick={() => setReceived(String(calc.final))}>Full</button></div>
          </Field>
          <div className="row2">
            <Field label="Payment method"><select className="input" value={method} onChange={(e) => setMethod(e.target.value)}>{lookups.pay_methods.map((m) => <option key={m}>{m}</option>)}</select></Field>
            <Field label="Transaction ref."><input className="input" value={reference} onChange={(e) => setReference(e.target.value)} placeholder="Optional" /></Field>
          </div>
          <div className="row2">
            <Field label="Delivery person"><select className="input" value={rider} onChange={(e) => setRider(e.target.value)}><option value="">— None —</option>{lookups.staff.filter((s) => s.status === 'active' || String(s.id) === rider).map((s) => <option key={s.id} value={s.id}>{s.name} ({s.job_role})</option>)}</select></Field>
            <Field label="Notes"><input className="input" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Optional" /></Field>
          </div>
          {orderId && <div className="alert info small">This sale will mark delivery order #{orderId} as delivered. <button type="button" className="btn sm ghost" onClick={() => setOrderId('')}>Unlink</button></div>}
        </div>
        <div className="card">
          <h3 style={{ marginBottom: 12 }}>Calculation</h3>
          <div className="calc num">
            {items.map((it, i) => { const t = typeOf(it.bottle_type_id); return <div className="line small" key={i}><span className="muted">{it.qty || 0} {t ? unitWord(+t.pack_size > 1 ? it.unit : 'bottle', it.qty) : '×'} {t?.name || it.description} @ {rs(it.unit_price)}</span><span>{rs(calc.lines[i])}</span></div>; })}
            <div className="line"><span>Subtotal</span><span>{rs(calc.subtotal)}</span></div>
            <div className="line"><span>− Discount</span><span>{rs(discount)}</span></div>
            <div className="line"><span>+ Delivery charges</span><span>{rs(delivery)}</span></div>
            <div className="line total"><span>Final amount</span><span>{rs(calc.final)}</span></div>
            <div className="line"><span>Amount received</span><span className="green-t">{rs(calc.rec)}</span></div>
            <div className={'line ' + (calc.remaining > 0 ? 'due' : calc.remaining < 0 ? 'adv' : '')}><span>{calc.remaining < 0 ? 'Extra (advance)' : 'Remaining on this invoice'}</span><span>{rs(Math.abs(calc.remaining))}</span></div>
            <div className="line"><span>Payment status</span><Badge s={calc.status} /></div>
            {customer && !id && <>
              <div className="line small" style={{ marginTop: 8 }}><span className="muted">Previous balance</span><span>{rs(calc.prev)}</span></div>
              <div className="line b"><span>Customer balance after this sale</span><span className={calc.after > 0 ? 'red-t' : 'green-t'}>{rs(calc.after)}</span></div>
            </>}
          </div>
          <button className="btn green block lg" style={{ marginTop: 14 }} disabled={busy || !!(id && err)}><Icon name="check" /> {busy ? 'Saving…' : id ? 'Save changes' : 'Save sale & create invoice'}</button>
          <div className="help" style={{ textAlign: 'center', marginTop: 8 }}>Invoice number is created automatically by {business.business_name}.</div>
        </div>
      </div>
    </form>
  );
}

export function SalesList({ q }: { q: Record<string, string> }) {
  const { lookups } = useApp();
  const [range, setRange] = useState<Range>(presetRange(q.range || 'today'));
  const [search, setSearch] = useState('');
  const [rider, setRider] = useState('');
  const [pay, setPay] = useState('');
  const [status, setStatus] = useState('active');
  const { data, error, loading, reload } = useLoad(() => get<any[]>('sales', { from: range.from, to: range.to, rider_id: rider, pay_status: pay, status, customer_id: q.customer }), [range.from, range.to, rider, pay, status]);
  const rows = useMemo(() => (data || []).filter((r) => !search || [r.invoice_no, r.customer_name, r.customer_mobile].join(' ').toLowerCase().includes(search.toLowerCase())), [data, search]);
  const cols: Col<any>[] = [
    { key: 'sale_date', label: 'Date', type: 'date' },
    { key: 'invoice_no', label: 'Invoice', render: (r) => <b>{r.invoice_no}</b> },
    { key: 'customer_name', label: 'Customer', render: (r) => <div><div className="b">{r.customer_name}</div><div className="small muted">{r.items_text}</div></div>, text: (r) => r.customer_name },
    { key: 'pets', label: 'Pets', type: 'int', total: true },
    { key: 'bottles', label: 'Bottles', type: 'int', total: true, hideSm: true },
    { key: 'rider_name', label: 'Rider', hideSm: true },
    { key: 'total', label: 'Total', type: 'money', total: true },
    { key: 'paid_amount', label: 'Paid', type: 'money', total: true, hideSm: true },
    { key: 'balance', label: 'Balance', type: 'money', total: true },
    { key: 'pay_status', label: 'Status', render: (r) => r.status === 'cancelled' ? <Badge s="cancelled" /> : <Badge s={r.pay_status} />, text: (r) => r.status === 'cancelled' ? 'cancelled' : r.pay_status },
  ];
  const sum = (k: string) => rows.reduce((s, r) => s + Number(r[k] || 0), 0);
  return (
    <div className="stack">
      <div className="grid g4 stats">
        <div className="stat"><div className="ic"><Icon name="cart" /></div><div><div className="lbl">Sales</div><div className="val num">{rs(sum('total'))}</div><div className="hint">{rows.length} invoices</div></div></div>
        <div className="stat green"><div className="ic"><Icon name="cash" /></div><div><div className="lbl">Paid on these</div><div className="val num">{rs(sum('paid_amount'))}</div></div></div>
        <div className="stat red"><div className="ic"><Icon name="alert" /></div><div><div className="lbl">Unpaid on these</div><div className="val num">{rs(sum('balance'))}</div></div></div>
        <div className="stat navy"><div className="ic"><Icon name="box" /></div><div><div className="lbl">Pets sold</div><div className="val num">{n0(sum('pets'))}</div><div className="hint">{n0(sum('bottles'))} bottles in total{sum('loose') ? ` · ${n0(sum('loose'))} loose` : ''}</div></div></div>
      </div>
      <div className="card">
        <div className="toolbar">
          <DateRange value={range} onChange={setRange} presets={['today', 'yesterday', '7d', 'month', 'lastmonth', 'year', 'all']} />
          <input className="input grow" placeholder="Search invoice, customer, phone…" value={search} onChange={(e) => setSearch(e.target.value)} />
          <select className="input" style={{ width: 'auto' }} value={rider} onChange={(e) => setRider(e.target.value)}><option value="">All riders</option>{lookups.staff.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</select>
          <select className="input" style={{ width: 'auto' }} value={pay} onChange={(e) => setPay(e.target.value)}><option value="">Any payment</option><option value="paid">Paid</option><option value="partial">Partial</option><option value="unpaid">Unpaid</option></select>
          <select className="input" style={{ width: 'auto' }} value={status} onChange={(e) => setStatus(e.target.value)}><option value="active">Active sales</option><option value="cancelled">Cancelled</option><option value="">All</option></select>
          <a className="btn green" href="#/sales/new"><Icon name="plus" /> New Sale</a>
        </div>
        <div className="card-head"><span className="sub">{dmy(range.from)} – {dmy(range.to)}</span>
          <ExportBar title="Sales" subtitle={`${dmy(range.from)} to ${dmy(range.to)}`} filename={`sales-${range.from}-to-${range.to}`} rows={rows}
            cols={[{ key: 'sale_date', label: 'Date', type: 'date' }, { key: 'invoice_no', label: 'Invoice' }, { key: 'customer_name', label: 'Customer' }, { key: 'items_text', label: 'Items' }, { key: 'pets', label: 'Pets', type: 'int' }, { key: 'bottles', label: 'Bottles', type: 'int' }, { key: 'rider_name', label: 'Rider' }, { key: 'total', label: 'Total', type: 'money' }, { key: 'paid_amount', label: 'Paid', type: 'money' }, { key: 'balance', label: 'Balance', type: 'money' }, { key: 'pay_status', label: 'Status' }]}
            totals={{ pets: sum('pets'), bottles: sum('bottles'), total: sum('total'), paid_amount: sum('paid_amount'), balance: sum('balance') }} />
        </div>
        {error ? <ErrorBox error={error} retry={reload} /> : loading ? <Spinner /> : <DataTable cols={cols} rows={rows} foot onRow={(r) => go('/sales/' + r.id)} rowClass={(r) => r.status === 'cancelled' ? 'void' : ''} empty="No sales in this period." />}
      </div>
    </div>
  );
}

export function InvoicePreview({ d }: { d: any }) {
  const inv = d.invoice, c = d.customer, biz = d.business;
  return (
    <div className="doc-preview">
      <div className="doc-head">
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}><img src={biz.logo || 'logo.png'} alt="" /><div><b style={{ fontSize: 17 }}>{biz.business_name}</b><div className="small" style={{ opacity: .85 }}>{biz.business_address}</div><div className="small" style={{ opacity: .85 }}>{phone(biz.business_phone)} {biz.business_email}</div></div></div>
        <div style={{ textAlign: 'right' }}><b style={{ fontSize: 18, letterSpacing: '.05em' }}>INVOICE</b><div>{inv.invoice_no}</div><div className="small">Date: {dmy(inv.invoice_date)}</div><div style={{ marginTop: 4 }}><Badge s={d.status === 'cancelled' ? 'cancelled' : inv.status} /></div></div>
      </div>
      <div className="doc-body">
        <div className="grid g2" style={{ marginBottom: 14 }}>
          <div><div className="small muted">BILL TO</div>{c ? <><a className="b" href={'#/customers/' + c.id} style={{ fontSize: 15 }}>{c.name}</a> <span className="faint small">{c.code}</span><div className="small">{phone(c.mobile)}</div><div className="small muted">{[c.address, c.area_name].filter(Boolean).join(', ')}</div></> : <><b>{d.walk_in_name || 'Walk-in customer'}</b><div className="small">{phone(d.walk_in_phone)}</div></>}</div>
          <div className="small" style={{ textAlign: 'right' }}>{d.rider_name && <div>Delivered by: <b>{d.rider_name}</b></div>}<div className="muted">Created by {d.created_by_name || '—'}</div></div>
        </div>
        <div className="table-wrap"><table className="t stack-sm">
          <thead><tr><th>Product</th><th>Size</th><th className="r">Qty</th><th className="r">Unit price</th><th className="r">Amount</th></tr></thead>
          <tbody>{d.items.map((it: any) => <tr key={it.id}><td>{it.description}{+it.empties_collected > 0 && <div className="small muted">{it.empties_collected} empties collected</div>}</td><td data-label="Size">{it.size_label || '—'}</td><td data-label="Qty" className="r num">{it.qty} {unitWord(it.unit, it.qty)}{it.unit === 'pet' && <div className="small muted">{it.bottles} bottles</div>}</td><td data-label="Unit price" className="r num">{rs(it.unit_price)}{it.unit !== 'item' && <div className="small muted">per {it.unit}</div>}</td><td data-label="Amount" className="r num">{rs(it.line_total)}</td></tr>)}</tbody>
        </table></div>
        <div className="sum-box num" style={{ marginTop: 14 }}>
          <div><span>Subtotal</span><span>{rs(d.subtotal)}</span></div>
          {+d.discount > 0 && <div><span>Discount</span><span>− {rs(d.discount)}</span></div>}
          {+d.delivery_charges > 0 && <div><span>Delivery charges</span><span>{rs(d.delivery_charges)}</span></div>}
          <div className="tot"><span>Total amount</span><span>{rs(inv.total)}</span></div>
          {c && <div><span className="muted">Previous balance</span><span>{rs(inv.previous_balance)}</span></div>}
          <div><span className="muted">Amount received</span><span className="green-t">{rs(inv.paid_amount)}</span></div>
          <div className="b"><span>Invoice balance</span><span className={+inv.balance > 0 ? 'red-t' : ''}>{rs(inv.balance)}</span></div>
          {c && <div className="b"><span>Total account balance</span><span>{rs(c.balance)}</span></div>}
        </div>
        {d.notes && <div className="small muted" style={{ marginTop: 10 }}>Notes: {d.notes}</div>}
        <div className="small muted" style={{ textAlign: 'center', marginTop: 16 }}>{biz.invoice_footer}</div>
      </div>
    </div>
  );
}

export function SaleView({ id }: { id: number }) {
  const { can } = useApp();
  const { data: d, error, loading, reload } = useLoad(() => get(`sales/${id}`), [id]);
  if (error) return <ErrorBox error={error} retry={reload} />;
  if (loading || !d) return <Spinner />;
  const inv = d.invoice, c = d.customer;
  const name = c?.name || d.walk_in_name || 'Customer';
  const link = invoiceLink(inv.public_token);
  const waText = `Assalam-o-Alaikum ${name},\n\n${d.business.business_name} invoice ${inv.invoice_no} (${dmy(inv.invoice_date)})\n` +
    d.items.map((it: any) => `• ${it.qty} ${unitWord(it.unit, it.qty) || '×'} ${it.description} @ ${rs(it.unit_price)}${it.unit !== 'item' ? '/' + it.unit : ''} = ${rs(it.line_total)}`).join('\n') +
    `\n\nTotal: ${rs(inv.total)}\nReceived: ${rs(inv.paid_amount)}\nBalance on this invoice: ${rs(inv.balance)}` +
    (c ? `\nTotal account balance: ${rs(c.balance)}` + (+c.bottles_held > 0 ? `\nEmpty bottles with you: ${c.bottles_held}` : '') : '') + `\n\nView invoice: ${link}\n\nShukriya!`;
  const cancel = async () => {
    const reason = await ask({ title: `Cancel sale ${inv.invoice_no}?`, message: <>The invoice will be marked <b>cancelled</b>, its bottles are reversed and money received with this sale is marked as returned to the customer. The record stays in history.</>, input: 'Reason for cancelling', confirm: 'Cancel sale', danger: true });
    if (!reason) return;
    try { await post(`sales/${id}/cancel`, { reason }); invalidateCustomers(); toast('Sale cancelled.'); reload(); } catch (e) { toastErr(e); }
  };
  return (
    <div className="stack">
      {d.status === 'cancelled' && <div className="alert err">This sale was cancelled on {dmy(d.cancelled_at)}: {d.cancel_reason}</div>}
      <div className="card">
        <div className="card-head">
          <DocActions make={() => invoicePdf(d)} filename={`${inv.invoice_no}.pdf`} waPhone={c?.whatsapp || c?.mobile || d.walk_in_phone} waText={waText}
            email={{ subject: `Invoice ${inv.invoice_no} from ${d.business.business_name}`, message: waText, entity: 'invoice', id: inv.id }} />
          <div className="btns">
            {c && d.status === 'active' && +inv.balance > 0 && <a className="btn green" href={`#/payments/new?customer=${c.id}&invoice=${inv.id}`}><Icon name="cash" /> Receive payment</a>}
            {can('manager') && d.status === 'active' && <a className="btn ghost" href={`#/sales/${id}/edit`}><Icon name="edit" /> Edit</a>}
            {can('manager') && d.status === 'active' && <button className="btn ghost" onClick={cancel}><Icon name="x" /> Cancel sale</button>}
          </div>
        </div>
        <InvoicePreview d={d} />
      </div>
      <div className="grid g2">
        <div className="card"><div className="card-head"><h3>Payments applied</h3></div>
          {d.allocations.length ? <div className="list">{d.allocations.map((a: any, i: number) => <a className="li" key={i} href={'#/payments/' + a.payment_id}><div className="dot"><Icon name="cash" size={18} /></div><div className="grow"><div className="t1">{a.receipt_no} · {a.method}</div><div className="t2">{dmy(a.payment_date)}{a.reference ? ' · ' + a.reference : ''}</div></div><div className="amt num green-t">{rs(a.amount)}</div></a>)}</div> : <div className="muted">No payment received on this invoice yet.</div>}
        </div>
        <div className="card"><div className="card-head"><h3>History</h3></div>
          <div className="list">{d.history.map((h: any) => <div className="li" key={h.id}><div className="dot"><Icon name="history" size={18} /></div><div className="grow"><div className="t1" style={{ textTransform: 'capitalize' }}>{h.action}</div><div className="t2">{h.user_name} · {dmy(h.created_at)}</div></div></div>)}</div>
        </div>
      </div>
    </div>
  );
}
