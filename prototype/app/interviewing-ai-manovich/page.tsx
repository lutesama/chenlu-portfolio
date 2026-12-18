import {CaseNavigation} from '../case-navigation';
import content from './content.json';
import {SiteHeader} from '../wireframe';
import {ParkGallery} from '../park-gallery';
import {RevealOnScroll} from '../reveal-on-scroll';
import {localeHref,type Locale} from '../i18n';
import {pageMetadata} from '../locale-metadata';
import s from './page.module.css';
export const metadata=pageMetadata('/interviewing-ai-manovich');
export default function Manovich({locale='en'}:{locale?:Locale}={}) {
  const zh=locale==='zh';
  const blocks=content[locale];
  const sections: {title:string;blocks:typeof blocks}[]=[];
  for(const block of blocks.slice(3)) {
    if(block.type==='h2') sections.push({title:block.text,blocks:[]});
    else sections.at(-1)?.blocks.push(block);
  }
  return <div className={s.page}><SiteHeader locale={locale} path="/interviewing-ai-manovich"/><RevealOnScroll/>
    <main className={s.shell}>
      <header className={s.hero}><p className={s.meta}>02 / THE PARK · BAZAAR ART · 2024</p><h1>{blocks[0].text}</h1><div className={s.intro}><p className={s.meta}>{zh?'采访实验 / AI 与作者身份':'INTERVIEW EXPERIMENT / AI & AUTHORSHIP'}</p><p className={s.lead}>{blocks[1].text}</p></div></header>
      <ParkGallery name="manovich" locale={locale}/>
      <nav className={s.contents} aria-label={zh?'章节导航':'On this page'}>{sections.map((section,i)=><a key={i} href={`#chapter-${i+1}`}><span>0{i+1}</span>{section.title}</a>)}</nav>
      {sections.map((section,i)=><section key={i} id={`chapter-${i+1}`} className={`${s.chapter} ${i===2?s.afterword:''}`}><header><p className={s.meta}>0{i+1} / {i===2?'2026':'2024'}</p><h2>{section.title}</h2></header><div className={s.body}>{section.blocks.map(({type,text},n)=>type==='quote'?<blockquote className={/CHATGPT/i.test(section.blocks[n-1]?.text||'')&&section.blocks[n-1]?.type==='small'?s.ai:s.lev} key={n}>{text}</blockquote>:type==='small'?<p className={s.voice} key={n}>{text}</p>:type==='pdf'?<p className={s.download} key={n}><a href="/park-assets/manovich.pdf" download>{text}<span>PDF ↓</span></a></p>:<p className={type==='question'?s.question:undefined} key={n}>{text}</p>)}</div></section>)}
      <CaseNavigation locale={locale} path="/interviewing-ai-manovich"/><footer><a href={localeHref(locale,'/publications#liu-chuang')}>{zh?'延伸阅读：对话刘窗':'Related reading: Interview with Liu Chuang'} →</a><a href={localeHref(locale,'/#selected')}>{zh?'返回案例选辑':'Back to selected work'} →</a></footer>
    </main></div>;
}
