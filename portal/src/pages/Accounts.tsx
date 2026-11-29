import { useState } from 'react';
import { get } from '../lib/api';
import { dmy, periodLabel, rs } from '../lib/format';
import { go } from '../lib/router';
import { Icon } from '../components/Icon';
import { BarChart, C } from '../components/Charts';
import { ExportBar } from '../components/Export';
import { CustomerLite, CustomerPicker, DataTable, DateRange, ErrorBox, presetRange, Range, Seg, Spinner, Stat, useLoad } from '../components/ui';

export function Accounts() {
  const [range, setRange] = useState<Range>(presetRange('month'));
  const [group, setGroup] = useState<'day' | 'month' | 'year'>('month');
  const [ledgerCust, setLedgerCust] = useState<CustomerLite | null>(null);
  const { data: a, error, loading, reload } = useLoad(() => get('accounts', { from: range.from, to: range.to }), [range.from, range.to]);
  const pl = useLoad(() => get<any[]>('accounts/pnl', { from: range.from, to: range.to, group }), [range.from, range.to, group]);
  if (error) return <ErrorBox error={error} retry={reload} />;
  if (loading || !a) return <Spinner />;
  const rows = (pl.data || []).map((r) => ({ ...r, label: periodLabel(r.period) }));
  const cols = [{ key: 'label', label: group === 'day' ? 'Date' : group === 'month' ? 'Month' : 'Year' }, { key: 'revenue', label: 'Revenue', type: 'money' }, { key: 'expenses', label: 'Expenses', type: 'money' }, { key: 'purchases', label: 'Purchases', type: 'money' }, { key: 'net_profit', label: 'Net Profit', type: 'money' }, { key: 'margin', label: 'Margin', type: 'pct' }, { key: 'received', label: 'Cash Received', type: 'money' }];
  const tot = (k: string) => rows.reduce((s, r) => s + +r[k], 0);
  const Mini = ({ t, p }: { t: string; p: any }) => (
    <div className="calc num"><b>{t}</b>
      <div className="line"><span>Revenue</span><span>{rs(p.revenue)}</span></div>
      <div className="line"><span>Costs</span><span>{rs(p.total_costs)}</span></div>
      <div className={'line total ' + (p.net_profit < 0 ? 'due' : '')}><span>Net profit</span><span>{rs(p.net_profit)}</span></div>
    </div>
  );
  return (
    <div className="stack">
      <div className="card"><div className="toolbar" style={{ marginBottom: 0 }}><DateRange value={range} onChange={setRange} /><span className="muted small">Balances (cash, bank, receivables, payables) are as of {dmy(a.to)}.</span></div></div>
      <div className="grid g4 stats">
        <Stat icon="chart" label="Total revenue" value={rs(a.revenue)} hint="Invoiced sales in period" />
        <Stat icon="receipt" label="Total expenses" value={rs(a.total_costs)} tone="amber" hint={`${rs(a.expenses)} expenses + ${rs(a.purchases)} purchases`} href="#/expenses" />
        <Stat icon="wallet" label="Gross profit" value={rs(a.gross_profit)} tone="green" hint={`After direct costs ${rs(a.direct_costs)}`} />
        <Stat icon="wallet" label="Net profit" value={rs(a.net_profit)} tone={a.net_profit >= 0 ? 'green' : 'red'} hint={`Margin ${a.margin}%`} />
        <Stat icon="cash" label="Cash in hand" value={rs(a.cash_in_hand)} tone="green" hint="Cash & other" />
        <Stat icon="wallet" label="Bank / digital balance" value={rs(a.bank_balance)} hint="Bank, JazzCash, Easypaisa" />
        <Stat icon="cash" label="Payments received" value={rs(a.payments_received)} tone="green" hint="Cash actually collected" href="#/payments" />
        <Stat icon="alert" label="Customer receivables" value={rs(a.receivables)} tone="red" hint={`${a.debtors} customers`} href="#/reports/customer-outstanding" />
        <Stat icon="invoice" label="Unpaid invoices" value={rs(a.unpaid_amount)} tone="red" hint={`${a.unpaid_invoices} invoices open`} href="#/invoices?status=open" />
        <Stat icon="store" label="Supplier payables" value={rs(a.payables)} tone="amber" href="#/vendors" />
        <Stat icon="users" label="Advance payments" value={rs(a.advances)} hint="Customer credit held" href="#/payments?tab=lists" />
        <Stat icon="cash" label="Paid to vendors" value={rs(a.vendor_payments)} hint="In period" href="#/payments?tab=vendor" />
      </div>
      <div className="grid g3"><Mini t="Today" p={a.today} /><Mini t="This month" p={a.month} /><Mini t="This year" p={a.year} /></div>
      <div className="alert info"><Icon name="shield" size={18} /><div>Revenue is counted once, when a sale is invoiced. Cash and bank only change when money is actually received or paid, so unpaid invoices are never counted as cash and later collections are not double-counted as revenue.</div></div>

      <div className="card">
        <div className="card-head"><h3>Profit &amp; loss</h3><div className="btns"><Seg value={group} onChange={setGroup} options={[['day', 'Daily'], ['month', 'Monthly'], ['year', 'Yearly']]} />
          <ExportBar title={`${group === 'day' ? 'Daily' : group === 'month' ? 'Monthly' : 'Yearly'} Profit & Loss`} subtitle={`${dmy(range.from)} to ${dmy(range.to)}`} filename={`pnl-${group}-${range.from}`} rows={rows} cols={cols} totals={{ revenue: tot('revenue'), expenses: tot('expenses'), purchases: tot('purchases'), net_profit: tot('net_profit'), received: tot('received') }} /></div></div>
        {rows.length > 0 && <div className="chart-box sm" style={{ marginBottom: 14 }}><BarChart labels={rows.map((r) => r.label)} sets={[{ label: 'Revenue', data: rows.map((r) => +r.revenue), color: C.blue }, { label: 'Costs', data: rows.map((r) => +r.expenses + +r.purchases), color: C.grey }, { label: 'Net profit', data: rows.map((r) => +r.net_profit), color: C.green, type: 'line' }]} /></div>}
        {pl.loading ? <Spinner /> : <DataTable rows={rows} foot empty="No activity in this period." cols={cols.map((c) => ({ ...c, total: c.type === 'money' })) as any} />}
      </div>

      <div className="card">
        <div className="card-head"><h3>Ledgers &amp; reports</h3></div>
        <div className="grid g2">
          <div><div className="small b" style={{ marginBottom: 6 }}>Customer ledger</div><CustomerPicker value={ledgerCust} onChange={(c) => { setLedgerCust(c); if (c) go('/customers/' + c.id); }} includeInactive /></div>
          <div className="modules">
            <a href="#/vendors"><span><Icon name="store" /></span>Vendor ledger</a>
            <a href="#/reports/daily-expenses"><span><Icon name="receipt" /></span>Expense ledger</a>
            <a href="#/reports/customer-payments"><span><Icon name="cash" /></span>Payment ledger</a>
            <a href="#/reports/cash-flow"><span><Icon name="wallet" /></span>Cash flow</a>
          </div>
        </div>
      </div>
    </div>
  );
}
