import type { APIRoute } from 'astro';
import { site } from '../data/site';
import { getArticles } from '../lib/journal';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const GET: APIRoute = async ({ site: origin }) => {
  const items = (await getArticles()).map((a) => {
    const url = new URL(`/journal/${a.id}/`, origin).href;
    return `<item><title>${esc(a.data.title)}</title><link>${url}</link><guid>${url}</guid><pubDate>${a.data.publishedAt.toUTCString()}</pubDate><description>${esc(a.data.description)}</description></item>`;
  });
  const xml = `<?xml version="1.0" encoding="utf-8"?><rss version="2.0"><channel><title>${esc(site.name)}: Journal</title><link>${new URL('/journal/', origin).href}</link><description>Engineering notes on systems software and developer tools.</description><language>en</language>${items.join('')}</channel></rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
