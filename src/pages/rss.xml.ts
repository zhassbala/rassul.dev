import type { APIRoute } from 'astro';
import { getPublishedPosts } from '../lib/blog';

function xml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

export const GET: APIRoute = async ({ site }) => {
  if (!site) throw new Error('Set site in astro.config.mjs before building the feed.');

  const posts = await getPublishedPosts();
  const channel = new URL('/', site).href;
  const self = new URL('/rss.xml', site).href;
  const items = posts.map(({ id, data }) => {
    const link = new URL(`/blog/${id}/`, site).href;
    const pubDate = new Date(`${data.date}T00:00:00.000Z`).toUTCString();
    return `<item><title>${xml(data.title)}</title><link>${xml(link)}</link><guid isPermaLink="true">${xml(link)}</guid><pubDate>${pubDate}</pubDate><description>${xml(data.description)}</description></item>`;
  }).join('');

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>Rassul Bessimbekov</title>
<link>${xml(channel)}</link>
<atom:link href="${xml(self)}" rel="self" type="application/rss+xml"/>
<description>Notes on building software, from rassul.dev.</description>
<language>en</language>
${items}
</channel>
</rss>`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
};
