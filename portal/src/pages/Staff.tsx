import { useState } from 'react';
import { get, post, put } from '../lib/api';
import { dmy, n0, phone, rs, today } from '../lib/format';
import { Icon } from '../components/Icon';
import { BarChart, C } from '../components/Charts';
import { ExportBar } from '../components/Export';
import { Badge, DataTable, DateRange, ErrorBox, Field, Modal, MoneyInput, presetRange, Range, Spinner, toast, toastErr, useApp, useLoad } from '../components/ui';

const ROLES = ['Rider', 'Driver', 'Helper', 'Filling Operator', 'Supervisor', 'Manager', 'Accountant', 'Other'];

export function Staff() {
  const { can } = useApp();
  const [edit, setEdit] = useState<any | null>(null);
  const { data, error, loading, reload } = useLoad(() => get<any[]>('staff'), []);
  const rows = data || [];
  return (
    <div className="card">
      <div className="toolbar"><span className="muted">{rows.filter((r) => r.status === 'active').length} active staff · Monthly salaries {rs(rows.filter((r) => r.status === 'active').reduce((s, r) => s + +r.salary, 0))}</span><div className="grow" />
        {can('manager') && <button className="btn green" onClick={() => setEdit({})}><Icon name="plus" /> Add Staff</button>}</div>
      <div className="card-head"><span className="sub">Salaries are paid through Expenses → "Staff salaries" (pick the staff member).</span>
        <ExportBar title="Staff Directory" filename={`staff-${today()}`} rows={rows} cols={[{ key: 'name', label: 'Name' }, { key: 'phone', label: 'Phone', type: 'phone' }, { key: 'cnic', label: 'CNIC' }, { key: 'job_role', label: 'Role' }, { key: 'salary', label: 'Salary', type: 'money' }, { key: 'joining_date', label: 'Joined', type: 'date' }, { key: 'status', label: 'Status' }]} /></div>
      {error ? <ErrorBox error={error} retry={reload} /> : loading ? <Spinner /> : <DataTable rows={rows} onRow={can('manager') ? (r: any) => setEdit(r) : undefined} empty="No staff added yet."
        cols={[{ key: 'name', label: 'Name', render: (s: any) => <div><b>{s.name}</b><div className="small muted">{s.job_role}</div></div> }, { key: 'phone', label: 'Phone', type: 'phone' }, { key: 'cnic', label: 'CNIC', hideSm: true }, { key: 'salary', label: 'Salary', type: 'money', hideSm: true }, { key: 'joining_date', label: 'Joined', type: 'date', hideSm: true }, { key: 'status', label: 'Status', render: (s: any) => <Badge s={s.status} /> }]} />}
      {edit && <StaffModal s={edit} onClose={() => setEdit(null)} onSaved={() => { setEdit(null); reload(); }} />}
    </div>
  );
}

function StaffModal({ s, onClose, onSaved }: { s: any; onClose: () => void; onSaved: () => void }) {
  const { reloadLookups } = useApp();
  const [f, setF] = useState({ name: s.name || '', phone: phone(s.phone), cnic: s.cnic || '', job_role: s.job_role || 'Rider', salary: s.salary ? String(+s.salary) : '', joining_date: s.joining_date || today(), status: s.status || 'active', notes: s.notes || '' });
  const [busy, setBusy] = useState(false);
  const set = (k: keyof typeof f, v: string) => setF((o) => ({ ...o, [k]: v }));
  const save = async () => {
    setBusy(true);
    try { s.id ? await put(`staff/${s.id}`, f) : await post('staff', f); await reloadLookups(); toast('Staff saved.'); onSaved(); } catch (e) { toastErr(e); } finally { setBusy(false); }
  };
  return (
    <Modal title={s.id ? 'Edit staff member' : 'Add staff member'} onClose={onClose} footer={<><button className="btn ghost" onClick={onClose}>Cancel</button><button className="btn green" disabled={busy} onClick={save}>Save</button></>}>
      <div className="form">
        <div className="row2"><Field label="Staff name" required><input className="input" value={f.name} onChange={(e) => set('name', e.target.value)} autoFocus /></Field><Field label="Phone number"><input className="input" value={f.phone} onChange={(e) => set('phone', e.target.value)} placeholder="0300 1234567" /></Field></div>
        <div className="row2"><Field label="CNIC (optional)"><input className="input" value={f.cnic} onChange={(e) => set('cnic', e.target.value)} placeholder="12345-1234567-1" /></Field><Field label="Job role"><select className="input" value={f.job_role} onChange={(e) => set('job_role', e.target.value)}>{ROLES.map((r) => <option key={r}>{r}</option>)}</select></Field></div>
        <div className="row3"><Field label="Monthly salary"><MoneyInput value={f.salary} onChange={(v) => set('salary', v)} /></Field><Field label="Joining date"><input type="date" className="input" value={f.joining_date} onChange={(e) => set('joining_date', e.target.value)} /></Field><Field label="Status"><select className="input" value={f.status} onChange={(e) => set('status', e.target.value)}><option value="active">Active</option><option value="inactive">Inactive</option></select></Field></div>
        <Field label="Notes"><input className="input" value={f.notes} onChange={(e) => set('notes', e.target.value)} /></Field>
      </div>
    </Modal>
  );
}

export function Riders() {
  const [range, setRange] = useState<Range>(presetRange('today'));
  const { data, error, loading, reload } = useLoad(() => get<any[]>('staff/performance', { from: range.from, to: range.to }), [range.from, range.to]);
  const rows = (data || []).filter((r) => r.job_role !== 'Accountant');
  const cols = [{ key: 'name', label: 'Staff' }, { key: 'job_role', label: 'Role' }, { key: 'sales_count', label: 'Deliveries', type: 'int' }, { key: 'bottles_delivered', label: 'Bottles Delivered', type: 'int' }, { key: 'bottles_returned', label: 'Empties Collected', type: 'int' }, { key: 'sales_total', label: 'Sales Value', type: 'money' }, { key: 'collected', label: 'Cash Collected', type: 'money' }];
  const t = (k: string) => rows.reduce((s, r) => s + +r[k], 0);
  return (
    <div className="stack">
      <div className="card">
        <div className="toolbar"><DateRange value={range} onChange={setRange} presets={['today', 'yesterday', '7d', 'month', 'lastmonth', 'year']} /><div className="grow" /><a className="btn ghost" href="#/deliveries"><Icon name="truck" /> Today's deliveries</a><a className="btn ghost" href="#/staff"><Icon name="idcard" /> Staff</a></div>
        <div className="grid g4 stats" style={{ marginBottom: 14 }}>
          <div className="stat"><div className="ic"><Icon name="truck" /></div><div><div className="lbl">Deliveries</div><div className="val">{n0(t('sales_count'))}</div></div></div>
          <div className="stat navy"><div className="ic"><Icon name="bottle" /></div><div><div className="lbl">Bottles delivered</div><div className="val">{n0(t('bottles_delivered'))}</div></div></div>
          <div className="stat green"><div className="ic"><Icon name="return" /></div><div><div className="lbl">Empties collected</div><div className="val">{n0(t('bottles_returned'))}</div></div></div>
          <div className="stat green"><div className="ic"><Icon name="cash" /></div><div><div className="lbl">Cash collected by riders</div><div className="val num">{rs(t('collected'))}</div></div></div>
        </div>
        {rows.some((r) => +r.sales_count > 0) && <div className="chart-box sm" style={{ marginBottom: 14 }}><BarChart labels={rows.map((r) => r.name)} sets={[{ label: 'Sales value', data: rows.map((r) => +r.sales_total), color: C.blue }, { label: 'Cash collected', data: rows.map((r) => +r.collected), color: C.green }]} /></div>}
        <div className="card-head"><h3>Rider-wise performance</h3><ExportBar title="Rider Performance" subtitle={`${dmy(range.from)} to ${dmy(range.to)}`} filename={`riders-${range.from}`} rows={rows} cols={cols} totals={{ sales_count: t('sales_count'), bottles_delivered: t('bottles_delivered'), bottles_returned: t('bottles_returned'), sales_total: t('sales_total'), collected: t('collected') }} /></div>
        {error ? <ErrorBox error={error} retry={reload} /> : loading ? <Spinner /> : <DataTable rows={rows} foot empty="Add riders in Staff Directory first." cols={cols.map((c) => ({ ...c, total: c.type === 'int' || c.type === 'money' })) as any} />}
      </div>
    </div>
  );
}
