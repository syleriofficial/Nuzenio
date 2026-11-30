import type { APIRoute } from 'astro';
import { site } from '../lib/site';
export const GET: APIRoute = ({ site: base }) => new Response('User-agent: *\nAllow: /\n' + (site.indexing ? 'Sitemap: '+new URL('sitemap.xml',base!).href+'\n' : ''), { headers: { 'Content-Type':'text/plain; charset=utf-8' } });
