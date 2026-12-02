import { getCollection } from 'astro:content';

/** Published articles only, sorted by title so the order is stable between builds. */
export async function getArticles() {
  const all = await getCollection('articles', ({ data }) => !data.draft);
  return all.sort((a, b) => a.data.title.localeCompare(b.data.title, 'ar'));
}

export const formatDate = (date: Date) =>
  new Intl.DateTimeFormat('ar-EG-u-nu-latn', { dateStyle: 'long' }).format(date);
