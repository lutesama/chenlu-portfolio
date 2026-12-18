
import {PublicationContents} from './contents';
import {ParkGallery} from '../park-gallery';
import {localeHref} from '../i18n';
import type { Locale } from '../i18n';
import { pageMetadata } from '../locale-metadata';
import { SiteHeader } from '../wireframe';
import { books, selectedGroups } from './data';
import s from './publications.module.css';

export const metadata = pageMetadata('/publications');

export default function Publications({ locale = 'en' }: { locale?: Locale } = {}) {
  const zh = locale === 'zh';
  const cta = (access?: string) => access === 'pdf' ? (zh ? '预览 PDF' : 'Preview PDF') : access === 'preview' ? (zh ? '试读' : 'Preview') : (zh ? '阅读' : 'Read');
  return <div className={s.page}>
    <a className={s.skip} href="#publications">{zh ? '跳至文章与出版' : 'Skip to Publications'}</a><SiteHeader locale={locale} path="/publications" />
    <main id="publications" className={s.shell}>
      <h1>{zh ? '文章与出版' : 'Writing & Publications'}</h1>
      <div className={s.catalogue}><PublicationContents locale={locale}/><div>
      <section id="books" className={`${s.group} ${s.bookSection}`}>
      <h2 className={s.sectionHeading}>{zh ? '01 · 书籍与出版' : '01 · Books & Contributions'}</h2>
        <ul className={s.books}>{[books[1],books[3],books[2],books[0],...books.slice(4)].map((book,index)=><li key={book.title.en}>
          <img className={s.bookCover} src={index<4?'/home-assets/book'+[1,2,3,4][index]+'.webp':index===4?'/publication-assets/chinese-mothers-and-daughters.webp':'/editorial-assets/interlude.webp'} alt={book.title[locale]}/>
          <h3 lang={locale}>{book.title[locale]}</h3>
          {!zh&&<p className={s.originalTitle} lang="zh">{book.title.zh}</p>}
          <small>{book.publisher?.[locale] ?? (zh ? '生活·读书·新知三联书店' : 'SDX Joint Publishing Company')}{book.year ? ` · ${book.year}` : ''}</small>
          <p className={s.contribution}>{book.contribution ? (zh ? '受邀撰稿' : 'Invited contributor') : (zh ? '合著' : 'Co-author')}</p>
          {book.contribution && <p>{zh ? <>评论文章：{book.contribution.zh}</> : <>Essay: <em>{book.contribution.en}</em></>}</p>}
        </li>)}</ul>
      </section>
      {selectedGroups.map((group,index)=><section id={["art","science","platforms","place"][index]} className={s.group} key={group.label.en}>
        <h2>{String(index+2).padStart(2,'0')} · {group.label[locale]}</h2>
        <ul>{group.items.map(item=><li key={item.href} id={item.href==='#liu-chuang'?'liu-chuang':undefined}>{item.href!=='#liu-chuang'&&<><h3 lang={locale}>{item.title[locale]}</h3>{!zh&&<p className={s.originalTitle} lang='zh'>{item.title.zh}</p>}<small>{item.publication[locale]} · {item.date.slice(0,4)}</small><p className={s.description}>{item.description[locale]}</p>{item.note&&<p>{item.note[locale]}</p>}
          {item.href.includes('cfcs.pku')&&<p className={s.sourceNote}>{zh?'北京大学前沿计算研究中心官网转载':'Republished by the Center on Frontiers of Computing Studies, Peking University.'}</p>}
          {item.href.includes('superalignment')&&<p className={s.sourceNote}>{zh?'后来，我和杨耀东一起做客《Talk三联》，继续聊人工智能对齐的问题。':'Yang and I continued the conversation on Talk Sanlian, the magazine’s podcast.'}</p>}
          {item.title.en.includes('Lynn Hershman')&&<p className={s.sourceNote}>{zh?'林恩·赫舍曼·利森的个人网站收录了这篇采访的网络版和纸刊版。':'Lynn Hershman Leeson’s website archives both the online and print versions of this interview.'}</p>}<div className={s.resourceLinks}>
            {item.title.en.includes('Henry Jenkins')&&<a href="https://henryjenkins.org/blog/2020/3/24/an-archive-not-of-their-own-fan-fiction-controversy-in-china" target="_blank" rel="noopener noreferrer">{zh?'阅读詹金斯本人博客刊载的英文访谈':'Read on Henry Jenkins’s blog'}<span>&nbsp;↗</span></a>}
            {!item.title.en.includes('Lynn Hershman')&&<a href={item.href} target="_blank" rel="noopener noreferrer">{item.href.includes('superalignment')?(zh?'预览 PDF':'Preview PDF'):item.title.en.includes('Henry Jenkins')?(zh?'阅读中文采访':'Read the Chinese interview'):item.href.includes('cfcs.pku')?(zh?'阅读转载全文':'Read on Peking University’s website'):['110022','135500','117340','130022'].some(id=>item.href.endsWith('/'+id))?(zh?'前往三联生活周刊阅读':'View on Sanlian Lifeweek'):cta(item.access)}<span>&nbsp;↗</span></a>}
            {item.href.includes('ian-cheng')&&<a href="https://www.lifeweek.com.cn/article/219120" target="_blank" rel="noopener noreferrer">{zh?'阅读网络版《戴上头盔，做更大的梦》':'Read the online edition'}<span>&nbsp;↗</span></a>}
            {item.href.includes('superalignment')&&<a href="https://www.xiaoyuzhoufm.com/episode/65b373d735dd8780ed214f8a" target="_blank" rel="noopener noreferrer">{zh?'收听播客 · 54分钟':'Listen to the podcast · 54 min'}<span>&nbsp;↗</span></a>}
            {item.title.en.includes('Lynn Hershman')&&<><a href="https://www.lynnhershman.com/record/technology-humanity-women-lynn-hershman-leesons-artificial-man-and-antibodies-made-by-novartis-in-her-name/" target="_blank" rel="noopener noreferrer">{zh?'查看艺术家官网收录的报道':'View the article in the artist’s archive'}<span>&nbsp;↗</span></a><a href="https://www.lynnhershman.com/wp-content/uploads/2018/09/201809-TANC_Lynn-Hershman.pdf" target="_blank" rel="noopener noreferrer">{zh?'阅读中文原刊 PDF':'Read the original magazine PDF'}<span>&nbsp;↗</span></a></>}
            {(item.href.includes('manovich.pdf')||item.title.en.includes('Henry Jenkins'))&&<a href={localeHref(locale,item.href.includes('manovich.pdf')?'/interviewing-ai-manovich':'/platforms-fandom-public-knowledge')}>{zh?'查看完整案例':'View case study'}<span> →</span></a>}
          </div></>}
          {item.href==='#liu-chuang'&&<><h3>{item.title[locale]}</h3><small>{item.publication[locale]}</small><p className={s.description}>{item.description[locale]}</p><details><summary>{zh?'预览中文原刊':'Show original pages'}</summary><ParkGallery name="liu" locale={locale}/></details></>}{item.title.en==='Chinese Typewriters: Typing Thousands of Characters'&&<aside className={s.authorPost}>
          <blockquote lang={locale}>{zh?'“很荣幸因《中文打字机》中文版的出版而登上《三联生活周刊》。衷心感谢记者陈璐的采访！”':'“Honored to be featured in Lifeweek Magazine 三联生活周刊 about the Chinese translation of The Chinese Typewriter. My sincere thanks to journalist Chen Lu 陈璐 for the interview!”'}</blockquote>
          <p>— Thomas S. Mullaney, Stanford University</p><small>{zh?'2023年9月16日':'September 16, 2023'}</small>
          <a href="https://x.com/tsmullaney/status/1702751808052142094" target="_blank" rel="noopener noreferrer">{zh?'查看墨磊宁本人发布的原帖':'View Mullaney’s original post'} ↗</a>
        </aside>}</li>)}</ul>
      </section>)}


      </div></div></main>
  </div>;
}
