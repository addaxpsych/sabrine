// Checks the built site in ./dist for the SEO and content rules in the brief.
// Run with: npm run build && npm run check
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const DIST = 'dist';
const errors = [];
const warnings = [];

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
}

if (!existsSync(DIST)) {
  console.error('dist/ not found. Run "npm run build" first.');
  process.exit(1);
}

const files = walk(DIST);
const pages = files.filter((f) => f.endsWith('.html'));
const attr = (tag, name) => (tag.match(new RegExp(`${name}="([^"]*)"`, 'i')) || [])[1];
const decode = (s) => s.replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&#39;/g, "'");

const titles = new Map();
const descriptions = new Map();
const internalLinks = new Set();
let canonicalOrigin = '';

for (const file of pages) {
  const html = readFileSync(file, 'utf8');
  const page = '/' + relative(DIST, file).replace(/\\/g, '/').replace(/index\.html$/, '');
  const is404 = page.startsWith('/404');
  const fail = (msg) => errors.push(`${page}: ${msg}`);
  const warn = (msg) => warnings.push(`${page}: ${msg}`);

  if (!/<html[^>]*lang="ar"[^>]*dir="rtl"/.test(html)) fail('missing lang="ar" dir="rtl"');

  const title = decode((html.match(/<title>([^<]*)<\/title>/) || [])[1] || '');
  if (!title) fail('missing <title>');
  else {
    if (title.length > 70) warn(`title is ${title.length} characters (aim for 70 or fewer)`);
    if (titles.has(title)) fail(`duplicate title, also on ${titles.get(title)}`);
    titles.set(title, page);
  }

  const descTag = (html.match(/<meta name="description"[^>]*>/) || [])[0] || '';
  const desc = decode(attr(descTag, 'content') || '');
  if (!desc) fail('missing meta description');
  else {
    if (desc.length > 165) warn(`description is ${desc.length} characters (aim for 165 or fewer)`);
    if (desc.length < 70) warn(`description is only ${desc.length} characters`);
    if (descriptions.has(desc)) fail(`duplicate description, also on ${descriptions.get(desc)}`);
    descriptions.set(desc, page);
  }

  const canonical = attr((html.match(/<link rel="canonical"[^>]*>/) || [])[0] || '', 'href');
  if (!canonical) fail('missing canonical');
  else {
    const url = new URL(canonical);
    canonicalOrigin ||= url.origin;
    if (!is404 && url.pathname !== page) fail(`canonical path ${url.pathname} does not match the page`);
  }

  const h1 = html.match(/<h1[\s>]/g) || [];
  if (h1.length !== 1) fail(`has ${h1.length} <h1> elements (need exactly 1)`);

  for (const img of html.match(/<img\b[^>]*>/g) || []) {
    const alt = attr(img, 'alt');
    if (alt === undefined || alt.trim() === '') fail(`image without alt text: ${attr(img, 'src')}`);
    if (!/\bwidth=/.test(img) || !/\bheight=/.test(img)) fail(`image without width/height: ${attr(img, 'src')}`);
  }

  for (const block of html.match(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g) || []) {
    try {
      JSON.parse(block.replace(/^<script[^>]*>/, '').replace(/<\/script>$/, ''));
    } catch (e) {
      fail(`invalid JSON-LD: ${e.message}`);
    }
  }
  if (!html.includes('application/ld+json')) fail('no structured data');
  if (!/property="og:image"/.test(html)) fail('missing og:image');

  if (/sabrine/i.test(html)) fail('uses the spelling "Sabrine" (the brand spells it "Sabrin")');
  if (/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(html)) fail('contains an emoji');
  if (!html.includes('tel:+201111808200')) fail('no call link');

  for (const link of html.match(/<a\b[^>]*>/g) || []) {
    const href = attr(link, 'href');
    if (href && href.startsWith('/')) internalLinks.add(`${href.split('#')[0]}|${page}`);
  }
}

for (const entry of internalLinks) {
  const [href, from] = entry.split('|');
  const target = join(DIST, href);
  const ok = existsSync(target) && (statSync(target).isFile() || existsSync(join(target, 'index.html')));
  if (!ok) errors.push(`${from}: broken internal link to ${href}`);
  else if (!href.endsWith('/') && !/\.[a-z0-9]+$/i.test(href)) {
    errors.push(`${from}: internal link ${href} is missing its trailing slash`);
  }
}

for (const required of ['robots.txt', 'sitemap-index.xml', 'sitemap-0.xml', 'llms.txt', 'site.webmanifest', 'og-image.jpg', 'favicon.ico', '_headers', '404.html']) {
  if (!existsSync(join(DIST, required))) errors.push(`missing ${required}`);
}

if (existsSync(join(DIST, 'sitemap-0.xml'))) {
  const sitemap = readFileSync(join(DIST, 'sitemap-0.xml'), 'utf8');
  const urls = sitemap.match(/<loc>[^<]+<\/loc>/g) || [];
  const expected = pages.length - 1; // every page except the 404
  if (urls.length !== expected) errors.push(`sitemap lists ${urls.length} URLs, expected ${expected}`);
  if (/404/.test(sitemap)) errors.push('sitemap includes the 404 page');
}

console.log(`Checked ${pages.length} pages. Canonical origin: ${canonicalOrigin}`);
if (warnings.length) console.log(`\nWarnings (${warnings.length}):\n  ` + warnings.join('\n  '));
if (errors.length) {
  console.error(`\nErrors (${errors.length}):\n  ` + errors.join('\n  '));
  process.exit(1);
}
console.log('\nAll checks passed.');
