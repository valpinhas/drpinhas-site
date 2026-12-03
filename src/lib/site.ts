// Single source of truth for the canonical site URL.
// Env var wins; the real domain is the fallback so a missing env var can
// never leak "localhost" into sitemaps/canonicals on a deployed build again.
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://www.longislandsextherapy.com'

