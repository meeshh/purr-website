import { cacheLife } from 'next/cache';
import { REPO, RELEASES_URL } from './site';

export type Release = {
  version: string;
  url: string;
  zipUrl: string | null;
};

const FALLBACK: Release = { version: '', url: RELEASES_URL, zipUrl: null };

/**
 * purr's latest GitHub release, refreshed hourly so a release made with Ship shows up without a
 * redeploy. Any failure falls back to the releases page and no version number.
 */
export async function getLatestRelease(): Promise<Release> {
  'use cache';
  cacheLife('hours');

  try {
    const res = await fetch(
      `https://api.github.com/repos/${REPO}/releases/latest`,
      {
        headers: {
          Accept: 'application/vnd.github+json',
          'User-Agent': 'purr-website',
        },
      },
    );
    if (!res.ok) return FALLBACK;
    const data = (await res.json()) as {
      tag_name?: string;
      html_url?: string;
      assets?: { name: string; browser_download_url: string }[];
    };
    const zip = data.assets?.find((a) => /macos-universal\.zip$/.test(a.name));
    return {
      version: (data.tag_name ?? '').replace(/^v/, ''),
      url: data.html_url ?? RELEASES_URL,
      zipUrl: zip?.browser_download_url ?? null,
    };
  } catch {
    return FALLBACK;
  }
}
