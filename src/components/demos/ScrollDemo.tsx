import React, { useState } from 'react';
import { ArrowUpDown, ChevronDown, ChevronUp } from 'lucide-react';
import { DICT, type Lang } from '../../i18n/dict';

interface Props {
  lang: Lang;
}

export default function ScrollDemo({ lang }: Props) {
  const t = DICT[lang].scroll;
  const [frames, setFrames] = useState(4);

  const heightPx = frames * 768;

  return (
    <article className="studio-card w-full rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6 min-w-0">
      <div>
        <div className="inline-flex items-center gap-2 font-mono-code text-xs font-semibold">
          <span className="font-bold text-[var(--brand)]">{t.num}</span>
          <span className="text-[var(--muted)]">/</span>
          <span className="inline-flex items-center gap-1.5 text-[var(--muted)]">
            <ArrowUpDown className="w-3.5 h-3.5 text-[var(--brand)]" />
            {t.badge}
          </span>
        </div>
        <h3 className="mt-3.5 text-xl sm:text-2xl font-extrabold tracking-tight text-[var(--ink)]">
          {t.title}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-soft)]">{t.desc}</p>
      </div>

      <div
        className="rounded-2xl border p-3.5 shadow-md"
        style={{ backgroundColor: 'var(--bg-elev)', borderColor: 'var(--line)' }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b" style={{ borderColor: 'var(--line)' }}>
          <span className="text-xs font-bold text-[var(--ink)]">{t.docHead}</span>
          <span className="font-mono-code text-[11px] font-bold px-2 py-0.5 rounded bg-slate-900 text-white">
            960 × {heightPx.toLocaleString()} px
          </span>
        </div>

        <div className="mt-3 grid grid-cols-12 gap-3 items-stretch">
          <div className="col-span-8 flex flex-col gap-1.5">
            {t.frames.slice(0, frames).map((line, i) => (
              <React.Fragment key={line}>
                {i === frames - 1 && i > 0 && (
                  <div className="flex items-center gap-2 my-0.5">
                    <div className="flex-1 border-t border-dashed border-blue-500" />
                    <span className="text-[10px] font-bold text-[var(--brand)] bg-[var(--brand-soft)] px-2 py-0.5 rounded-full">
                      {t.seamPill}
                    </span>
                    <div className="flex-1 border-t border-dashed border-blue-500" />
                  </div>
                )}
                <div
                  className={`px-2.5 py-2 rounded-lg border text-[11px] font-medium truncate ${
                    i === frames - 1
                      ? 'border-blue-500/60 bg-[var(--brand-soft)] text-[var(--ink)]'
                      : 'border-[var(--line)] bg-[var(--bg-muted)] text-[var(--ink-soft)]'
                  }`}
                >
                  {line}
                </div>
              </React.Fragment>
            ))}
          </div>

          <div className="col-span-4 flex flex-col justify-between gap-2">
            <div className="flex flex-col gap-1">
              {t.frames.map((_, idx) => {
                const active = idx < frames;
                const latest = idx === frames - 1;
                return (
                  <div
                    key={idx}
                    className={`h-5 rounded border px-1.5 flex items-center justify-between font-mono-code text-[9.5px] transition-all ${
                      latest
                        ? 'border-blue-500 bg-[var(--brand-soft)] text-[var(--brand)] font-bold'
                        : active
                        ? 'border-[var(--line)] bg-[var(--bg-muted)] text-[var(--ink-soft)]'
                        : 'border-dashed border-[var(--line)] text-[var(--muted)] opacity-45'
                    }`}
                  >
                    <span>#{idx + 1}</span>
                    <span>{active ? '✓' : '—'}</span>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-col gap-1.5">
              <button
                type="button"
                disabled={frames >= t.frames.length}
                onClick={() => setFrames((f) => Math.min(t.frames.length, f + 1))}
                className="inline-flex items-center justify-center gap-1 py-1.5 px-2 rounded-lg text-[11px] font-bold text-white disabled:opacity-40 cursor-pointer"
                style={{ backgroundColor: 'var(--brand)' }}
              >
                <ChevronDown className="w-3 h-3" />
                <span>{t.btnDown}</span>
              </button>
              <button
                type="button"
                disabled={frames <= 2}
                onClick={() => setFrames((f) => Math.max(2, f - 1))}
                className="inline-flex items-center justify-center gap-1 py-1.5 px-2 rounded-lg border text-[11px] font-semibold text-[var(--ink)] disabled:opacity-40 cursor-pointer"
                style={{ backgroundColor: 'var(--bg-muted)', borderColor: 'var(--line)' }}
              >
                <ChevronUp className="w-3 h-3" />
                <span>{t.btnUp}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
