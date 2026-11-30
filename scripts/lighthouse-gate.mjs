import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const reports = await Promise.all([1,2,3].map(async i => JSON.parse(await readFile('qa-lighthouse/home-'+i+'.json','utf8'))));
const median = values => [...values].sort((a,b)=>a-b)[1];
const categories = ['performance','accessibility','best-practices'];
for (const [i, report] of reports.entries()) {
  assert.equal(report.runtimeError, undefined, 'Lighthouse runtime error');
  assert.equal(report.finalDisplayedUrl, 'http://127.0.0.1:4321/');
  const scores = Object.fromEntries(categories.map(k=>[k,report.categories[k].score]));
  assert.ok(Object.values(scores).every(v=>typeof v==='number'));
  const metrics = Object.fromEntries(['first-contentful-paint','largest-contentful-paint','total-blocking-time','cumulative-layout-shift','speed-index'].map(k=>[k,report.audits[k].numericValue]));
  console.log(JSON.stringify({run:i+1,scores,metrics}));
}
for (const category of categories) {
  const values=reports.map(r=>r.categories[category].score);
  const score=category==='performance'?median(values):Math.min(...values);
  console.log(category, 'release score', score, 'all runs', values.join(', '));
  if (score<0.9) process.exitCode=1;
}
