import type { APIRoute } from 'astro';
import { getPostTags, getPublishedPosts } from '../lib/blog';

function xml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

export const GET: APIRoute = async ({ site }) => {
  if (!site) throw new Error('Set site in astro.config.mjs before building the sitemap.');

  const posts = await getPublishedPosts();
  const dates = new Map(posts.map(({ id, data }) => [`/blog/${id}/`, data.date]));
  const paths = [
    '/',
    '/blog/',
    '/projects/',
    '/about/',
    ...posts.map(({ id }) => `/blog/${id}/`),
    ...getPostTags(posts).map((tag) => `/blog/tag/${tag}/`),
  ];
  const urls = paths.map((path) => {
    const loc = new URL(path, site).href;
    const lastmod = dates.get(path);
    return `<url><loc>${xml(loc)}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}</url>`;
  }).join('');

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
