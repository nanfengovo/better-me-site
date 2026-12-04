import fallback from '../data/release-fallback.json';

export interface ReleaseAsset {
  name: string;
  size: number;
  url: string;
}

export interface ReleaseInfo {
  tag: string;
  name: string;
  publishedAt: string;
  htmlUrl: string;
  assets: ReleaseAsset[];
}

interface GitHubAsset {
  name: string;
  size: number;
  browser_download_url: string;
}

interface GitHubRelease {
  tag_name?: string;
  name?: string;
  published_at?: string;
  html_url?: string;
  assets?: GitHubAsset[];
}

const RELEASE_API = 'https://api.github.com/repos/nanfengovo/better-me-site/releases/latest';

export async function getBuildTimeRelease(): Promise<ReleaseInfo> {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4000);
    const res = await fetch(RELEASE_API, {
      headers: { Accept: 'application/vnd.github+json' },
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (res.ok) {
      const data = (await res.json()) as GitHubRelease;
      if (data.tag_name) {
        return {
          tag: data.tag_name,
          name: data.name || data.tag_name,
          publishedAt: data.published_at || fallback.publishedAt,
          htmlUrl: data.html_url || `https://github.com/nanfengovo/better-me-site/releases/tag/${data.tag_name}`,
          assets: (data.assets || []).map((a) => ({
            name: a.name,
            size: a.size,
            url: a.browser_download_url,
          })),
        };
      }
    }
  } catch {
    // Silent fallback to local JSON during offline or rate-limited builds
  }
  return fallback as ReleaseInfo;
}
