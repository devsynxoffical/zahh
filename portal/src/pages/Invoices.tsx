import { useMemo, useState } from 'react';
import { get } from '../lib/api';
import { dmy, rs } from '../lib/format';
import { go } from '../lib/router';
import { ExportBar } from '../components/Export';
import { Badge, Col, DataTable, DateRange, ErrorBox, presetRange, Range, Seg, Spinner, useLoad } from '../components/ui';

export function Invoices({ q }: { q: Record<string, string> }) {
  const [status, setStatus] = useState(q.status || '');
  const [range, setRange] = useState<Range>(presetRange(q.range || 'month'));
  const [search, setSearch] = useState('');
  const { data, error, loading, reload } = useLoad(() => get<any[]>('invoices', { status, from: range.from, to: range.to, q: search.length >= 2 ? search : '' }), [status, range.from, range.to, search.length >= 2 ? search : '']);
  const rows = useMemo(() => data || [], [data]);
  const cols: Col<any>[] = [
    { key: 'invoice_no', label: 'Invoice', render: (r) => <b>{r.invoice_no}</b> },
    { key: 'invoice_date', label: 'Date', type: 'date' },
    { key: 'customer_name', label: 'Customer' },
    { key: 'customer_mobile', label: 'Phone', type: 'phone', hideSm: true },
    { key: 'total', label: 'Total', type: 'money', total: true },
    { key: 'paid_amount', label: 'Received', type: 'money', total: true, hideSm: true },
    { key: 'balance', label: 'Balance', type: 'money', total: true },
    { key: 'status', label: 'Status', render: (r) => <Badge s={r.status} /> },
  ];
  const t = (k: string) => rows.reduce((s, r) => s + Number(r[k] || 0), 0);
  return (
    <div className="card">
      <div className="toolbar">
        <Seg value={status as any} onChange={setStatus} options={[['', 'All'], ['paid', 'Paid'], ['partial', 'Partially paid'], ['unpaid', 'Unpaid'], ['cancelled', 'Cancelled']]} />
        <DateRange value={range} onChange={setRange} />
        <input className="input grow" placeholder="Search by invoice number or customer name…" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>
      <div className="card-head"><span className="sub">{rows.length} invoices · {dmy(range.from)} – {dmy(range.to)}</span>
        <ExportBar title="Invoices" subtitle={`${dmy(range.from)} to ${dmy(range.to)}${status ? ' · ' + status : ''}`} filename={`invoices-${range.from}-${range.to}`} rows={rows}
          cols={[{ key: 'invoice_no', label: 'Invoice' }, { key: 'invoice_date', label: 'Date', type: 'date' }, { key: 'customer_name', label: 'Customer' }, { key: 'customer_mobile', label: 'Phone', type: 'phone' }, { key: 'total', label: 'Total', type: 'money' }, { key: 'paid_amount', label: 'Received', type: 'money' }, { key: 'balance', label: 'Balance', type: 'money' }, { key: 'status', label: 'Status' }]}
          totals={{ total: t('total'), paid_amount: t('paid_amount'), balance: t('balance') }} />
      </div>
      {error ? <ErrorBox error={error} retry={reload} /> : loading ? <Spinner /> : <DataTable cols={cols} rows={rows} foot onRow={(r) => go('/sales/' + r.sale_id)} empty="No invoices match." />}
      <div className="help" style={{ marginTop: 10 }}>Open an invoice to reprint, download the PDF or share it on WhatsApp. Outstanding total: {rs(t('balance'))}.</div>
    </div>
  );
}
