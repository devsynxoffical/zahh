import { Icon } from '../components/Icon';
import { useApp } from '../components/ui';

export const MODULES: { to: string; label: string; icon: string; hint: string; role?: 'manager' | 'admin'; refill?: boolean }[] = [
  { to: '/sales/new', label: 'New Sale', icon: 'plus', hint: 'Record a delivery' },
  { to: '/sales', label: 'Sales', icon: 'cart', hint: 'Daily & monthly sales' },
  { to: '/invoices', label: 'Invoices', icon: 'invoice', hint: 'Search & reprint' },
  { to: '/customers', label: 'Customers', icon: 'users', hint: 'Profiles & ledgers' },
  { to: '/payments', label: 'Payments', icon: 'cash', hint: 'Collections & receipts' },
  { to: '/deliveries', label: "Today's Deliveries", icon: 'truck', hint: 'Orders for today' },
  { to: '/schedule', label: 'Day Schedule', icon: 'calendar', hint: 'Plan any day' },
  { to: '/returns', label: 'Bottle Returns', icon: 'return', hint: 'Empties & alerts', refill: true },
  { to: '/inventory', label: 'Stock (Pets)', icon: 'box', hint: 'Pets ready to sell' },
  { to: '/riders', label: 'Riders & Fleet', icon: 'rider', hint: 'Rider performance' },
  { to: '/staff', label: 'Staff Directory', icon: 'idcard', hint: 'Team & salaries' },
  { to: '/expenses', label: 'Expenses', icon: 'receipt', hint: 'Bills & spending', role: 'manager' },
  { to: '/vendors', label: 'Vendors', icon: 'store', hint: 'Suppliers & payables', role: 'manager' },
  { to: '/accounts', label: 'Accounts', icon: 'wallet', hint: 'Profit, cash & ledgers', role: 'manager' },
  { to: '/reports', label: 'Reports', icon: 'chart', hint: 'PDF & Excel reports' },
  { to: '/settings', label: 'Settings', icon: 'settings', hint: 'Prices, users, backup' },
];

export function More() {
  const { can, logout, user, lookups } = useApp();
  return (
    <div className="stack">
      <div className="modules">
        {MODULES.filter((m) => (!m.role || can(m.role)) && (!m.refill || lookups.has_returnable)).map((m) => (
          <a key={m.to} href={'#' + m.to}><span><Icon name={m.icon} size={20} /></span><div>{m.label}<br /><small>{m.hint}</small></div></a>
        ))}
      </div>
      <div className="card"><div className="btns" style={{ justifyContent: 'space-between' }}><span className="muted">Signed in as <b>{user.name}</b> ({user.role})</span><button className="btn ghost" onClick={logout}><Icon name="logout" /> Log out</button></div></div>
    </div>
  );
}
