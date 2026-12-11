export const GITHUB_REPO = 'dark-hxx/CapGo';
export const GITHUB_RELEASES_URL = `https://github.com/${GITHUB_REPO}/releases`;
export const GITHUB_LATEST_RELEASE_API = `https://api.github.com/repos/${GITHUB_REPO}/releases/latest`;
export const FALLBACK_TAG = 'v2.1.1';
export const FALLBACK_SETUP_SIZE_BYTES = 1368064;

export type ReleaseAssetKey = 'setup' | 'portable' | 'portableOcr';

export interface ReleaseAssetInfo {
  file: string;
  url: string;
  sizeBytes?: number;
}

export interface ReleaseInfo {
  tag: string;
  version: string;
  releaseUrl: string;
  setup: ReleaseAssetInfo;
  portable: ReleaseAssetInfo;
  portableOcr: ReleaseAssetInfo;
}

const SEMVER_RE = /^\d+\.\d+\.\d+(?:[-+][0-9A-Za-z.-]+)?$/;
const RELEASE_URL_PREFIX = `${GITHUB_RELEASES_URL}/`;
const ASSET_URL_PREFIX = `${GITHUB_RELEASES_URL}/download/`;
const REPO_URL_PREFIX = `https://github.com/${GITHUB_REPO}/`;

function stripLeadingV(raw: string): string {
  return raw.trim().replace(/^[vV]+/, '');
}

export function buildFallbackRelease(rawTag: string = FALLBACK_TAG): ReleaseInfo {
  const cleaned = stripLeadingV(rawTag) || stripLeadingV(FALLBACK_TAG);
  const version = SEMVER_RE.test(cleaned) ? cleaned : stripLeadingV(FALLBACK_TAG);
  const tag = `v${version}`;

  return {
    tag,
    version,
    releaseUrl: `${GITHUB_RELEASES_URL}/tag/${tag}`,
    setup: {
      file: 'CapGo_win_setup_amd64.exe',
      url: `${GITHUB_RELEASES_URL}/latest/download/CapGo_win_setup_amd64.exe`,
      sizeBytes: FALLBACK_SETUP_SIZE_BYTES,
    },
    portable: {
      file: `CapGo_${version}_portable_x64.exe`,
      url: `${GITHUB_RELEASES_URL}/download/${tag}/CapGo_${version}_portable_x64.exe`,
    },
    portableOcr: {
      file: `CapGo_${version}_portable_with_OCR_x64.exe`,
      url: `${GITHUB_RELEASES_URL}/download/${tag}/CapGo_${version}_portable_with_OCR_x64.exe`,
    },
  };
}

interface RawGitHubAsset {
  name: string;
  browser_download_url: string;
  size?: number;
}

function toAssetInfo(asset: RawGitHubAsset): ReleaseAssetInfo {
  const info: ReleaseAssetInfo = {
    file: asset.name,
    url: asset.browser_download_url,
  };
  if (typeof asset.size === 'number' && Number.isFinite(asset.size) && asset.size > 0) {
    info.sizeBytes = asset.size;
  }
  return info;
}

export function parseGitHubRelease(data: unknown): ReleaseInfo | null {
  if (typeof data !== 'object' || data === null) return null;

  const raw = data as Record<string, unknown>;
  if (typeof raw.tag_name !== 'string') return null;

  const version = stripLeadingV(raw.tag_name);
  if (!SEMVER_RE.test(version)) return null;

  const tag = `v${version}`;
  const fallback = buildFallbackRelease(tag);
  const releaseUrl =
    typeof raw.html_url === 'string' && raw.html_url.startsWith(RELEASE_URL_PREFIX)
      ? raw.html_url
      : fallback.releaseUrl;

  const validAssets: RawGitHubAsset[] = [];
  if (Array.isArray(raw.assets)) {
    for (const item of raw.assets) {
      if (typeof item !== 'object' || item === null) continue;
      const asset = item as Record<string, unknown>;
      if (
        typeof asset.name === 'string' &&
        asset.name.length > 0 &&
        typeof asset.browser_download_url === 'string' &&
        asset.browser_download_url.startsWith(ASSET_URL_PREFIX)
      ) {
        validAssets.push({
          name: asset.name,
          browser_download_url: asset.browser_download_url,
          size: typeof asset.size === 'number' ? asset.size : undefined,
        });
      }
    }
  }

  let setupAsset: RawGitHubAsset | undefined;
  let portableOcrAsset: RawGitHubAsset | undefined;
  let portableAsset: RawGitHubAsset | undefined;

  for (const asset of validAssets) {
    if (asset.name === 'CapGo_win_setup_amd64.exe') {
      setupAsset = asset;
    } else if (!setupAsset && /setup.*\.exe$/i.test(asset.name)) {
      setupAsset = asset;
    }

    if (!portableOcrAsset && /portable_with_ocr.*\.exe$/i.test(asset.name)) {
      portableOcrAsset = asset;
    } else if (!portableAsset && /portable.*\.exe$/i.test(asset.name) && !/ocr/i.test(asset.name)) {
      portableAsset = asset;
    }
  }

  return {
    tag,
    version,
    releaseUrl,
    setup: setupAsset ? toAssetInfo(setupAsset) : fallback.setup,
    portable: portableAsset ? toAssetInfo(portableAsset) : fallback.portable,
    portableOcr: portableOcrAsset ? toAssetInfo(portableOcrAsset) : fallback.portableOcr,
  };
}

interface ParsedSemver {
  core: [number, number, number];
  pre: string[];
}

function parseSemver(raw: string): ParsedSemver | null {
  const cleaned = stripLeadingV(raw).split('+')[0];
  const dashIdx = cleaned.indexOf('-');
  const corePart = dashIdx >= 0 ? cleaned.slice(0, dashIdx) : cleaned;
  const prePart = dashIdx >= 0 ? cleaned.slice(dashIdx + 1) : '';
  const parts = corePart.split('.');
  if (parts.length !== 3) return null;

  const nums = parts.map((p) => (/^\d+$/.test(p) ? Number(p) : NaN));
  if (nums.some((n) => !Number.isFinite(n))) return null;

  return {
    core: [nums[0], nums[1], nums[2]],
    pre: prePart ? prePart.split('.') : [],
  };
}

export function compareSemver(a: string, b: string): number {
  const pa = parseSemver(a);
  const pb = parseSemver(b);
  if (!pa || !pb) {
    return stripLeadingV(a).localeCompare(stripLeadingV(b));
  }

  for (let i = 0; i < 3; i += 1) {
    if (pa.core[i] !== pb.core[i]) {
      return pa.core[i] > pb.core[i] ? 1 : -1;
    }
  }

  if (pa.pre.length === 0 && pb.pre.length === 0) return 0;
  if (pa.pre.length === 0) return 1;
  if (pb.pre.length === 0) return -1;

  const len = Math.max(pa.pre.length, pb.pre.length);
  for (let i = 0; i < len; i += 1) {
    const ia = pa.pre[i];
    const ib = pb.pre[i];
    if (ia === undefined) return -1;
    if (ib === undefined) return 1;
    if (ia === ib) continue;

    const na = /^\d+$/.test(ia) ? Number(ia) : NaN;
    const nb = /^\d+$/.test(ib) ? Number(ib) : NaN;
    if (Number.isFinite(na) && Number.isFinite(nb)) {
      return na > nb ? 1 : -1;
    }
    if (Number.isFinite(na)) return -1;
    if (Number.isFinite(nb)) return 1;
    return ia < ib ? -1 : 1;
  }

  return 0;
}

export function formatSizeMB(bytes?: number, fallback: string = '1.3 MB'): string {
  if (typeof bytes === 'number' && Number.isFinite(bytes) && bytes > 0) {
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }
  return fallback;
}

function isValidAssetInfo(value: unknown): value is ReleaseAssetInfo {
  if (typeof value !== 'object' || value === null) return false;
  const asset = value as Record<string, unknown>;
  if (typeof asset.file !== 'string' || asset.file.length === 0) return false;
  if (typeof asset.url !== 'string' || !asset.url.startsWith(REPO_URL_PREFIX)) return false;
  if (
    asset.sizeBytes !== undefined &&
    (typeof asset.sizeBytes !== 'number' || !Number.isFinite(asset.sizeBytes) || asset.sizeBytes <= 0)
  ) {
    return false;
  }
  return true;
}

export function isValidReleaseInfo(value: unknown): value is ReleaseInfo {
  if (typeof value !== 'object' || value === null) return false;
  const info = value as Record<string, unknown>;
  if (typeof info.tag !== 'string' || info.tag.length === 0) return false;
  if (typeof info.version !== 'string' || !SEMVER_RE.test(info.version)) return false;
  if (typeof info.releaseUrl !== 'string' || !info.releaseUrl.startsWith(REPO_URL_PREFIX)) {
    return false;
  }
  return (
    isValidAssetInfo(info.setup) &&
    isValidAssetInfo(info.portable) &&
    isValidAssetInfo(info.portableOcr)
  );
}
