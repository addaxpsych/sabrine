// A plain-text summary of the site for AI assistants and answer engines.
import type { APIRoute } from 'astro';
import { site } from '../data/site';
import { services } from '../data/services';
import { getArticles } from '../lib/articles';

export const GET: APIRoute = async ({ site: base }) => {
  const url = (path: string) => new URL(path, base).href;
  const articles = await getArticles();

  const lines = [
    `# ${site.nameAr} (${site.nameEn})`,
    '',
    `> ${site.titleAr} في ${site.areaAr}، القاهرة، مصر. ${site.taglineAr}.`,
    `> ${site.titleEn}, ${site.address.localityEn}, ${site.address.regionEn}, Egypt.`,
    '',
    '## الحجز والعنوان',
    `- الهاتف وواتساب: ${site.phone.local} (${site.phone.intl})`,
    `- العنوان: ${site.address.ar}`,
    `- Address: ${site.address.en}`,
    `- [العنوان والحجز](${url('/contact/')})`,
    `- [عن الدكتورة](${url('/about/')})`,
    '',
    '## الخدمات',
    ...services.map((s) => `- [${s.nameAr}](${url(`/services/${s.slug}/`)}): ${s.summary}`),
    '',
    '## المكتبة الصحية',
    ...articles.map((a) => `- [${a.data.title}](${url(`/articles/${a.id}/`)}): ${a.data.description}`),
    '',
    '## أسئلة شائعة',
    `- [أسئلة شائعة](${url('/faq/')})`,
    '',
    '## ملاحظة',
    'المحتوى للتوعية وليس بديلًا عن الكشف الطبي.',
    '',
  ];

  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
