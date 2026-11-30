import type { APIRoute } from 'astro';
import { categories, site } from '../lib/site';
import { publishedArticles, articleUrl } from '../lib/articles';
export const GET: APIRoute = async ({ site: base }) => {
  const articles = await publishedArticles();
  const routes = site.indexing ? ['/about/','/editorial-policy/','/privacy/',...(articles.length ? ['/'] : []),...categories.filter(c => articles.some(a => a.data.category === c.slug)).map(c => '/'+c.slug+'/'),...articles.map(articleUrl)] : [];
  const xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+routes.map(path => '<url><loc>'+new URL(path,base!).href+'</loc></url>').join('')+'</urlset>';
  return new Response(xml,{headers:{'Content-Type':'application/xml; charset=utf-8'}});
};
