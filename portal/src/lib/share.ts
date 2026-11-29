import type { jsPDF } from 'jspdf';
import { post } from './api';
import { pdfBase64, pdfFile } from './pdf';
import { waNumber } from './format';
import { ask, toast, toastErr } from '../components/ui';

/** Base URL of the portal (for public invoice links). */
export function portalBase(publicUrl?: string): string {
  if (publicUrl) return publicUrl.replace(/\/?$/, '/');
  return window.location.origin + window.location.pathname.replace(/[^/]*$/, '');
}
export const invoiceLink = (token: string, publicUrl?: string) => `${portalBase(publicUrl)}api/invoice.php?t=${token}`;

export function openWhatsApp(phoneNo: string | null | undefined, text: string) {
  const n = waNumber(phoneNo);
  const url = `https://wa.me/${n}?text=${encodeURIComponent(text)}`;
  window.open(url, '_blank', 'noopener');
}

/** On phones, share the PDF file itself (WhatsApp appears in the share sheet).
 *  On desktop, open WhatsApp with the message text (which includes a link to the invoice when available). */
export async function shareWhatsApp(doc: jsPDF | null, filename: string, phoneNo: string | null | undefined, text: string) {
  if (doc && navigator.canShare) {
    const file = pdfFile(doc, filename);
    if (navigator.canShare({ files: [file] }) && /Android|iPhone|iPad/i.test(navigator.userAgent)) {
      try { await navigator.share({ files: [file], text }); return; } catch (e: any) { if (e?.name === 'AbortError') return; }
    }
  }
  openWhatsApp(phoneNo, text);
}

export async function emailPdf(doc: jsPDF, filename: string, subject: string, message: string, defaultTo: string | null | undefined, entity: string, entityId?: number) {
  const to = await ask({ title: 'Send by email', input: 'Email address', initial: defaultTo || '', placeholder: 'customer@example.com', confirm: 'Send' });
  if (!to) return;
  try {
    await post('mail', { to, subject, message, pdf: pdfBase64(doc), filename, entity, entity_id: entityId });
    toast('Email sent to ' + to);
  } catch (e) { toastErr(e); }
}
