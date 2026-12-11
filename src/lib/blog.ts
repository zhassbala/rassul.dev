import { getCollection, type CollectionEntry } from 'astro:content';

export type PublishedPost = CollectionEntry<'blog'> & { data: { date: string } };

export async function getPublishedPosts(): Promise<PublishedPost[]> {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return posts
    .filter((post): post is PublishedPost => post.data.date !== undefined)
    .sort((a, b) =>
      b.data.date.localeCompare(a.data.date)
      || (a.data.order ?? Number.MAX_SAFE_INTEGER) - (b.data.order ?? Number.MAX_SAFE_INTEGER)
      || a.id.localeCompare(b.id),
    );
}

export function getPostTags(posts: PublishedPost[]): string[] {
  return [...new Set(posts.flatMap(({ data }) => data.tags))].sort();
}
