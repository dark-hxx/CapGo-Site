import React, { useEffect, useState } from 'react';
import {
  Square,
  Circle,
  Lightbulb,
  MoveUpRight,
  Highlighter,
  Grid3X3,
  Type,
  Hash,
  ShieldAlert,
  Check,
  PenTool,
} from 'lucide-react';
import { DICT, type Lang } from '../../i18n/dict';

interface Props {
  lang: Lang;
}

const TOOL_ICONS = {
  rect: Square,
  ellipse: Circle,
  spot: Lightbulb,
  arrow: MoveUpRight,
  marker: Highlighter,
  mosaic: Grid3X3,
  text: Type,
  number: Hash,
  privacy: ShieldAlert,
} as const;

type ToolId = keyof typeof TOOL_ICONS;

export default function AnnotatePlayground({ lang }: Props) {
  const t = DICT[lang].annotate;
  const [active, setActive] = useState<ToolId>('arrow');
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const ids = t.tools.map((x) => x.id as ToolId);
    const timer = window.setInterval(() => {
      setActive((prev) => {
        const idx = ids.indexOf(prev);
        return ids[(idx + 1) % ids.length];
      });
    }, 2600);
    return () => window.clearInterval(timer);
  }, [paused, t.tools]);

  const selectTool = (id: ToolId) => {
    setPaused(true);
    setActive(id);
  };

  return (
    <article className="studio-card rounded-2xl p-6 sm:p-9 transition-colors">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left: Copy + Tool Selector Pills */}
        <div className="lg:col-span-5 min-w-0">
          <div className="inline-flex items-center gap-2 font-mono-code text-xs font-semibold">
            <span className="font-bold text-[var(--brand)]">{t.num}</span>
            <span className="text-[var(--muted)]">/</span>
            <span className="inline-flex items-center gap-1.5 text-[var(--muted)]">
              <PenTool className="w-3.5 h-3.5 text-[var(--brand)]" />
              {t.badge}
            </span>
          </div>

          <h3 className="mt-3.5 text-2xl sm:text-[28px] font-extrabold tracking-tight leading-snug text-[var(--ink)]">
            {t.title}
          </h3>

          <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[var(--ink-soft)]">
            {t.desc}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {t.tools.map((tool) => {
              const id = tool.id as ToolId;
              const Icon = TOOL_ICONS[id];
              const isSelected = active === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => selectTool(id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-[13px] font-semibold border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[var(--brand)] text-white border-[var(--brand)] shadow-xs'
                      : 'bg-[var(--bg-muted)] text-[var(--ink-soft)] border-[var(--line)] hover:border-[var(--brand)] hover:text-[var(--ink)]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tool.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Live Mock Capture Canvas + Floating Toolbar */}
        <div className="lg:col-span-7 min-w-0">
          <div className="relative">
            <div
              className="rounded-2xl border p-5 sm:p-6 shadow-md relative"
              style={{
                backgroundColor: 'var(--bg)',
                borderColor: 'var(--brand)',
              }}
            >
              {/* Signature CapGo Corner Viewfinder Brackets */}
              <span className="pointer-events-none absolute -top-px -left-px w-3.5 h-3.5 border-t-2 border-l-2 border-[var(--brand)] rounded-tl-md" />
              <span className="pointer-events-none absolute -top-px -right-px w-3.5 h-3.5 border-t-2 border-r-2 border-[var(--brand)] rounded-tr-md" />
              <span className="pointer-events-none absolute -bottom-px -left-px w-3.5 h-3.5 border-b-2 border-l-2 border-[var(--brand)] rounded-bl-md" />
              <span className="pointer-events-none absolute -bottom-px -right-px w-3.5 h-3.5 border-b-2 border-r-2 border-[var(--brand)] rounded-br-md" />

              {/* Spotlight dim overlay */}
              {active === 'spot' && (
                <div className="pointer-events-none absolute inset-0 rounded-2xl bg-slate-950/55 z-10 transition-opacity" />
              )}

              {/* Simulated Window Dots & Header */}
              <div className="flex items-center justify-between pb-3 border-b" style={{ borderColor: 'var(--line)' }}>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                </div>
                <span className="text-xs font-bold text-[var(--ink)]">{t.winTitle}</span>
                <span className="font-mono-code text-[10.5px] text-[var(--muted)]">960 × 540</span>
              </div>

              <div className="mt-4 relative">
                {/* Highlighter marker effect */}
                <p className="text-xs sm:text-[13px] text-[var(--ink-soft)] relative">
                  <span
                    className={`transition-colors duration-200 rounded px-0.5 ${
                      active === 'marker' ? 'bg-amber-300/75 text-slate-900 font-semibold' : ''
                    }`}
                  >
                    {t.winSub}
                  </span>
                </p>

                {/* Two KPI Cards */}
                <div className="mt-4 grid grid-cols-2 gap-3 relative">
                  <div
                    className={`relative rounded-xl border p-3.5 transition-all ${
                      active === 'spot' ? 'z-20 bg-[var(--bg-elev)] shadow-2xl ring-2 ring-blue-500' : ''
                    }`}
                    style={{
                      backgroundColor: active === 'spot' ? 'var(--bg-elev)' : 'var(--bg-muted)',
                      borderColor: 'var(--line)',
                    }}
                  >
                    <div className="text-[11px] font-medium text-[var(--muted)]">{t.cardLatency}</div>
                    <div className="mt-1 font-mono-code text-xl sm:text-2xl font-extrabold text-[var(--brand)]">
                      1.4 ms
                    </div>

                    {active === 'rect' && (
                      <div className="pointer-events-none absolute -inset-1 rounded-xl border-2 border-rose-500 shadow-[0_0_0_3px_rgba(244,63,94,0.15)]" />
                    )}
                    {active === 'ellipse' && (
                      <div className="pointer-events-none absolute -inset-2 rounded-[999px] border-2 border-rose-500" />
                    )}
                    {active === 'number' && (
                      <span className="absolute -top-2.5 -right-2.5 w-6 h-6 rounded-full bg-blue-600 text-white font-mono-code text-xs font-bold flex items-center justify-center border-2 border-white shadow">
                        1
                      </span>
                    )}
                  </div>

                  <div
                    className="relative rounded-xl border p-3.5"
                    style={{ backgroundColor: 'var(--bg-muted)', borderColor: 'var(--line)' }}
                  >
                    <div className="text-[11px] font-medium text-[var(--muted)]">{t.cardSize}</div>
                    <div className="mt-1 font-mono-code text-xl sm:text-2xl font-extrabold text-[var(--ink)]">
                      1.2 MB
                    </div>
                    {active === 'number' && (
                      <span className="absolute -top-2.5 -right-2.5 w-6 h-6 rounded-full bg-blue-600 text-white font-mono-code text-xs font-bold flex items-center justify-center border-2 border-white shadow">
                        2
                      </span>
                    )}
                  </div>

                  {/* Curved Bezier Arrow Overlay */}
                  {active === 'arrow' && (
                    <svg
                      viewBox="0 0 360 110"
                      className="pointer-events-none absolute -bottom-10 left-0 w-full h-28 z-20 overflow-visible"
                    >
                      <path
                        d="M 215 92 C 185 88, 155 62, 128 34"
                        fill="none"
                        stroke="#EF4444"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                      <path d="M 122 46 L 125 30 L 139 38 Z" fill="#EF4444" />
                    </svg>
                  )}
                </div>

                {/* Inline Text Annotation Callout */}
                {active === 'text' && (
                  <div className="mt-3 inline-flex items-center px-2.5 py-1 rounded-md border border-blue-500 bg-blue-500/10 text-rose-500 font-bold text-xs shadow-xs">
                    DXGI Zero-Copy · 1.4 ms
                  </div>
                )}

                {/* Token Row (demonstrates Mosaic & Privacy auto-redact) */}
                <div
                  className="mt-4 rounded-xl border px-3 py-2.5 flex items-center justify-between gap-3"
                  style={{ backgroundColor: 'var(--bg-muted)', borderColor: 'var(--line)' }}
                >
                  <span className="text-[11px] font-semibold text-[var(--muted)]">Secret</span>
                  <div className="relative px-2 py-0.5 rounded font-mono-code text-xs text-[var(--ink)]">
                    {t.cardSecret}
                    {(active === 'mosaic' || active === 'privacy') && (
                      <span
                        className="absolute inset-0 rounded border border-dashed border-blue-500 backdrop-blur-[5px]"
                        style={{
                          backgroundImage:
                            'repeating-linear-gradient(45deg, rgba(148,163,184,0.75) 0 6px, rgba(203,213,225,0.85) 6px 12px)',
                        }}
                      />
                    )}
                  </div>
                </div>

                {/* Bottom Action Buttons */}
                <div className="mt-4 flex items-center justify-end gap-2">
                  <span
                    className="px-3.5 py-1.5 rounded-lg text-xs font-semibold text-white relative"
                    style={{ backgroundColor: 'var(--brand)' }}
                  >
                    {t.btnSave}
                    {active === 'number' && (
                      <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-blue-600 text-white font-mono-code text-[10px] font-bold flex items-center justify-center border-2 border-white">
                        3
                      </span>
                    )}
                  </span>
                  <span
                    className="px-3.5 py-1.5 rounded-lg text-xs font-semibold border text-[var(--ink-soft)]"
                    style={{ backgroundColor: 'var(--bg-muted)', borderColor: 'var(--line)' }}
                  >
                    {t.btnCancel}
                  </span>
                </div>
              </div>
            </div>

            {/* Floating Bottom Annotation Toolbar */}
            <div className="mt-3 flex flex-col items-end gap-1.5">
              <div
                className="inline-flex items-center gap-0.5 sm:gap-1 px-2 sm:px-2.5 py-1.5 rounded-xl border shadow-md max-w-full"
                style={{ backgroundColor: 'var(--bg-elev)', borderColor: 'var(--line)' }}
              >
                {t.tools.map((tool) => {
                  const id = tool.id as ToolId;
                  const Icon = TOOL_ICONS[id];
                  const isSel = active === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => selectTool(id)}
                      title={tool.label}
                      className={`w-6 h-6 sm:w-7 sm:h-7 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
                        isSel
                          ? 'bg-[var(--brand-soft)] text-[var(--brand)]'
                          : 'text-[var(--muted)] hover:text-[var(--ink)]'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </button>
                  );
                })}
                <div className="w-px h-4 mx-0.5 sm:mx-1 bg-[var(--line)]" />
                <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-[var(--brand)] text-white flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5" />
                </span>
              </div>
              <span className="text-[11px] text-[var(--muted)] pr-1">{t.autoTag}</span>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
