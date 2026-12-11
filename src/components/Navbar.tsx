import React, { useEffect, useState } from 'react';
import { Moon, Sun, Menu, X, Download, Github } from 'lucide-react';
import { DICT, type Lang } from '../i18n/dict';
import type { ReleaseInfo } from '../lib/release';
import { useLatestRelease } from '../lib/release-client';

interface Props {
  lang: Lang;
  initialRelease: ReleaseInfo;
}

export default function Navbar({ lang, initialRelease }: Props) {
  const t = DICT[lang].nav;
  const release = useLatestRelease(initialRelease, lang);
  const [dark, setDark] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.getAttribute('data-theme') === 'dark');
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    if (next) {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('capgo_theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('capgo_theme', 'light');
    }
  };

  const zhHref = dark ? '/?theme=dark' : '/';
  const enHref = dark ? '/en/?theme=dark' : '/en/';

  return (
    <header
      className="sticky top-0 z-50 border-b backdrop-blur-md transition-colors"
      style={{
        backgroundColor: dark ? 'rgba(20, 21, 24, 0.88)' : 'rgba(245, 245, 247, 0.88)',
        borderColor: 'var(--line)',
      }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 h-15 flex items-center justify-between gap-3 sm:gap-5">
        {/* Left: Brand Identity */}
        <a href={lang === 'en' ? '/en/' : '/'} className="flex items-center gap-2.5 shrink-0">
          <img src="/logo.svg" alt="CapGo" className="w-7 h-7 rounded-lg" />
          <span className="font-extrabold text-[17px] tracking-tight text-[var(--ink)]">CapGo</span>
          <span className="hidden sm:inline-flex font-mono-code text-[11px] font-semibold px-1.5 py-0.5 rounded-md border border-[var(--line)] bg-[var(--bg-elev)] text-[var(--muted)]">
            {release.tag}
          </span>
        </a>

        {/* Center Nav */}
        <nav className="hidden md:flex items-center gap-6 text-[13.5px] font-medium text-[var(--ink-soft)]">
          <a href="#features" className="hover:text-[var(--ink)] transition-colors">{t.features}</a>
          <a href="#privacy-ocr" className="hover:text-[var(--ink)] transition-colors">{t.ocr}</a>
          <a href="#scroll-record" className="hover:text-[var(--ink)] transition-colors">{t.scroll}</a>
          <a href="#ai-agent" className="hover:text-[var(--ink)] transition-colors">{t.agent}</a>
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <div
            className="inline-flex items-center p-0.5 rounded-lg border text-xs font-semibold"
            style={{ backgroundColor: 'var(--bg-muted)', borderColor: 'var(--line)' }}
          >
            <a
              href={zhHref}
              className={`px-2 py-1 rounded-md transition-colors ${
                lang === 'zh'
                  ? 'bg-[var(--bg-elev)] text-[var(--ink)] shadow-xs'
                  : 'text-[var(--muted)] hover:text-[var(--ink)]'
              }`}
            >
              中
            </a>
            <a
              href={enHref}
              className={`px-2 py-1 rounded-md transition-colors ${
                lang === 'en'
                  ? 'bg-[var(--bg-elev)] text-[var(--ink)] shadow-xs'
                  : 'text-[var(--muted)] hover:text-[var(--ink)]'
              }`}
            >
              EN
            </a>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="w-8 h-8 rounded-lg border flex items-center justify-center text-[var(--ink-soft)] hover:text-[var(--brand)] hover:border-[var(--brand)] transition-colors cursor-pointer"
            style={{ backgroundColor: 'var(--bg-elev)', borderColor: 'var(--line)' }}
          >
            {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <a
            href="https://github.com/dark-hxx/CapGo"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="hidden sm:inline-flex w-8 h-8 rounded-lg border items-center justify-center text-[var(--ink-soft)] hover:text-[var(--brand)] hover:border-[var(--brand)] transition-colors"
            style={{ backgroundColor: 'var(--bg-elev)', borderColor: 'var(--line)' }}
          >
            <Github className="w-4 h-4" />
          </a>

          <a
            href="#download"
            className="inline-flex items-center gap-1.5 h-8 sm:h-9 px-3 sm:px-3.5 rounded-lg text-xs sm:text-[13px] font-bold text-white shadow-xs transition-colors hover:opacity-95"
            style={{ backgroundColor: 'var(--brand)' }}
          >
            <Download className="w-3.5 h-3.5" />
            <span>{t.freeDownload}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle mobile menu"
            className="md:hidden w-8 h-8 rounded-lg border flex items-center justify-center text-[var(--ink-soft)]"
            style={{ backgroundColor: 'var(--bg-elev)', borderColor: 'var(--line)' }}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className="md:hidden border-t px-4 py-3 flex flex-col gap-2.5 text-sm font-semibold"
          style={{ backgroundColor: 'var(--bg-elev)', borderColor: 'var(--line)' }}
        >
          <a href="#features" onClick={() => setMobileOpen(false)} className="py-1 text-[var(--ink)]">{t.features}</a>
          <a href="#privacy-ocr" onClick={() => setMobileOpen(false)} className="py-1 text-[var(--ink)]">{t.ocr}</a>
          <a href="#scroll-record" onClick={() => setMobileOpen(false)} className="py-1 text-[var(--ink)]">{t.scroll}</a>
          <a href="#ai-agent" onClick={() => setMobileOpen(false)} className="py-1 text-[var(--ink)]">{t.agent}</a>
          <a href="https://github.com/dark-hxx/CapGo" target="_blank" rel="noopener noreferrer" className="py-1 text-[var(--brand)]">
            GitHub (MIT)
          </a>
        </div>
      )}
    </header>
  );
}
