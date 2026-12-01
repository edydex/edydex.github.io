import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
const root=path.resolve(import.meta.dirname,'../_site');
const files=[];
function walk(dir){for(const entry of fs.readdirSync(dir,{withFileTypes:true})){const p=path.join(dir,entry.name);entry.isDirectory()?walk(p):files.push(p);}}
walk(root);
let links=0;
for(const file of files.filter(f=>f.endsWith('.html'))){
 const source=fs.readFileSync(file,'utf8');
 for(const match of source.matchAll(/(?:href|src)="([^"<>]+)"/g)){
  const url=match[1];if(/^(?:[a-z][a-z\d+.-]*:|\/\/|#)/i.test(url))continue;
  const target=decodeURIComponent(url.split(/[?#]/)[0]);if(!target)continue;
  const resolved=path.resolve(target.startsWith('/')?root:path.dirname(file),target.replace(/^\//,''));
  assert.ok(resolved.startsWith(root+path.sep)||resolved===root,`Link escapes output: ${url}`);
  assert.ok(fs.existsSync(resolved)||fs.existsSync(path.join(resolved,'index.html')),`Broken local link in ${file}: ${url}`);links++;
 }
}
const pub=path.join(root,'evidence/qwen-strata-2026-10-22');
const results=JSON.parse(fs.readFileSync(path.join(pub,'records/results.json')));
assert.equal(results.models.qwen.objective.length,87);assert.equal(results.models.strata.objective.length,87);
const audit=JSON.parse(fs.readFileSync(path.join(pub,'records/workflow-content-audit.json')));
assert.equal(audit.models.qwen.contentCorrect,24);assert.equal(audit.models.strata.contentCorrect,24);
assert.ok(!fs.existsSync(path.join(pub,'integration')));
assert.ok(!fs.readFileSync(path.join(root,'blog/flash-next-local-benchmark/index.html'),'utf8').includes('32 GB home PC'));
// The tab pages carry every tab so they switch without reloading, and each opens on its own tab
// (so links work without JavaScript). Blog posts and other pages are ordinary pages with no tab panels.
const tabPages={'/projects/':'projects/index.html','/':'index.html','/blog/':'blog/index.html'};
for(const file of files.filter(f=>f.endsWith('.html')&&!f.includes(`${path.sep}evidence${path.sep}`))){
 const html=fs.readFileSync(file,'utf8');
 const panels=[...html.matchAll(/<section class="panel[^"]*"[^>]*>/g)].map(m=>m[0]);
 const tab=Object.keys(tabPages).find(t=>path.join(root,tabPages[t])===file);
 if(!tab){assert.equal(panels.length,0,`${file} should be a standalone page`);continue;}
 for(const t of Object.keys(tabPages))assert.ok(html.includes(`data-panel="${t}"`),`${file} is missing the ${t} tab`);
 const visible=panels.filter(tag=>!/\shidden[\s>]/.test(tag));
 assert.equal(visible.length,1,`${file} must show exactly one tab`);
 assert.ok(visible[0].includes(`data-panel="${tab}"`),`${file} should open on the ${tab} tab`);
}
// House rules for the Bible sources post.
const bible=fs.readFileSync(path.join(root,'blog/why-bibles-differ/index.html'),'utf8');
for(const banned of [/Khomenko/i,/Turkoniak/i,/Open Word/i])assert.ok(!banned.test(bible),`Bible post must not mention ${banned}`);
assert.ok(!/\b(?:BCE|CE)\b|B\.C\.|A\.D\./.test(bible),'Bible post dates use BC and AD');
const notConfirmed=(bible.match(/class="unconf"/g)||[]).length-1;
console.log(`Bible post: ${notConfirmed} "not confirmed" marks (remove one only when a primary source confirms it).`);
console.log(JSON.stringify({files:files.length,localLinks:links,objectiveAnswers:174,workflowContent:'24/24 both',unrelatedIntegrationPublished:false}));
