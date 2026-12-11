import { useEffect, useState } from 'react';
import {
  formatDocTitle,
  formatDownloadEyebrow,
  formatDownloadSub,
  formatSetupBadge,
  type Lang,
} from '../i18n/dict';
import {
  compareSemver,
  formatSizeMB,
  GITHUB_LATEST_RELEASE_API,
  isValidReleaseInfo,
  parseGitHubRelease,
  type ReleaseAssetKey,
  type ReleaseInfo,
} from './release';

const CACHE_KEY = 'capgo_latest_release_v1';
const CACHE_TTL_MS = 15 * 60 * 1000;
const COOLDOWN_KEY = 'capgo_release_retry_after';
const RATE_LIMIT_COOLDOWN_MS = 5 * 60 * 1000;
const FETCH_TIMEOUT_MS = 5000;

let activeRelease: ReleaseInfo | null = null;
let inflight: Promise<ReleaseInfo | null> | null = null;
let attempted = false;
const listeners = new Set<(release: ReleaseInfo) => void>();

function readCachedRelease(): ReleaseInfo | null {
  try {
    const raw = window.localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { fetchedAt?: unknown; data?: unknown };
    if (typeof parsed.fetchedAt !== 'number') return null;
    if (Date.now() - parsed.fetchedAt >= CACHE_TTL_MS) return null;
    return isValidReleaseInfo(parsed.data) ? parsed.data : null;
  } catch {
    return null;
  }
}

function writeCachedRelease(release: ReleaseInfo): void {
  try {
    window.localStorage.setItem(
      CACHE_KEY,
      JSON.stringify({ fetchedAt: Date.now(), data: release }),
    );
  } catch {
    // Ignore storage quota or private-mode access errors.
  }
}

function isInCooldown(): boolean {
  try {
    const raw = window.sessionStorage.getItem(COOLDOWN_KEY);
    if (!raw) return false;
    const until = Number(raw);
    return Number.isFinite(until) && until > Date.now();
  } catch {
    return false;
  }
}

function setCooldown(): void {
  try {
    window.sessionStorage.setItem(COOLDOWN_KEY, String(Date.now() + RATE_LIMIT_COOLDOWN_MS));
  } catch {
    // Ignore private-mode storage errors.
  }
}

function setTextIfChanged(selector: string, nextText: string): void {
  for (const el of document.querySelectorAll<HTMLElement>(selector)) {
    if (el.textContent !== nextText) {
      el.textContent = nextText;
    }
  }
}

export function syncDocumentRelease(release: ReleaseInfo, lang: Lang): void {
  if (typeof document === 'undefined') return;

  const nextTitle = formatDocTitle(lang, release.tag);
  if (document.title !== nextTitle) {
    document.title = nextTitle;
  }

  const setupSize = formatSizeMB(release.setup.sizeBytes);
  setTextIfChanged('[data-release-eyebrow]', formatDownloadEyebrow(lang, release.tag));
  setTextIfChanged('[data-release-sub]', formatDownloadSub(lang, setupSize));
  setTextIfChanged('[data-release-setup-badge]', formatSetupBadge(lang, setupSize));

  const keys: readonly ReleaseAssetKey[] = ['setup', 'portable', 'portableOcr'];
  for (const key of keys) {
    const asset = release[key];
    setTextIfChanged(`[data-release-file="${key}"]`, asset.file);
    for (const anchor of document.querySelectorAll<HTMLAnchorElement>(`a[data-release-link="${key}"]`)) {
      if (anchor.getAttribute('href') !== asset.url) {
        anchor.setAttribute('href', asset.url);
      }
    }
  }
}

function fetchLatestReleaseClient(): Promise<ReleaseInfo | null> {
  if (inflight) return inflight;

  inflight = (async () => {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

    try {
      const res = await fetch(GITHUB_LATEST_RELEASE_API, {
        headers: {
          Accept: 'application/vnd.github+json',
        },
        signal: controller.signal,
      });

      if (res.status === 403 || res.status === 429) {
        setCooldown();
        return null;
      }
      if (!res.ok) return null;

      const json: unknown = await res.json();
      const parsed = parseGitHubRelease(json);
      if (!parsed) return null;

      writeCachedRelease(parsed);
      return parsed;
    } catch {
      return null;
    } finally {
      window.clearTimeout(timer);
      inflight = null;
    }
  })();

  return inflight;
}

function notifyAll(release: ReleaseInfo, lang: Lang): void {
  activeRelease = release;
  for (const listener of listeners) {
    listener(release);
  }
  syncDocumentRelease(release, lang);
}

export function useLatestRelease(initialRelease: ReleaseInfo, lang: Lang): ReleaseInfo {
  const [release, setRelease] = useState<ReleaseInfo>(initialRelease);

  useEffect(() => {
    let cancelled = false;

    const onUpdate = (next: ReleaseInfo) => {
      if (!cancelled && compareSemver(next.version, initialRelease.version) >= 0) {
        setRelease(next);
      }
    };
    listeners.add(onUpdate);

    if (activeRelease && compareSemver(activeRelease.version, initialRelease.version) >= 0) {
      setRelease(activeRelease);
      syncDocumentRelease(activeRelease, lang);
      return () => {
        cancelled = true;
        listeners.delete(onUpdate);
      };
    }

    const cached = readCachedRelease();
    if (cached && compareSemver(cached.version, initialRelease.version) >= 0) {
      notifyAll(cached, lang);
      return () => {
        cancelled = true;
        listeners.delete(onUpdate);
      };
    }

    if (!isInCooldown() && !attempted) {
      attempted = true;
      void fetchLatestReleaseClient().then((fresh) => {
        if (fresh && compareSemver(fresh.version, initialRelease.version) >= 0) {
          notifyAll(fresh, lang);
        }
      });
    }

    return () => {
      cancelled = true;
      listeners.delete(onUpdate);
    };
  }, [initialRelease, lang]);

  return release;
}
