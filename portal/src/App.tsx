import { ReactNode, useCallback, useEffect, useState } from 'react';
import { get, post, setCsrf, setUnauthorizedHandler } from './lib/api';
import { initials } from './lib/format';
import { back, go, useRoute } from './lib/router';
import { Icon } from './components/Icon';
import { AppCtx, Business, canRole, Ctx, Lookups, Spinner, ToastHost, User, toastErr } from './components/ui';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { SalesList, SaleForm, SaleView } from './pages/Sales';
import { Invoices } from './pages/Invoices';
import { Customers, CustomerForm, CustomerProfile } from './pages/Customers';
import { Payments, PaymentForm, PaymentView } from './pages/Payments';
import { Expenses } from './pages/Expenses';
import { Vendors, VendorProfile } from './pages/Vendors';
import { Staff, Riders } from './pages/Staff';
import { Deliveries } from './pages/Deliveries';
import { Inventory, BottleReturns } from './pages/Bottles';
import { Accounts } from './pages/Accounts';
import { Reports, ReportView } from './pages/Reports';
import { Settings } from './pages/Settings';
import { More } from './pages/More';

type NavItem = { to: string; label: string; icon: string; role?: 'manager' | 'admin'; refill?: boolean };
const SIDEBAR: { group: string; items: NavItem[] }[] = [
  { group: 'Main', items: [
    { to: '/', label: 'Home', icon: 'home' }, { to: '/sales/new', label: 'New Sale', icon: 'plus' }, { to: '/sales', label: 'Sales', icon: 'cart' },
    { to: '/invoices', label: 'Invoices', icon: 'invoice' }, { to: '/customers', label: 'Customers', icon: 'users' }, { to: '/payments', label: 'Payments', icon: 'cash' },
  ] },
  { group: 'Delivery', items: [
    { to: '/deliveries', label: "Today's Deliveries", icon: 'truck' }, { to: '/schedule', label: 'Day Schedule', icon: 'calendar' },
    { to: '/returns', label: 'Bottle Returns', icon: 'return', refill: true }, { to: '/inventory', label: 'Stock (Pets)', icon: 'box' }, { to: '/riders', label: 'Riders & Fleet', icon: 'rider' },
  ] },
  { group: 'Business', items: [
    { to: '/accounts', label: 'Accounts', icon: 'wallet', role: 'manager' }, { to: '/expenses', label: 'Expenses', icon: 'receipt', role: 'manager' },
    { to: '/vendors', label: 'Vendors', icon: 'store', role: 'manager' }, { to: '/staff', label: 'Staff Directory', icon: 'idcard' },
    { to: '/reports', label: 'Reports', icon: 'chart' }, { to: '/settings', label: 'Settings', icon: 'settings' },
  ] },
];

function match(path: string, pattern: string): Record<string, string> | null {
  const a = path.split('/').filter(Boolean), b = pattern.split('/').filter(Boolean);
  if (a.length !== b.length) return null;
  const params: Record<string, string> = {};
  for (let i = 0; i < b.length; i++) {
    if (b[i].startsWith(':')) params[b[i].slice(1)] = a[i];
    else if (a[i] !== b[i]) return null;
  }
  return params;
}

type Route = { p: string; title: string; el: (prm: Record<string, string>, q: Record<string, string>) => ReactNode; role?: 'manager' | 'admin'; backTo?: string };
const ROUTES: Route[] = [
  { p: '/', title: 'Dashboard', el: () => <Dashboard /> },
  { p: '/more', title: 'All Modules', el: () => <More /> },
  { p: '/sales', title: 'Daily Sales', el: (_, q) => <SalesList q={q} /> },
  { p: '/sales/new', title: 'New Sale', el: (_, q) => <SaleForm q={q} />, backTo: '/sales' },
  { p: '/sales/:id', title: 'Invoice', el: (p) => <SaleView id={+p.id} />, backTo: '/sales' },
  { p: '/sales/:id/edit', title: 'Edit Sale', el: (p) => <SaleForm id={+p.id} q={{}} />, role: 'manager', backTo: '/sales' },
  { p: '/invoices', title: 'Invoices', el: (_, q) => <Invoices q={q} /> },
  { p: '/customers', title: 'Customers', el: (_, q) => <Customers q={q} /> },
  { p: '/customers/new', title: 'Add Customer', el: () => <CustomerForm />, backTo: '/customers' },
  { p: '/customers/:id', title: 'Customer Profile', el: (p) => <CustomerProfile id={+p.id} />, backTo: '/customers' },
  { p: '/customers/:id/edit', title: 'Edit Customer', el: (p) => <CustomerForm id={+p.id} />, backTo: '/customers' },
  { p: '/payments', title: 'Payments', el: (_, q) => <Payments q={q} /> },
  { p: '/payments/new', title: 'Receive Payment', el: (_, q) => <PaymentForm q={q} />, backTo: '/payments' },
  { p: '/payments/:id', title: 'Payment Receipt', el: (p) => <PaymentView id={+p.id} />, backTo: '/payments' },
  { p: '/expenses', title: 'Expenses', el: (_, q) => <Expenses q={q} />, role: 'manager' },
  { p: '/vendors', title: 'Vendors & Suppliers', el: () => <Vendors />, role: 'manager' },
  { p: '/vendors/:id', title: 'Vendor', el: (p) => <VendorProfile id={+p.id} />, role: 'manager', backTo: '/vendors' },
  { p: '/staff', title: 'Staff Directory', el: () => <Staff /> },
  { p: '/riders', title: 'Riders & Fleet', el: () => <Riders /> },
  { p: '/deliveries', title: "Today's Deliveries", el: () => <Deliveries mode="today" /> },
  { p: '/schedule', title: 'Day Schedule', el: (_, q) => <Deliveries mode="schedule" date={q.date} /> },
  { p: '/inventory', title: 'Stock (Pets)', el: () => <Inventory /> },
  { p: '/returns', title: 'Bottle Returns', el: (_, q) => <BottleReturns q={q} /> },
  { p: '/accounts', title: 'Accounts', el: () => <Accounts />, role: 'manager' },
  { p: '/reports', title: 'Reports', el: () => <Reports /> },
  { p: '/reports/:key', title: 'Report', el: (p, q) => <ReportView k={p.key} q={q} />, backTo: '/reports' },
  { p: '/settings', title: 'Settings', el: (_, q) => <Settings q={q} /> },
];

export default function App() {
  const [me, setMe] = useState<{ user: User; business: Business } | null>(null);
  const [lookups, setLookups] = useState<Lookups | null>(null);
  const [state, setState] = useState<'loading' | 'login' | 'ready' | 'not_installed'>('loading');
  const route = useRoute();

  const reloadLookups = useCallback(async () => setLookups(await get<Lookups>('lookups')), []);
  const reloadMe = useCallback(async () => {
    const d = await get('auth/me');
    setCsrf(d.csrf);
    setMe({ user: d.user, business: d.business });
  }, []);
  const boot = useCallback(async () => {
    try {
      await reloadMe();
      await reloadLookups();
      setState('ready');
    } catch (e: any) {
      if (e?.data?.code === 'not_installed') setState('not_installed');
      else setState('login');
    }
  }, [reloadMe, reloadLookups]);
  useEffect(() => { setUnauthorizedHandler(() => setState('login')); boot(); }, [boot]);

  if (state === 'loading') return <div style={{ paddingTop: 120 }}><Spinner /></div>;
  if (state === 'not_installed') { window.location.replace('api/install.php'); return (
    <div className="login"><div className="card"><h2>Setup required</h2><p className="muted">The portal is not connected to a database yet.</p><a className="btn block lg" href="api/install.php">Run setup</a></div></div>
  ); }
  if (state === 'login' || !me || !lookups) return <><Login onDone={boot} /><ToastHost /></>;

  const ctx: Ctx = {
    user: me.user, business: me.business, lookups, reloadLookups, reloadMe,
    can: (r) => canRole(me.user, r),
    logout: async () => { try { await post('auth/logout'); } catch (e) { toastErr(e); } setState('login'); go('/'); },
  };

  let found: { r: Route; prm: Record<string, string> } | null = null;
  for (const r of ROUTES) { const m = match(route.path, r.p); if (m) { found = { r, prm: m }; break; } }
  const allowed = found && (!found.r.role || ctx.can(found.r.role));
  const title = found ? found.r.title : 'Not found';
  const isActive = (to: string) => to === '/' ? route.path === '/' : route.path === to || (route.path.startsWith(to + '/') && !SIDEBAR.some((g) => g.items.some((i) => i.to !== to && i.to.startsWith(to) && route.path.startsWith(i.to))));

  const bottom: NavItem[] = [
    { to: '/', label: 'Home', icon: 'home' }, { to: '/sales', label: 'Sales', icon: 'cart' }, { to: '/customers', label: 'Customers', icon: 'users' },
    ctx.can('manager') ? { to: '/accounts', label: 'Accounts', icon: 'wallet' } : { to: '/payments', label: 'Payments', icon: 'cash' },
    { to: '/reports', label: 'Reports', icon: 'chart' },
  ];

  return (
    <AppCtx.Provider value={ctx}>
      <div className="shell">
        <aside className="sidebar">
          <div className="brand"><img src={me.business.logo || 'logo.png'} alt="" /><div><b>{me.business.business_name}</b><small>Management Portal</small></div></div>
          <nav className="nav">
            {SIDEBAR.map((g) => (
              <div key={g.group}>
                <div className="group">{g.group}</div>
                {g.items.filter((i) => (!i.role || ctx.can(i.role)) && (!i.refill || lookups.has_returnable)).map((i) => <a key={i.to} href={'#' + i.to} className={isActive(i.to) ? 'active' : ''}><Icon name={i.icon} />{i.label}</a>)}
              </div>
            ))}
          </nav>
          <div style={{ padding: 12 }}><button className="btn ghost block" onClick={ctx.logout}><Icon name="logout" /> Log out</button></div>
        </aside>
        <div className="main">
          <header className="topbar">
            {found?.r.backTo || (route.path !== '/' && !bottom.some((b) => b.to === route.path)) ? (
              <button className="back" onClick={() => back(found?.r.backTo || '/')} aria-label="Back"><Icon name="back" size={20} /></button>
            ) : <img className="mobile-brand" src={me.business.logo || 'logo.png'} alt="" />}
            <h1>{title}</h1>
            <a className="back show-sm" href="#/more" aria-label="All modules"><Icon name="grid" size={18} /></a>
            <div className="user"><span>{me.user.name}</span><a href="#/settings?tab=account" className="avatar" title="My account" style={{ color: '#fff' }}>{initials(me.user.name)}</a></div>
          </header>
          <main className="content">
            {!found && <div className="card">Page not found. <a href="#/">Go to dashboard</a></div>}
            {found && !allowed && <div className="card"><b>No access.</b> <span className="muted">Your account ({me.user.role}) cannot open this page. Ask an admin.</span></div>}
            {found && allowed && <div key={route.path + JSON.stringify(route.query)}>{found.r.el(found.prm, route.query)}</div>}
          </main>
        </div>
        <nav className="bottomnav">
          {bottom.map((b) => <a key={b.to} href={'#' + b.to} className={isActive(b.to) ? 'active' : ''}><Icon name={b.icon} />{b.label}</a>)}
        </nav>
      </div>
      <ToastHost />
    </AppCtx.Provider>
  );
}

