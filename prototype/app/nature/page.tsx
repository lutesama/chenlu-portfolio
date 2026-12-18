import {PackagingStory,CommissionResearch} from './material-stories';
import {ProductOpening,ContributionStory,ProductMetrics} from './product-story';
import {Opening} from './opening';
import opening from './opening.module.css';
import Link from 'next/link';
import { NatureAnchorBridge } from './project-navigation';
import {Phone} from './phone';
import originCopy from './origin-copy.json';
import {CaseNavigation} from '../case-navigation';
import { Fragment } from "react";
import { pageMetadata } from '../locale-metadata';
export const metadata = pageMetadata('/nature');
import { ImageLightbox, InspectableImage as SharedInspectableImage } from "../image-lightbox";
import { SiteHeader } from "../wireframe";
import { RevealOnScroll } from "../reveal-on-scroll";
import { ExternalLinkIcon } from "../external-link-icon";
import styles from "./nature.module.css";
import { VideoEvidence } from "./video-evidence";
import { type Locale, translator } from "../i18n";
import copy from "./copy.zh";

const asset = (name: string) => `/project-assets/${name}`;

const prototypeScreens = [
  { label: "Home / entry", src: "nature-xy-prototype-home.png", alt: "Figma prototype home screen" },
  { label: "Identification result", src: "nature-xy-prototype-identification.png", alt: "Figma prototype identification result screen" },
  { label: "Observation recording", src: "nature-xy-prototype-observation.png", alt: "Figma prototype observation record screen" },
  { label: "Species detail", src: "nature-xy-prototype-species.png", alt: "Figma prototype species detail screen" },
  { label: "Publish / community observation", src: "nature-xy-prototype-publish.png", alt: "Figma prototype published community observation screen" },
  { label: "Personal records", src: "nature-xy-prototype-records.png", alt: "Figma prototype personal records screen" },
];

export default function Nature({ locale = 'en', section = 'xiaoyangfang' }: { locale?: Locale; section?: 'xiaoyangfang'|'field-notes'|'objects'|'commissions' } = {}) {
  const t = translator(locale, {...copy,...{"Upload a photograph to Wenhao Butterfly ID and the tool returns a species name.": "在「文浩识蝶」上传照片，就能得到物种名称。", "Before Xiaoyangfang": "从文浩识蝶到小样方", "Product design": "产品设计", "From Figma to the mini-program": "从原型到小程序", "Selected Figma screens": "Figma 原型选页", "The live product": "上线界面", "Identification, a field guide, public observations and personal records share one mini-program.": "识别、图鉴、公开观察和个人记录，在同一个小程序中相互连接。", "July–August 2026": "2026年7月至8月", "What happens after identification?": "知道它叫什么之后呢？", "Selected writing": "写作选辑", "Objects & editions": "实物与出版", "Beyond the screen":"屏幕之外"}});
  const path=section==='xiaoyangfang'?'/nature':'/nature/'+section;
  const href=(value:string)=>locale==='zh'?'/zh'+value:value;
  const intro=locale==='zh'?'2023 年，我在一次关于蝴蝶的采访中认识了孙文浩。两年后，我们开始一起工作，拍摄野外观察的故事，设计与蝴蝶有关的日常物件，也开发了一款叫「小样方」的自然观察工具。':'I met Wenhao Sun in 2023 while reporting on butterfly watching in China. Two years later, we began working together. We now make films about field observation, design everyday objects inspired by butterflies, and develop Xiaoyangfang, a tool for recording and sharing observations of the natural world.';
  function InspectableImage({ src, alt, label }: { src: string; alt: string; label: string }) {
    return <SharedInspectableImage locale={locale} className={styles.lightboxTrigger} label={t(label)} src={asset(src)} alt={t(alt)} />;
  }
  function ArticleTitle({ children }: { children: string }) {
    const title = t(children);
    const arrow = <ExternalLinkIcon />;
    return locale === 'zh' ? <>{title.slice(0, -3)}<span className={styles.articleEnding}>{title.slice(-3)}{arrow}</span></> : <>{title}{arrow}</>;
  }
  return (
    <div className={styles.page}>
      <RevealOnScroll />
      <SiteHeader locale={locale} path={path} /><NatureAnchorBridge locale={locale} section={section}/>
      <main>
        <Opening intro={intro} label={locale==='zh'?'从一次采访开始':'It Began with an Interview'}
          heading={<>
            <h1>{t("Nature, Knowledge & AI")}</h1>
            <p>{locale==='zh'?'与孙文浩合作 · 2025 年至今':'With Wenhao Sun · 2025–present'}</p>
          </>}
          photo={<img src={asset("nature-hero-chenlu-field.jpg")} width={800} height={533}
            alt={t("A mountain field path with Chen Lu moving through dense vegetation")}/>}>
          <div>{originCopy[locale].map(text=><p key={text}>{text}</p>)}<p className={opening.source}>{locale==='zh'?'三联生活周刊 · 2023年第38期':'Butterfly Watching: The World Beneath Their Wings · Sanlian Lifeweek · Issue 38, 2023'}</p><a href="https://www.lifeweek.com.cn/article/210910" target="_blank" rel="noopener noreferrer">{locale==='zh'?'阅读《观蝶：翅膀下的世界》· 2023':'Read the original article · 2023'} <ExternalLinkIcon/></a></div>
          <dl>
            <div><dt>{t("Chen Lu — role")}</dt><dd>{t("Editorial development · Content production · Physical design & making · Product strategy & development")}</dd></div>
            <div><dt>{t("Collaboration — Wenhao")}</dt><dd>{t("Butterfly observer · Field observation, taxonomy knowledge, data, and earlier identification technology")}</dd></div>
          </dl>
        </Opening>

<nav lang={locale} className={`${styles.shell} ${opening.contents}`} aria-label={locale==='zh'?'自然项目栏目':'Nature project sections'}>{[['xiaoyangfang','Xiaoyangfang','小样方'],['field-notes','Writing & Film','写作与影像'],['objects','Objects','实物设计'],['commissions','Commissions','委托合作']].map(([key,en,zh],index)=><Link prefetch={false} key={key} href={href(key==='xiaoyangfang'?'/nature#project-content':'/nature/'+key+'#project-content')} aria-current={section===key?'page':undefined}><small aria-hidden="true">0{index+1}</small>{locale==='zh'?zh:en}</Link>)}</nav><div id="project-content" className={styles.projectContent}>
{section==='xiaoyangfang'&&<>        <section className={styles.xiaoyangfang} id="xiaoyangfang">
<ProductOpening locale={locale}/>
          <div className={`${styles.legacyStage} ${styles.shell}`}>
            <header className={styles.stageHeader}><p className={styles.stageLabel}>{t("Before Xiaoyangfang")}</p><h3>{locale==="zh"?"识别之后呢？":"What happens after identification?"}</h3><div><p>{t("Upload a photograph to Wenhao Butterfly ID and the tool returns a species name.")}</p><p className={styles.transitionCopy}>{t("As image recognition became faster, cheaper and easier to access, a species name no longer felt like enough. What would someone do next: save an observation, correct an identification, or help build the field guide?")}</p></div></header>
            <div className={styles.originalCount}><strong>30,000+</strong><span>{locale==='zh'?'原工具用户':'Users of the original tool'}</span><small>{locale==='zh'?'文浩在我们合作前独立开发了「文浩识蝶」。':'Wenhao developed Wenhao Butterfly ID independently before we began working together.'}</small></div><ImageLightbox locale={locale} className={styles.legacyFlow}>
              <figure><p>{t("Home")}</p><Phone locale={locale} src="/editorial-assets/legacy-1.webp" alt={t("Wenhao Butterfly ID home screen")} /><figcaption>{t("The original entry point")}</figcaption></figure>
              <figure><p>{t("Upload")}</p><Phone locale={locale} src="/editorial-assets/legacy-2.webp" alt={t("Wenhao Butterfly ID upload screen")} /><figcaption>{t("Add a butterfly photograph")}</figcaption></figure>
              <figure><p>{t("Identification result")}</p><Phone locale={locale} src="/editorial-assets/legacy-3.webp" alt={t("Wenhao Butterfly ID result screen identifying Kallima inachus")} /><figcaption>{t("Receive a species answer")}</figcaption></figure>
            </ImageLightbox>
          </div>

          <div id="design-decisions" className={`${styles.prototypeStage} ${styles.shell}`}>
            <header className={styles.stageHeader}><p className={styles.stageLabel}>{t("Prototype")}</p><h3>{t("From Figma to the mini-program")}</h3><p>{locale==='zh'?'在原型里，我把物种资料和个人记录放在一起。查阅一种蝴蝶时，也能回看自己在哪里遇见过它。':'In the prototype I brought species information and personal records together, so readers could look up a butterfly and revisit their own encounters with it.'}</p></header>
            <p className={styles.prototypeLabel}>{t("Selected Figma screens")}</p>
            <ImageLightbox locale={locale} name={t("Selected Figma screens")} className={styles.prototypeGrid} data-reveal="evidence">
              {prototypeScreens.filter((_,index)=>[1,2,3,5].includes(index)).map((screen) => <figure className={styles.prototypeFrame} key={t(screen.label)}><Phone locale={locale} screen src={asset(screen.src)} alt={t(screen.label)} /><figcaption>{t(screen.label)}</figcaption></figure>)}
            </ImageLightbox>
          </div>



<ContributionStory locale={locale}/><ProductMetrics locale={locale}/></section></>}
{section==='field-notes'&&<>        <section className={styles.motion} id="field-storytelling"><div className={styles.shell}>
          <figure className={styles.filmOpening}><img src="/editorial-assets/qinghai-opening.webp" width="1892" height="616" alt={locale==='zh'?'青海高山中的绢蝶科考与拍摄现场':'Filming the search for Parnassius in the high mountains of Qinghai'}/><figcaption>{locale==='zh'?'青海 · 2025年7月':'Qinghai · July 2025'}</figcaption></figure><header className={styles.motionLead}>
            <div><p className={styles.eyebrow}>{t("Field practice · Film series")}</p><h2>{t("Searching for Parnassius across the high mountains of Qinghai.")}</h2></div>
            <div className={styles.motionContext}><p>{locale==='zh'?'作为抖音科普与三江源国家公园科学传播合作的一部分，我们用一周时间在青海高山寻找绢蝶。我负责脚本、摄影、剪辑与调色，沿途的寻找、发现和受挫构成了三期影片的叙事。':'As part of a science communication project by Douyin Science and Sanjiangyuan National Park, we spent a week searching for Parnassius butterflies in Qinghai. I developed the scripts, filmed, edited and graded three short documentaries, building the narrative around discoveries and setbacks in the field.'}</p><div className={styles.roleBlock}><span>{t("My role")}</span><p>{t("Field filming, story and script development, editing, and colour grading.")}</p></div></div>
          </header>
<div className={styles.episodeWall}><article className={styles.episodeHero}><div className={styles.videoEvidence}><VideoEvidence src="https://player.bilibili.com/player.html?isOutside=true&aid=115163625688690&bvid=BV14SYjzfEEN&cid=32230342803&p=1" poster={asset("nature-video-BV14SYjzfEEN.jpg")} title={t("Episode 01 · Searching for a Butterfly at 3,900 Metres")} loadLabel={t("Load video")} /></div><div className={styles.videoMeta}><p className={styles.articleContext}>{t("Episode 01 · 3,900 m")}</p><h3><a href="https://www.bilibili.com/video/BV14SYjzfEEN" target="_blank" rel="noopener noreferrer">{t("Searching for a Butterfly at 3,900 Metres")} <ExternalLinkIcon /></a></h3>{locale === 'en' && <p className={styles.videoOriginal}>{t("挑战在3900米寻找一种蝴蝶 | 绢蝶科考 · I")}</p>}</div><div className={styles.filmFrames}><img src="/editorial-assets/film-3900-landscape.webp" width="700" height="277" loading="lazy" alt={locale==='zh'?'绢蝶科考影片真实剧照':'Selected frame from the Parnassius field film'}/><img src="/editorial-assets/film-3900-search.webp" width="700" height="277" loading="lazy" alt={locale==='zh'?'绢蝶科考影片真实剧照':'Selected frame from the Parnassius field film'}/><img src="/editorial-assets/film-3900-butterfly.webp" width="700" height="277" loading="lazy" alt={locale==='zh'?'绢蝶科考影片真实剧照':'Selected frame from the Parnassius field film'}/></div></article><div className={styles.episodeRail}><article><div className={styles.videoEvidence}><VideoEvidence src="https://player.bilibili.com/player.html?isOutside=true&aid=115853571916072&bvid=BV13di1BuEvy&cid=35294481001&p=1" poster={asset("nature-video-BV13di1BuEvy.jpg")} title={t("Episode 02 · Searching for a Butterfly at 5,500 Metres")} loadLabel={t("Load video")} /></div><div className={styles.videoMeta}><p className={styles.articleContext}>{t("Episode 02 · 5,500 m")}</p><h3><a href="https://www.bilibili.com/video/BV13di1BuEvy" target="_blank" rel="noopener noreferrer">{t("Searching for a Butterfly at 5,500 Metres")} <ExternalLinkIcon /></a></h3>{locale === 'en' && <p className={styles.videoOriginal}>{t("为什么我们会在海拔5500米高原，追一只蝴蝶？ | 绢蝶科考 · II")}</p>}</div><div className={styles.filmFrames}><img src="/editorial-assets/film-5500-landscape.webp" width="700" height="277" loading="lazy" alt={locale==='zh'?'绢蝶科考影片真实剧照':'Selected frame from the Parnassius field film'}/><img src="/editorial-assets/film-5500-search.webp" width="700" height="277" loading="lazy" alt={locale==='zh'?'绢蝶科考影片真实剧照':'Selected frame from the Parnassius field film'}/><img src="/editorial-assets/film-5500-camera.webp" width="700" height="277" loading="lazy" alt={locale==='zh'?'绢蝶科考影片真实剧照':'Selected frame from the Parnassius field film'}/></div></article><article>
              <div className={styles.videoEvidence}><VideoEvidence src="https://player.bilibili.com/player.html?isOutside=true&aid=116656965685071&bvid=BV1g5Vh63EEF&cid=38694553459&p=1" poster={asset("nature-video-BV1g5Vh63EEF.jpg")} title={t("Episode 03 · Why Do These Butterflies Live at the Top of a 4,900-Metre Mountain?")} loadLabel={t("Load video")} /></div>
              <div className={styles.videoMeta}><p className={styles.articleContext}>{t("Episode 03 · 4,900 m")}</p><h3><a href="https://www.bilibili.com/video/BV1g5Vh63EEF" target="_blank" rel="noopener noreferrer">{t("Why Do These Butterflies Live at the Top of a 4,900-Metre Mountain?")} <ExternalLinkIcon /></a></h3>{locale === 'en' && <p className={styles.videoOriginal}>{t("寒风肆虐的无人之境，为何却是它们的伊甸园？")}</p>}</div>
            <div className={styles.filmFrames}><img src="/editorial-assets/film-4900-landscape.webp" width="700" height="277" loading="lazy" alt={locale==='zh'?'绢蝶科考影片真实剧照':'Selected frame from the Parnassius field film'}/><img src="/editorial-assets/film-4900-search.webp" width="700" height="277" loading="lazy" alt={locale==='zh'?'绢蝶科考影片真实剧照':'Selected frame from the Parnassius field film'}/><img src="/editorial-assets/film-4900-butterfly.webp" width="700" height="277" loading="lazy" alt={locale==='zh'?'绢蝶科考影片真实剧照':'Selected frame from the Parnassius field film'}/></div></article></div></div>
        </div></section>

        <section className={`${styles.story} ${styles.shell}`} id="selected-writing">
          <header className={styles.storyLead}><div><p className={styles.eyebrow}>{t("Selected writing")}</p><h2>{t("Specialist knowledge, made public.")}</h2></div><div className={styles.storyIntro}><p className={styles.lede}>{t("We continue to write for general readers about species, habitats, collections and natural history.")}</p><div className={styles.roleBlock}><span>{t("ROLE")}</span><p>{t("Editorial strategy & story development · Writing & editing · Content operations")}</p></div></div></header>
          <div className={styles.articleSelection}>
            <article className={styles.articleItem}>
              <a className={styles.articleVisual} href="https://mp.weixin.qq.com/s/JC5dX0hv4u6JrDGK0MMKxw" target="_blank" rel="noopener noreferrer"><img src={asset("nature-writing-nanjing-hairstreak.jpg")} alt={t("Publication visual for an article about Nanjing’s Three-tailed Hairstreak")} /></a>
              <p className={styles.articleContext}>{t("Species / local extinction")}</p>
              <h3><a href="https://mp.weixin.qq.com/s/JC5dX0hv4u6JrDGK0MMKxw" target="_blank" rel="noopener noreferrer"><ArticleTitle>{"Has Nanjing’s Three-tailed Hairstreak Gone Extinct? "}</ArticleTitle></a></h3>
              {locale === 'en' && <p className={styles.articleOriginal}>{t("南京三尾梳灰蝶灭绝了吗？")}</p>}
            </article>
            <article className={styles.articleItem}>
              <a className={styles.articleVisual} href="https://mp.weixin.qq.com/s/K7bbzuf-NoEePpN4DL9buA" target="_blank" rel="noopener noreferrer"><img src={asset("nature-writing-overseas-collections.jpg")} alt={t("Publication visual for an article about Chinese butterfly collections overseas")} /></a>
              <p className={styles.articleContext}>{t("Museum collections / natural history")}</p>
              <h3><a href="https://mp.weixin.qq.com/s/K7bbzuf-NoEePpN4DL9buA" target="_blank" rel="noopener noreferrer"><ArticleTitle>{"Why Are So Many Chinese Butterflies in Overseas Museums? "}</ArticleTitle></a></h3>
              {locale === 'en' && <p className={styles.articleOriginal}>{t("为什么很多中国蝴蝶，要去国外博物馆看？")}</p>}
            </article>
            <article className={styles.articleItem}>
              <a className={styles.articleVisual} href="https://mp.weixin.qq.com/s/MmhFGTf_17k29Z9KSwAomw" target="_blank" rel="noopener noreferrer"><img src={asset("nature-writing-habitat-change.jpg")} alt={t("Publication visual for an article about habitat change and butterfly conservation")} /></a>
              <p className={styles.articleContext}>{t("Habitat change / conservation")}</p>
              <h3><a href="https://mp.weixin.qq.com/s/MmhFGTf_17k29Z9KSwAomw" target="_blank" rel="noopener noreferrer"><ArticleTitle>{"When Habitats Change: Spoon-billed Sandpipers and Other Wildlife "}</ArticleTitle></a></h3>
              {locale === 'en' && <p className={styles.articleOriginal}>{t("当栖息地被改变，受影响的不只有勺嘴鹬")}</p>}
            </article>
            <article className={styles.articleItem}>
              <a className={styles.articleVisual} href="https://mp.weixin.qq.com/s/HDeZAHcMvnZ_S7pMO1kwQA" target="_blank" rel="noopener noreferrer"><img src={asset("nature-writing-airport-ark.jpg")} alt={t("Publication visual for an article about an airport habitat supporting an endangered species")} /></a>
              <p className={styles.articleContext}>{t("Urban habitat / endangered species")}</p>
              <h3><a href="https://mp.weixin.qq.com/s/HDeZAHcMvnZ_S7pMO1kwQA" target="_blank" rel="noopener noreferrer"><ArticleTitle>{"How Can an Airport Shelter an Endangered Species? "}</ArticleTitle></a></h3>
              {locale === 'en' && <p className={styles.articleOriginal}>{t("一座机场，如何成了濒危物种的诺亚方舟？")}</p>}
            </article>
          </div>
          <aside className={styles.circulation}>
            <p className={styles.circulationLabel}>{t("Selected Xiaohongshu circulation · 2026")}</p>
            <p className={styles.circulationEvidence}>{t("66K+ views · 7K+ likes · 800+ saves · 250+ shares").split(' · ').map((metric, index) => <Fragment key={metric}>{index > 0 && ' · '}<span>{metric}</span></Fragment>)}</p>
            <p className={styles.circulationNote}>{t("Metrics from four recent Xiaohongshu posts on butterfly conservation and field reporting. Article links use the corresponding WeChat versions for easier access.")}</p>
          </aside>
        </section>

</>}
{section==='commissions'&&<>        <section className={styles.commission} id="commissioned-context"><div className={`${styles.shell} ${styles.grid}`}>
          <div className={styles.commissionCopy}><p className={styles.eyebrow}>{t("Commissioned work · SHE'S")}</p><h2>{locale==='zh'?"SHE'S 蝴蝶节":"SHE'S Butterfly Festival"}</h2><p className={styles.lede}>{locale==='zh'?'SHE’S 看到了我们关于蝴蝶的自媒体内容，最初希望采访以蝴蝶为创作灵感的品牌创始人。我提出把谈话带到户外，由文浩带领创始人进行一次观蝶活动。':'SHE’S approached us after seeing our butterfly-related social media work, initially hoping to interview its founder. I proposed taking the conversation outdoors, with Wenhao guiding the founder on a butterfly walk.'}</p><div className={styles.roleBlock}><span>{t("My role")}</span><p>{t("I worked across brand liaison, concept development, script editing and post-production, while also contributing on camera and assisting with interviews.")}</p></div></div>
          <div className={styles.commissionMedia}><div className={styles.commissionEpisodes}><figure>
            <div className={styles.commissionVideo}><VideoEvidence src="https://player.bilibili.com/player.html?isOutside=true&aid=115611124369996&bvid=BV1qdUXBvEvA&cid=34260453280&p=1" poster={asset("nature-video-BV1qdUXBvEvA.jpg")} title={t("SHE'S published film")} loadLabel={t("Load video")} /></div>
            <figcaption className={styles.commissionCaption}><p className={styles.articleContext}>{locale==='zh'?'上集 · 田野故事':'Part 01 · Field Story'}</p><h3><a href="https://www.bilibili.com/video/BV1qdUXBvEvA" target="_blank" rel="noopener noreferrer">{t("Ten Years of Butterfly Observation: Documenting 2,100 Species Across China")} <ExternalLinkIcon /></a></h3><p className={styles.videoOriginal}>{locale==='zh'?'跟随孙文浩走进山林，记录他在野外寻找和观察蝴蝶的过程。':'In the field with Wenhao Sun as he looks for and observes butterflies.'}</p></figcaption>
          </figure>
          <figure><div className={styles.commissionVideo}><VideoEvidence src="https://player.bilibili.com/player.html?isOutside=true&aid=115638639003135&bvid=BV1KVSvBNE91&cid=34393296230&p=1" poster={asset("nature-video-BV1KVSvBNE91.jpg")} title={t("Part 02 · Conversation")} loadLabel={t("Load video")} /></div><figcaption className={styles.commissionCaption}><p className={styles.articleContext}>{t("Part 02 · Conversation")}</p><h3><a href="https://www.bilibili.com/video/BV1KVSvBNE91" target="_blank" rel="noopener noreferrer">{t("Conversation")} <ExternalLinkIcon /></a></h3><p className={styles.videoOriginal}>{t("A three-person conversation following the field story.")}</p></figcaption></figure>
          </div></div>
        </div></section>

<CommissionResearch locale={locale}/></>}
{section==='objects'&&<>        <section className={`${styles.making} ${styles.shell}`} id="book-to-objects">
          <PackagingStory locale={locale}/></section>

</>}
{section==='xiaoyangfang'&&<aside id="related-press" className={`${styles.shell} ${styles.related}`}>
<h2>{locale==='zh'?'相关报道':'Related Press'}</h2><div>
<small>{locale==='zh'?'中国日报 · 2026年10月13日':'China Daily · 13 October 2026'} · Chen Liang</small>
<h3><a href="https://enapp.chinadaily.com.cn/a/202610/13/AP6acd8502e4b01bdced9fc5a7.html" target="_blank" rel="noopener noreferrer">Passion for butterflies emerges from cocoons&nbsp;↗</a></h3>
{locale==='zh'?<><p>《中国日报》采访了我的合作伙伴孙文浩，报道了他十余年的蝴蝶观察经历、《中国蝴蝶生态大图鉴》的编写过程，以及我们共同开发的小样方。</p><p>报道配图包括陈璐的摄影作品。</p></>:<><p>A profile of my collaborator Wenhao Sun, covering his fieldwork, the making of <em>Living Butterflies in China</em>, and our work together on Xiaoyangfang.</p><p>Includes photography by Chen Lu.</p></>}
</div></aside>}
</div>
      </main>
      <CaseNavigation locale={locale} path="/nature"/><footer className={styles.footer}><span>{t("Nature, Knowledge & AI")}</span><strong>{t("2025–present")}</strong></footer>
    </div>
  );
}
