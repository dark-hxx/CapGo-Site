import React, { useState } from 'react';
import { Pin, FolderOpen, FileImage, ArrowDownRight } from 'lucide-react';
import { DICT, type Lang } from '../../i18n/dict';

interface Props {
  lang: Lang;
}

export default function PinShelfDemo({ lang }: Props) {
  const t = DICT[lang].pinShelf;
  const [selectedId, setSelectedId] = useState<string>(t.cards[0].id);
  const current = t.cards.find((c) => c.id === selectedId) || t.cards[0];

  return (
    <article
      id="pin-shelf"
      className="studio-card w-full rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6 min-w-0"
    >
      <div>
        <div className="inline-flex items-center gap-2 font-mono-code text-xs font-semibold">
          <span className="font-bold text-[var(--brand)]">{t.num}</span>
          <span className="text-[var(--muted)]">/</span>
          <span className="inline-flex items-center gap-1.5 text-[var(--muted)]">
            <Pin className="w-3.5 h-3.5 text-[var(--brand)]" />
            {t.badge}
          </span>
        </div>
        <h3 className="mt-3.5 text-xl sm:text-2xl font-extrabold tracking-tight text-[var(--ink)]">
          {t.title}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-soft)]">{t.desc}</p>
      </div>

      {/* Interactive Top Pin Shelf Simulation */}
      <div
        className="rounded-2xl border overflow-hidden shadow-md relative pb-4"
        style={{ backgroundColor: 'var(--bg-muted)', borderColor: 'var(--line)' }}
      >
        {/* Top Docked Shelf */}
        <div
          className="mx-3 rounded-b-2xl border border-t-0 p-3 shadow-sm"
          style={{ backgroundColor: 'var(--bg-elev)', borderColor: 'var(--line)' }}
        >
          <div className="flex items-center justify-between text-[11px] mb-2.5">
            <span className="font-bold text-[var(--ink)] flex items-center gap-1.5">
              <img src="/logo.svg" alt="" className="w-3.5 h-3.5 rounded-xs" />
              {t.shelfTitle} · 3
            </span>
            <span className="inline-flex items-center gap-1 text-[var(--muted)]">
              <FolderOpen className="w-3 h-3" />
              Alt+F3
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {t.cards.map((card) => {
              const active = card.id === current.id;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => setSelectedId(card.id)}
                  className={`text-left rounded-xl border p-2 transition-all cursor-pointer ${
                    active
                      ? 'border-[var(--brand)] bg-[var(--brand-soft)] shadow-xs'
                      : 'border-[var(--line)] bg-[var(--bg-muted)] hover:border-blue-300'
                  }`}
                >
                  <div className="h-9 rounded-md bg-[var(--bg-elev)] border border-[var(--line)] p-1.5 flex flex-col justify-center gap-1">
                    <span className="h-1.5 w-3/4 rounded-full bg-blue-500/70" />
                    <span className="h-1.5 w-1/2 rounded-full bg-slate-300 dark:bg-slate-600" />
                  </div>
                  <div className="mt-1.5 flex items-center justify-between gap-1">
                    <span className="text-[11px] font-bold text-[var(--ink)] truncate">{card.title}</span>
                    <span className="font-mono-code text-[9.5px] text-[var(--brand)] shrink-0">{card.tag}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Hover Preview + Drag-Out PNG Hint */}
        <div className="mt-3 px-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div
            className="flex-1 rounded-xl border p-3 shadow-xs bg-[var(--bg-elev)]"
            style={{ borderColor: 'var(--line)' }}
          >
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-bold text-[var(--ink)]">{current.previewHead}</span>
              <span className="font-mono-code text-[var(--brand)]">{current.size}</span>
            </div>
            <div className="mt-1 font-mono-code text-[11px] text-[var(--muted)]">{current.previewSub}</div>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-dashed border-[var(--brand)] bg-[var(--brand-soft)] text-[var(--brand)] text-[11.5px] font-bold shrink-0">
            <FileImage className="w-3.5 h-3.5" />
            <span>PNG</span>
            <ArrowDownRight className="w-3.5 h-3.5" />
          </div>
        </div>

        <div className="mt-2.5 text-center text-[11px] text-[var(--muted)]">{t.dragHint}</div>
      </div>
    </article>
  );
}
