import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import type { Business } from '../components/ui';
import { dmy, phone, rs } from './format';

const NAVY: [number, number, number] = [21, 39, 89];
const MUTED: [number, number, number] = [91, 107, 130];

let defaultLogo: string | null | undefined;
async function imageToDataUrl(url: string): Promise<string | null> {
  try {
    const blob = await (await fetch(url)).blob();
    return await new Promise((res) => { const r = new FileReader(); r.onload = () => res(String(r.result)); r.onerror = () => res(null); r.readAsDataURL(blob); });
  } catch { return null; }
}
async function logoFor(biz: Business): Promise<string | null> {
  if (biz.logo) return biz.logo;
  if (defaultLogo === undefined) defaultLogo = await imageToDataUrl('logo.png');
  return defaultLogo;
}

async function header(doc: jsPDF, biz: Business, title: string, right: string[]) {
  const W = doc.internal.pageSize.getWidth();
  doc.setFillColor(...NAVY);
  doc.rect(0, 0, W, 34, 'F');
  const logo = await logoFor(biz);
  let x = 12;
  if (logo) {
    doc.setFillColor(255, 255, 255);
    doc.roundedRect(11, 6, 22, 22, 3, 3, 'F');
    try { doc.addImage(logo, logo.includes('image/jpeg') ? 'JPEG' : 'PNG', 12, 7, 20, 20); } catch { /* ignore bad logo */ }
    x = 38;
  }
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold'); doc.setFontSize(15);
  doc.text(biz.business_name || 'ZAHH', x, 13);
  doc.setFont('helvetica', 'normal'); doc.setFontSize(8.5);
  const contact = [biz.business_address, [phone(biz.business_phone), biz.business_email].filter(Boolean).join('  |  ')].filter(Boolean);
  contact.forEach((l, i) => doc.text(l, x, 19 + i * 4.5));
  doc.setFont('helvetica', 'bold'); doc.setFontSize(14);
  doc.text(title, W - 12, 13, { align: 'right' });
  doc.setFont('helvetica', 'normal'); doc.setFontSize(9);
  right.forEach((l, i) => doc.text(l, W - 12, 19 + i * 4.5, { align: 'right' }));
  doc.setTextColor(20, 33, 61);
}

function footer(doc: jsPDF, text: string) {
  const W = doc.internal.pageSize.getWidth(), H = doc.internal.pageSize.getHeight();
  const pages = doc.getNumberOfPages();
  for (let i = 1; i <= pages; i++) {
    doc.setPage(i);
    doc.setFontSize(8); doc.setTextColor(...MUTED);
    if (text) doc.text(text, W / 2, H - 10, { align: 'center', maxWidth: W - 40 });
    doc.text(`Page ${i} of ${pages}`, W - 12, H - 5, { align: 'right' });
    doc.text('Generated ' + dmy(new Date().toISOString().slice(0, 10)), 12, H - 5);
  }
}

function summary(doc: jsPDF, y: number, lines: [string, string, ('bold' | 'total' | 'red' | 'green')?][]) {
  const W = doc.internal.pageSize.getWidth();
  const x1 = W - 92, x2 = W - 12;
  doc.setFontSize(10);
  for (const [l, v, style] of lines) {
    if (style === 'total') { doc.setDrawColor(...NAVY); doc.setLineWidth(0.6); doc.line(x1, y - 4, x2, y - 4); y += 1.5; }
    doc.setFont('helvetica', style ? 'bold' : 'normal');
    doc.setTextColor(...(style === 'red' ? [220, 38, 38] as [number, number, number] : style === 'green' ? [22, 163, 74] as [number, number, number] : [20, 33, 61] as [number, number, number]));
    doc.setFontSize(style === 'total' ? 12 : 10);
    doc.text(l, x1, y); doc.text(v, x2, y, { align: 'right' });
    y += style === 'total' ? 8 : 6;
  }
  doc.setTextColor(20, 33, 61);
  return y;
}

function billTo(doc: jsPDF, y: number, label: string, lines: string[]) {
  doc.setFontSize(9); doc.setTextColor(...MUTED); doc.setFont('helvetica', 'normal');
  doc.text(label, 12, y);
  doc.setTextColor(20, 33, 61);
  lines.filter(Boolean).forEach((l, i) => { doc.setFont('helvetica', i === 0 ? 'bold' : 'normal'); doc.setFontSize(i === 0 ? 12 : 9.5); doc.text(l, 12, y + 6 + i * 5, { maxWidth: 110 }); });
  return y + 6 + lines.filter(Boolean).length * 5 + 4;
}

const tableStyle = { headStyles: { fillColor: NAVY, textColor: 255, fontStyle: 'bold' as const, fontSize: 9 }, styles: { fontSize: 9, cellPadding: 2.4 }, alternateRowStyles: { fillColor: [245, 248, 252] as [number, number, number] }, margin: { left: 12, right: 12 } };

// ---------- invoice ----------
export async function invoicePdf(d: any): Promise<jsPDF> {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const inv = d.invoice, biz: Business = d.business;
  await header(doc, biz, 'INVOICE', [inv.invoice_no, 'Date: ' + dmy(inv.invoice_date), 'Status: ' + String(inv.status).toUpperCase()]);
  const c = d.customer;
  let y = billTo(doc, 44, 'BILL TO', c ? [c.name + '  (' + c.code + ')', phone(c.mobile), [c.address, c.area_name].filter(Boolean).join(', ')] : [d.walk_in_name || 'Walk-in customer', phone(d.walk_in_phone)]);
  if (d.rider_name) { doc.setFontSize(9); doc.setTextColor(...MUTED); doc.text('Delivered by: ' + d.rider_name, doc.internal.pageSize.getWidth() - 12, 50, { align: 'right' }); doc.setTextColor(20, 33, 61); }
  autoTable(doc, {
    startY: y,
    head: [['#', 'Product', 'Bottle Size', 'Qty', 'Unit Price', 'Amount']],
    body: d.items.map((it: any, i: number) => [i + 1, it.description, it.size_label || it.bottle_name || '-',
      it.unit === 'pet' ? `${it.qty} ${+it.qty === 1 ? 'pet' : 'pets'}\n(${it.bottles} bottles)` : it.unit === 'bottle' ? `${it.qty} ${+it.qty === 1 ? 'bottle' : 'bottles'}` : String(it.qty),
      it.unit === 'item' ? rs(it.unit_price) : `${rs(it.unit_price)} / ${it.unit}`, rs(it.line_total)]),
    columnStyles: { 0: { cellWidth: 9 }, 3: { halign: 'right' }, 4: { halign: 'right' }, 5: { halign: 'right' } },
    ...tableStyle,
  });
  y = (doc as any).lastAutoTable.finalY + 10;
  const lines: [string, string, any?][] = [['Subtotal', rs(d.subtotal)]];
  if (Number(d.discount) > 0) lines.push(['Discount', '- ' + rs(d.discount)]);
  if (Number(d.delivery_charges) > 0) lines.push(['Delivery charges', rs(d.delivery_charges)]);
  lines.push(['Total Amount', rs(inv.total), 'total']);
  if (c) lines.push(['Previous balance', rs(inv.previous_balance)]);
  lines.push(['Amount received', rs(inv.paid_amount), 'green']);
  lines.push(['Invoice balance', rs(inv.balance), Number(inv.balance) > 0 ? 'red' : 'bold']);
  if (c) lines.push(['Total account balance', rs(c.balance), 'bold']);
  const yEnd = summary(doc, y, lines);
  // empties & payment info on the left
  doc.setFontSize(9); doc.setTextColor(...MUTED);
  let ly = y;
  const empties = d.items.reduce((s: number, it: any) => s + Number(it.empties_collected || 0), 0);
  if (empties) { doc.text(`Empty bottles collected: ${empties}`, 12, ly); ly += 5; }
  const pets = d.items.reduce((n: number, it: any) => n + (it.unit === 'pet' ? +it.qty : 0), 0), btl = d.items.reduce((n: number, it: any) => n + +(it.bottles || 0), 0);
  if (pets || btl) { doc.text(`Total: ${pets} pets · ${btl} bottles`, 12, ly); ly += 5; }
  if (c && +c.bottles_held > 0) { doc.text(`Bottles with customer now: ${c.bottles_held}`, 12, ly); ly += 5; }
  if (d.allocations?.length) {
    doc.text('Payments applied to this invoice:', 12, ly); ly += 5;
    d.allocations.slice(0, 8).forEach((a: any) => { doc.text(`${dmy(a.payment_date)}  ${a.receipt_no}  ${a.method}  ${rs(a.amount)}`, 14, ly); ly += 4.5; });
  }
  if (d.notes) { doc.text('Notes: ' + d.notes, 12, Math.max(ly, yEnd) + 4, { maxWidth: 180 }); }
  if (d.status === 'cancelled') {
    doc.setTextColor(220, 38, 38); doc.setFontSize(40); doc.setFont('helvetica', 'bold');
    doc.text('CANCELLED', 105, 150, { align: 'center', angle: 20 });
  }
  footer(doc, biz.invoice_footer);
  return doc;
}

// ---------- payment receipt ----------
export async function receiptPdf(p: any): Promise<jsPDF> {
  const doc = new jsPDF({ unit: 'mm', format: 'a5' });
  const biz: Business = p.business;
  await header(doc, biz, 'RECEIPT', [p.receipt_no, 'Date: ' + dmy(p.payment_date)]);
  const c = p.customer;
  let y = billTo(doc, 44, 'RECEIVED FROM', c ? [c.name + '  (' + c.code + ')', phone(c.mobile), c.address] : ['Walk-in customer']);
  autoTable(doc, {
    startY: y, theme: 'plain', styles: { fontSize: 10, cellPadding: 2.2 }, margin: { left: 12, right: 12 },
    columnStyles: { 0: { textColor: MUTED }, 1: { halign: 'right', fontStyle: 'bold' } },
    body: [
      ['Payment method', p.method], ...(p.reference ? [['Reference', p.reference]] : []),
      ...(p.invoice_no ? [['Against invoice', p.invoice_no]] : []), ...(p.received_by_name ? [['Received by', p.received_by_name]] : []),
      ...(p.balance_before !== undefined ? [['Previous balance', rs(p.balance_before)]] : []),
      ['Amount received', rs(p.amount)],
      ...(p.balance_after !== undefined ? [['Remaining balance', rs(p.balance_after)]] : []),
    ],
  });
  y = (doc as any).lastAutoTable.finalY + 6;
  if (p.allocations?.length) {
    autoTable(doc, { startY: y, head: [['Applied to', 'Amount']], body: p.allocations.map((a: any) => [a.invoice_no ? `${a.invoice_no} (${dmy(a.invoice_date)})` : 'Opening balance', rs(a.amount)]).concat(Number(p.unallocated) > 0 ? [['Advance (credit for future invoices)', rs(p.unallocated)]] : []), columnStyles: { 1: { halign: 'right' } }, ...tableStyle });
  }
  if (p.status === 'void') { doc.setTextColor(220, 38, 38); doc.setFontSize(32); doc.text('VOID', 74, 120, { align: 'center', angle: 20 }); }
  footer(doc, biz.invoice_footer);
  return doc;
}

// ---------- customer statement ----------
export async function statementPdf(st: any, biz: Business): Promise<jsPDF> {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const c = st.customer;
  await header(doc, biz, 'STATEMENT', [c.code, `${dmy(st.from)} to ${dmy(st.to)}`]);
  let y = billTo(doc, 44, 'CUSTOMER', [c.name, phone(c.mobile), [c.address, c.area_name].filter(Boolean).join(', ')]);
  autoTable(doc, {
    startY: y,
    head: [['Date', 'Type', 'Reference', 'Details', 'Debit', 'Credit', 'Balance']],
    body: [['', '', '', 'Opening balance', '', '', rs(st.opening)], ...st.entries.map((e: any) => [dmy(e.date), e.type, e.ref, e.description || '', e.debit ? rs(e.debit) : '', e.credit ? rs(e.credit) : '', rs(e.balance)])],
    foot: [['', '', '', 'Totals', rs(st.total_debit), rs(st.total_credit), rs(st.closing)]],
    footStyles: { fillColor: [238, 243, 249], textColor: [20, 33, 61], fontStyle: 'bold' },
    columnStyles: { 4: { halign: 'right' }, 5: { halign: 'right' }, 6: { halign: 'right', fontStyle: 'bold' }, 3: { cellWidth: 60 } },
    ...tableStyle,
  });
  y = (doc as any).lastAutoTable.finalY + 10;
  summary(doc, y, [['Closing balance', rs(st.closing), 'total'], ['Pets bought (period)', String(st.bottles.pets)], ['Bottles bought (period)', String(st.bottles.delivered)],
    ...(+st.bottles.held > 0 ? [['Bottles with customer now', String(st.bottles.held), 'bold'] as [string, string, 'bold']] : [])]);
  footer(doc, biz.invoice_footer);
  return doc;
}

// ---------- generic table (reports, lists) ----------
export type PdfCol = { key: string; label: string; type?: string };
export async function tablePdf(o: { title: string; subtitle?: string; columns: PdfCol[]; rows: any[]; totals?: Record<string, number>; note?: string; biz: Business; landscape?: boolean }): Promise<jsPDF> {
  const landscape = o.landscape ?? o.columns.length > 6;
  const doc = new jsPDF({ unit: 'mm', format: 'a4', orientation: landscape ? 'landscape' : 'portrait' });
  await header(doc, o.biz, o.title.toUpperCase().slice(0, 34), [o.subtitle || '']);
  const fmt = (t: string | undefined, v: any) => v === null || v === undefined ? '' : t === 'money' ? rs(v) : t === 'int' ? Number(v).toLocaleString('en-US') : t === 'pct' ? Number(v).toFixed(1) + '%' : t === 'date' ? (/^\d{4}-\d{2}-\d{2}/.test(String(v)) ? dmy(String(v)) : String(v)) : t === 'phone' ? phone(v) : String(v);
  const right = (t?: string) => t === 'money' || t === 'int' || t === 'pct';
  const colStyles: Record<number, any> = {};
  o.columns.forEach((c, i) => { if (right(c.type)) colStyles[i] = { halign: 'right' }; });
  autoTable(doc, {
    startY: 42,
    head: [o.columns.map((c) => c.label)],
    body: o.rows.length ? o.rows.map((r) => o.columns.map((c) => fmt(c.type, r[c.key]))) : [[{ content: 'No records for this period.', colSpan: o.columns.length, styles: { halign: 'center', textColor: MUTED } }]],
    foot: o.totals && o.rows.length ? [o.columns.map((c, i) => i === 0 ? `Total (${o.rows.length})` : o.totals![c.key] !== undefined ? fmt(c.type, o.totals![c.key]) : '')] : undefined,
    footStyles: { fillColor: [238, 243, 249], textColor: [20, 33, 61], fontStyle: 'bold' },
    columnStyles: colStyles,
    ...tableStyle,
  });
  if (o.note) { doc.setFontSize(9); doc.setTextColor(...MUTED); doc.text(o.note, 12, (doc as any).lastAutoTable.finalY + 8, { maxWidth: doc.internal.pageSize.getWidth() - 24 }); }
  footer(doc, '');
  return doc;
}

// ---------- output helpers ----------
export const savePdf = (doc: jsPDF, filename: string) => doc.save(filename);
export function printPdf(doc: jsPDF) {
  doc.autoPrint();
  const url = doc.output('bloburl') as unknown as string;
  const w = window.open(url, '_blank');
  if (!w) { // popup blocked: print through a hidden frame
    const f = document.createElement('iframe');
    f.style.display = 'none'; f.src = url;
    document.body.appendChild(f);
    f.onload = () => f.contentWindow?.print();
  }
}
export const pdfBase64 = (doc: jsPDF) => doc.output('datauristring');
export const pdfFile = (doc: jsPDF, filename: string) => new File([doc.output('blob')], filename, { type: 'application/pdf' });
