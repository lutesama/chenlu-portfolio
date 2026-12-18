import content from './interviewing-ai-manovich/content.json';
import s from './home.module.css';
import { type Locale, translator, localeHref } from './i18n';
import copy from './copy.zh';
import { pageMetadata } from './locale-metadata';
export const metadata = pageMetadata('/');
import { SiteHeader } from './wireframe';
import { RevealOnScroll } from './reveal-on-scroll';

const books=['Xu Xiake: A Geography','Su Dongpo: A Geography','Three Kingdoms: A Geography','In Search of Sanxingdui'];
const practices=[['/nature','Nature, Knowledge & AI','Field / objects / digital tools'],['/interviewing-ai-manovich','Interviewing AI Manovich','Interview experiment / AI and authorship'],['/platforms-fandom-public-knowledge','Platforms, Fandom & Public Knowledge','Research-led media / public conversation'],['/knowledge-in-place','Knowledge in Place','Field research / spatial inquiry / publishing'],['/shaonian','Shaonian','Editorial Design'],['/aesop-cultural-collaborations','Aesop','Professional commissions / cultural editorial practice']];
const labels=[
 ['Nature observation','自然观察'],['The PARK · 2024','《The PARK》· 2024'],['Reporting · 2020','报道 · 2020'],['Field reporting','田野报道'],['Editorial · 2025','编辑策划 · 2025'],['Commissions','品牌合作']
];
const chineseTitles=['自然、知识与 AI','采访 AI 马诺维奇','平台、粉丝文化与公共知识','在地知识','《少年》','Aesop'];
function CaseTitle({index,locale,id}:{index:number;locale:Locale;id:string}){
 const [href,title]=practices[index];
 return <header className={s.caseHead}>
  <p>0{index+1} / {labels[index][locale==='zh'?1:0]}</p>
  <h2><a id={'project-title-'+id} href={localeHref(locale,href)}>{locale==='zh'?chineseTitles[index]:title}</a></h2>
 </header>
}
function Photo({name,alt}:{name:string,alt:string}){return <img src={`/home-assets/${name}.webp`} alt={alt} decoding="async" />}
export default function Home({locale='en'}:{locale?:Locale}={}){const t=translator(locale,copy);return <>
<RevealOnScroll />
<a className={s.skip} href="#selected">{t("Skip to selected work")}</a>
<SiteHeader locale={locale} path="/" />
<main lang={locale} className={s.home}>
<section className={s.hero} aria-labelledby="author"><h1 id="author">Chen Lu</h1><p>{t("I begin with questions, then work out what to write or build.")}</p><figure data-reveal="media"><Photo name="hero" alt={t("Chen Lu photographing the moat outside ancient Luo city at the Luocheng site in Miluo, Hunan, while reporting on the poet Qu Yuan")}/><figcaption>{t("Reporting at the Luocheng site, Miluo, Hunan · Photo: Zhang Lei")}</figcaption></figure></section>
<section className={s.overview} id="selected" aria-labelledby="selected-title"><div className={s.row}><h2 id="selected-title">{locale==='zh'?'精选案例':'Selected Cases'}</h2></div><ol>{practices.map(([id,title],i)=><li key={id}><span>0{i+1}</span><a href={localeHref(locale,id)}>{locale==='zh'?chineseTitles[i]:title}<small>{labels[i][locale==='zh'?1:0]}</small></a></li>)}</ol></section>
<section className={s.band} id="nature">
 <div className={s.natureIntro}>
  <CaseTitle index={0} locale={locale} id="nature"/>
  <p className={s.lead}>{locale==='zh'?'2023 年，我因一次观蝶采访认识了孙文浩。两年后，我们开始一起拍摄影片、设计日常物件，并开发自然观察平台「小样方」。':'I met Wenhao Sun while reporting on butterfly watching in 2023. Two years later, we began making films, designing objects and developing Xiaoyangfang, a platform for recording and sharing observations of the natural world.'}</p>
  <a className={s.productPreview} href={localeHref(locale,"/nature#project-content")}>
   <img src="/editorial-assets/butterfly-opening.webp" width="1575" height="928" alt={locale==='zh'?'停栖的蝴蝶':'A butterfly at rest'}/>
   <img src="/editorial-assets/xy-pair.webp" width="982" height="1028" alt={locale==='zh'?'小样方首页与发现页':'Xiaoyangfang Home and Discover screens'}/>
  </a>
  <nav aria-label={(locale==='zh'?chineseTitles[0]:practices[0][1])}>
   {[
    ['','小样方','Xiaoyangfang'],['/field-notes','写作与影像','Writing & Film'],
    ['/objects','实物设计','Objects'],['/commissions','委托合作','Commissions']
   ].map(([path,zh,en])=><a key={path} href={localeHref(locale,'/nature'+path+'#project-content')}>{locale==='zh'?zh:en}</a>)}
  </nav>
 </div>
</section>
<section className={s.band} id="manovich"><div className={s.spread}><CaseTitle index={1} locale={locale} id="manovich"/><div className={s.manovichCover}><figure><a className={s.portraitPreview} href={localeHref(locale,'/interviewing-ai-manovich')} aria-label={locale==='zh'?'阅读采访 AI 马诺维奇案例':'Read Interviewing AI Manovich'}><img src="/park-assets/manovich-3.jpg" alt={locale==='zh'?'列夫·马诺维奇在桌前，原刊肖像局部':'Lev Manovich at his desk, portrait detail from the published interview'} loading="lazy"/></a><figcaption className={s.portraitCaption}>{locale==='zh'?'列夫·马诺维奇 · The PARK 中文原刊肖像':'Lev Manovich · Portrait from The PARK'}</figcaption></figure><div className={s.manovichSummary}><p className={s.lead}>{content[locale][1].text}</p></div></div></div></section>
<section className={s.band} id="platforms"><div className={s.spread}><CaseTitle index={2} locale={locale} id="platforms"/><div className={s.duet}><div><p>{locale==='zh'?'2020 年，围绕肖战与 AO3 的争议，我采访了粉丝文化研究者和 AO3 的运营机构。第一次采访亨利·詹金斯后，我们又向读者征集了上千个问题，带着这些问题与他再次对话。':'In 2020, I reported on the controversy surrounding Xiao Zhan and AO3, speaking with fan studies scholars and the organisation behind AO3. After my first interview with Henry Jenkins, we collected more than a thousand questions from readers and returned to him for a series of video conversations.'}</p><div className={s.metric}><p><strong>1,000+</strong> {locale==='zh'?'读者提问':'reader questions'}</p><p>{locale==='zh'?'数千万跨平台浏览':'Tens of millions of views across platforms'}</p></div></div><aside className={s.jenkinsQuote}><blockquote>{locale==='zh'?'“没想到这些话会引起这么多人的关注。”':'“I was surprised by the scale of interest in these remarks.”'}</blockquote><p>Henry Jenkins<br/><small>Pop Junctions, 24 March 2020</small></p><a href="https://henryjenkins.org/blog/2020/3/24/an-archive-not-of-their-own-fan-fiction-controversy-in-china" target="_blank" rel="noopener noreferrer">{locale==='zh'?'阅读博客英文访谈':'Read the expanded English interview'}<span> ↗</span></a></aside></div></div></section>
<section className={s.band} id="knowledge"><div className={s.spread}><CaseTitle index={3} locale={locale} id="knowledge"/><p className={s.lead}>{t("I visit places, follow routes and interview people, using archival research to write about specialist subjects for general readers.")}</p><div className={s.publications}><a className={`${s.books} ${s.previewMedia}`} href={localeHref(locale,"/knowledge-in-place")} data-preview-media="true" aria-labelledby="project-title-knowledge" data-reveal="media">{books.map((title,i)=><figure key={t(title)}><Photo name={`book${i+1}`} alt={t(title)}/><figcaption>{t(title)}</figcaption></figure>)}</a><p className={s.credit}>{locale==='zh'?'四本书均为合著，生活·读书·新知三联书店出版。':'Co-author of all four books, published by SDX Joint Publishing Company.'}</p></div></div></section>
<section className={s.band} id="shaonian">
 <div className={s.spread}>
  <CaseTitle index={4} locale={locale} id="shaonian"/>
  <div className={s.duet}>
   <p className={s.lead}>{locale==='zh'?'为面向青少年的《少年》杂志策划动漫与流行文化专题，采访动画创作者，与插画师和迪士尼中国创意团队合作完成相关内容。':'A magazine for young readers, where I developed features on animation, popular culture and character design, working with illustrators, artists and creative teams.'}</p>
   <ol className={s.features}>
    {[
     ['editorial-projects','萌的解剖','Anatomy of Moe'],
     ['xu-bo','小时候，我只是一个爱看动画片的小孩','“I was just a kid who loved cartoons”'],
     ['disney','如何把 Stitch626 号实验品变成人见人爱的毛绒玩偶？','Inside Disney’s Creative Process']
    ].map(([id,zh,en],i)=><li key={id}><span className={s.commissionNumber}>0{i+1}</span><a href={localeHref(locale,'/shaonian#'+id)}>{locale==='zh'?zh:en}</a></li>)}
   </ol>
  </div>
 </div>
</section>
<section className={s.band} id="aesop"><div className={s.spread}><CaseTitle index={5} locale={locale} id="aesop"/><div className={s.duet}><div><p className={s.lead}>{locale==='zh'?'为 Aesop 在中国的文化项目进行选题策划、采访与写作。':'Cultural research, interviews and editorial work for Aesop in China.'}</p><ul>{[['Women’s Literature Library / Chi Li','Wuhan · Interview'],['Teachers’ Day / Huang Deng','Interview & book selection'],['A Dog’s View of Everyday Life','Paw Parlour · Editorial writing']].map(([title,description],i)=><li key={t(title)}><span className={s.commissionNumber}>0{i+1}</span><div>{t(title)}<small>{locale==='zh'?['武汉 · 访谈','访谈与选书','Paw Parlour · 文案'][i]:description}</small></div></li>)}</ul></div><figure><a className={s.previewMedia} href={localeHref(locale,"/aesop-cultural-collaborations")} data-preview-media="true" aria-labelledby="project-title-aesop" data-reveal="media"><Photo name="aesop" alt={t("Readers queue outside the Aesop Women’s Literature Library, with the store entrance and interior visible")}/></a><figcaption>{t("Aesop · Women’s Literature Library")}</figcaption></figure></div></div></section>
<footer className={s.about} id="about"><h2>Chen Lu</h2><div><p>{t("My work moves between journalism, field research, digital products and cultural institutions. Before deciding whether to write a story, make a book or build a product, I try to understand what is happening and who I need to talk to.")}</p></div></footer>
</main></>}
