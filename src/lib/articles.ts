import { getCollection } from 'astro:content';
import type { CollectionEntry } from 'astro:content';
export type Article = CollectionEntry<'articles'>;
export const articleUrl = (article: Article) => '/articles/' + article.data.slug + '/';
export async function publishedArticles() {
  const posts = await getCollection('articles', ({ data }) => !data.draft && data.published.getTime() <= Date.now());
  const slugs = new Set<string>();
  for (const post of posts) {
    if (slugs.has(post.data.slug)) throw new Error('Duplicate article slug: ' + post.data.slug);
    if (post.data.updated && post.data.updated < post.data.published) throw new Error('Invalid updated date: ' + post.data.slug);
    slugs.add(post.data.slug);
  }
  return posts.sort((a,b) => b.data.published.getTime() - a.data.published.getTime());
}
export const formatDate = (date: Date) => new Intl.DateTimeFormat('hi-IN', { dateStyle: 'long', timeZone: 'Asia/Kolkata' }).format(date);
