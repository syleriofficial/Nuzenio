import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
const paths = ['index.html','knowledge/index.html','science/index.html','history/index.html','lifestyle/index.html','education/index.html','guides/index.html','search/index.html','about/index.html','editorial-policy/index.html','privacy/index.html','404.html','sitemap.xml','robots.txt','favicon.svg','_headers'];
for (const path of paths) await access('dist/'+path);
const home = await readFile('dist/index.html','utf8');
assert.match(home, /lang="hi"/);
assert.match(home, /https:\/\/nuzenio\.com\//);
assert.match(home, /noindex, follow/);
for (const slug of ['knowledge','science','history','lifestyle','education','guides']) {
  assert.ok(home.includes('/'+slug+'/'));
  const page = await readFile('dist/'+slug+'/index.html','utf8');
  assert.match(page,/noindex, follow/);
}
assert.doesNotMatch(home,/संपादकीय प्रारूप/);
await assert.rejects(access('dist/articles/editorial-template/index.html'));
const sitemap = await readFile('dist/sitemap.xml','utf8');
assert.doesNotMatch(sitemap, /editorial-template|<loc>/);
const robots = await readFile('dist/robots.txt','utf8');
assert.doesNotMatch(robots,/Sitemap:/);
console.log('Foundation smoke checks passed.');
