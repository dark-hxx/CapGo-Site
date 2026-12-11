import React, { useState } from 'react';
import {
  Download,
  ArrowUpRight,
  Square,
  MoveUpRight,
  Grid3X3,
  Pin,
  Copy,
  ShieldCheck,
  Terminal,
  FileImage,
  Check,
} from 'lucide-react';
import { DICT, formatCtaSetup, formatHeroBadge, type Lang } from '../i18n/dict';
import { formatSizeMB, type ReleaseInfo } from '../lib/release';
import { useLatestRelease } from '../lib/release-client';

interface Props {
  lang: Lang;
  initialRelease: ReleaseInfo;
}

type StudioTab = 'capture' | 'shelf' | 'cli';

export default function HeroStage({ lang, initialRelease }: Props) {
  const t = DICT[lang].hero;
  const shelfCards = DICT[lang].pinShelf.cards;
  const release = useLatestRelease(initialRelease, lang);
  const setupSize = formatSizeMB(release.setup.sizeBytes);
  const [tab, setTab] = useState<StudioTab>('capture');
  const [capMasked, setCapMasked] = useState(true);
  const [shelfIdx, setShelfIdx] = useState(0);
  const [copiedHero, setCopiedHero] = useState(false);

  const activeShelf = shelfCards[shelfIdx] || shelfCards[0];

  const handleCopyHero = () => {
    setCopiedHero(true);
    window.setTimeout(() => setCopiedHero(false), 1400);
  };

  return (
    <section
      className="relative overflow-hidden border-b py-14 sm:py-20 lg:py-24"
      style={{ borderColor: 'var(--line)' }}
    >
      {/* Subtle architectural top-right radial glow */}
      <div
        className="pointer-events-none absolute -top-24 right-0 w-[640px] h-[520px] opacity-80"
        style={{
          background:
            'radial-gradient(closest-side, var(--brand-soft), transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Clean Asymmetric Editorial Intro */}
          <div className="lg:col-span-5 min-w-0">
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-md border font-mono-code text-[11px] font-semibold text-[var(--ink-soft)]"
              style={{ backgroundColor: 'var(--bg-elev)', borderColor: 'var(--line)' }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span>{formatHeroBadge(lang, release.tag)}</span>
            </div>

            <h1 className="mt-6 text-4xl sm:text-5xl xl:text-[52px] font-extrabold tracking-tight leading-[1.12] text-[var(--ink)]">
              <span className="block">{t.titleLine1}</span>
              <span className="block text-[var(--brand)] mt-1">{t.titleAccent}</span>
            </h1>

            <p className="mt-5 text-[15px] sm:text-base text-[var(--ink-soft)] leading-relaxed">
              {t.subPrefix} <kbd className="kbd-cap mx-1">F1</kbd> {t.subSuffix}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={release.setup.url}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold text-white shadow-sm hover:opacity-95 transition-opacity"
                style={{ backgroundColor: 'var(--brand)' }}
              >
                <Download className="w-4 h-4" />
                <span>{formatCtaSetup(lang, setupSize)}</span>
              </a>

              <a
                href="#download"
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl text-sm font-semibold border text-[var(--ink)] hover:border-[var(--brand)] hover:text-[var(--brand)] transition-colors"
                style={{ backgroundColor: 'var(--bg-elev)', borderColor: 'var(--line)' }}
              >
                <span>{t.ctaPortable}</span>
              </a>

              <a
                href="https://github.com/dark-hxx/CapGo"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-2 text-sm font-semibold text-[var(--muted)] hover:text-[var(--ink)] transition-colors"
              >
                <span>{t.ctaGithub}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* 3-Column Native Engineering Spec Strip */}
            <div
              className="mt-9 pt-6 border-t grid grid-cols-3 gap-4"
              style={{ borderColor: 'var(--line)' }}
            >
              {t.metrics.map((m) => (
                <div key={m.val} className="min-w-0">
                  <div className="font-mono-code text-lg sm:text-xl font-extrabold text-[var(--ink)]">
                    {m.val}
                  </div>
                  <div className="mt-0.5 text-[11.5px] leading-snug text-[var(--muted)]">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Interactive Dark-Bezel CapGo Studio Showcase */}
          <div className="lg:col-span-7 min-w-0">
            <div className="rounded-2xl bg-[#0F172A] border border-slate-800 shadow-[0_24px_64px_rgba(15,23,42,0.18)] overflow-hidden text-slate-100">
              {/* Studio Header + Live Interactive Mode Switcher */}
              <div className="bg-[#161B26] border-b border-slate-800 px-3.5 sm:px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <img src="/logo.svg" alt="" className="w-4 h-4 rounded-xs shrink-0" />
                  <span className="font-mono-code text-[11px] font-semibold text-slate-300 truncate">
                    {t.studioTitle}
                  </span>
                </div>

                <div className="inline-flex items-center p-0.5 rounded-lg bg-slate-900 border border-slate-800">
                  {t.previewTabs.map((item) => {
                    const active = tab === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setTab(item.id as StudioTab)}
                        className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors cursor-pointer flex items-center gap-1.5 ${
                          active
                            ? 'bg-blue-600 text-white shadow-xs'
                            : 'text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        <span>{item.label}</span>
                        <span className="hidden sm:inline font-mono-code text-[9.5px] opacity-75">
                          {item.kbd}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Studio Stage */}
              <div className="p-4 sm:p-6 min-h-[340px] flex flex-col justify-between bg-[#0B1120]">
                {tab === 'capture' && (
                  <div className="flex flex-col justify-between gap-4 flex-1">
                    {/* Viewfinder Corner Bracket Selection Box */}
                    <div className="relative rounded-xl bg-[#131C2E] border border-blue-500/40 p-4 sm:p-5">
                      {/* Signature CapGo Corner Viewfinder Brackets (NOT handle dots) */}
                      <span className="pointer-events-none absolute -top-px -left-px w-3.5 h-3.5 border-t-2 border-l-2 border-blue-500 rounded-tl-sm" />
                      <span className="pointer-events-none absolute -top-px -right-px w-3.5 h-3.5 border-t-2 border-r-2 border-blue-500 rounded-tr-sm" />
                      <span className="pointer-events-none absolute -bottom-px -left-px w-3.5 h-3.5 border-b-2 border-l-2 border-blue-500 rounded-bl-sm" />
                      <span className="pointer-events-none absolute -bottom-px -right-px w-3.5 h-3.5 border-b-2 border-r-2 border-blue-500 rounded-br-sm" />

                      <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-800">
                        <span className="text-xs font-bold text-slate-100">{t.capWinTitle}</span>
                        <span className="font-mono-code text-[10.5px] px-2 py-0.5 rounded bg-blue-500/15 text-blue-300 border border-blue-500/25">
                          {t.capRegion}
                        </span>
                      </div>

                      <div className="mt-4 grid grid-cols-12 gap-3 items-center relative">
                        <div className="col-span-7 rounded-xl bg-slate-900/90 border border-slate-800 p-3 relative">
                          <div className="font-mono-code text-[10.5px] text-slate-400">DXGI_OUTPUT_DUPL</div>
                          <div className="mt-1 font-mono-code text-xl font-extrabold text-blue-400">1.4 ms</div>
                          <div className="mt-2 h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
                            <div className="h-full w-4/5 rounded-full bg-blue-500" />
                          </div>
                          {/* Numbered Step Badge */}
                          <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-blue-600 text-white font-mono-code text-[10px] font-bold flex items-center justify-center border border-slate-900">
                            1
                          </span>
                        </div>

                        <div className="col-span-5 rounded-xl bg-slate-900/90 border border-slate-800 p-3">
                          <div className="text-[10.5px] text-slate-400 font-semibold">{t.capSecretLabel}</div>
                          <div className="mt-1.5 relative font-mono-code text-[11px] text-slate-200 px-1.5 py-0.5 rounded bg-slate-950 overflow-hidden truncate">
                            cg_live_98234a
                            {capMasked && (
                              <span
                                className="absolute inset-0 rounded border border-dashed border-blue-400 backdrop-blur-[4px]"
                                style={{
                                  backgroundImage:
                                    'repeating-linear-gradient(45deg, rgba(100,116,139,0.8) 0 5px, rgba(148,163,184,0.85) 5px 10px)',
                                }}
                              />
                            )}
                          </div>
                        </div>

                        {/* Bezier Callout Curve */}
                        <svg
                          viewBox="0 0 360 64"
                          className="pointer-events-none col-span-12 h-8 w-full overflow-visible"
                        >
                          <path
                            d="M 195 44 C 155 44, 130 28, 108 10"
                            fill="none"
                            stroke="#3B82F6"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                          />
                          <path d="M 103 20 L 106 7 L 118 14 Z" fill="#3B82F6" />
                          <text
                            x="206"
                            y="48"
                            fill="#93C5FD"
                            fontSize="13"
                            fontFamily="JetBrains Mono, monospace"
                            fontWeight="600"
                          >
                            {t.capCallout}
                          </text>
                        </svg>
                      </div>
                    </div>

                    {/* Sleek Floating CapGo Toolbar */}
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="inline-flex items-center gap-1 px-2 py-1.5 rounded-xl bg-[#161B26] border border-slate-800">
                        <span className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400">
                          <Square className="w-3.5 h-3.5" />
                        </span>
                        <span className="w-7 h-7 rounded-lg flex items-center justify-center bg-blue-600/20 text-blue-400">
                          <MoveUpRight className="w-3.5 h-3.5" />
                        </span>
                        <button
                          type="button"
                          onClick={() => setCapMasked((v) => !v)}
                          title="Toggle Mosaic Mask"
                          className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
                            capMasked ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
                          }`}
                        >
                          <Grid3X3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setTab('shelf')}
                          title="Top Pin Shelf"
                          className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 hover:text-white transition-colors cursor-pointer"
                        >
                          <Pin className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={handleCopyHero}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-colors cursor-pointer"
                      >
                        {copiedHero ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{t.capToolbarCopy}</span>
                      </button>
                    </div>
                  </div>
                )}

                {tab === 'shelf' && (
                  <div className="flex flex-col justify-between gap-4 flex-1">
                    {/* Docked Top Screen Edge Pin Shelf */}
                    <div className="rounded-b-2xl rounded-t-md bg-[#161B26] border border-slate-800 border-t-2 border-t-blue-500 p-3.5">
                      <div className="flex items-center justify-between text-[11px] mb-3">
                        <span className="font-semibold text-slate-200 flex items-center gap-1.5">
                          <Pin className="w-3.5 h-3.5 text-blue-400" />
                          {t.shelfHeader}
                        </span>
                        <span className="font-mono-code text-slate-400">Alt+F3</span>
                      </div>

                      <div className="grid grid-cols-3 gap-2.5">
                        {shelfCards.map((c, idx) => {
                          const active = idx === shelfIdx;
                          return (
                            <button
                              key={c.id}
                              type="button"
                              onClick={() => setShelfIdx(idx)}
                              className={`text-left rounded-xl border p-2.5 transition-all cursor-pointer ${
                                active
                                  ? 'border-blue-500 bg-blue-500/15'
                                  : 'border-slate-800 bg-slate-900/70 hover:border-slate-700'
                              }`}
                            >
                              <div className="h-9 rounded-md bg-slate-950 border border-slate-800 p-1.5 flex flex-col justify-center gap-1">
                                <span className="h-1.5 w-3/4 rounded-full bg-blue-500" />
                                <span className="h-1.5 w-1/2 rounded-full bg-slate-700" />
                              </div>
                              <div className="mt-2 flex items-center justify-between gap-1 text-[11px]">
                                <span className="font-semibold text-slate-100 truncate">{c.title}</span>
                                <span className="font-mono-code text-[9.5px] text-blue-400">{c.tag}</span>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Enlarged Hover Preview */}
                    <div className="rounded-xl bg-[#161B26] border border-slate-800 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 text-xs">
                          <span className="font-bold text-white">{activeShelf.previewHead}</span>
                          <span className="font-mono-code text-[10.5px] text-blue-400">{activeShelf.size}</span>
                        </div>
                        <div className="mt-1 font-mono-code text-[11px] text-slate-400">
                          {activeShelf.previewSub}
                        </div>
                        <div className="mt-2 text-[11px] text-slate-400">{t.shelfPreviewNote}</div>
                      </div>
                      <span className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-dashed border-blue-500/70 bg-blue-500/10 text-blue-300 font-mono-code text-xs font-bold shrink-0 self-start sm:self-center">
                        <FileImage className="w-3.5 h-3.5" />
                        PNG ↘
                      </span>
                    </div>
                  </div>
                )}

                {tab === 'cli' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 flex-1">
                    {/* Left: Chat Privacy Mask Preview */}
                    <div className="rounded-xl bg-[#161B26] border border-slate-800 p-3.5 flex flex-col justify-between gap-3">
                      <div className="flex items-center justify-between text-[11px] font-semibold text-slate-300">
                        <span className="inline-flex items-center gap-1.5">
                          <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
                          {t.cliLeftTitle}
                        </span>
                        <span className="font-mono-code text-[10px] text-emerald-400">PP-OCRv6</span>
                      </div>

                      <div className="space-y-2.5 text-[11px]">
                        <div className="flex items-center gap-2">
                          <span className="w-6 h-6 rounded-md bg-slate-700 border border-dashed border-blue-400 shrink-0" />
                          <div className="px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 flex-1">
                            {release.tag} build ready
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="w-6 h-6 rounded-md bg-slate-700 border border-dashed border-blue-400 shrink-0" />
                          <div className="px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 flex-1">
                            Tel:{' '}
                            <span className="inline-block px-2 py-0.5 rounded bg-slate-700/80 border border-dashed border-blue-400 text-transparent select-none">
                              138-0000-0000
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="text-[10.5px] font-medium text-emerald-400">
                        ✓ {t.cliStatus}
                      </div>
                    </div>

                    {/* Right: Headless CLI Output */}
                    <div className="rounded-xl bg-slate-950 border border-slate-800 p-3.5 flex flex-col justify-between font-mono-code text-[11px]">
                      <div className="flex items-center justify-between text-slate-400 pb-2 border-b border-slate-800">
                        <span className="inline-flex items-center gap-1.5">
                          <Terminal className="w-3.5 h-3.5 text-sky-400" />
                          {t.cliRightTitle}
                        </span>
                        <span className="text-emerald-400">exit 0</span>
                      </div>
                      <pre className="mt-2.5 text-sky-300 leading-relaxed whitespace-pre-wrap">
{`$ CapGo.com capture \\
  --window active --privacy --json`}
                      </pre>
                      <pre className="mt-2 text-emerald-300 leading-relaxed whitespace-pre">
{`{
  "ok": true,
  "masked": 6,
  "elapsed_ms": 48
}`}
                      </pre>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
