import assert from 'node:assert/strict';
import {readFile,access} from 'node:fs/promises';
import test from 'node:test';
const {default:worker}=await import('../dist/server/index.js');
async function render(path){const res=await worker.fetch(new Request('http://localhost'+path,{headers:{accept:'text/html'}}),{ASSETS:{fetch:async()=>new Response('',{status:404})}},{waitUntil(){},passThroughOnException(){}});assert.equal(res.status,200,path);return (await res.text()).replace(/<script\b[^>]*>[\s\S]*?<\/script>/g,'');}
const cases=['/nature','/interviewing-ai-manovich','/platforms-fandom-public-knowledge','/knowledge-in-place','/shaonian','/aesop-cultural-collaborations'];
test('home keeps six cases and contextual nature destinations in both languages',async()=>{for(const prefix of ['','/zh']){const h=await render(prefix||'/');const index=h.slice(h.indexOf('id="selected"'),h.indexOf('id="nature"'));assert.deepEqual([...index.matchAll(/href="([^"]+)"/g)].map(m=>m[1]),cases.map(p=>prefix+p));for(const p of ['/nature/field-notes#project-content','/nature#project-content','/nature/objects#project-content'])assert.ok(h.includes('href="'+prefix+p+'"'));assert.ok(h.includes('Pop Junctions, 24 March 2020'));assert.doesNotMatch(h,/sourceChain|TENS OF THOUSANDS|数万互动/);}});
test('case navigation follows the six-case order',async()=>{for(const prefix of ['','/zh'])for(const [i,path] of cases.entries()){const h=await render(prefix+path);const nav=h.match(/<nav[^>]*aria-label="(?:Case navigation|案例间导航)"[\s\S]*?<\/nav>/)?.[0];assert.ok(nav,path);if(i)assert.ok(nav.includes('href="'+prefix+cases[i-1]+'"'));if(i<5)assert.ok(nav.includes('href="'+prefix+cases[i+1]+'"'));assert.ok(nav.replace(/<!--[\s\S]*?-->/g,'').includes('0'+(i+1)+' / 06'));}});
test('nature chapters render distinct indexable content and four shared navigation links',async()=>{const expected=[['','contribution-process'],['/field-notes','field-storytelling'],['/objects','book-to-objects'],['/commissions','commissioned-context']];for(const prefix of ['','/zh'])for(const [suffix,marker] of expected){const h=await render(prefix+'/nature'+suffix);assert.ok(h.includes(marker));for(const key of ['field-notes','objects','commissions'])assert.ok(h.includes(prefix+'/nature/'+key+'#project-content'));assert.ok(h.includes('nature-hero-chenlu-field.jpg'));assert.ok(h.includes('article/210910'));if(suffix)assert.ok(!h.includes('id="contribution-process"'));}});
test('product iteration separates identification and image curation with dated verified metrics',async()=>{for(const prefix of ['','/zh']){const h=await render(prefix+'/nature');for(const n of ['3,427','76,033','9,184','6,948','8,750','1,994','75.7%','30,000+'])assert.ok(h.includes(n));for(const file of ['xy-moderation.webp','xy-community.webp','xy-curation.webp','enapp.chinadaily.com.cn','related-press'])assert.ok(h.includes(file));assert.ok(h.includes('2026'));assert.doesNotMatch(h,/2,000\+ users|10,000\+ observation records|systemDiagram/);}});
test('videos remain deferred and ordered with original posters and destinations',async()=>{for(const prefix of ['','/zh']){for(const [path,ids] of [['field-notes',['BV14SYjzfEEN','BV13di1BuEvy','BV1g5Vh63EEF']],['commissions',['BV1qdUXBvEvA','BV1KVSvBNE91']]]){const h=await render(prefix+'/nature/'+path);assert.doesNotMatch(h,/<iframe/);assert.equal((h.match(/data-video-trigger/g)||[]).length,ids.length);if(path==='commissions')assert.doesNotMatch(h,/shes-(opening|conversation|habitat|butterfly)\.webp/);let prev=-1;for(const id of ids){const at=h.indexOf('href="https://www.bilibili.com/video/'+id);assert.ok(at>prev);prev=at;assert.ok(h.includes('nature-video-'+id+'.jpg'));}}}});
test('packaging and commission research use real production and field materials',async()=>{const o=await render('/nature/objects');for(const marker of ['30-day','nature-making-packaging-box.jpg','dieline.webp','nature-making-open-box.jpg','nature-making-bookfair.jpg','Over 100 gift sets sold'])assert.ok(o.includes(marker),marker);const c=await render('/nature/commissions');for(const marker of ['shes-seasonal-records.webp','shes-map.webp','shes-resting.webp','shes-waterfall.webp','five possible locations'])assert.ok(c.includes(marker),marker);});
test('Manovich keeps full bilingual text, three-page preview and two years later',async()=>{for(const prefix of ['','/zh']){const h=await render(prefix+'/interviewing-ai-manovich');for(const marker of ['manovich-1.jpg','manovich-2.jpg','manovich-3.jpg','page'])assert.ok(h.includes(marker));assert.ok(h.includes(prefix? '两年后':'Two years later'));}});
test('Publications retains 21 selected articles, six books, original sources and editorial attribution',async()=>{for(const prefix of ['','/zh']){const h=await render(prefix+'/publications');assert.ok(!h.includes('shaonian-moe'));assert.ok((await render(prefix+'/shaonian')).includes('Sanzhuanghuahuo'));for(const marker of ['ian-cheng.pdf','manovich.pdf','superalignment.pdf','65b373d735dd8780ed214f8a','henryjenkins.org/blog/2020/3/24/','cfcs.pku.edu.cn/news/42cfcs240552.htm','1702751808052142094','lynnhershman.com/record/technology-humanity-women','201809-TANC_Lynn-Hershman.pdf','article/110022','article/135500','article/117340','article/130022'])assert.ok(h.includes(marker),marker);for(const id of ['books','art','science','platforms','place'])assert.ok(h.includes('id="'+id+'"'));assert.doesNotMatch(h,/Intermission:|Original title ·|英文展示标题/);assert.ok(h.includes('Interlude:')||h.includes('幕间'));assert.equal((h.match(/class="[^" ]*bookCover[^" ]*"/g)||[]).length,6);}});
test('Jenkins preserves first outreach, public questions, blog and four verified video entries',async()=>{const h=await render('/platforms-fandom-public-knowledge');for(const marker of ['initially declined','interview outline','I was surprised by the scale of interest','2.19 million','80,000','less than 24 hours','BV1t7411m7Tx','BV1q7411C7ds','BV1j7411S7DP','BV1BK411L7EX','platforms-dangerous-traffic.jpg'])assert.ok(h.includes(marker),marker);assert.doesNotMatch(h,/not added|snapshot|early snapshot/);});
test('Photography keeps five series and accessible image viewer triggers',async()=>{for(const prefix of ['','/zh']){const h=await render(prefix+'/photography');assert.equal((h.match(/<h2/g)||[]).length,5);for(const file of ['new-york-01.jpg','venice-12.jpg','food-events-07.jpg'])assert.ok(h.includes(file));assert.ok((h.match(/data-lightbox/g)||[]).length>0||h.includes('Enlarge')||h.includes('放大'));}});
test('all referenced local images and PDFs exist, and application PDF is never public',async()=>{const pages=['/','/publications',...cases,'/nature/field-notes','/nature/objects','/nature/commissions','/photography','/about'];for(const path of pages){const h=await render(path);const sources=[...h.matchAll(/(?:src|href)="(\/[^"?#]+\.(?:webp|jpg|jpeg|png|PNG|JPG|pdf))"/g)].map(m=>m[1]);for(const file of new Set(sources))await access(new URL('../public'+file,import.meta.url));assert.doesNotMatch(h,/Lu_Chen_Portfolio|Politecnico|postgraduate admission/);}});
test('home keeps one index title and three text-only Shaonian anchors',async()=>{
 for(const prefix of ['','/zh']){
  const h=await render(prefix||'/'), detail=await render(prefix+'/shaonian');
  assert.ok(h.includes(prefix?'精选案例':'Selected Cases'));
  assert.doesNotMatch(h,/案例选辑|Selected cases|shaonian-moe|Selected collaborative|making\.webp|Selected Commissions/);

  const section=h.slice(h.indexOf('id="shaonian"'),h.indexOf('id="aesop"'));
  assert.doesNotMatch(section,/<img/);
  for(const key of ['editorial-projects','xu-bo','disney']){
   assert.ok(section.includes(prefix+'/shaonian#'+key));
   assert.ok(detail.includes('id="'+key+'"'));
  }
 }
});
test('nature links, reader call and portfolio plates remain reachable in both languages',async()=>{
 for(const prefix of ['','/zh']){
  const home=await render(prefix||'/');
  const intro=home.slice(home.indexOf('id="nature"'),home.indexOf('id="manovich"'));
  for(const section of ['','/field-notes','/objects','/commissions'])assert.ok(intro.includes(prefix+'/nature'+section+'#project-content'));
  assert.doesNotMatch(intro,/<figcaption|making\.webp|field\.webp|xy-identification\.webp/);
  for(const asset of ['butterfly-opening.webp','xy-pair.webp'])assert.ok(intro.includes('/editorial-assets/'+asset));
  const j=await render(prefix+cases[2]);
  assert.ok(j.includes('id="public-questions"'));
  assert.doesNotMatch(j,/Reader question collection/);
  const magazine=await render(prefix+cases[4]);
  for(const slug of ['shaonian-moe-42-43','shaonian-moe-44-45','shaonian-xu-62','shaonian-xu-63','shaonian-xu-64','disney-spread'])assert.ok(magazine.includes(slug));
  const brand=await render(prefix+cases[5]);
  assert.ok(brand.includes("aesop-dog-event.webp"));
  for(const slug of ['library-room','aesop-library-books','paw-store','aesop-paw-hands','aesop-dog.webp','huang-deng-hands'])assert.ok(brand.includes(slug));
 }
});

test('gift set sales belong to packaging in both languages', async () => {
  for (const [prefix, sales, objects, cards] of [
    ['', 'Over 100 gift sets sold', 'Accompanying objects', 'Butterfly habitat cards'],
    ['/zh', '礼盒已售出 100 多套', '配套物件', '蝴蝶生境卡片']
  ]) {
    const html = await render(prefix + '/nature/objects');
    assert.ok(html.includes(sales) && html.indexOf(sales) < html.indexOf(objects));
    assert.ok(html.includes(cards));
    assert.doesNotMatch(html, /100\+ units purchased|售出 100\+ 件|Seasonal butterfly cards|四季生态卡片/);
  }
});
