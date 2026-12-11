import React, { useState } from 'react';
import { ShieldCheck, Volume2, Table2, Copy, Check } from 'lucide-react';
import { DICT, formatPrivacyMsg1, type Lang } from '../../i18n/dict';
import type { ReleaseInfo } from '../../lib/release';
import { useLatestRelease } from '../../lib/release-client';

interface Props {
  lang: Lang;
  initialRelease: ReleaseInfo;
}

export default function PrivacyOcrDemo({ lang, initialRelease }: Props) {
  const t = DICT[lang].privacyOcr;
  const release = useLatestRelease(initialRelease, lang);
  const [tab, setTab] = useState<'privacy' | 'table'>('privacy');
  const [masked, setMasked] = useState(true);
  const [copied, setCopied] = useState(false);

  const mdText = `| Module | Size | Latency |\n| --- | --- | --- |\n| CapGo.exe | 1.0 MB | 1.4 ms |\n| PP-OCRv6  | 12 MB  | 48 ms  |`;

  const copyMd = () => {
    if (navigator.clipboard) navigator.clipboard.writeText(mdText).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };

  return (
    <article
      id="privacy-ocr"
      className="studio-card w-full rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6 min-w-0"
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 font-mono-code text-xs font-semibold">
            <span className="font-bold text-[var(--brand)]">{t.num}</span>
            <span className="text-[var(--muted)]">/</span>
            <span className="inline-flex items-center gap-1.5 text-[var(--muted)]">
              <ShieldCheck className="w-3.5 h-3.5 text-[var(--brand)]" />
              {t.badge}
            </span>
          </div>

          <div
            className="inline-flex p-0.5 rounded-lg border text-xs font-semibold"
            style={{ backgroundColor: 'var(--bg-muted)', borderColor: 'var(--line)' }}
          >
            <button
              type="button"
              onClick={() => setTab('privacy')}
              className={`px-2.5 py-1 rounded-md cursor-pointer transition-colors ${
                tab === 'privacy' ? 'bg-[var(--brand)] text-white' : 'text-[var(--muted)] hover:text-[var(--ink)]'
              }`}
            >
              {t.tabPrivacy}
            </button>
            <button
              type="button"
              onClick={() => setTab('table')}
              className={`px-2.5 py-1 rounded-md cursor-pointer transition-colors ${
                tab === 'table' ? 'bg-[var(--brand)] text-white' : 'text-[var(--muted)] hover:text-[var(--ink)]'
              }`}
            >
              {t.tabTable}
            </button>
          </div>
        </div>

        <h3 className="mt-3.5 text-xl sm:text-2xl font-extrabold tracking-tight text-[var(--ink)]">
          {t.title}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-soft)]">{t.desc}</p>
      </div>

      {tab === 'privacy' ? (
        <div
          className="rounded-2xl border p-3.5 shadow-md"
          style={{ backgroundColor: 'var(--bg-elev)', borderColor: 'var(--line)' }}
        >
          <div className="flex items-center justify-between pb-2.5 border-b" style={{ borderColor: 'var(--line)' }}>
            <span className="text-xs font-bold text-[var(--ink)]">{t.chatTitle}</span>
            <div
              className="inline-flex p-0.5 rounded-lg border text-[11px] font-bold"
              style={{ backgroundColor: 'var(--bg-muted)', borderColor: 'var(--line)' }}
            >
              <button
                type="button"
                onClick={() => setMasked(true)}
                className={`px-2.5 py-0.5 rounded-md cursor-pointer transition-colors ${
                  masked ? 'bg-[var(--brand)] text-white' : 'text-[var(--muted)]'
                }`}
              >
                {t.toggleMasked}
              </button>
              <button
                type="button"
                onClick={() => setMasked(false)}
                className={`px-2.5 py-0.5 rounded-md cursor-pointer transition-colors ${
                  !masked ? 'bg-[var(--bg-elev)] text-[var(--ink)] shadow-xs' : 'text-[var(--muted)]'
                }`}
              >
                {t.toggleRaw}
              </button>
            </div>
          </div>

          <div className="mt-3 flex flex-col gap-2.5 text-xs">
            {/* Msg 1 */}
            <div className="flex items-start gap-2.5">
              <div className="relative w-7 h-7 rounded-md bg-blue-500 text-white font-bold flex items-center justify-center shrink-0">
                A
                <MaskLayer active={masked} />
              </div>
              <div className="min-w-0">
                <div className="relative inline-block px-1 rounded text-[10.5px] font-semibold text-[var(--muted)]">
                  {t.msg1Sender}
                  <MaskLayer active={masked} />
                </div>
                <div className="mt-0.5 px-2.5 py-1.5 rounded-lg border text-[var(--ink)]" style={{ backgroundColor: 'var(--bg-muted)', borderColor: 'var(--line)' }}>
                  {formatPrivacyMsg1(lang, release.tag)}
                </div>
              </div>
            </div>

            {/* Msg 2 (Voice clip without OCR text beside avatar) */}
            <div className="flex items-start gap-2.5">
              <div className="relative w-7 h-7 rounded-md bg-emerald-500 text-white font-bold flex items-center justify-center shrink-0">
                B
                <MaskLayer active={masked} />
              </div>
              <div className="min-w-0">
                <div className="relative inline-block px-1 rounded text-[10.5px] font-semibold text-[var(--muted)]">
                  {t.msg2Sender}
                  <MaskLayer active={masked} />
                </div>
                <div className="mt-0.5 w-36 px-2.5 py-1.5 rounded-lg border flex items-center gap-2" style={{ backgroundColor: 'var(--bg-muted)', borderColor: 'var(--line)' }}>
                  <Volume2 className="w-3.5 h-3.5 text-[var(--brand)] shrink-0" />
                  <div className="h-1 flex-1 rounded bg-slate-300 dark:bg-slate-600">
                    <div className="h-full w-3/5 rounded bg-[var(--brand)]" />
                  </div>
                  <span className="font-mono-code text-[10px] text-[var(--muted)]">14"</span>
                </div>
              </div>
            </div>

            {/* Msg 3 (Phone + Email) */}
            <div className="flex items-start gap-2.5">
              <div className="relative w-7 h-7 rounded-md bg-amber-500 text-white font-bold flex items-center justify-center shrink-0">
                C
                <MaskLayer active={masked} />
              </div>
              <div className="min-w-0">
                <div className="relative inline-block px-1 rounded text-[10.5px] font-semibold text-[var(--muted)]">
                  {t.msg3Sender}
                  <MaskLayer active={masked} />
                </div>
                <div className="mt-0.5 px-2.5 py-1.5 rounded-lg border text-[var(--ink)]" style={{ backgroundColor: 'var(--bg-muted)', borderColor: 'var(--line)' }}>
                  {t.msg3Pre}
                  <span className="relative inline-block px-1 rounded font-mono-code">
                    138-6420-9012
                    <MaskLayer active={masked} />
                  </span>
                  {t.msg3Mid}
                  <span className="relative inline-block px-1 rounded font-mono-code">
                    demo@capgo.dev
                    <MaskLayer active={masked} />
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-3 pt-2 border-t text-[11px] font-medium text-emerald-600 dark:text-emerald-400" style={{ borderColor: 'var(--line)' }}>
            ✓ {t.statusLine}
          </div>
        </div>
      ) : (
        <div
          className="rounded-2xl border p-4 shadow-md"
          style={{ backgroundColor: 'var(--bg-elev)', borderColor: 'var(--line)' }}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--ink)]">
              <Table2 className="w-3.5 h-3.5 text-[var(--brand)]" />
              Markdown OCR
            </span>
            <button
              type="button"
              onClick={copyMd}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[var(--brand)] text-white text-[11px] font-semibold cursor-pointer"
            >
              {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
              <span>{copied ? t.copiedMd : t.copyMd}</span>
            </button>
          </div>
          <pre className="rounded-xl bg-slate-950 text-slate-200 p-3.5 font-mono-code text-[11px] leading-relaxed overflow-x-auto">
            {mdText}
          </pre>
        </div>
      )}
    </article>
  );
}

function MaskLayer({ active }: { active: boolean }) {
  return (
    <span
      className={`pointer-events-none absolute inset-0 rounded-[inherit] border border-dashed border-blue-500 transition-opacity duration-200 backdrop-blur-[4px] ${
        active ? 'opacity-100' : 'opacity-0'
      }`}
      style={{
        backgroundImage:
          'repeating-linear-gradient(45deg, rgba(148,163,184,0.85) 0 5px, rgba(203,213,225,0.92) 5px 10px)',
      }}
    />
  );
}
