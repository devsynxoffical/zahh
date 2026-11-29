import * as XLSX from 'xlsx';
import { dmy, phone } from './format';

export type XCol = { key: string; label: string; type?: string; text?: (r: any) => string | number };

/** Export rows to a real .xlsx file (numbers stay numeric so totals work in Excel). */
export function exportExcel(filename: string, sheet: string, cols: XCol[], rows: any[], totals?: Record<string, number>, title?: string) {
  const val = (c: XCol, r: any) => {
    if (c.text) return c.text(r);
    const v = r[c.key];
    if (v === null || v === undefined) return '';
    if (c.type === 'money' || c.type === 'int' || c.type === 'pct') return Number(v);
    if (c.type === 'date') return /^\d{4}-\d{2}-\d{2}/.test(String(v)) ? dmy(String(v)) : String(v);
    if (c.type === 'phone') return phone(v);
    return String(v);
  };
  const aoa: any[][] = [];
  if (title) { aoa.push([title]); aoa.push([]); }
  aoa.push(cols.map((c) => c.label + (c.type === 'money' ? ' (Rs.)' : '')));
  rows.forEach((r) => aoa.push(cols.map((c) => val(c, r))));
  if (totals) aoa.push(cols.map((c, i) => (i === 0 ? 'Total' : totals[c.key] ?? '')));
  const ws = XLSX.utils.aoa_to_sheet(aoa);
  ws['!cols'] = cols.map((c) => ({ wch: Math.min(40, Math.max(10, c.label.length + 4)) }));
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, sheet.slice(0, 31));
  XLSX.writeFile(wb, filename.endsWith('.xlsx') ? filename : filename + '.xlsx');
}
