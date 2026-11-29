import { useState } from 'react';
import { get } from '../lib/api';
import { dmy, periodLabel } from '../lib/format';
import { Icon } from '../components/Icon';
import { ExportBar } from '../components/Export';
import { CustomerLite, CustomerPicker, DataTable, DateRange, ErrorBox, presetRange, Range, Seg, Spinner, useLoad } from '../components/ui';

const ICONS: Record<string, string> = { 'daily-sales': 'cart', 'monthly-sales': 'cart', 'yearly-sales': 'cart', 'daily-expenses': 'receipt', 'monthly-expenses': 'receipt', 'net-profit': 'wallet', 'customer-outstanding': 'alert', 'customer-payments': 'cash', 'unpaid-invoices': 'invoice', 'bottle-movements': 'return', 'bottle-stock': 'bottle', 'customer-sales': 'users', 'area-sales': 'map', 'rider-performance': 'rider', 'vendor-payments': 'store', 'cash-flow': 'wallet' };
const DEFAULT_RANGE: Record<string, string> = { 'daily-sales': 'month', 'monthly-sales': 'year', 'yearly-sales': 'all', 'monthly-expenses': 'year', 'net-profit': 'year', 'unpaid-invoices': 'all', 'customer-outstanding': 'all', 'bottle-stock': 'month' };
const CUSTOMER_FILTER = ['customer-payments', 'bottle-movements'];
const NO_RANGE = ['customer-outstanding'];

export function Reports() {
  const { data, error, loading, reload } = useLoad(() => get<{ key: string; title: string }[]>('reports'), []);
  if (error) return <ErrorBox error={error} retry={reload} />;
  if (loading || !data) return <Spinner />;
  return (
    <div className="stack">
      <div className="alert info"><Icon name="chart" size={18} />Every report is built from your live records and can be filtered by date, then downloaded as PDF, exported to Excel or printed.</div>
      <div className="modules">{data.map((r, i) => <a key={r.key} href={'#/reports/' + r.key}><span><Icon name={ICONS[r.key] || 'chart'} /></span><div>{i + 1}. {r.title}</div></a>)}</div>
    </div>
  );
}

export function ReportView({ k, q }: { k: string; q: Record<string, string> }) {
  const [range, setRange] = useState<Range>(q.from ? { from: q.from, to: q.to || q.from, preset: 'custom' } : presetRange(DEFAULT_RANGE[k] || 'month'));
  const [group, setGroup] = useState<'day' | 'month' | 'year'>('month');
  const [cust, setCust] = useState<CustomerLite | null>(null);
  const { data: r, error, loading, reload } = useLoad(() => get(`reports/${k}`, { from: range.from, to: range.to, group: k === 'net-profit' ? group : undefined, customer_id: cust?.id }), [k, range.from, range.to, group, cust?.id]);
  if (error) return <ErrorBox error={error} retry={reload} />;
  const rows = (r?.rows || []).map((x: any) => ({ ...x, period: x.period ? periodLabel(x.period) : x.period }));
  const cols = (r?.columns || []).map((c: any) => ({ ...c, total: r.totals[c.key] !== undefined }));
  const subtitle = NO_RANGE.includes(k) ? 'As of ' + dmy(range.to) : `${dmy(range.from)} to ${dmy(range.to)}`;
  return (
    <div className="card">
      <div className="card-head"><h3>{r?.title || 'Report'}</h3>{r && <ExportBar title={r.title} subtitle={subtitle + (cust ? ' · ' + cust.name : '')} filename={`${k}-${range.from}-to-${range.to}`} rows={rows} cols={r.columns} totals={r.totals} note={r.note} />}</div>
      <div className="toolbar">
        {!NO_RANGE.includes(k) && <DateRange value={range} onChange={setRange} presets={['today', '7d', 'month', 'lastmonth', 'year', 'all']} />}
        {k === 'net-profit' && <Seg value={group} onChange={setGroup} options={[['day', 'Daily'], ['month', 'Monthly'], ['year', 'Yearly']]} />}
        {CUSTOMER_FILTER.includes(k) && <div style={{ minWidth: 260, flex: 1 }}><CustomerPicker value={cust} onChange={setCust} includeInactive /></div>}
      </div>
      {loading || !r ? <Spinner /> : <>
        <DataTable rows={rows} cols={cols} foot={Object.keys(r.totals).length > 0} empty="No records for this period." />
        {r.note && <div className="help" style={{ marginTop: 10, fontSize: 12.5 }}>{r.note}</div>}
      </>}
    </div>
  );
}
