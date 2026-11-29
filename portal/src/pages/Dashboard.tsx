import { useEffect } from 'react';
import { get } from '../lib/api';
import { dmy, monthLabel, n0, rs } from '../lib/format';
import { Icon } from '../components/Icon';
import { BarChart, C, DonutChart, HBarChart, LineChart } from '../components/Charts';
import { Badge, Empty, ErrorBox, Spinner, Stat, useApp, useLoad } from '../components/ui';

export function Dashboard() {
  const { user, can, business } = useApp();
  const { data: d, error, loading, reload } = useLoad(() => get('dashboard'), []);
  // live figures: refresh when the tab regains focus and every minute
  useEffect(() => {
    const on = () => { if (document.visibilityState === 'visible') reload(); };
    document.addEventListener('visibilitychange', on);
    const t = setInterval(on, 60000);
    return () => { document.removeEventListener('visibilitychange', on); clearInterval(t); };
  }, [reload]);

  if (error) return <ErrorBox error={error} retry={reload} />;
  if (loading && !d) return <Spinner />;
  const c = d.cards;
  const full = d.full;
  const wd = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const dayName = (iso: string) => wd[(new Date(iso + 'T12:00:00Z').getUTCDay() + 6) % 7];

  return (
    <div className="stack">
      <div className="hero">
        <div className="label">Assalam-o-Alaikum, {user.name.split(' ')[0]} · Sales today</div>
        <div className="big num">{rs(c.sales_today)}</div>
        <div className="row">
          <div><small>This month</small><b className="num">{rs(c.sales_month)}</b></div>
          <div><small>Collected today</small><b className="num">{rs(c.payments_today)}</b></div>
          <div><small>Orders today</small><b>{c.orders_today}{c.pending_orders_today ? ` (+${c.pending_orders_today} pending)` : ''}</b></div>
          {full && <div><small>Profit this month</small><b className="num">{rs(c.profit_month)}</b></div>}
        </div>
      </div>

      <div className="quick">
        <a href="#/sales/new"><span><Icon name="cart" /></span>Add Daily Sale</a>
        <a href="#/payments/new"><span><Icon name="cash" /></span>Add Payment</a>
        <a href="#/customers/new"><span><Icon name="users" /></span>Add Customer</a>
        <a href="#/returns?new=1"><span><Icon name="return" /></span>Bottle Return</a>
        {can('manager') ? <a href="#/expenses?new=1"><span><Icon name="receipt" /></span>Add Expense</a> : <a href="#/deliveries"><span><Icon name="truck" /></span>Deliveries</a>}
        <a href="#/sales/new"><span><Icon name="invoice" /></span>Create Invoice</a>
      </div>

      <div className="grid g4 stats">
        <Stat icon="cart" label="Sales today" value={rs(c.sales_today)} hint={`${c.orders_today} invoices`} href="#/sales" />
        <Stat icon="chart" label="Monthly sales" value={rs(c.sales_month)} tone="green" href="#/sales" />
        {full && <Stat icon="receipt" label="Expenses (month)" value={rs(c.expenses_month)} tone="amber" hint="Incl. vendor purchases" href="#/expenses" />}
        {full && <Stat icon="wallet" label="Profit (month)" value={rs(c.profit_month)} tone={c.profit_month >= 0 ? 'green' : 'red'} hint={`Margin ${c.margin_month}%`} href="#/accounts" />}
        <Stat icon="cash" label="Payments received (month)" value={rs(c.payments_month)} tone="green" hint={`${rs(c.payments_today)} today`} href="#/payments" />
        <Stat icon="alert" label="Outstanding payments" value={rs(c.outstanding)} tone="red" hint={`${c.debtors} customers owe`} href="#/payments?tab=lists" />
        <Stat icon="truck" label="Bottles delivered (month)" value={n0(c.delivered_month)} hint={`${c.delivered_today} today`} href="#/reports/bottle-movements" />
        <Stat icon="return" label="Bottles returned (month)" value={n0(c.returned_month)} tone="green" hint={`${c.returned_today} today`} href="#/returns" />
        <Stat icon="bottle" label="Filled bottles in stock" value={n0(c.stock_full)} tone={c.stock_full < 0 ? 'red' : 'navy'} hint={`${c.stock_empty} empty in stock`} href="#/inventory" />
        <Stat icon="users" label="Bottles not returned" value={n0(c.with_customers)} tone="amber" hint={`${c.bottle_alerts} overdue customers`} href="#/returns?tab=alerts" />
        <Stat icon="users" label="Active customers" value={n0(c.active_customers)} href="#/customers" />
        <Stat icon="calendar" label="Daily orders" value={n0(c.orders_today + c.pending_orders_today)} hint={`${c.pending_orders_today} pending delivery`} href="#/deliveries" />
      </div>

      {c.bottle_alerts > 0 && <a className="alert warn" href="#/returns?tab=alerts"><Icon name="alert" size={18} /><div>{c.bottle_alerts} customer(s) have not returned bottles for {business.bottle_alert_days}+ days. Tap to view.</div></a>}

      <div className="grid g2">
        {full && <div className="card"><div className="card-head"><h3>Monthly profit &amp; loss</h3><span className="sub">Last 12 months</span></div>
          <div className="chart-box"><BarChart labels={d.monthly.map((m: any) => monthLabel(m.period))} sets={[
            { label: 'Revenue', data: d.monthly.map((m: any) => +m.revenue), color: C.blue },
            { label: 'Costs', data: d.monthly.map((m: any) => +m.expenses + +m.purchases), color: C.grey },
            { label: 'Net profit', data: d.monthly.map((m: any) => +m.net_profit), color: C.green, type: 'line' },
          ]} /></div></div>}
        <div className="card"><div className="card-head"><h3>Revenue trend</h3><span className="sub">Last 7 days</span></div>
          <div className="chart-box"><LineChart labels={d.daily.map((x: any) => dayName(x.date) + ' ' + dmy(x.date).slice(0, 5))} sets={[
            { label: 'Sales', data: d.daily.map((x: any) => +x.revenue), color: C.blue },
            { label: 'Collected', data: d.daily.map((x: any) => +x.received), color: C.green, fill: false },
          ]} /></div></div>
        <div className="card"><div className="card-head"><h3>Average bottle deliveries by day</h3><span className="sub">Last 8 weeks</span></div>
          <div className="chart-box sm"><BarChart isMoney={false} labels={d.weekday.map((w: any) => w.day)} sets={[{ label: 'Avg bottles', data: d.weekday.map((w: any) => w.avg), color: C.navy }]} /></div></div>
        <div className="card"><div className="card-head"><h3>Bottle deliveries &amp; returns</h3><span className="sub">Last 6 months</span></div>
          <div className="chart-box sm"><BarChart isMoney={false} labels={d.bottles_monthly.map((m: any) => monthLabel(m.period))} sets={[
            { label: 'Delivered', data: d.bottles_monthly.map((m: any) => m.delivered), color: C.blue },
            { label: 'Returned', data: d.bottles_monthly.map((m: any) => m.returned), color: C.green },
          ]} /></div></div>
        <div className="card"><div className="card-head"><h3>Top customers</h3><span className="sub">This month</span></div>
          {d.top_customers.length ? <div className="chart-box sm"><HBarChart labels={d.top_customers.map((x: any) => x.name)} data={d.top_customers.map((x: any) => +x.total)} /></div> : <Empty text="No sales this month yet." />}</div>
        <div className="card"><div className="card-head"><h3>Sales by delivery sector</h3><span className="sub">This month</span></div>
          {d.areas.length ? <div className="chart-box sm"><DonutChart labels={d.areas.map((x: any) => x.name)} data={d.areas.map((x: any) => +x.total)} /></div> : <Empty text="No sales this month yet." />}</div>
        {full && <div className="card"><div className="card-head"><h3>Expenses by category</h3><span className="sub">This month</span></div>
          {d.expense_categories.length ? <div className="chart-box sm"><DonutChart labels={d.expense_categories.map((x: any) => x.name)} data={d.expense_categories.map((x: any) => +x.total)} /></div> : <Empty text="No expenses this month." />}</div>}
        <div className="card"><div className="card-head"><h3>Bottle price breakdown</h3><span className="sub">This month</span></div>
          {d.bottle_breakdown.length ? <div className="list">{d.bottle_breakdown.map((b: any, i: number) => (
            <div className="li" key={i}><div className="dot"><Icon name="bottle" size={18} /></div><div className="grow"><div className="t1">{b.name}</div><div className="t2">{n0(b.qty)} sold × {rs(b.price)}</div></div><div className="amt num">{rs(b.total)}</div></div>
          ))}</div> : <Empty text="No sales this month yet." />}</div>
        <div className="card"><div className="card-head"><h3>Monthly cash inflow</h3><span className="sub">Payments actually received</span></div>
          <div className="chart-box sm"><BarChart labels={d.monthly.map((m: any) => monthLabel(m.period))} sets={[{ label: 'Cash received', data: d.monthly.map((m: any) => +m.received), color: C.green }]} /></div></div>
        {full && <div className="card"><div className="card-head"><h3>Profit margin trend</h3><span className="sub">Net profit ÷ revenue</span></div>
          <div className="chart-box sm"><LineChart suffix="%" isMoney={false} labels={d.monthly.map((m: any) => monthLabel(m.period))} sets={[{ label: 'Margin', data: d.monthly.map((m: any) => +m.margin), color: C.navy }]} /></div></div>}
      </div>

      <div className="card"><div className="card-head"><h3>Recent sales</h3><a href="#/sales" className="btn ghost sm">View all</a></div>
        {d.recent_sales.length ? <div className="list">{d.recent_sales.map((s: any) => (
          <a className="li" key={s.id} href={'#/sales/' + s.id}><div className="dot"><Icon name="invoice" size={18} /></div><div className="grow"><div className="t1">{s.customer_name}</div><div className="t2">{s.invoice_no} · {dmy(s.sale_date)}</div></div><div className="amt"><div className="num">{rs(s.total)}</div><Badge s={s.pay_status} /></div></a>
        ))}</div> : <Empty text="No sales yet." action={<a className="btn" href="#/sales/new">Add your first sale</a>} />}
      </div>
    </div>
  );
}
