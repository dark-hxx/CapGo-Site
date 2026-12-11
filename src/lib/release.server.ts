import {
  buildFallbackRelease,
  GITHUB_LATEST_RELEASE_API,
  parseGitHubRelease,
  type ReleaseInfo,
} from './release';

const BUILD_FETCH_TIMEOUT_MS = 8000;
const DEV_CACHE_TTL_MS = 60_000;

let cachedPromise: Promise<ReleaseInfo> | null = null;
let cachedAt = 0;

function getGitHubToken(): string | undefined {
  const fromImportMeta = import.meta.env.GITHUB_TOKEN;
  if (typeof fromImportMeta === 'string' && fromImportMeta.trim()) {
    return fromImportMeta.trim();
  }
  const proc = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process;
  const fromProcess = proc?.env?.GITHUB_TOKEN;
  if (typeof fromProcess === 'string' && fromProcess.trim()) {
    return fromProcess.trim();
  }
  return undefined;
}

async function fetchLatestReleaseBuildTime(): Promise<ReleaseInfo> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), BUILD_FETCH_TIMEOUT_MS);

  try {
    const headers: Record<string, string> = {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'CapGo-Site-Build',
      'X-GitHub-Api-Version': '2022-11-28',
    };
    const token = getGitHubToken();
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    const res = await fetch(GITHUB_LATEST_RELEASE_API, {
      headers,
      signal: controller.signal,
    });

    if (!res.ok) {
      console.warn(`[release] Build-time fetch returned HTTP ${res.status}; using fallback release.`);
      return buildFallbackRelease();
    }

    const json: unknown = await res.json();
    const parsed = parseGitHubRelease(json);
    if (!parsed) {
      console.warn('[release] Invalid GitHub release payload during build; using fallback release.');
      return buildFallbackRelease();
    }

    return parsed;
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.warn(`[release] Build-time fetch failed (${message}); using fallback release.`);
    return buildFallbackRelease();
  } finally {
    clearTimeout(timer);
  }
}

export function getBuildTimeRelease(): Promise<ReleaseInfo> {
  const now = Date.now();
  if (import.meta.env.DEV) {
    if (!cachedPromise || now - cachedAt >= DEV_CACHE_TTL_MS) {
      cachedAt = now;
      cachedPromise = fetchLatestReleaseBuildTime();
    }
    return cachedPromise;
  }

  if (!cachedPromise) {
    cachedAt = now;
    cachedPromise = fetchLatestReleaseBuildTime();
  }
  return cachedPromise;
}
