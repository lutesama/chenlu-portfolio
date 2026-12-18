import {CaseNavigation} from '../case-navigation';
import Link from "next/link";
import { type Locale, translator, localeHref } from '../i18n';
import copy from './copy.zh';
import { pageMetadata } from '../locale-metadata';
export const metadata = pageMetadata('/knowledge-in-place');
import { RevealOnScroll } from "../reveal-on-scroll";
import { SiteHeader } from "../wireframe";
import { ImageLightbox, InspectableImage } from "../image-lightbox";
import { ExternalLinkIcon } from "../external-link-icon";
import styles from "./knowledge.module.css";

const books = [
  { number: "01", title: "In Search of Sanxingdui", chinese: "《追寻三星堆》", lens: "Archaeology · material culture · excavation and museum context", publication: "SDX Joint Publishing Company · 2021", image: "/home-assets/book4.webp" },
  { number: "02", title: "The Geography of Xu Xiake", chinese: "《徐霞客地理》", lens: "Travel · landscape · historical routes", publication: "SDX Joint Publishing Company · 2022", image: "/home-assets/book1.webp" },
  { number: "03", title: "The Geography of the Three Kingdoms", chinese: "《三国地理》", lens: "History · geography · sites of memory", publication: "SDX Joint Publishing Company · 2022", image: "/home-assets/book3.webp" },
  { number: "04", title: "The Geography of Su Dongpo", chinese: "《苏东坡地理》", lens: "Literature · biography · place", publication: "SDX Joint Publishing Company · 2022", image: "/home-assets/book2.webp" },
];

const stages = [
{title:'Reading and background research',text:'I studied Xu Xiake’s travel diaries and relevant scholarship, consulted a historian and planned fieldwork routes around historical geographical questions.',image:'/knowledge-assets/knowledge-xu-research.webp',alt:'Reference books and research materials arranged on a working table',caption:'Reference books and working table'},
{title:'Field visit and interviews',text:'With the travel diary in hand, I compared historical descriptions with present-day landscapes, examining changes in waterways, settlements and geographical features.',image:'/home-assets/xu.webp',alt:"A copy of Xu Xiake's travel writing held in a wooded field location",caption:'Source text encountered in the field'},
{title:'Writing and editorial shaping',text:'I organised historical sources, interviews and field observations into a published narrative, working with the designer to visualise geographical information.',image:'/knowledge-assets/knowledge-xu-publication.webp',alt:'A published spread from The Geography of Xu Xiake',caption:'Xu Xiake publication spread'},
];

const relatedWorks = [
  { title: "The 816 Nuclear Factory and the People Who Built It", chinese: "消失的坐标：816核工厂与隐秘人生", category: "Place / industrial heritage", href: "/knowledge-assets/816-nuclear-factory.pdf", description: {"en": "I visited the never-commissioned 816 nuclear factory and heard former workers’ accounts of the underground reactor and the town built around it. They recalled life under secrecy, the project’s cancellation and the site’s later opening as industrial heritage.", "zh": "走访从未投产的816核工厂，听曾在这里工作的人讲地下反应堆和小镇的往事。从保密时期的生活，到工程停建，再到旧址开放，他们怎样度过这些变化？"} },
  { title: "Walking with Paul Salopek: The Last 70 Kilometers Across China", chinese: "与保罗·萨洛佩克穿越中国的最后70公里", category: "Walking / field reporting", href: "https://mp.weixin.qq.com/s/sxYOIfahLPt0UwbYb-kj4Q", description: {"en": "I joined Paul Salopek, a journalist, National Geographic Explorer and two-time Pulitzer Prize winner, for the final 70 kilometres of his journey across China, near Dalian. Along the way, we met seafood workers and residents, and found paths we could no longer follow. We talked about life in the places we passed and why he reports on foot.", "zh": "在大连陪记者、《国家地理》探险家、两届普利策奖得主保罗·萨洛佩克走完中国行程的最后70公里。沿途与海产品工人和居民交谈，也遇到突然走不通的路。边走边聊这些地方的生活，以及他为什么选择步行做报道。"} },
  { title: "Retracing Xu Xiake in Yunnan", chinese: "滇游，“万里遐征”的终途", category: "Route / historical geography", href: "/knowledge-assets/xu-xiake-yunnan.pdf", description: {"en": "I took Ming-dynasty traveller and geographer Xu Xiake’s Yunnan diary into the field and compared his descriptions with today’s rivers and crossings. Scholars and local researchers discussed where he may have travelled, how the landscape has changed and why parts of his route remain disputed.", "zh": "带着明代旅行家、地理学家徐霞客的滇游日记去云南，对照书里的记载寻找河流和渡口。学者与当地研究者谈他可能走过哪些地方、地貌发生了什么变化，以及为什么有些路线至今仍有争议。"} },
];

export default function KnowledgeInPlace({locale='en'}:{locale?:Locale}={}) {
  const t=translator(locale,{...copy,'I studied Xu Xiake’s travel diaries and relevant scholarship, consulted a historian and planned fieldwork routes around historical geographical questions.':'我阅读徐霞客游记和相关研究，请教历史学者，围绕历史地理问题安排实地考察路线。','With the travel diary in hand, I compared historical descriptions with present-day landscapes, examining changes in waterways, settlements and geographical features.':'带着游记进入现场，将历史记载与今天的山川、河流和聚落相互对照，考察地貌与人居的变化。','I organised historical sources, interviews and field observations into a published narrative, working with the designer to visualise geographical information.':'我将历史文献、采访和现场观察组织成书中的叙述，并与设计师合作呈现地理信息。'});
  function note(stage: typeof stages[number]) {
    return <div className={styles.note}>
      <h3>{t(stage.title)}</h3>
      <p>{t(stage.text)}</p>
    </div>;
  }
  function plate(stage: typeof stages[number]) {
    return <InspectableImage locale={locale} src={stage.image} label={t(stage.caption)} alt={t(stage.alt)}/>;
  }
  return (
    <div className={styles.page}>
      <RevealOnScroll />
      <SiteHeader locale={locale} path="/knowledge-in-place" />
      <main>
        <header className={`${styles.hero} ${styles.shell}`}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>04</p>
            <h1>{t("Knowledge in Place")}</h1>

            <p className={styles.heroBody}>{t("When I write about archaeology, historical geography or literary biography, I start with a place. I follow routes, study the landscape, work through archives and listen to people on the ground. Working with others, I have used that research to write the four books below for general readers.")}</p>
            <p className={styles.responsibilities} aria-label={t("ROLE")}>
              {locale==='zh' ? '田野研究 · 报道与访谈 · 合作写作 · 编辑策划' : <>
                <span>Field research · Reporting &amp; interviews</span>
                <span>Collaborative writing · Editorial development</span>
              </>}
            </p>
          </div>
          <figure className={styles.heroVisual} data-reveal="media">
            <img src="/knowledge-assets/knowledge-field-stele.jpg" alt={t("Chen Lu examining an inscribed stone during field research in Shanxi")} />
            <figcaption>{locale==='zh'?'山西 · 察看碑刻':'Examining a stone inscription, Shanxi'}<span>{t("Photo: Li Xiao")}</span></figcaption>
          </figure>
          <div className={styles.imprint}>
            <h2 id="books-heading"><Link href={localeHref(locale,'/publications#books')}>{locale==='zh'?'合作出版物':'Selected books'}</Link></h2>
            <p>{locale==='zh'?'合著 · 2021–2022':'Co-author · 2021–2022'}<br/>
              {locale==='zh'?'生活·读书·新知三联书店':'SDX Joint Publishing Company'}</p>
          </div>
          <ImageLightbox locale={locale} className={styles.shelf} aria-labelledby="books-heading">
            {[books[1],books[3],books[2],books[0]].map(book=>{
              const title=locale==='zh'?book.chinese:book.title;
              return <article key={book.title}>
                <InspectableImage locale={locale} src={book.image} label={title} alt={title}/>
                <h3>{title}</h3>
              </article>;
            })}
          </ImageLightbox>
        </header>
        <section className={styles.caseSection}>
          <div className={styles.shell}>
            <header className={styles.caseLead}>
              <div><p className={styles.eyebrow}>{t("02 · CASE STUDY — XU XIAKE")}</p><h2>{locale === 'zh' ? <><span>《徐霞客地理》</span><span>是怎样做成的</span></> : t("From research to route: making The Geography of Xu Xiake")}</h2></div>
              <p>{t("The Geography of Xu Xiake shows how we worked with texts, planned routes and visited places before shaping the material into a book.")}</p>
            </header>
            <ImageLightbox locale={locale} name={t("From research to route: making The Geography of Xu Xiake")}>
              <div className={styles.fieldTrip}>
                <div className={styles.preparation}>
                  {note(stages[0])}
                  {plate(stages[0])}
                </div>
                {plate(stages[1])}
                <div className={styles.visit}>
                  <div>{['landscape','fieldwork'].map((key,i)=><InspectableImage key={key} locale={locale} src={'/editorial-assets/xu-'+key+'.webp'} label={locale==='zh'?'云南田野照片':'Yunnan fieldwork'} alt={(locale==='zh'?['云南地貌','云南田野走访']:['Yunnan landscape','Field visit in Yunnan'])[i]}/>)}</div>
                  {note(stages[1])}
                </div>
              </div>
              <p className={styles.plateCaption}>{locale==='zh'?'参考书与工作桌、《徐霞客游记》、云南实地走访 · 2021':'Reference books at my desk, Xu Xiake’s travel diary and fieldwork in Yunnan · 2021'}</p>
              <div className={styles.routePlate}>{[["/knowledge-assets/knowledge-xu-route.webp","路线研究与地图设计","Route research and map design"],[stages[2].image,"《徐霞客地理》出版跨页","The Geography of Xu Xiake, published spread"]].map(([src,cn,en])=><figure key={src}><div>{src===stages[2].image && note(stages[2])}<InspectableImage locale={locale} src={src} alt={locale==='zh'?cn:en} label={locale==='zh'?cn:en}/></div><figcaption>{locale==='zh'?cn:en}</figcaption></figure>)}</div>
            </ImageLightbox>
          </div>
        </section>

        <section className={`${styles.relatedSection} ${styles.shell}`} aria-labelledby="related-heading">
          <header className={styles.relatedLead}>
            <p className={styles.eyebrow} id="related-heading">{t("03 · SELECTED RELATED WORKS")}</p>
            <h2>{t("Place-based public writing")}</h2>
          </header>
          <ul className={styles.relatedList}>
            {relatedWorks.map((work) => (
              <li key={work.title}>
                <a href={work.href} target={work.href ? "_blank" : undefined} rel={work.href ? "noreferrer" : undefined}>
                  <span className={styles.relatedCategory}>{t(work.category)}</span>
                  <span className={styles.relatedTitle}>{t(work.title)}{locale==='en'&&<small lang="zh">{work.chinese}</small>}<span className={styles.relatedDescription}>{work.description[locale]}</span></span>
                  <span className={styles.relatedArrow}>{work.href.endsWith('.pdf')?(locale==='zh'?'预览 PDF':'Preview PDF'):(locale==='zh'?'阅读':'Read')}&nbsp;↗</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <CaseNavigation locale={locale} path="/knowledge-in-place"/><footer className={`${styles.footer} ${styles.shell}`}><Link prefetch={false} href={localeHref(locale, '/')}>{t("Back to selected work ")}<ExternalLinkIcon /></Link></footer>
    </div>
  );
}
