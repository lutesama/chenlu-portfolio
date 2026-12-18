import assert from 'node:assert/strict';
import test from 'node:test';
const {default:worker}=await import('../dist/server/index.js');
async function render(path){const res=await worker.fetch(new Request('http://localhost'+path,{headers:{accept:'text/html'}}),{ASSETS:{fetch:async()=>new Response('',{status:404})}},{waitUntil(){},passThroughOnException(){}});return {status:res.status,html:(await res.text()).replace(/<script\b[^>]*>[\s\S]*?<\/script>/g,'')};}
const routes=['','nature','nature/xiaoyangfang','nature/field-notes','nature/objects','nature/commissions','interviewing-ai-manovich','knowledge-in-place','platforms-fandom-public-knowledge','aesop-cultural-collaborations','publications','photography','about'];
test('every page and nature chapter renders matching language and locale destination',async()=>{for(const route of routes){const en=await render('/'+route),zh=await render('/zh'+(route?'/'+route:''));assert.equal(en.status,200,route);assert.equal(zh.status,200,route);assert.match(en.html,/<html[^>]*lang="en"/);assert.match(zh.html,/<html[^>]*lang="zh-CN"/);const canonical=route==='nature/xiaoyangfang'?'nature':route;assert.ok(en.html.includes('href="/zh'+(canonical?'/'+canonical:'')+'"'));assert.ok(zh.html.includes('href="/'+canonical+'"'));for(const destination of ['/zh#selected','/zh/publications','/zh/photography','/zh/about'])assert.ok(zh.html.includes('href="'+destination+'"'));}});
test('locales preserve identical image and external reading destinations',async()=>{for(const route of routes){const {html:en}=await render('/'+route),{html:zh}=await render('/zh'+(route?'/'+route:''));const urls=h=>[...new Set([...h.matchAll(/(?:src|href)="(https?:[^" ]+|\/(?:project|home|knowledge|aesop|editorial|park|publication|about)-assets\/[^" ]+)"/g)].map(m=>m[1]))].sort();assert.deepEqual(urls(en),urls(zh),route);}});
test('unknown Chinese and nature routes remain 404',async()=>{for(const path of ['/zh/not-a-page','/zh/nature/not-a-chapter','/nature/not-a-chapter'])assert.equal((await render(path)).status,404,path);});
test('About retains education and contact alongside the new first-person narrative',async()=>{const en=(await render('/about')).html,zh=(await render('/zh/about')).html;for(const marker of ['Digital Media Technology','University of Leicester','2009–2013','2013–2015','lutesama@gmail.com','AR guide'])assert.ok(en.includes(marker));assert.ok(en.includes('Some of those conversations continued'));assert.ok(zh.includes('有些采访结束后'));});
test('retired press routes redirect to the matching product reading',async()=>{
 for(const prefix of ['', '/zh']){
  const response=await worker.fetch(new Request('http://localhost'+prefix+'/nature/press',{headers:{accept:'text/html'}}),{ASSETS:{fetch:async()=>new Response('',{status:404})}},{waitUntil(){},passThroughOnException(){}});
  assert.equal(response.status,307);
  assert.equal(response.headers.get('location'),prefix+'/nature#related-press');
 }
});
