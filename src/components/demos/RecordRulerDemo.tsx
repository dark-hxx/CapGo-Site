import React, { useEffect, useState } from 'react';
import { Video, Ruler, Pause, Play, Copy, Check } from 'lucide-react';
import { DICT, type Lang } from '../../i18n/dict';

interface Props {
  lang: Lang;
}

export default function RecordRulerDemo({ lang }: Props) {
  const t = DICT[lang].recordRuler;
  const [mode, setMode] = useState<'record' | 'ruler'>('record');
  const [paused, setPaused] = useState(false);
  const [sec, setSec] = useState(24);
  const [ripple, setRipple] = useState<{ x: number; y: number; key: number } | null>({
    x: 245,
    y: 96,
    key: 1,
  });
  const [hexCopied, setHexCopied] = useState(false);

  useEffect(() => {
    if (mode !== 'record' || paused) return;
    const timer = window.setInterval(() => setSec((s) => (s + 1) % 600), 1000);
    return () => window.clearInterval(timer);
  }, [mode, paused]);

  const mm = String(Math.floor(sec / 60)).padStart(2, '0');
  const ss = String(sec % 60).padStart(2, '0');

  const triggerRipple = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setRipple({
      x: Math.round(e.clientX - rect.left),
      y: Math.round(e.clientY - rect.top),
      key: Date.now(),
    });
  };

  const copyHex = () => {
    if (navigator.clipboard) navigator.clipboard.writeText('#2563EB').catch(() => {});
    setHexCopied(true);
    window.setTimeout(() => setHexCopied(false), 1500);
  };

  return (
    <article className="studio-card w-full rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6 min-w-0">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 font-mono-code text-xs font-semibold">
            <span className="font-bold text-[var(--brand)]">{t.num}</span>
            <span className="text-[var(--muted)]">/</span>
            <span className="inline-flex items-center gap-1.5 text-[var(--muted)]">
              {mode === 'record' ? (
                <Video className="w-3.5 h-3.5 text-[var(--brand)]" />
              ) : (
                <Ruler className="w-3.5 h-3.5 text-[var(--brand)]" />
              )}
              {t.badge}
            </span>
          </div>

          <div
            className="inline-flex p-0.5 rounded-lg border text-xs font-semibold"
            style={{ backgroundColor: 'var(--bg-muted)', borderColor: 'var(--line)' }}
          >
            <button
              type="button"
              onClick={() => setMode('record')}
              className={`px-2.5 py-1 rounded-md cursor-pointer transition-colors ${
                mode === 'record' ? 'bg-[var(--brand)] text-white' : 'text-[var(--muted)] hover:text-[var(--ink)]'
              }`}
            >
              {t.tabRecord}
            </button>
            <button
              type="button"
              onClick={() => setMode('ruler')}
              className={`px-2.5 py-1 rounded-md cursor-pointer transition-colors ${
                mode === 'ruler' ? 'bg-[var(--brand)] text-white' : 'text-[var(--muted)] hover:text-[var(--ink)]'
              }`}
            >
              {t.tabRuler}
            </button>
          </div>
        </div>

        <h3 className="mt-3.5 text-xl sm:text-2xl font-extrabold tracking-tight text-[var(--ink)]">
          {t.title}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-soft)]">{t.desc}</p>
      </div>

      {mode === 'record' ? (
        <div
          className="rounded-2xl border p-3.5 shadow-md"
          style={{ backgroundColor: 'var(--bg-elev)', borderColor: 'var(--line)' }}
        >
          {/* Floating Dark REC Pill */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-1.5 rounded-full bg-slate-900 text-white text-xs mb-3">
            <div className="flex items-center gap-2 font-mono-code">
              <span
                className={`w-2 h-2 rounded-full ${
                  paused ? 'bg-amber-400' : 'bg-rose-500 animate-pulse'
                }`}
              />
              <span className="font-bold">{paused ? 'PAUSED' : 'REC'} {mm}:{ss}</span>
            </div>
            <span className="font-mono-code text-[11px] text-slate-300 hidden sm:inline">MP4 · 60fps</span>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-slate-700 hover:bg-slate-600 text-[11px] font-semibold cursor-pointer"
            >
              {paused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
              <span>{paused ? t.resume : t.pause}</span>
            </button>
          </div>

          {/* Interactive Click Ripple Recording Canvas */}
          <div
            onClick={triggerRipple}
            className="relative h-40 rounded-xl border-2 border-dashed border-blue-500/80 p-4 flex flex-col justify-between cursor-crosshair overflow-hidden select-none"
            style={{ backgroundColor: 'var(--bg-muted)' }}
          >
            <div className="text-xs font-semibold text-[var(--ink-soft)]">{t.clickHint}</div>

            <div className="flex items-center justify-between gap-2">
              <span className="font-mono-code text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold">
                {t.audioTag}
              </span>
              <span className="px-3 py-1 rounded-lg bg-[var(--brand)] text-white text-xs font-bold shadow-xs">
                1280 × 720
              </span>
            </div>

            {ripple && (
              <div
                key={ripple.key}
                className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${ripple.x}px`, top: `${ripple.y}px` }}
              >
                <div className="w-11 h-11 rounded-full border-2 border-blue-500/70 bg-blue-500/15 flex items-center justify-center animate-ping" style={{ animationIterationCount: 1, animationDuration: '0.7s' }}>
                  <div className="w-4 h-4 rounded-full bg-blue-600/40" />
                </div>
                <div className="w-7 h-7 rounded-full border-2 border-blue-600 bg-blue-500/20 absolute inset-0 m-auto" />
              </div>
            )}
          </div>
        </div>
      ) : (
        <div
          className="rounded-2xl border overflow-hidden shadow-md"
          style={{ backgroundColor: 'var(--bg-elev)', borderColor: 'var(--line)' }}
        >
          {/* Top Edge Ruler */}
          <div className="h-6 border-b px-4 flex items-end justify-between font-mono-code text-[9.5px] text-[var(--muted)]" style={{ backgroundColor: 'var(--bg-muted)', borderColor: 'var(--line)' }}>
            <span>0</span><span>100</span><span>200</span><span>300</span><span>400</span>
          </div>
          <div className="p-4 flex flex-col gap-3">
            <div className="rounded-lg border p-2.5 text-xs font-semibold text-[var(--ink)]" style={{ backgroundColor: 'var(--bg-muted)', borderColor: 'var(--line)' }}>
              Component A · <span className="font-mono-code text-[var(--muted)]">320 × 64 px</span>
            </div>

            {/* Measurement Bar */}
            <div className="relative py-2 flex items-center justify-center">
              <div className="w-full h-0.5 bg-[var(--brand)] relative">
                <span className="absolute left-0 -top-1.5 w-0.5 h-3.5 bg-[var(--brand)]" />
                <span className="absolute right-0 -top-1.5 w-0.5 h-3.5 bg-[var(--brand)]" />
              </div>
              <span className="absolute px-2.5 py-0.5 rounded-md bg-[var(--brand)] text-white font-mono-code text-[11px] font-bold shadow">
                320 px · 0.0°
              </span>
            </div>

            <div className="text-center text-[11px] text-[var(--muted)]">{t.rulerNote}</div>

            <button
              type="button"
              onClick={copyHex}
              className="w-full rounded-xl bg-slate-900 text-white px-3.5 py-2 flex items-center justify-between font-mono-code text-xs cursor-pointer hover:bg-slate-800 transition-colors"
            >
              <span className="inline-flex items-center gap-2">
                <span className="w-3 h-3 rounded bg-blue-600 border border-white/50" />
                <span>RGB(37, 99, 235)</span>
              </span>
              <span className="inline-flex items-center gap-1 text-emerald-400 font-semibold">
                {hexCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{hexCopied ? t.copiedHex : t.copyHex}</span>
              </span>
            </button>
          </div>
        </div>
      )}
    </article>
  );
}
