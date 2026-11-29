import { FormEvent, useEffect, useMemo, useState } from 'react';
import { get, post } from '../lib/api';
import { dmy, phone, rs, round2, today, toNum } from '../lib/format';
import { go } from '../lib/router';
import { receiptPdf } from '../lib/pdf';
import { openWhatsApp } from '../lib/share';
import { Icon } from '../components/Icon';
import { DocActions, ExportBar } from '../components/Export';
import { ask, Badge, Col, CustomerLite, CustomerPicker, DataTable, DateRange, ErrorBox, Field, invalidateCustomers, loadCustomers, Modal, MoneyInput, presetRange, Range, Spinner, Tabs, toast, toastErr, useApp, useLoad, withDuplicateCheck } from '../components/ui';

export function Payments({ q }: { q: Record<string, string> }) {
  const { can } = useApp();
  const [tab, setTab] = useState<'list' | 'lists' | 'vendor'>((q.tab as any) || 'list');
  return (
    <div className="stack">
      <div className="btns"><a className="btn green" href="#/payments/new"><Icon name="plus" /> Receive Customer Payment</a></div>
      <div className="card">
        <Tabs value={tab} onChange={setTab} options={[['list', 'Payment history'], ['lists', 'Unpaid / Partial / Paid customers'], ...(can('manager') ? [['vendor', 'Vendor payments'] as ['vendor', string]] : [])]} />
        {tab === 'list' && <PaymentList />}
        {tab === 'lists' && <StatusLists />}
        {tab === 'vendor' && <VendorPayments />}
      </div>
    </div>
  );
}

function PaymentList() {
  const { lookups } = useApp();
  const [range, setRange] = useState<Range>(presetRange('today'));
  const [method, setMethod] = useState('');
  const [rider, setRider] = useState('');
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('active');
  const { data, error, loading, reload } = useLoad(() => get<any[]>('payments', { from: range.from, to: range.to, method, received_by: rider, status }), [range.from, range.to, method, rider, status]);
  const rows = useMemo(() => (data || []).filter((p) => !search || [p.receipt_no, p.customer_name, p.reference, p.invoice_no].join(' ').toLowerCase().includes(search.toLowerCase())), [data, search]);
  const total = rows.reduce((s, r) => s + +r.amount, 0);
  const byMethod = lookups.pay_methods.map((m) => [m, rows.filter((r) => r.method === m).reduce((s, r) => s + +r.amount, 0)] as [string, number]).filter(([, v]) => v > 0);
  const cols: Col<any>[] = [
    { key: 'payment_date', label: 'Date', type: 'date' }, { key: 'receipt_no', label: 'Receipt', render: (r) => <b>{r.receipt_no}</b> },
    { key: 'customer_name', label: 'Customer' }, { key: 'method', label: 'Method' }, { key: 'reference', label: 'Reference', hideSm: true },
    { key: 'invoice_no', label: 'Invoice', hideSm: true }, { key: 'received_by_name', label: 'Received by', hideSm: true }, { key: 'amount', label: 'Amount', type: 'money', total: true },
  ];
  return (
    <>
      <div className="toolbar">
        <DateRange value={range} onChange={setRange} presets={['today', 'yesterday', '7d', 'month', 'lastmonth', 'year', 'all']} />
        <input className="input grow" placeholder="Search receipt, customer, reference…" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select className="input" style={{ width: 'auto' }} value={method} onChange={(e) => setMethod(e.target.value)}><option value="">All methods</option>{lookups.pay_methods.map((m) => <option key={m}>{m}</option>)}</select>
        <select className="input" style={{ width: 'auto' }} value={rider} onChange={(e) => setRider(e.target.value)}><option value="">Anyone</option>{lookups.staff.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</select>
        <select className="input" style={{ width: 'auto' }} value={status} onChange={(e) => setStatus(e.target.value)}><option value="active">Valid</option><option value="void">Voided</option></select>
      </div>
      <div className="card-head">
        <div className="btns"><b className="num">Collected: {rs(total)}</b>{byMethod.map(([m, v]) => <span key={m} className="badge blue">{m}: {rs(v)}</span>)}</div>
        <ExportBar title="Payments Received" subtitle={`${dmy(range.from)} to ${dmy(range.to)}`} filename={`payments-${range.from}-${range.to}`} rows={rows}
          cols={[{ key: 'payment_date', label: 'Date', type: 'date' }, { key: 'receipt_no', label: 'Receipt' }, { key: 'customer_name', label: 'Customer' }, { key: 'method', label: 'Method' }, { key: 'reference', label: 'Reference' }, { key: 'invoice_no', label: 'Invoice' }, { key: 'received_by_name', label: 'Received By' }, { key: 'amount', label: 'Amount', type: 'money' }]} totals={{ amount: total }} />
      </div>
      {error ? <ErrorBox error={error} retry={reload} /> : loading ? <Spinner /> : <DataTable cols={cols} rows={rows} foot onRow={(r) => go('/payments/' + r.id)} empty="No payments in this period." />}
    </>
  );
}

function StatusLists() {
  const { business } = useApp();
  const [k, setK] = useState<'unpaid' | 'partial' | 'paid' | 'advance'>('unpaid');
  const { data, error, loading, reload } = useLoad(() => get('payments/status-lists'), []);
  if (error) return <ErrorBox error={error} retry={reload} />;
  if (loading || !data) return <Spinner />;
  const rows = data[k];
  const remind = (r: any) => openWhatsApp(r.whatsapp || r.mobile, `Assalam-o-Alaikum ${r.name},\n\nThis is a friendly reminder from ${business.business_name}. Your outstanding balance is ${rs(r.balance)}.\nYou can pay by cash, bank transfer, JazzCash or Easypaisa.\n\nShukriya!`);
  return (
    <>
      <div className="toolbar"><Tabs value={k} onChange={setK} options={[['unpaid', `Unpaid (${data.unpaid.length})`], ['partial', `Partially paid (${data.partial.length})`], ['paid', `Fully paid (${data.paid.length})`], ['advance', `Advance (${data.advance.length})`]]} /></div>
      <div className="card-head"><span className="sub">{k === 'unpaid' ? 'Owe money and have never paid' : k === 'partial' ? 'Have paid some but still owe' : k === 'paid' ? 'Nothing outstanding' : 'Paid more than billed (credit)'}</span>
        <ExportBar title={`Customers — ${k}`} filename={`customers-${k}-${today()}`} rows={rows} cols={[{ key: 'code', label: 'Code' }, { key: 'name', label: 'Customer' }, { key: 'mobile', label: 'Mobile', type: 'phone' }, { key: 'area_name', label: 'Area' }, { key: 'billed_total', label: 'Billed', type: 'money' }, { key: 'paid_total', label: 'Paid', type: 'money' }, { key: 'balance', label: 'Balance', type: 'money' }, { key: 'last_payment', label: 'Last Payment', type: 'date' }]}
          totals={{ billed_total: rows.reduce((s: number, r: any) => s + +r.billed_total, 0), paid_total: rows.reduce((s: number, r: any) => s + +r.paid_total, 0), balance: rows.reduce((s: number, r: any) => s + +r.balance, 0) }} />
      </div>
      <DataTable rows={rows} foot onRow={(r: any) => go('/customers/' + r.id)} empty="No customers in this list."
        cols={[{ key: 'name', label: 'Customer', render: (r: any) => <div><b>{r.name}</b><div className="small muted">{r.code} · {phone(r.mobile)}</div></div> }, { key: 'area_name', label: 'Area', hideSm: true }, { key: 'billed_total', label: 'Billed', type: 'money', total: true, hideSm: true }, { key: 'paid_total', label: 'Paid', type: 'money', total: true }, { key: 'balance', label: 'Balance', type: 'money', total: true }, { key: 'last_payment', label: 'Last payment', type: 'date', hideSm: true },
          ...(k === 'unpaid' || k === 'partial' ? [{ key: 'act', label: '', render: (r: any) => <div className="btns" onClick={(e) => e.stopPropagation()}><a className="btn sm green" href={'#/payments/new?customer=' + r.id}>Receive</a><button className="btn sm wa" onClick={() => remind(r)}><Icon name="whatsapp" /></button></div> }] : [])]} />
    </>
  );
}

export function PaymentForm({ q }: { q: Record<string, string> }) {
  const { lookups, user } = useApp();
  const [customer, setCustomer] = useState<CustomerLite | null>(null);
  const [invoices, setInvoices] = useState<any[]>([]);
  const [invoice, setInvoice] = useState(q.invoice || '');
  const [date, setDate] = useState(today());
  const [amount, setAmount] = useState('');
  const [method, setMethod] = useState('Cash');
  const [reference, setReference] = useState('');
  const [by, setBy] = useState(user.staff_id ? String(user.staff_id) : '');
  const [notes, setNotes] = useState('');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  useEffect(() => { if (q.customer) loadCustomers(true).then((l) => setCustomer(l.find((c) => c.id === +q.customer) || null)).catch(toastErr); }, [q.customer]);
  useEffect(() => {
    if (!customer) { setInvoices([]); return; }
    get<any[]>('invoices', { customer_id: customer.id, status: 'open' }).then(setInvoices).catch(toastErr);
  }, [customer]);
  const prev = toNum(customer?.balance);
  const amt = toNum(amount);
  const remaining = round2(prev - amt);
  const inv = invoices.find((i) => String(i.id) === invoice);
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setErr('');
    if (!customer) return setErr('Select the customer who paid.');
    if (amt <= 0) return setErr('Enter the amount received.');
    setBusy(true);
    try {
      const r = await withDuplicateCheck((force) => post('payments', { customer_id: customer.id, invoice_id: invoice || null, payment_date: date, amount, method, reference, received_by: by || null, notes, force }));
      if (!r) return;
      invalidateCustomers();
      toast(`Payment ${r.receipt_no} saved. Remaining balance ${rs(r.balance_after)}.`);
      go('/payments/' + r.id);
    } catch (e: any) { setErr(e.message); } finally { setBusy(false); }
  };
  return (
    <form className="grid g2" onSubmit={submit}>
      <div className="card form">
        {err && <div className="alert err">{err}</div>}
        <Field label="Customer" required><CustomerPicker value={customer} onChange={(c) => { setCustomer(c); setInvoice(''); }} autoFocus={!q.customer} includeInactive /></Field>
        {customer && invoices.length > 0 && <Field label="Apply to invoice (optional)" help="If left empty the payment clears the oldest unpaid invoices first.">
          <select className="input" value={invoice} onChange={(e) => setInvoice(e.target.value)}><option value="">Oldest unpaid first (automatic)</option>{invoices.map((i) => <option key={i.id} value={i.id}>{i.invoice_no} · {dmy(i.invoice_date)} · balance {rs(i.balance)}</option>)}</select>
        </Field>}
        <div className="row2">
          <Field label="Payment date" required><input type="date" className="input" value={date} max={today()} onChange={(e) => setDate(e.target.value)} required /></Field>
          <Field label="Payment amount" required><div className="btns" style={{ flexWrap: 'nowrap' }}><div style={{ flex: 1 }}><MoneyInput value={amount} onChange={setAmount} required placeholder="0" /></div>{customer && prev > 0 && <button type="button" className="btn ghost" onClick={() => setAmount(String(inv ? +inv.balance : prev))}>Full</button>}</div></Field>
        </div>
        <div className="row2">
          <Field label="Payment method"><select className="input" value={method} onChange={(e) => setMethod(e.target.value)}>{lookups.pay_methods.map((m) => <option key={m}>{m}</option>)}</select></Field>
          <Field label="Transaction reference" help={method === 'Cash' ? '' : 'Transaction ID from bank/JazzCash/Easypaisa'}><input className="input" value={reference} onChange={(e) => setReference(e.target.value)} /></Field>
        </div>
        <div className="row2">
          <Field label="Received by"><select className="input" value={by} onChange={(e) => setBy(e.target.value)}><option value="">— Office —</option>{lookups.staff.filter((s) => s.status === 'active').map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</select></Field>
          <Field label="Notes"><input className="input" value={notes} onChange={(e) => setNotes(e.target.value)} /></Field>
        </div>
      </div>
      <div className="card">
        <h3 style={{ marginBottom: 12 }}>Balance calculation</h3>
        <div className="calc num">
          <div className="line"><span>Previous balance</span><span>{rs(prev)}</span></div>
          {inv && <div className="line small"><span className="muted">Invoice {inv.invoice_no} balance</span><span>{rs(inv.balance)}</span></div>}
          <div className="line"><span>− Payment received</span><span className="green-t">{rs(amt)}</span></div>
          <div className={'line total ' + (remaining < 0 ? 'adv' : '')}><span>{remaining < 0 ? 'Advance (credit)' : 'Remaining balance'}</span><span>{rs(Math.abs(remaining))}</span></div>
          <div className="line"><span>Type</span><Badge s={remaining > 0 ? (amt > 0 ? 'partial' : 'unpaid') : remaining < 0 ? 'blue' : 'paid'}>{amt <= 0 ? '—' : remaining > 0 ? 'Partial payment' : remaining < 0 ? 'Advance payment' : 'Full payment'}</Badge></div>
        </div>
        <div className="help" style={{ marginTop: 8 }}>An invoice is only marked paid when its full amount has been received.</div>
        <button className="btn green block lg" style={{ marginTop: 14 }} disabled={busy}><Icon name="check" /> {busy ? 'Saving…' : 'Save payment & create receipt'}</button>
      </div>
    </form>
  );
}

export function PaymentView({ id }: { id: number }) {
  const { can } = useApp();
  const { data: p, error, loading, reload } = useLoad(() => get(`payments/${id}`), [id]);
  if (error) return <ErrorBox error={error} retry={reload} />;
  if (loading || !p) return <Spinner />;
  const c = p.customer;
  const text = `Assalam-o-Alaikum ${c?.name || ''},\n\n${p.business.business_name} payment receipt ${p.receipt_no}\nDate: ${dmy(p.payment_date)}\nAmount received: ${rs(p.amount)} (${p.method})` +
    (p.balance_after !== undefined ? `\nPrevious balance: ${rs(p.balance_before)}\nRemaining balance: ${rs(p.balance_after)}` : '') + `\n\nShukriya!`;
  const voidIt = async () => {
    const reason = await ask({ title: `Void receipt ${p.receipt_no}?`, message: 'The payment stays in history but no longer counts. Invoice and customer balances are recalculated.', input: 'Reason', confirm: 'Void payment', danger: true });
    if (!reason) return;
    try { await post(`payments/${id}/void`, { reason }); invalidateCustomers(); toast('Payment voided.'); reload(); } catch (e) { toastErr(e); }
  };
  return (
    <div className="stack" style={{ maxWidth: 820 }}>
      {p.status === 'void' && <div className="alert err">This payment was voided: {p.void_reason}</div>}
      <div className="card">
        <div className="card-head">
          <DocActions make={() => receiptPdf(p)} filename={`${p.receipt_no}.pdf`} waPhone={c?.whatsapp || c?.mobile} waText={text} email={{ subject: `Payment receipt ${p.receipt_no}`, message: text, entity: 'payment', id }} />
          {can('manager') && p.status === 'active' && <button className="btn ghost" onClick={voidIt}><Icon name="x" /> Void</button>}
        </div>
        <div className="doc-preview">
          <div className="doc-head"><div><b style={{ fontSize: 17 }}>{p.business.business_name}</b><div className="small" style={{ opacity: .85 }}>Payment receipt</div></div><div style={{ textAlign: 'right' }}><b>{p.receipt_no}</b><div className="small">{dmy(p.payment_date)}</div></div></div>
          <div className="doc-body">
            <dl className="kv">
              <dt>Received from</dt><dd>{c ? <a href={'#/customers/' + c.id}>{c.name} ({c.code})</a> : 'Walk-in'}</dd>
              <dt>Method</dt><dd>{p.method}{p.reference ? ' · ' + p.reference : ''}</dd>
              {p.invoice_no && <><dt>Against invoice</dt><dd>{p.invoice_no}</dd></>}
              {p.received_by_name && <><dt>Received by</dt><dd>{p.received_by_name}</dd></>}
              {p.balance_before !== undefined && <><dt>Previous balance</dt><dd className="num">{rs(p.balance_before)}</dd></>}
              <dt>Amount received</dt><dd className="num green-t" style={{ fontSize: 18 }}>{rs(p.amount)}</dd>
              {p.balance_after !== undefined && <><dt>Remaining balance</dt><dd className="num b">{rs(p.balance_after)}</dd></>}
              {p.current_balance !== undefined && <><dt className="small">Current account balance</dt><dd className="small num">{rs(p.current_balance)}</dd></>}
            </dl>
            {p.allocations.length > 0 && <><h4 style={{ margin: '16px 0 8px' }}>Applied to</h4><div className="list">{p.allocations.map((a: any, i: number) => <div className="li" key={i}><div className="grow"><div className="t1">{a.invoice_no || 'Opening balance'}</div>{a.invoice_date && <div className="t2">{dmy(a.invoice_date)} · invoice balance now {rs(a.balance)}</div>}</div><div className="amt num">{rs(a.amount)}</div></div>)}</div></>}
            {+p.unallocated > 0 && <div className="alert info" style={{ marginTop: 10 }}>{rs(p.unallocated)} is kept as advance and will be applied to the next invoice automatically.</div>}
            {p.notes && <div className="small muted" style={{ marginTop: 10 }}>Notes: {p.notes}</div>}
          </div>
        </div>
      </div>
    </div>
  );
}

function VendorPayments() {
  const { lookups } = useApp();
  const [range, setRange] = useState<Range>(presetRange('month'));
  const [open, setOpen] = useState(false);
  const { data, error, loading, reload } = useLoad(() => get<any[]>('vendor-payments', { from: range.from, to: range.to }), [range.from, range.to]);
  const rows = data || [];
  return (
    <>
      <div className="toolbar"><DateRange value={range} onChange={setRange} /><div className="grow" /><button className="btn green" onClick={() => setOpen(true)}><Icon name="plus" /> Pay a vendor</button></div>
      <div className="card-head"><span className="sub">Money paid to suppliers</span><ExportBar title="Vendor Payments" subtitle={`${dmy(range.from)} to ${dmy(range.to)}`} filename={`vendor-payments-${range.from}`} rows={rows} cols={[{ key: 'payment_date', label: 'Date', type: 'date' }, { key: 'voucher_no', label: 'Voucher' }, { key: 'vendor_name', label: 'Vendor' }, { key: 'method', label: 'Method' }, { key: 'reference', label: 'Reference' }, { key: 'amount', label: 'Amount', type: 'money' }]} totals={{ amount: rows.reduce((s, r) => s + +r.amount, 0) }} /></div>
      {error ? <ErrorBox error={error} retry={reload} /> : loading ? <Spinner /> : <DataTable rows={rows} foot onRow={(r: any) => go('/vendors/' + r.vendor_id)} empty="No vendor payments in this period."
        cols={[{ key: 'payment_date', label: 'Date', type: 'date' }, { key: 'voucher_no', label: 'Voucher' }, { key: 'vendor_name', label: 'Vendor' }, { key: 'method', label: 'Method' }, { key: 'reference', label: 'Reference', hideSm: true }, { key: 'amount', label: 'Amount', type: 'money', total: true }]} />}
      {open && <VendorPaymentModal vendors={lookups.vendors} onClose={() => setOpen(false)} onSaved={() => { setOpen(false); reload(); }} />}
    </>
  );
}

export function VendorPaymentModal({ vendors, vendorId, onClose, onSaved }: { vendors: { id: number; name: string }[]; vendorId?: number; onClose: () => void; onSaved: () => void }) {
  const { lookups } = useApp();
  const [f, setF] = useState({ vendor_id: vendorId ? String(vendorId) : '', payment_date: today(), amount: '', method: 'Cash', reference: '', notes: '' });
  const [busy, setBusy] = useState(false);
  const save = async () => {
    setBusy(true);
    try { await post('vendor-payments', f); toast('Vendor payment saved.'); onSaved(); } catch (e) { toastErr(e); } finally { setBusy(false); }
  };
  return (
    <Modal title="Pay a vendor" onClose={onClose} footer={<><button className="btn ghost" onClick={onClose}>Cancel</button><button className="btn green" disabled={busy} onClick={save}>Save payment</button></>}>
      <div className="form">
        <Field label="Vendor" required><select className="input" value={f.vendor_id} onChange={(e) => setF({ ...f, vendor_id: e.target.value })}><option value="">— Select —</option>{vendors.map((v) => <option key={v.id} value={v.id}>{v.name}</option>)}</select></Field>
        <div className="row2"><Field label="Date"><input type="date" className="input" value={f.payment_date} onChange={(e) => setF({ ...f, payment_date: e.target.value })} /></Field><Field label="Amount" required><MoneyInput value={f.amount} onChange={(v) => setF({ ...f, amount: v })} /></Field></div>
        <div className="row2"><Field label="Method"><select className="input" value={f.method} onChange={(e) => setF({ ...f, method: e.target.value })}>{lookups.pay_methods.map((m) => <option key={m}>{m}</option>)}</select></Field><Field label="Reference"><input className="input" value={f.reference} onChange={(e) => setF({ ...f, reference: e.target.value })} /></Field></div>
        <Field label="Notes"><input className="input" value={f.notes} onChange={(e) => setF({ ...f, notes: e.target.value })} /></Field>
      </div>
    </Modal>
  );
}
