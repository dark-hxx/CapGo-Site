import React, { useState } from 'react';
import { Languages, Copy, Pin, Save, Check } from 'lucide-react';
import { DICT, type Lang } from '../../i18n/dict';

interface Props {
  lang: Lang;
}

export default function TranslateDemo({ lang }: Props) {
  const t = DICT[lang].translate;
  const [translated, setTranslated] = useState(true);
  const [copied, setCopied] = useState(false);

  const c = translated ? t.transContent : t.origContent;

  const handleCopy = () => {
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };

  return (
    <article className="studio-card rounded-2xl p-6 sm:p-9">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 font-mono-code text-xs font-semibold">
            <span className="font-bold text-[var(--brand)]">{t.num}</span>
            <span className="text-[var(--muted)]">/</span>
            <span className="inline-flex items-center gap-1.5 text-[var(--muted)]">
              <Languages className="w-3.5 h-3.5 text-[var(--brand)]" />
              {t.badge}
            </span>
          </div>
          <h3 className="mt-3.5 text-xl sm:text-[26px] font-extrabold tracking-tight text-[var(--ink)]">
            {t.title}
          </h3>
          <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-[var(--ink-soft)]">
            {t.desc}
          </p>
        </div>

        {/* Toggle Pill at Top Right on Desktop */}
        <div
          className="inline-flex items-center p-1 rounded-xl border self-start lg:self-auto shrink-0"
          style={{ backgroundColor: 'var(--bg-muted)', borderColor: 'var(--line)' }}
        >
          <button
            type="button"
            onClick={() => setTranslated(false)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
              !translated ? 'bg-[var(--brand)] text-white shadow-xs' : 'text-[var(--muted)] hover:text-[var(--ink)]'
            }`}
          >
            {t.btnOrig}
          </button>
          <button
            type="button"
            onClick={() => setTranslated(true)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
              translated ? 'bg-[var(--brand)] text-white shadow-xs' : 'text-[var(--muted)] hover:text-[var(--ink)]'
            }`}
          >
            {t.btnTrans}
          </button>
        </div>
      </div>

      {/* Dual Window Composition (Poster + Side Control Card matching translate_picture.c) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left: Viewfinder Selection Poster */}
        <div className="lg:col-span-7 min-w-0">
          <div
            className="rounded-2xl border p-6 sm:p-7 pr-12 sm:pr-14 min-h-[290px] flex flex-col justify-between overflow-hidden shadow-md relative"
            style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--brand)' }}
          >
            {/* Signature CapGo Corner Viewfinder Brackets */}
            <span className="pointer-events-none absolute -top-px -left-px w-3.5 h-3.5 border-t-2 border-l-2 border-[var(--brand)] rounded-tl-md" />
            <span className="pointer-events-none absolute -top-px -right-px w-3.5 h-3.5 border-t-2 border-r-2 border-[var(--brand)] rounded-tr-md" />
            <span className="pointer-events-none absolute -bottom-px -left-px w-3.5 h-3.5 border-b-2 border-l-2 border-[var(--brand)] rounded-bl-md" />
            <span className="pointer-events-none absolute -bottom-px -right-px w-3.5 h-3.5 border-b-2 border-r-2 border-[var(--brand)] rounded-br-md" />

            {/* Tilted 35deg Ribbon */}
            <div className="absolute -right-9 top-5 w-40 text-center bg-blue-600 text-white font-bold text-[10.5px] py-1 rotate-[35deg] shadow">
              {c.ribbon}
            </div>

            <div>
              <span className="inline-block font-mono-code text-[10.5px] font-bold px-2.5 py-0.5 rounded bg-[var(--brand-soft)] text-[var(--brand)]">
                {c.tag}
              </span>

              <div className="mt-3 inline-block px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 border border-amber-200 text-[11px] font-bold -rotate-3">
                {c.tilt}
              </div>

              <h4 className="mt-3 text-xl sm:text-2xl font-extrabold leading-snug text-[var(--ink)]">
                {c.heading}
              </h4>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[var(--ink-soft)]">
                {c.desc}
              </p>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 max-w-sm">
              <div className="rounded-xl border p-3" style={{ backgroundColor: 'var(--bg-muted)', borderColor: 'var(--line)' }}>
                <div className="font-mono-code text-lg font-extrabold text-[var(--brand)]">{c.m1Val}</div>
                <div className="text-[11px] text-[var(--muted)] font-semibold">{c.m1Label}</div>
              </div>
              <div className="rounded-xl border p-3" style={{ backgroundColor: 'var(--bg-muted)', borderColor: 'var(--line)' }}>
                <div className="font-mono-code text-lg font-extrabold text-[var(--ink)]">{c.m2Val}</div>
                <div className="text-[11px] text-[var(--muted)] font-semibold">{c.m2Label}</div>
              </div>
            </div>

            {/* Vertical Column Badge */}
            <div
              className="absolute right-3 bottom-4 px-1.5 py-2.5 rounded-lg border text-[11px] font-bold tracking-widest text-[var(--ink)]"
              style={{
                writingMode: 'vertical-rl',
                textOrientation: 'upright',
                backgroundColor: 'var(--bg-muted)',
                borderColor: 'var(--line)',
              }}
            >
              {c.vert}
            </div>
          </div>
        </div>

        {/* Right: Faithful CapGo Side Control Card */}
        <div className="lg:col-span-5 min-w-0">
          <div
            className="h-full rounded-2xl border p-5 shadow-md flex flex-col justify-between gap-4"
            style={{ backgroundColor: 'var(--bg-elev)', borderColor: 'var(--line)' }}
          >
            <div>
              <div className="flex items-center justify-between gap-2 pb-3 border-b" style={{ borderColor: 'var(--line)' }}>
                <span className="px-2.5 py-1 rounded-lg text-xs font-bold text-[var(--ink)]" style={{ backgroundColor: 'var(--bg-muted)' }}>
                  {t.langPair}
                </span>
                <span className="font-mono-code text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-[var(--brand-soft)] text-[var(--brand)]">
                  {t.engine}
                </span>
              </div>

              <div className="mt-3 flex items-center justify-between text-xs">
                <span className="font-semibold text-[var(--muted)]">{t.modeLabel}</span>
                <div className="inline-flex p-0.5 rounded-lg border" style={{ backgroundColor: 'var(--bg-muted)', borderColor: 'var(--line)' }}>
                  <button
                    type="button"
                    onClick={() => setTranslated(false)}
                    className={`px-2.5 py-1 rounded-md font-semibold cursor-pointer ${
                      !translated ? 'bg-[var(--bg-elev)] text-[var(--ink)] shadow-xs' : 'text-[var(--muted)]'
                    }`}
                  >
                    {t.btnOrig}
                  </button>
                  <button
                    type="button"
                    onClick={() => setTranslated(true)}
                    className={`px-2.5 py-1 rounded-md font-semibold cursor-pointer ${
                      translated ? 'bg-[var(--bg-elev)] text-[var(--brand)] shadow-xs' : 'text-[var(--muted)]'
                    }`}
                  >
                    {t.btnTrans}
                  </button>
                </div>
              </div>

              <div
                className="mt-3 rounded-xl p-3 text-xs leading-relaxed text-[var(--ink-soft)] space-y-1"
                style={{ backgroundColor: 'var(--bg-muted)' }}
              >
                <div className="font-bold text-[var(--ink)]">• {c.ribbon}</div>
                <div>• {c.heading}</div>
                <div>• {c.vert}</div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">{t.verified}</div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-bold text-white cursor-pointer"
                  style={{ backgroundColor: 'var(--brand)' }}
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? t.copiedImg : t.copyImg}</span>
                </button>
                <span className="inline-flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-semibold text-[var(--ink)]" style={{ backgroundColor: 'var(--bg-muted)' }}>
                  <Pin className="w-3.5 h-3.5" />
                  {t.pinAction}
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-semibold text-[var(--ink)]" style={{ backgroundColor: 'var(--bg-muted)' }}>
                  <Save className="w-3.5 h-3.5" />
                  {t.saveAction}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
