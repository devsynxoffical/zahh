import { useState } from 'react';
import { get, post, put } from '../lib/api';
import { addDays, dmy, phone, rs, today } from '../lib/format';
import { go } from '../lib/router';
import { Icon } from '../components/Icon';
import { ExportBar } from '../components/Export';
import { ask, Badge, CustomerLite, CustomerPicker, Empty, ErrorBox, Field, Modal, Spinner, toast, toastErr, useApp, useLoad } from '../components/ui';

export function Deliveries({ mode, date: initial }: { mode: 'today' | 'schedule'; date?: string }) {
  const { lookups } = useApp();
  const [date, setDate] = useState(mode === 'today' ? today() : initial || addDays(today(), 1));
  const [rider, setRider] = useState('');
  const [adding, setAdding] = useState<CustomerLite | null | false>(false);
  const { data, error, loading, reload } = useLoad(() => get('orders', { date, rider_id: rider }), [date, rider]);
  const riders = lookups.staff.filter((s) => s.status === 'active');
  if (error) return <ErrorBox error={error} retry={reload} />;
  const pending = data?.orders.filter((o: any) => o.status === 'pending') || [];
  const done = data?.orders.filter((o: any) => o.status !== 'pending') || [];

  const assign = async (o: any, rid: string) => { try { await put(`orders/${o.id}`, { ...o, rider_id: rid || null }); reload(); } catch (e) { toastErr(e); } };
  const cancel = async (o: any) => { if (!(await ask({ title: `Cancel order for ${o.customer_name}?`, confirm: 'Cancel order', danger: true }))) return; try { await put(`orders/${o.id}`, { status: 'cancelled' }); reload(); } catch (e) { toastErr(e); } };
  const generate = async () => { try { const r = await post('orders/generate', { date, rider_id: rider || null }); toast(`${r.created} orders created from the weekly schedule.`); reload(); } catch (e) { toastErr(e); } };
  const deliver = (o: any) => go(`/sales/new?customer=${o.customer_id}&order=${o.id}&qty=${o.qty}&unit=${o.unit || 'pet'}${o.bottle_type_id ? '&bottle=' + o.bottle_type_id : ''}${o.rider_id ? '&rider=' + o.rider_id : ''}`);
  const quickAdd = async (c: any) => { try { await post('orders', { customer_id: c.id, order_date: date, bottle_type_id: c.bottle_type_id, qty: 1, rider_id: rider || null }); reload(); } catch (e) { toastErr(e); } };

  return (
    <div className="stack">
      <div className="card"><div className="toolbar" style={{ marginBottom: 0 }}>
        {mode === 'schedule' ? <>
          <button className="iconbtn" onClick={() => setDate(addDays(date, -1))} aria-label="Previous day"><Icon name="back" size={16} /></button>
          <input type="date" className="input" style={{ width: 'auto' }} value={date} onChange={(e) => setDate(e.target.value)} />
          <button className="iconbtn" onClick={() => setDate(addDays(date, 1))} aria-label="Next day" style={{ transform: 'scaleX(-1)' }}><Icon name="back" size={16} /></button>
          <b>{data?.weekday}</b>
        </> : <b>{data?.weekday} · {dmy(date)}</b>}
        <select className="input" style={{ width: 'auto' }} value={rider} onChange={(e) => setRider(e.target.value)}><option value="">All riders</option>{riders.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</select>
        <div className="grow" />
        <button className="btn green" onClick={() => setAdding(null)}><Icon name="plus" /> Add order</button>
        {data && <ExportBar title={`Delivery Sheet ${dmy(date)}`} subtitle={data.weekday} filename={`deliveries-${date}`} rows={pending} cols={[{ key: 'customer_name', label: 'Customer' }, { key: 'mobile', label: 'Phone', type: 'phone' }, { key: 'address', label: 'Address' }, { key: 'area_name', label: 'Area' }, { key: 'bottle_name', label: 'Product' }, { key: 'qty', label: 'Pets', type: 'int' }, { key: 'rider_name', label: 'Rider' }]} />}
      </div></div>

      {loading || !data ? <Spinner /> : <>
        <div className="card">
          <div className="card-head"><h3>Pending deliveries ({pending.length})</h3><span className="sub">{pending.filter((o: any) => o.unit !== 'bottle').reduce((s: number, o: any) => s + +o.qty, 0)} pets to deliver</span></div>
          {pending.length === 0 ? <Empty icon="truck" text="No pending orders for this day." /> : <div className="list">{pending.map((o: any) => (
            <div className="li" key={o.id} style={{ flexWrap: 'wrap' }}>
              <div className="dot"><Icon name="truck" size={18} /></div>
              <div className="grow"><a className="t1" href={'#/customers/' + o.customer_id} style={{ color: 'inherit' }}>{o.customer_name}</a><div className="t2">{o.qty} {o.unit === 'bottle' ? 'bottles' : 'pets'} of {o.bottle_name || 'product'} · {phone(o.mobile)} · {o.address}{o.area_name ? ', ' + o.area_name : ''}</div></div>
              <select className="input" style={{ width: 150 }} value={o.rider_id || ''} onChange={(e) => assign(o, e.target.value)} aria-label="Assign rider"><option value="">Assign rider…</option>{riders.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</select>
              <button className="btn green sm" onClick={() => deliver(o)}><Icon name="check" /> Deliver</button>
              <button className="iconbtn" onClick={() => cancel(o)} aria-label="Cancel"><Icon name="x" size={15} /></button>
            </div>))}</div>}
        </div>

        {data.suggested.length > 0 && <div className="card">
          <div className="card-head"><div><h3>From weekly schedule ({data.suggested.length})</h3><div className="sub">Customers who usually get water on {data.weekday} and have no order yet</div></div><button className="btn" onClick={generate}><Icon name="calendar" /> Create orders for all</button></div>
          <div className="list">{data.suggested.map((c: any) => (
            <div className="li" key={c.id}><div className="dot">{c.name[0]}</div><div className="grow"><div className="t1">{c.name}</div><div className="t2">{c.area_name || 'No area'} · {c.address} · {c.bottle_name}</div></div><button className="btn sm ghost" onClick={() => quickAdd(c)}><Icon name="plus" /> Add</button></div>))}</div>
        </div>}

        <div className="grid g2">
          <div className="card"><div className="card-head"><h3>Delivered / closed orders ({done.length})</h3></div>
            {done.length === 0 ? <div className="muted">None yet.</div> : <div className="list">{done.map((o: any) => (
              <div className="li" key={o.id}><div className="grow"><div className="t1">{o.customer_name}</div><div className="t2">{o.qty} {o.unit === 'bottle' ? 'bottles' : 'pets'} of {o.bottle_name || 'product'} · {o.rider_name || 'No rider'}{o.invoice_no ? ' · ' + o.invoice_no : ''}</div></div><Badge s={o.status} /></div>))}</div>}
          </div>
          <div className="card"><div className="card-head"><h3>Sales recorded this day ({data.sales.length})</h3><span className="sub">{rs(data.sales.reduce((s: number, x: any) => s + +x.total, 0))}</span></div>
            {data.sales.length === 0 ? <div className="muted">No sales recorded.</div> : <div className="list">{data.sales.map((s: any) => (
              <a className="li" key={s.id} href={'#/sales/' + s.id}><div className="grow"><div className="t1">{s.customer_name}</div><div className="t2">{s.invoice_no} · {s.pets} pets ({s.bottles} bottles) · {s.rider_name || 'No rider'}</div></div><div className="amt num">{rs(s.total)}</div></a>))}</div>}
          </div>
        </div>
      </>}
      {adding !== false && <OrderModal date={date} riderId={rider} onClose={() => setAdding(false)} onSaved={() => { setAdding(false); reload(); }} />}
    </div>
  );
}

function OrderModal({ date, riderId, onClose, onSaved }: { date: string; riderId: string; onClose: () => void; onSaved: () => void }) {
  const { lookups } = useApp();
  const [c, setC] = useState<CustomerLite | null>(null);
  const [f, setF] = useState({ order_date: date, bottle_type_id: '', qty: '1', rider_id: riderId, notes: '' });
  const [busy, setBusy] = useState(false);
  const save = async () => {
    if (!c) return toastErr('Select a customer.');
    setBusy(true);
    try { await post('orders', { ...f, customer_id: c.id, bottle_type_id: f.bottle_type_id || c.bottle_type_id }); toast('Order added.'); onSaved(); } catch (e) { toastErr(e); } finally { setBusy(false); }
  };
  return (
    <Modal title="New delivery order" onClose={onClose} footer={<><button className="btn ghost" onClick={onClose}>Cancel</button><button className="btn green" disabled={busy} onClick={save}>Add order</button></>}>
      <div className="form">
        <Field label="Customer" required><CustomerPicker value={c} onChange={(x) => { setC(x); if (x?.bottle_type_id) setF((o) => ({ ...o, bottle_type_id: String(x.bottle_type_id) })); }} autoFocus /></Field>
        <div className="row3">
          <Field label="Date"><input type="date" className="input" value={f.order_date} onChange={(e) => setF({ ...f, order_date: e.target.value })} /></Field>
          <Field label="Product"><select className="input" value={f.bottle_type_id} onChange={(e) => setF({ ...f, bottle_type_id: e.target.value })}><option value="">—</option>{lookups.bottle_types.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}</select></Field>
          <Field label="Pets"><input className="input num" inputMode="numeric" value={f.qty} onChange={(e) => setF({ ...f, qty: e.target.value.replace(/\D/g, '') })} /></Field>
        </div>
        <Field label="Rider"><select className="input" value={f.rider_id} onChange={(e) => setF({ ...f, rider_id: e.target.value })}><option value="">— Assign later —</option>{lookups.staff.filter((s) => s.status === 'active').map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</select></Field>
        <Field label="Notes"><input className="input" value={f.notes} onChange={(e) => setF({ ...f, notes: e.target.value })} /></Field>
      </div>
    </Modal>
  );
}
