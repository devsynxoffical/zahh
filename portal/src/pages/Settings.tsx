import { useEffect, useState } from 'react';
import { apiUrl, get, post, put } from '../lib/api';
import { dmy } from '../lib/format';
import { Icon } from '../components/Icon';
import { ask, Badge, DataTable, ErrorBox, Field, Modal, MoneyInput, Spinner, Tabs, toast, toastErr, useApp, useLoad } from '../components/ui';

type TabKey = 'account' | 'business' | 'bottles' | 'areas' | 'categories' | 'users' | 'backup' | 'audit';

export function Settings({ q }: { q: Record<string, string> }) {
  const { can } = useApp();
  const opts: [TabKey, string][] = [['account', 'My account']];
  if (can('admin')) opts.push(['business', 'Business & invoice']);
  if (can('manager')) opts.push(['bottles', 'Products & prices'], ['areas', 'Areas / sectors'], ['categories', 'Expense categories']);
  if (can('admin')) opts.push(['users', 'Users & roles'], ['backup', 'Backup & restore']);
  if (can('manager')) opts.push(['audit', 'Audit log']);
  const [tab, setTab] = useState<TabKey>((q.tab as TabKey) && opts.some((o) => o[0] === q.tab) ? (q.tab as TabKey) : can('admin') ? 'business' : 'account');
  return (
    <div className="card">
      <Tabs value={tab} onChange={setTab} options={opts} />
      {tab === 'account' && <Account />}
      {tab === 'business' && <BusinessSettings />}
      {tab === 'bottles' && <BottleTypes />}
      {tab === 'areas' && <SimpleList route="areas" label="Area / sector" />}
      {tab === 'categories' && <SimpleList route="categories" label="Expense category" direct />}
      {tab === 'users' && <Users />}
      {tab === 'backup' && <Backup />}
      {tab === 'audit' && <Audit />}
    </div>
  );
}

function Account() {
  const { user, logout } = useApp();
  const [f, setF] = useState({ current: '', new: '', confirm: '' });
  const [busy, setBusy] = useState(false);
  const save = async () => {
    if (f.new !== f.confirm) return toastErr('New passwords do not match.');
    setBusy(true);
    try { await post('auth/password', f); toast('Password changed.'); setF({ current: '', new: '', confirm: '' }); } catch (e) { toastErr(e); } finally { setBusy(false); }
  };
  return (
    <div className="grid g2">
      <div><dl className="kv"><dt>Name</dt><dd>{user.name}</dd><dt>Username</dt><dd>{user.username}</dd><dt>Role</dt><dd><Badge s="blue">{user.role}</Badge></dd></dl>
        <p className="small muted" style={{ marginTop: 14 }}>Admin: everything. Manager: all business records, reports and settings except users &amp; backups. Employee: sales, customers, payments, deliveries and stock.</p>
        <button className="btn ghost" onClick={logout}><Icon name="logout" /> Log out</button></div>
      <div className="form"><h3>Change password</h3>
        <Field label="Current password"><input type="password" className="input" value={f.current} onChange={(e) => setF({ ...f, current: e.target.value })} autoComplete="current-password" /></Field>
        <Field label="New password" help="At least 8 characters"><input type="password" className="input" value={f.new} onChange={(e) => setF({ ...f, new: e.target.value })} autoComplete="new-password" /></Field>
        <Field label="Confirm new password"><input type="password" className="input" value={f.confirm} onChange={(e) => setF({ ...f, confirm: e.target.value })} autoComplete="new-password" /></Field>
        <button className="btn" disabled={busy || !f.current || f.new.length < 8} onClick={save}>Change password</button></div>
    </div>
  );
}

function BusinessSettings() {
  const { reloadMe } = useApp();
  const { data, error, loading, reload } = useLoad(() => get('settings'), []);
  const [f, setF] = useState<any>(null);
  const [busy, setBusy] = useState(false);
  useEffect(() => { if (data) setF({ ...data, enforce_stock: data.enforce_stock === '1', email_enabled: data.email_enabled === '1' }); }, [data]);
  if (error) return <ErrorBox error={error} retry={reload} />;
  if (loading || !f) return <Spinner />;
  const set = (k: string, v: any) => setF((o: any) => ({ ...o, [k]: v }));
  const save = async () => { setBusy(true); try { await put('settings', f); await reloadMe(); toast('Settings saved.'); } catch (e) { toastErr(e); } finally { setBusy(false); } };
  const pickLogo = (file?: File) => {
    if (!file) return;
    if (!/image\/(png|jpeg)/.test(file.type)) return toastErr('Use a PNG or JPG image.');
    const img = new Image();
    img.onload = async () => { // resize to max 300px so PDFs stay small
      const s = Math.min(1, 300 / Math.max(img.width, img.height));
      const c = document.createElement('canvas'); c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
      const ctx = c.getContext('2d')!; ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height); ctx.drawImage(img, 0, 0, c.width, c.height);
      try { await post('settings/logo', { logo: c.toDataURL('image/png') }); await reloadMe(); reload(); toast('Logo updated.'); } catch (e) { toastErr(e); }
    };
    img.src = URL.createObjectURL(file);
  };
  return (
    <div className="grid g2">
      <div className="form">
        <h3>Business details (shown on invoices)</h3>
        <div className="row2"><Field label="Business name"><input className="input" value={f.business_name} onChange={(e) => set('business_name', e.target.value)} /></Field><Field label="Tagline"><input className="input" value={f.business_tagline} onChange={(e) => set('business_tagline', e.target.value)} /></Field></div>
        <div className="row2"><Field label="Phone"><input className="input" value={f.business_phone} onChange={(e) => set('business_phone', e.target.value)} /></Field><Field label="WhatsApp"><input className="input" value={f.business_whatsapp} onChange={(e) => set('business_whatsapp', e.target.value)} /></Field></div>
        <Field label="Email"><input className="input" value={f.business_email} onChange={(e) => set('business_email', e.target.value)} /></Field>
        <Field label="Address"><input className="input" value={f.business_address} onChange={(e) => set('business_address', e.target.value)} /></Field>
        <div className="row2"><Field label="Invoice number prefix" help="e.g. ZAHH- gives ZAHH-000123"><input className="input" value={f.invoice_prefix} onChange={(e) => set('invoice_prefix', e.target.value)} /></Field><Field label="Bottle alert after (days)"><input className="input num" value={f.bottle_alert_days} onChange={(e) => set('bottle_alert_days', e.target.value.replace(/\D/g, ''))} /></Field></div>
        <Field label="Invoice footer message"><textarea className="input" value={f.invoice_footer} onChange={(e) => set('invoice_footer', e.target.value)} /></Field>
        <Field label="Public portal address (optional)" help="e.g. https://yourdomain.com/portal/ — used in WhatsApp invoice links. Leave blank to use the current address."><input className="input" value={f.public_url} onChange={(e) => set('public_url', e.target.value)} /></Field>
      </div>
      <div className="form">
        <h3>Logo</h3>
        <div className="btns"><img src={f.logo || 'logo.png'} alt="" style={{ width: 64, height: 64, borderRadius: 14, objectFit: 'contain', border: '1px solid var(--line)' }} />
          <label className="btn ghost"><Icon name="upload" /> Upload logo<input type="file" accept="image/png,image/jpeg" hidden onChange={(e) => pickLogo(e.target.files?.[0])} /></label>
          {f.logo && <button className="btn ghost" onClick={async () => { await post('settings/logo', { logo: '' }); await reloadMe(); reload(); }}>Use default</button>}</div>
        <h3 style={{ marginTop: 10 }}>Opening balances</h3>
        <div className="row2"><Field label="Cash in hand when you started"><MoneyInput value={f.opening_cash} onChange={(v) => set('opening_cash', v)} /></Field><Field label="Bank / digital balance when you started"><MoneyInput value={f.opening_bank} onChange={(v) => set('opening_bank', v)} /></Field></div>
        <label className="check"><input type="checkbox" checked={f.enforce_stock} onChange={(e) => set('enforce_stock', e.target.checked)} /> Block sales when filled stock is not enough</label>
        <h3 style={{ marginTop: 10 }}>Email</h3>
        <label className="check"><input type="checkbox" checked={f.email_enabled} onChange={(e) => set('email_enabled', e.target.checked)} /> Allow sending invoices and receipts by email</label>
        <Field label="Send from address" help="Create this mailbox in cPanel → Email Accounts (e.g. billing@yourdomain.com)"><input className="input" value={f.email_from} onChange={(e) => set('email_from', e.target.value)} /></Field>
        <div className="help">Pakistan settings: currency Rs. (PKR), dates DD-MM-YYYY, time zone Asia/Karachi, phone numbers +92.</div>
        <button className="btn green lg" disabled={busy} onClick={save}><Icon name="check" /> Save settings</button>
      </div>
    </div>
  );
}

function BottleTypes() {
  const { reloadLookups } = useApp();
  const [edit, setEdit] = useState<any | null>(null);
  const { data, error, loading, reload } = useLoad(() => get<any[]>('bottle-types'), []);
  const save = async () => {
    try { edit.id ? await put(`bottle-types/${edit.id}`, edit) : await post('bottle-types', edit); await reloadLookups(); toast('Saved.'); setEdit(null); reload(); } catch (e) { toastErr(e); }
  };
  const perBottle = (e: any) => +e.pack_size > 0 && +e.default_price > 0 ? Math.round((+e.default_price / +e.pack_size) * 100) / 100 : 0;
  if (error) return <ErrorBox error={error} retry={reload} />;
  return (
    <>
      <div className="toolbar"><span className="muted">Products you sell. 1 pet = a carton of bottles. Each customer can also have their own pet price.</span><div className="grow" /><button className="btn green" onClick={() => setEdit({ name: '', size_label: '', pack_size: '6', default_price: '', bottle_price: '', returnable: 0, active: 1, sort_order: (data?.length || 0) + 1 })}><Icon name="plus" /> Add product</button></div>
      {loading ? <Spinner /> : <DataTable rows={data || []} onRow={(r) => setEdit({ ...r, default_price: String(+r.default_price), bottle_price: String(+r.bottle_price), pack_size: String(r.pack_size) })}
        cols={[{ key: 'name', label: 'Product' }, { key: 'size_label', label: 'Size' }, { key: 'pack_size', label: 'Bottles per pet', type: 'int' }, { key: 'default_price', label: 'Price per pet', type: 'money' }, { key: 'bottle_price', label: 'Price per loose bottle', type: 'money' },
          { key: 'returnable', label: 'Empties returned?', render: (r: any) => +r.returnable ? <Badge s="green">Yes — refill</Badge> : <Badge s="">No (PET)</Badge> }, { key: 'active', label: 'Status', render: (r: any) => <Badge s={+r.active ? 'active' : 'void'}>{+r.active ? 'Active' : 'Hidden'}</Badge> }]} />}
      {edit && <Modal title={edit.id ? 'Edit product' : 'Add product'} onClose={() => setEdit(null)} footer={<><button className="btn ghost" onClick={() => setEdit(null)}>Cancel</button><button className="btn green" onClick={save}>Save</button></>}>
        <div className="form">
          <div className="row2"><Field label="Product name" required><input className="input" value={edit.name} onChange={(e) => setEdit({ ...edit, name: e.target.value })} placeholder="1.5 Litre" /></Field><Field label="Size label"><input className="input" value={edit.size_label} onChange={(e) => setEdit({ ...edit, size_label: e.target.value })} placeholder="1.5 L" /></Field></div>
          <Field label="Bottles in one pet (carton)" required help="e.g. 6 for 1.5 L, 12 for 500 ml. Use 1 if sold only as single bottles."><input className="input num" inputMode="numeric" value={edit.pack_size} onChange={(e) => setEdit({ ...edit, pack_size: e.target.value.replace(/\D/g, '') })} /></Field>
          <div className="row2">
            <Field label={+edit.pack_size > 1 ? 'Price per pet' : 'Price per bottle'}><MoneyInput value={edit.default_price} onChange={(v) => setEdit({ ...edit, default_price: v })} /></Field>
            {+edit.pack_size > 1 && <Field label="Price per loose bottle" help={perBottle(edit) ? `Pet price ÷ ${edit.pack_size} = Rs. ${perBottle(edit)}` : ''}><MoneyInput value={edit.bottle_price} onChange={(v) => setEdit({ ...edit, bottle_price: v })} /></Field>}
          </div>
          <Field label="Sort order"><input className="input num" value={edit.sort_order} onChange={(e) => setEdit({ ...edit, sort_order: e.target.value.replace(/\D/g, '') })} /></Field>
          <label className="check"><input type="checkbox" checked={!!+edit.returnable} onChange={(e) => setEdit({ ...edit, returnable: e.target.checked ? 1 : 0 })} /> Refill bottle — customers return empties (leave off for PET)</label>
          <label className="check"><input type="checkbox" checked={!!+edit.active} onChange={(e) => setEdit({ ...edit, active: e.target.checked ? 1 : 0 })} /> Active (show on sale form)</label>
          {edit.id && <div className="help">Changing bottles per pet only affects new sales and how stock is shown; past invoices keep their numbers.</div>}
        </div>
      </Modal>}
    </>
  );
}

function SimpleList({ route, label, direct }: { route: string; label: string; direct?: boolean }) {
  const { reloadLookups } = useApp();
  const { data, error, loading, reload } = useLoad(() => get<any[]>(route), [route]);
  const add = async () => {
    const name = await ask({ title: 'Add ' + label.toLowerCase(), input: label, confirm: 'Add' });
    if (!name) return;
    try { await post(route, { name }); await reloadLookups(); reload(); toast('Added.'); } catch (e) { toastErr(e); }
  };
  const rename = async (r: any) => {
    const name = await ask({ title: 'Rename', input: label, initial: r.name, confirm: 'Save' });
    if (!name) return;
    try { await put(`${route}/${r.id}`, { ...r, name }); await reloadLookups(); reload(); } catch (e) { toastErr(e); }
  };
  const toggle = async (r: any, k: 'active' | 'is_direct_cost') => { try { await put(`${route}/${r.id}`, { ...r, [k]: +r[k] ? 0 : 1 }); await reloadLookups(); reload(); } catch (e) { toastErr(e); } };
  if (error) return <ErrorBox error={error} retry={reload} />;
  return (
    <>
      <div className="toolbar"><div className="grow" /><button className="btn green" onClick={add}><Icon name="plus" /> Add {label.toLowerCase()}</button></div>
      {loading ? <Spinner /> : <DataTable rows={data || []} empty="Nothing added yet."
        cols={[{ key: 'name', label }, ...(direct ? [{ key: 'is_direct_cost', label: 'Direct cost (for gross profit)', render: (r: any) => <label className="check" onClick={(e) => e.stopPropagation()}><input type="checkbox" checked={!!+r.is_direct_cost} onChange={() => toggle(r, 'is_direct_cost')} /> {+r.is_direct_cost ? 'Yes' : 'No'}</label> }] : []),
          { key: 'active', label: 'Status', render: (r: any) => <button className="btn sm ghost" onClick={() => toggle(r, 'active')}>{+r.active ? 'Active — hide' : 'Hidden — show'}</button> }, { key: 'act', label: '', render: (r: any) => <button className="iconbtn" onClick={() => rename(r)}><Icon name="edit" size={15} /></button> }]} />}
    </>
  );
}

function Users() {
  const { lookups, user } = useApp();
  const [edit, setEdit] = useState<any | null>(null);
  const { data, error, loading, reload } = useLoad(() => get<any[]>('users'), []);
  const save = async () => {
    try { edit.id ? await put(`users/${edit.id}`, edit) : await post('users', edit); toast('User saved.'); setEdit(null); reload(); } catch (e) { toastErr(e); }
  };
  if (error) return <ErrorBox error={error} retry={reload} />;
  return (
    <>
      <div className="toolbar"><span className="muted">Give each person their own login. Passwords are stored securely (hashed).</span><div className="grow" /><button className="btn green" onClick={() => setEdit({ name: '', username: '', email: '', role: 'employee', staff_id: '', active: 1, password: '' })}><Icon name="plus" /> Add user</button></div>
      {loading ? <Spinner /> : <DataTable rows={data || []} onRow={(r) => setEdit({ ...r, staff_id: r.staff_id || '', password: '' })}
        cols={[{ key: 'name', label: 'Name', render: (u: any) => <div><b>{u.name}</b>{u.id === user.id && <span className="badge blue" style={{ marginLeft: 6 }}>You</span>}<div className="small muted">{u.username}</div></div> }, { key: 'role', label: 'Role', render: (u: any) => <Badge s="blue">{u.role}</Badge> }, { key: 'staff_name', label: 'Linked staff', hideSm: true }, { key: 'last_login', label: 'Last login', type: 'date', hideSm: true }, { key: 'active', label: 'Status', render: (u: any) => <Badge s={+u.active ? 'active' : 'void'}>{+u.active ? 'Active' : 'Disabled'}</Badge> }]} />}
      {edit && <Modal title={edit.id ? 'Edit user' : 'Add user'} onClose={() => setEdit(null)} footer={<><button className="btn ghost" onClick={() => setEdit(null)}>Cancel</button><button className="btn green" onClick={save}>Save</button></>}>
        <div className="form">
          <div className="row2"><Field label="Full name" required><input className="input" value={edit.name} onChange={(e) => setEdit({ ...edit, name: e.target.value })} /></Field><Field label="Username" required><input className="input" autoCapitalize="none" value={edit.username} onChange={(e) => setEdit({ ...edit, username: e.target.value.toLowerCase() })} /></Field></div>
          <div className="row2"><Field label="Role"><select className="input" value={edit.role} onChange={(e) => setEdit({ ...edit, role: e.target.value })}><option value="employee">Employee</option><option value="manager">Manager</option><option value="admin">Admin</option></select></Field>
            <Field label="Linked staff (for riders)"><select className="input" value={edit.staff_id} onChange={(e) => setEdit({ ...edit, staff_id: e.target.value })}><option value="">—</option>{lookups.staff.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</select></Field></div>
          <Field label="Email (optional)"><input className="input" value={edit.email || ''} onChange={(e) => setEdit({ ...edit, email: e.target.value })} /></Field>
          <Field label={edit.id ? 'New password (leave blank to keep)' : 'Password'} required={!edit.id} help="At least 8 characters"><input type="password" className="input" value={edit.password} onChange={(e) => setEdit({ ...edit, password: e.target.value })} autoComplete="new-password" /></Field>
          <label className="check"><input type="checkbox" checked={!!+edit.active} onChange={(e) => setEdit({ ...edit, active: e.target.checked ? 1 : 0 })} /> Account active</label>
        </div>
      </Modal>}
    </>
  );
}

function Backup() {
  const [busy, setBusy] = useState(false);
  const restore = async (file?: File) => {
    if (!file) return;
    const sql = await file.text();
    const ok = await ask({ title: 'Restore this backup?', message: <>This <b>replaces all current data</b> with the data in <b>{file.name}</b>. Download a fresh backup first if you are unsure.</>, input: 'Type RESTORE to confirm', confirm: 'Restore now', danger: true });
    if (ok !== 'RESTORE') { if (ok) toastErr('You must type RESTORE exactly.'); return; }
    setBusy(true);
    try { const r = await post('backup/restore', { sql, confirm: 'RESTORE' }); toast(`Restore complete (${r.statements} statements). Please log in again.`); setTimeout(() => window.location.reload(), 1500); } catch (e) { toastErr(e); } finally { setBusy(false); }
  };
  return (
    <div className="grid g2">
      <div className="calc"><h3>Download backup</h3><p className="muted">A complete copy of every record (customers, sales, payments, bottles, expenses, users, settings) as a .sql file. Keep it safe — do this weekly.</p>
        <a className="btn" href={apiUrl('backup')}><Icon name="download" /> Download backup now</a>
        <p className="help">cPanel also has its own backups under Files → Backup.</p></div>
      <div className="calc"><h3>Restore from backup</h3><p className="muted">Only backups made by this portal are accepted.</p>
        <label className={'btn red' + (busy ? ' disabled' : '')}><Icon name="upload" /> {busy ? 'Restoring…' : 'Choose backup file'}<input type="file" accept=".sql" hidden disabled={busy} onChange={(e) => restore(e.target.files?.[0])} /></label></div>
    </div>
  );
}

function Audit() {
  const [entity, setEntity] = useState('');
  const { data, error, loading, reload } = useLoad(() => get<any[]>('audit', { entity }), [entity]);
  const [open, setOpen] = useState<any>(null);
  if (error) return <ErrorBox error={error} retry={reload} />;
  return (
    <>
      <div className="toolbar"><select className="input" style={{ width: 'auto' }} value={entity} onChange={(e) => setEntity(e.target.value)}><option value="">All records</option>{['sale', 'payment', 'customer', 'expense', 'bottle_return', 'bottle_movement', 'purchase', 'vendor_payment', 'vendor', 'staff', 'user', 'settings', 'database'].map((x) => <option key={x}>{x}</option>)}</select><span className="muted small">Latest 500 changes. Nothing is silently deleted.</span></div>
      {loading ? <Spinner /> : <DataTable rows={data || []} onRow={setOpen} cols={[{ key: 'created_at', label: 'When', render: (r: any) => dmy(r.created_at) }, { key: 'user_name', label: 'User' }, { key: 'action', label: 'Action', render: (r: any) => <Badge s={['delete', 'cancel', 'void'].includes(r.action) ? 'red' : r.action === 'create' ? 'green' : 'blue'}>{r.action}</Badge> }, { key: 'entity', label: 'Record' }, { key: 'entity_id', label: 'ID' }]} />}
      {open && <Modal wide title={`${open.action} ${open.entity} #${open.entity_id || ''}`} onClose={() => setOpen(null)}><pre style={{ whiteSpace: 'pre-wrap', fontSize: 12, background: '#f5f8fc', padding: 12, borderRadius: 10, maxHeight: 500, overflow: 'auto' }}>{open.details ? JSON.stringify(JSON.parse(open.details), null, 2) : 'No details'}</pre></Modal>}
    </>
  );
}
