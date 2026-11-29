import { ArcElement, BarElement, CategoryScale, Chart as ChartJS, Filler, Legend, LinearScale, LineElement, PointElement, Tooltip } from 'chart.js';
import { Bar, Doughnut, Line } from 'react-chartjs-2';
import { rs } from '../lib/format';

ChartJS.register(ArcElement, BarElement, CategoryScale, LinearScale, LineElement, PointElement, Tooltip, Legend, Filler);
ChartJS.defaults.font.family = "'Plus Jakarta Sans', system-ui, sans-serif";
ChartJS.defaults.color = '#5b6b82';

export const C = { navy: '#0b2a5b', blue: '#2563eb', sky: '#60a5fa', green: '#16a34a', mint: '#4ade80', amber: '#f59e0b', red: '#ef4444', grey: '#cbd5e1' };
export const PALETTE = [C.blue, C.green, C.navy, C.sky, C.mint, C.amber, '#8b5cf6', '#14b8a6', '#f97316', '#64748b', '#ec4899', '#0ea5e9'];

type DS = { label: string; data: number[]; color: string; type?: 'bar' | 'line'; fill?: boolean };
const money = (v: number | string) => rs(Number(v)).replace('Rs. ', 'Rs ');
const short = (v: number | string) => { const n = Number(v); return Math.abs(n) >= 100000 ? (n / 100000).toFixed(1) + 'L' : Math.abs(n) >= 1000 ? (n / 1000).toFixed(0) + 'k' : String(n); };

function baseOpts(isMoney: boolean, stacked = false) {
  return {
    responsive: true, maintainAspectRatio: false, interaction: { mode: 'index' as const, intersect: false },
    plugins: { legend: { position: 'bottom' as const, labels: { boxWidth: 10, boxHeight: 10, usePointStyle: true } },
      tooltip: { callbacks: { label: (c: any) => `${c.dataset.label}: ${isMoney ? money(c.parsed.y) : c.parsed.y}` } } },
    scales: { x: { grid: { display: false }, stacked }, y: { beginAtZero: true, stacked, grid: { color: '#eef2f7' }, ticks: { callback: (v: any) => isMoney ? short(v) : v } } },
  };
}

export function BarChart({ labels, sets, isMoney = true, stacked }: { labels: string[]; sets: DS[]; isMoney?: boolean; stacked?: boolean }) {
  return <Bar options={baseOpts(isMoney, stacked) as any} data={{ labels, datasets: sets.map((s) => ({ type: (s.type || 'bar') as any, label: s.label, data: s.data, backgroundColor: s.color, borderColor: s.color, borderRadius: 6, maxBarThickness: 34, tension: 0.35, pointRadius: 3, borderWidth: s.type === 'line' ? 2.5 : 0 })) as any }} />;
}
export function LineChart({ labels, sets, isMoney = true, suffix }: { labels: string[]; sets: DS[]; isMoney?: boolean; suffix?: string }) {
  const o: any = baseOpts(isMoney);
  if (suffix) { o.scales.y.ticks.callback = (v: any) => v + suffix; o.plugins.tooltip.callbacks.label = (c: any) => `${c.dataset.label}: ${c.parsed.y}${suffix}`; o.scales.y.beginAtZero = false; }
  return <Line options={o} data={{ labels, datasets: sets.map((s) => ({ label: s.label, data: s.data, borderColor: s.color, backgroundColor: s.color + '22', fill: s.fill ?? true, tension: 0.35, pointRadius: 3, pointBackgroundColor: s.color, borderWidth: 2.5 })) }} />;
}
export function DonutChart({ labels, data, isMoney = true }: { labels: string[]; data: number[]; isMoney?: boolean }) {
  return <Doughnut options={{ responsive: true, maintainAspectRatio: false, cutout: '64%', plugins: { legend: { position: 'right', labels: { boxWidth: 10, usePointStyle: true } }, tooltip: { callbacks: { label: (c: any) => `${c.label}: ${isMoney ? money(c.parsed) : c.parsed}` } } } }}
    data={{ labels, datasets: [{ data, backgroundColor: PALETTE.slice(0, data.length), borderWidth: 2, borderColor: '#fff' }] }} />;
}
export function HBarChart({ labels, data, color = C.blue, isMoney = true }: { labels: string[]; data: number[]; color?: string; isMoney?: boolean }) {
  return <Bar options={{ indexAxis: 'y', responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: { callbacks: { label: (c: any) => isMoney ? money(c.parsed.x) : String(c.parsed.x) } } },
    scales: { x: { beginAtZero: true, grid: { color: '#eef2f7' }, ticks: { callback: (v: any) => isMoney ? short(v) : v } }, y: { grid: { display: false } } } }}
    data={{ labels, datasets: [{ data, backgroundColor: color, borderRadius: 6, maxBarThickness: 22 }] }} />;
}
