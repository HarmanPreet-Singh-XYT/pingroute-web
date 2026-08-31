"use client";

import { useEffect, useState } from "react";
import { Play, Pause, Star, Settings } from "lucide-react";
import { useTranslation } from 'react-i18next';

type Hop = {
  hop: number;
  ip: string;
  name: string;
  min: number;
  max: number;
  last: number;
  pl: number;
};

// IPs below are from RFC 5737/3849 documentation ranges (192.0.2.0/24,
// 198.51.100.0/24, 203.0.113.0/24) — reserved for examples, never routable
// to a real host, so this mock can never resemble a live-pingable target.
const baseHops: Hop[] = [
  { hop: 1, ip: "192.0.2.1", name: "mynetwork.home", min: 1, max: 3, last: 1, pl: 0 },
  { hop: 2, ip: "192.0.2.254", name: "Unknown", min: 6, max: 9, last: 7, pl: 0 },
  { hop: 5, ip: "198.51.100.17", name: "Unknown", min: 11, max: 15, last: 12, pl: 0 },
  { hop: 8, ip: "198.51.100.201", name: "Unknown", min: 14, max: 19, last: 16, pl: 0 },
  { hop: 11, ip: "203.0.113.42", name: "Unknown", min: 5, max: 8, last: 6, pl: 0 },
  { hop: 12, ip: "203.0.113.113", name: "example.com", min: 5, max: 9, last: 6, pl: 0 },
];

function jitterValue(v: number, spread: number) {
  const next = v + (Math.random() - 0.5) * spread;
  return Math.max(1, Math.round(next * 10) / 10);
}

export default function PingDashboard() {
  const { t } = useTranslation();
  const [hops, setHops] = useState<Hop[]>(baseHops);
  const [points, setPoints] = useState<number[]>(() =>
    Array.from({ length: 24 }, (_, i) => 8 + Math.sin(i / 2) * 3)
  );
  const [running, setRunning] = useState(true);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setHops((prev) =>
        prev.map((h) => ({
          ...h,
          last: jitterValue(h.last, 2.5),
          pl: Math.random() > 0.94 ? Math.min(100, h.pl + 20) : Math.max(0, h.pl - 5),
        }))
      );
      setPoints((prev) => {
        const last = prev[prev.length - 1] ?? 8;
        const next = Math.max(2, Math.min(20, last + (Math.random() - 0.5) * 4));
        return [...prev.slice(1), next];
      });
      setTick((t) => t + 1);
    }, 1000);
    return () => clearInterval(id);
  }, [running]);

  const w = 460;
  const h = 120;
  const maxVal = 22;
  const stepX = w / (points.length - 1);
  const path = points
    .map((v, i) => `${i === 0 ? "M" : "L"} ${(i * stepX).toFixed(1)} ${(h - (v / maxVal) * h).toFixed(1)}`)
    .join(" ");
  const areaPath = `${path} L ${w} ${h} L 0 ${h} Z`;

  const avgLatency = (hops.reduce((s, h) => s + h.last, 0) / hops.length).toFixed(1);
  const maxLatency = Math.max(...hops.map((h) => h.max));
  const hasLoss = hops.some((h) => h.pl > 0);

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-[0_30px_80px_-20px_rgba(0,0,0,0.35)] dark:shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)]">
      {/* Toolbar */}
      <div className="flex items-center gap-3 border-b border-border bg-surface-2 px-4 py-3">
        <button
          onClick={() => setRunning((r) => !r)}
          aria-label={running ? "Pause" : "Play"}
          className="flex h-7 w-7 items-center justify-center rounded-full bg-accent text-[#04211f] transition hover:bg-accent-2"
        >
          {running ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
        </button>
        <span className="text-xs font-medium text-muted">{t('pingdashboardTargetnameip')}</span>
        <div className="flex items-center gap-1.5 rounded-md border border-border bg-surface px-2.5 py-1 text-xs">{t('pingdashboardExamplecom')}<Star className="h-3 w-3 text-accent" fill="currentColor" />
        </div>
        <div className="ml-auto flex items-center gap-2">
          <span
            className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium ${
              hasLoss
                ? "bg-red-500/15 text-red-500"
                : "bg-accent-soft text-accent"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                hasLoss ? "bg-red-500 animate-blink" : "bg-accent animate-pulse-slow"
              }`}
            />
            {hasLoss ? t('packetLossDetected') : t('pingdashboardLive')}
          </span>
          <Settings className="h-4 w-4 text-muted" />
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 gap-px bg-border sm:grid-cols-4">
        {[
          { label: t('pingdashboardLabelhops'), value: "12" },
          { label: t('labelMaxLatency'), value: t('pingdashboardMs', { maxLatency }) },
          { label: t('labelAvgLatency'), value: t('pingdashboardMs', { avgLatency }) },
          { label: t('labelPacketLoss'), value: `${hops[hops.length - 1]?.pl ?? 0}%` },
        ].map((s) => (
          <div key={s.label} className="bg-surface px-4 py-3">
            <div className="text-[11px] text-muted">{s.label}</div>
            <div className="mt-0.5 text-lg font-semibold mono-tabular">
              {s.value}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_1fr]">
        {/* Hop table */}
        <div className="overflow-x-auto border-t border-border lg:border-t-0 lg:border-r">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-border text-muted">
                <th className="px-3 py-2 font-medium">{t('pingdashboardHop')}</th>
                <th className="px-3 py-2 font-medium">{t('pingdashboardIp')}</th>
                <th className="px-3 py-2 font-medium">{t('pingdashboardName')}</th>
                <th className="px-3 py-2 font-medium">{t('pingdashboardLast')}</th>
                <th className="px-3 py-2 font-medium">{t('pingdashboardPl')}</th>
              </tr>
            </thead>
            <tbody>
              {hops.map((row) => (
                <tr key={row.hop} className="border-b border-border/60 last:border-0">
                  <td className="px-3 py-2 text-muted">{row.hop}</td>
                  <td className="px-3 py-2 font-mono">{row.ip}</td>
                  <td className="max-w-[110px] truncate px-3 py-2 text-muted">
                    {row.name}
                  </td>
                  <td className="px-3 py-2 mono-tabular">{row.last.toFixed(1)}{t('pingdashboardMs')}</td>
                  <td
                    className={`px-3 py-2 mono-tabular ${
                      row.pl > 0 ? "text-red-500" : "text-accent"
                    }`}
                  >
                    {row.pl}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Live chart */}
        <div className="flex flex-col justify-between border-t border-border p-4 lg:border-t-0">
          <div className="mb-2 flex items-center justify-between text-[11px] text-muted">
            <span>{t('pingdashboardLatency')}</span>
            <span className="mono-tabular">{t('pingdashboardS', { tick })}</span>
          </div>
          <svg viewBox={`0 0 ${w} ${h}`} className="w-full" preserveAspectRatio="none">
            <defs>
              <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.35" />
                <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[0.25, 0.5, 0.75].map((f) => (
              <line
                key={f}
                x1="0"
                x2={w}
                y1={h * f}
                y2={h * f}
                stroke="var(--border)"
                strokeWidth="1"
              />
            ))}
            <path d={areaPath} fill="url(#areaFill)" />
            <path
              d={path}
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
