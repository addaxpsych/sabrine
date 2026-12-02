// The public address of the site. Canonical URLs, the sitemap, Open Graph tags
// and structured data are all built from this one value.
//
// When the clinic gets its own domain, change DEFAULT_SITE_URL here (or set the
// SITE_URL environment variable at build time), rebuild and redeploy.
const DEFAULT_SITE_URL = 'https://dr-sabrin.pages.dev';

export const SITE_URL = (process.env.SITE_URL || DEFAULT_SITE_URL).replace(/\/+$/, '');
