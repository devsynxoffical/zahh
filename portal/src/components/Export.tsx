import type { jsPDF } from 'jspdf';
import { useState } from 'react';
import { exportExcel, XCol } from '../lib/excel';
import { printPdf, savePdf, tablePdf } from '../lib/pdf';
import { emailPdf, shareWhatsApp } from '../lib/share';
import { Icon } from './Icon';
import { toastErr, useApp } from './ui';

/** PDF / Excel / Print for any list. */
export function ExportBar({ title, subtitle, cols, rows, totals, note, filename }: { title: string; subtitle?: string; cols: XCol[]; rows: any[]; totals?: Record<string, number>; note?: string; filename: string }) {
  const { business } = useApp();
  const [busy, setBusy] = useState(false);
  const pdf = async (mode: 'save' | 'print') => {
    setBusy(true);
    try {
      const doc = await tablePdf({ title, subtitle, columns: cols, rows, totals, note, biz: business });
      mode === 'save' ? savePdf(doc, filename + '.pdf') : printPdf(doc);
    } catch (e) { toastErr(e); } finally { setBusy(false); }
  };
  return (
    <div className="btns no-print">
      <button className="btn ghost sm" disabled={busy} onClick={() => pdf('save')}><Icon name="download" /> PDF</button>
      <button className="btn ghost sm" onClick={() => exportExcel(filename, title, cols, rows, totals, `${title}${subtitle ? ' — ' + subtitle : ''}`)}><Icon name="excel" /> Excel</button>
      <button className="btn ghost sm" disabled={busy} onClick={() => pdf('print')}><Icon name="print" /> Print</button>
    </div>
  );
}

/** Download / Print / WhatsApp / Email for one document. */
export function DocActions({ make, filename, waPhone, waText, email }: { make: () => Promise<jsPDF>; filename: string; waPhone?: string | null; waText: string; email?: { subject: string; message: string; to?: string | null; entity: string; id?: number } }) {
  const [busy, setBusy] = useState('');
  const run = async (k: string, fn: (d: jsPDF) => Promise<void> | void) => {
    setBusy(k);
    try { await fn(await make()); } catch (e) { toastErr(e); } finally { setBusy(''); }
  };
  return (
    <div className="btns no-print">
      <button className="btn" disabled={!!busy} onClick={() => run('d', (d) => { savePdf(d, filename); })}><Icon name="download" /> {busy === 'd' ? 'Preparing…' : 'Download PDF'}</button>
      <button className="btn ghost" disabled={!!busy} onClick={() => run('p', (d) => printPdf(d))}><Icon name="print" /> Print</button>
      <button className="btn wa" disabled={!!busy} onClick={() => run('w', (d) => shareWhatsApp(d, filename, waPhone, waText))}><Icon name="whatsapp" /> WhatsApp</button>
      {email && <button className="btn ghost" disabled={!!busy} onClick={() => run('e', (d) => emailPdf(d, filename, email.subject, email.message, email.to, email.entity, email.id))}><Icon name="mail" /> Email</button>}
    </div>
  );
}
