/**
 * Turns whatever was typed into a clean address with no trailing slash. A bare domain such as "example.com" gets https://,
 * and anything that still is not a valid address becomes empty, so a typo in an environment variable can never break the build.
 * (When the variable is empty, Vercel's own production address is used instead.)
 */
export function normalizeUrl(raw: string): string {
    const v = raw.trim();
    if (!v) return '';
    const full = /^https?:\/\//i.test(v) ? v : `https://${v.replace(/^\/\//, '')}`;
    try { return new URL(full).origin; } catch { return ''; }
}

/** Site identity and ad configuration, read from environment variables at build time. */
export const SITE = {
    name: process.env.NEXT_PUBLIC_SITE_NAME || 'Sudoku',
    /** Who runs the site: the data controller named in the privacy policy. */
    operator: process.env.NEXT_PUBLIC_OPERATOR_NAME || '',
    contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || '',
    url: normalizeUrl(process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '')),
};

/** Absolute base URL for canonical links, the sitemap and social cards. Falls back to localhost in development. */
export const BASE_URL = SITE.url || 'http://localhost:3000';

export const SITE_DESCRIPTION = 'Play sudoku at ten difficulty levels graded by solving technique, get hints that explain why, and turn puzzles into a printable or digital puzzle book with solutions.';

export const ADS_ENABLED = Boolean(process.env.NEXT_PUBLIC_ADSENSE_CLIENT);

/** Update when the policies change in substance. */
export const LEGAL_UPDATED = '17 November 2026';
export const LEGAL_UPDATED_ISO = '2026-11-17';
