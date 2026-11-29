import { useState } from 'react';
import { get, post, put } from '../lib/api';
import { phone, rs, today } from '../lib/format';
import { go } from '../lib/router';
import { Icon } from '../components/Icon';
import { ExportBar } from '../components/Export';
import { ask, Badge, DataTable, ErrorBox, Field, Modal, MoneyInput, Spinner, Tabs, toast, toastErr, useApp, useLoad } from '../components/ui';
import { VendorPaymentModal } from './Payments';

export function Vendors() {
  const [edit, setEdit] = useState<any | null>(null);
  const { data, error, loading, reload } = useLoad(() => get<any[]>('vendors'), []);
  const rows = data || [];
  const payable = rows.reduce((s, r) => s + Math.max(0, +r.balance), 0);
  return (
    <div className="card">
      <div className="toolbar"><b className="num">Total payable: {rs(payable)}</b><div className="grow" /><button className="btn green" onClick={() => setEdit({})}><Icon name="plus" /> Add Vendor</button></div>
      <div className="card-head"><span className="sub">{rows.length} vendors</span><ExportBar title="Vendors" filename={`vendors-${today()}`} rows={rows} cols={[{ key: 'name', label: 'Vendor' }, { key: 'phone', label: 'Phone', type: 'phone' }, { key: 'products', label: 'Products' }, { key: 'purchase_price', label: 'Purchase Price', type: 'money' }, { key: 'opening_balance', label: 'Previous Balance', type: 'money' }, { key: 'purchases_total', label: 'Purchases', type: 'money' }, { key: 'payments_total', label: 'Payments Made', type: 'money' }, { key: 'balance', label: 'Outstanding Payable', type: 'money' }]} totals={{ balance: payable }} /></div>
      {error ? <ErrorBox error={error} retry={reload} /> : loading ? <Spinner /> : <DataTable rows={rows} foot onRow={(v: any) => go('/vendors/' + v.id)} empty="No vendors yet."
        cols={[{ key: 'name', label: 'Vendor', render: (v: any) => <div><b>{v.name}</b><div className="small muted">{v.products}</div></div> }, { key: 'phone', label: 'Contact', type: 'phone', hideSm: true }, { key: 'purchases_total', label: 'Purchases', type: 'money', total: true, hideSm: true }, { key: 'payments_total', label: 'Paid', type: 'money', total: true, hideSm: true }, { key: 'balance', label: 'Payable', type: 'money', total: true }, { key: 'status', label: 'Status', render: (v: any) => <Badge s={v.status} /> }]} />}
      {edit && <VendorModal v={edit} onClose={() => setEdit(null)} onSaved={() => { setEdit(null); reload(); }} />}
    </div>
  );
}

function VendorModal({ v, onClose, onSaved }: { v: any; onClose: () => void; onSaved: () => void }) {
  const { reloadLookups } = useApp();
  const [f, setF] = useState({ name: v.name || '', phone: phone(v.phone), address: v.address || '', products: v.products || '', purchase_price: v.purchase_price ? String(+v.purchase_price) : '', opening_balance: v.opening_balance ? String(+v.opening_balance) : '0', status: v.status || 'active', notes: v.notes || '' });
  const [busy, setBusy] = useState(false);
  const set = (k: keyof typeof f, x: string) => setF((o) => ({ ...o, [k]: x }));
  const save = async () => {
    setBusy(true);
    try { v.id ? await put(`vendors/${v.id}`, f) : await post('vendors', f); await reloadLookups(); toast('Vendor saved.'); onSaved(); } catch (e) { toastErr(e); } finally { setBusy(false); }
  };
  return (
    <Modal title={v.id ? 'Edit vendor' : 'Add vendor'} onClose={onClose} footer={<><button className="btn ghost" onClick={onClose}>Cancel</button><button className="btn green" disabled={busy} onClick={save}>Save</button></>}>
      <div className="form">
        <div className="row2"><Field label="Vendor name" required><input className="input" value={f.name} onChange={(e) => set('name', e.target.value)} autoFocus /></Field><Field label="Contact number"><input className="input" value={f.phone} onChange={(e) => set('phone', e.target.value)} placeholder="0300 1234567" /></Field></div>
        <Field label="Address"><input className="input" value={f.address} onChange={(e) => set('address', e.target.value)} /></Field>
        <div className="row2"><Field label="Products supplied"><input className="input" value={f.products} onChange={(e) => set('products', e.target.value)} placeholder="PET bottles, caps…" /></Field><Field label="Usual purchase price"><MoneyInput value={f.purchase_price} onChange={(x) => set('purchase_price', x)} /></Field></div>
        <div className="row2"><Field label="Previous balance (we owe)" help="Negative if you paid in advance"><div className="input-group"><span className="pre">Rs.</span><input className="input num" value={f.opening_balance} onChange={(e) => set('opening_balance', e.target.value.replace(/[^\d.-]/g, ''))} /></div></Field>
          <Field label="Status"><select className="input" value={f.status} onChange={(e) => set('status', e.target.value)}><option value="active">Active</option><option value="inactive">Inactive</option></select></Field></div>
        <Field label="Notes"><input className="input" value={f.notes} onChange={(e) => set('notes', e.target.value)} /></Field>
      </div>
    </Modal>
  );
}

export function VendorProfile({ id }: { id: number }) {
  const { lookups } = useApp();
  const [tab, setTab] = useState<'ledger' | 'purchases' | 'payments'>('ledger');
  const [modal, setModal] = useState<'' | 'edit' | 'purchase' | 'pay'>('');
  const { data: v, error, loading, reload } = useLoad(() => get(`vendors/${id}`), [id]);
  if (error) return <ErrorBox error={error} retry={reload} />;
  if (loading || !v) return <Spinner />;
  const voidRow = async (kind: 'purchases' | 'vendor-payments', rowId: number) => {
    const reason = await ask({ title: 'Void this entry?', message: 'It stays in history but no longer counts in balances.', input: 'Reason', danger: true, confirm: 'Void' });
    if (!reason) return;
    try { await post(`${kind}/${rowId}/void`, { reason }); toast('Voided.'); reload(); } catch (e) { toastErr(e); }
  };
  return (
    <div className="stack">
      <div className="card"><div className="profile-head"><div className="dot"><Icon name="store" /></div><div style={{ flex: 1 }}><h2 style={{ fontSize: 20 }}>{v.name} <Badge s={v.status} /></h2><div className="small muted">{phone(v.phone)} · {v.products} · {v.address}</div></div>
        <div className="btns"><button className="btn green" onClick={() => setModal('purchase')}><Icon name="plus" /> Record purchase</button><button className="btn" onClick={() => setModal('pay')}><Icon name="cash" /> Pay vendor</button><button className="btn ghost" onClick={() => setModal('edit')}><Icon name="edit" /> Edit</button></div></div></div>
      <div className="grid g3 stats">
        <div className={'stat ' + (+v.balance > 0 ? 'red' : 'green')}><div className="ic"><Icon name="wallet" /></div><div><div className="lbl">Outstanding payable</div><div className="val num">{rs(v.balance)}</div></div></div>
        <div className="stat"><div className="ic"><Icon name="box" /></div><div><div className="lbl">Total purchases</div><div className="val num">{rs(v.purchases.filter((p: any) => p.status === 'active').reduce((s: number, p: any) => s + +p.total, 0))}</div></div></div>
        <div className="stat green"><div className="ic"><Icon name="cash" /></div><div><div className="lbl">Payments made</div><div className="val num">{rs(v.payments.filter((p: any) => p.status === 'active').reduce((s: number, p: any) => s + +p.amount, 0))}</div></div></div>
      </div>
      <div className="card">
        <Tabs value={tab} onChange={setTab} options={[['ledger', 'Vendor ledger'], ['purchases', `Purchases (${v.purchases.length})`], ['payments', `Payments (${v.payments.length})`]]} />
        {tab === 'ledger' && <>
          <div className="card-head"><span className="sub">Previous balance {rs(v.opening_balance)}</span><ExportBar title={`Vendor Ledger — ${v.name}`} filename={`vendor-ledger-${v.id}`} rows={v.ledger} cols={[{ key: 'date', label: 'Date', type: 'date' }, { key: 'type', label: 'Type' }, { key: 'ref', label: 'Ref' }, { key: 'description', label: 'Details' }, { key: 'purchase', label: 'Purchase', type: 'money' }, { key: 'payment', label: 'Payment', type: 'money' }, { key: 'balance', label: 'Balance', type: 'money' }]} /></div>
          <DataTable rows={v.ledger} empty="No transactions yet." cols={[{ key: 'date', label: 'Date', type: 'date' }, { key: 'type', label: 'Type', render: (e: any) => <Badge s={e.type === 'Payment' ? 'green' : 'blue'}>{e.type}</Badge> }, { key: 'ref', label: 'Ref.' }, { key: 'description', label: 'Details', hideSm: true }, { key: 'purchase', label: 'Purchase', type: 'money' }, { key: 'payment', label: 'Payment', type: 'money' }, { key: 'balance', label: 'Balance', type: 'money' }]} />
        </>}
        {tab === 'purchases' && <DataTable rows={v.purchases} foot rowClass={(p: any) => p.status === 'void' ? 'void' : ''} empty="No purchases."
          cols={[{ key: 'purchase_date', label: 'Date', type: 'date' }, { key: 'item', label: 'Item', render: (p: any) => <div>{p.item}{p.bottle_name && <div className="small muted">Adds {+p.qty} {p.stock_state} {p.bottle_name} to stock</div>}</div> }, { key: 'qty', label: 'Qty', type: 'int' }, { key: 'unit_price', label: 'Price', type: 'money' }, { key: 'total', label: 'Total', type: 'money', total: true }, { key: 'act', label: '', render: (p: any) => p.status === 'active' ? <button className="iconbtn" onClick={() => voidRow('purchases', p.id)}><Icon name="x" size={15} /></button> : <Badge s="void" /> }]} />}
        {tab === 'payments' && <DataTable rows={v.payments} foot rowClass={(p: any) => p.status === 'void' ? 'void' : ''} empty="No payments."
          cols={[{ key: 'payment_date', label: 'Date', type: 'date' }, { key: 'voucher_no', label: 'Voucher' }, { key: 'method', label: 'Method' }, { key: 'reference', label: 'Reference', hideSm: true }, { key: 'amount', label: 'Amount', type: 'money', total: true }, { key: 'act', label: '', render: (p: any) => p.status === 'active' ? <button className="iconbtn" onClick={() => voidRow('vendor-payments', p.id)}><Icon name="x" size={15} /></button> : <Badge s="void" /> }]} />}
      </div>
      {modal === 'edit' && <VendorModal v={v} onClose={() => setModal('')} onSaved={() => { setModal(''); reload(); }} />}
      {modal === 'pay' && <VendorPaymentModal vendors={lookups.vendors} vendorId={id} onClose={() => setModal('')} onSaved={() => { setModal(''); reload(); }} />}
      {modal === 'purchase' && <PurchaseModal vendor={v} onClose={() => setModal('')} onSaved={() => { setModal(''); reload(); }} />}
    </div>
  );
}

function PurchaseModal({ vendor, onClose, onSaved }: { vendor: any; onClose: () => void; onSaved: () => void }) {
  const { lookups } = useApp();
  const [f, setF] = useState({ purchase_date: today(), item: vendor.products || '', bottle_type_id: '', stock_state: 'empty', unit: 'bottle', qty: '1', unit_price: vendor.purchase_price ? String(+vendor.purchase_price) : '', category_id: '', notes: '' });
  const [busy, setBusy] = useState(false);
  const set = (k: keyof typeof f, x: string) => setF((o) => ({ ...o, [k]: x }));
  const total = (+f.qty || 0) * (+f.unit_price || 0);
  const save = async () => {
    setBusy(true);
    try { await post('purchases', { ...f, vendor_id: vendor.id }); toast('Purchase recorded.'); onSaved(); } catch (e) { toastErr(e); } finally { setBusy(false); }
  };
  return (
    <Modal title={`Purchase from ${vendor.name}`} onClose={onClose} footer={<><button className="btn ghost" onClick={onClose}>Cancel</button><button className="btn green" disabled={busy} onClick={save}>Save purchase ({rs(total)})</button></>}>
      <div className="form">
        <div className="row2"><Field label="Date"><input type="date" className="input" value={f.purchase_date} onChange={(e) => set('purchase_date', e.target.value)} /></Field><Field label="Item" required><input className="input" value={f.item} onChange={(e) => set('item', e.target.value)} /></Field></div>
        <div className="row2"><Field label="Quantity" required><input className="input num" inputMode="decimal" value={f.qty} onChange={(e) => set('qty', e.target.value)} /></Field><Field label="Unit price" required><MoneyInput value={f.unit_price} onChange={(x) => set('unit_price', x)} /></Field></div>
        <div className="row2">
          <Field label="Adds to stock?" help="Choose a product if you bought bottles or ready pets"><select className="input" value={f.bottle_type_id} onChange={(e) => set('bottle_type_id', e.target.value)}><option value="">No (caps, labels, other)</option>{lookups.bottle_types.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}</select></Field>
          {f.bottle_type_id ? <Field label="What arrived"><select className="input" value={f.stock_state + ':' + f.unit} onChange={(e) => { const [st, u] = e.target.value.split(':'); setF((o) => ({ ...o, stock_state: st, unit: u })); }}>
              <option value="empty:bottle">Empty bottles (qty = bottles)</option><option value="full:pet">Filled pets, ready to sell (qty = pets)</option><option value="full:bottle">Filled loose bottles (qty = bottles)</option></select></Field>
            : <Field label="Cost category"><select className="input" value={f.category_id} onChange={(e) => set('category_id', e.target.value)}><option value="">—</option>{lookups.categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></Field>}
        </div>
        <Field label="Notes"><input className="input" value={f.notes} onChange={(e) => set('notes', e.target.value)} /></Field>
        <div className="help">Purchases are added to the vendor's payable balance and counted as a cost. Pay the vendor separately with "Pay vendor".</div>
      </div>
    </Modal>
  );
}
