import { getCollection, type CollectionEntry } from 'astro:content';

export type Article = CollectionEntry<'journal'>;

export const showDrafts = process.env['DRAFTS'] === '1';

/** The only way pages, feeds and lists may read articles. Newest first. */
export async function getArticles(): Promise<Article[]> {
  const all = await getCollection('journal', ({ data }) => showDrafts || !data.draft);
  return all.sort((a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime());
}

export const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-');

export const readingMinutes = (a: Article) =>
  Math.max(1, Math.round((a.body ?? '').split(/\s+/).length / 200));

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
