import {CaseNavigation} from '../case-navigation';
import { type Locale, translator, localeHref } from '../i18n';
import copy from './copy.zh';
import { pageMetadata } from '../locale-metadata';
import Image from 'next/image';
import Link from 'next/link';
import { SiteHeader } from '../wireframe';
import { RevealOnScroll } from '../reveal-on-scroll';
import { ExternalLinkIcon } from '../external-link-icon';
import s from './platforms.module.css';

export const metadata = pageMetadata('/platforms-fandom-public-knowledge');

const sources = {
  explainer: 'https://mp.weixin.qq.com/s/fsH7hGG6_YeULT64CS22lw',
  firstInterview: 'https://mp.weixin.qq.com/s/jfXOxx39O8crBoY4HBGfwA',
  secondInterview: 'https://mp.weixin.qq.com/s/mUIOj8gz8OQIw9jamJVltA',
  questions: 'https://weibo.com/1191965271/IAcXk4sLO',
  response: 'https://www.bilibili.com/video/BV1BK411L7EX',
  seriesOne: 'https://www.bilibili.com/video/BV1t7411m7Tx',
  seriesTwo: 'https://www.bilibili.com/video/BV1q7411C7ds',
  seriesThree: 'https://www.bilibili.com/video/BV1j7411S7DP',
  fandomEconomies: 'https://mp.weixin.qq.com/s/mglNMO68G008Mju53_Yfkg',
  platformAlgorithms: 'https://mp.weixin.qq.com/s/bjib4ufXG0zhIX9he5rCtw',
};


function SourceLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <a href={href} target="_blank" rel="noopener noreferrer">{children}&nbsp;<ExternalLinkIcon /></a>;
}

export default function PlatformsFandomPublicKnowledge({ locale = 'en' }: { locale?: Locale } = {}) {
  const t = translator(locale, copy);
  return <main className={s.page}>
    <RevealOnScroll />
    <SiteHeader locale={locale} path="/platforms-fandom-public-knowledge" />

    <section className={s.hero}>
      <div className={s.heroGrid}>
        <div><p className={s.kicker}>{t("Platforms, Fandom & Public Knowledge")}</p><h1>{locale === 'zh' ? <><span className={s.titleLine}>把公众的困惑</span><span className={s.titleLine}>整理成问题</span></> : t("From Public Confusion to Shared Questions")}</h1><p className={s.intro}>{t("I researched a heated online fandom controversy, wrote explainers and interviewed experts, then collected readers’ questions and followed up in text and video across platforms.")}</p></div>
        <div className={s.heroMeta}>
          <dl className={s.role}><dt>{t("Role")}</dt><dd>{t("Research · Reporting & interviewing · Editorial framing · Expert outreach · Audience engagement · Cross-platform production")}</dd></dl>
          <div className={s.copy}><p className={s.kicker}>{t("Approach")}</p><p>{t("Public-source research · Expert interviews · Audience-question synthesis · Iterative editorial framing · Cross-platform publishing")}</p></div>
        </div>
      </div>
    </section>

    <section className={`${s.section} ${s.columnStory}`}>
      <header className={s.sectionHeading}><p className={s.kicker}>{t("01 · WHY ANOTHER EXPLAINER WAS NEEDED")}</p><h2>{t("When chronology was not enough")}</h2></header>
      <div className={s.copy}><p>{t("In early 2020, a piece of real-person fan fiction featuring Chinese actor Xiao Zhan in a transgender role triggered a conflict between his fans and the AO3 community. After fans reported the work and the platform, AO3 became inaccessible in mainland China, and the controversy quickly spread across Chinese social media.")}</p><p>{t("Most coverage reconstructed what had happened. But for many general readers, the deeper confusion remained: what exactly was fan fiction, why did this matter so much to different communities, and why had the conflict escalated so quickly?")}</p><p>{t("I felt the first question was not “who was right,” but “what is fan fiction?”")}</p></div>
    </section>

    <section className={`${s.section} ${s.wash}`}>
      <header className={s.sectionHeading}><p className={s.kicker}>{t("02 · EXPLAINING FAN FICTION BEFORE JUDGING IT")}</p><h2>{t("Making an unfamiliar subculture legible")}</h2></header>
      <div className={s.evidenceGrid}>
        <div className={s.copy}><p>{t("At the time, fan fiction was often flattened into “pornographic writing” in public discussion. I wanted to separate moral panic from cultural form.")}</p><p>{t("I asked Yang Ling, then an associate professor in Xiamen University’s Department of Chinese and a fandom researcher, and Claudia Rebaza, media officer for the Organization for Transformative Works, which runs AO3, about fan fiction, its writers and the volunteers who keep the archive running.")}</p></div>
        <article className={s.output}><span>{t("PUBLIC OUTPUT")}</span><h3>{t("What Is Fan Fiction?")}</h3><SourceLink href={sources.explainer}>{t("Read the article")}</SourceLink></article>
      </div>
    </section>

    <section className={s.section}>
      <header className={s.sectionHeading}><p className={s.kicker}>{t("03 · BRINGING IN A DIFFERENT FRAME")}</p><h2>{locale==='zh'?'詹金斯最初拒绝了采访':'Why Jenkins initially declined'}</h2></header>
      <div className={s.evidenceGrid}>
        <div className={s.copy}><p>{t("I then reached out to media scholar and USC Provost Professor Henry Jenkins, whose work on participatory culture and fandom had shaped the field. He initially declined.")}</p><p>{t("His concern was reasonable: the fans he had studied in ")}<em>{t("Textual Poachers")}</em>{t(" were largely fans of fictional texts and television, while this controversy involved real-person fandom. He also did not know the case well enough to comment responsibly.")}</p><p>{t("I asked him to look at my interview outline before deciding. I reviewed the main disputes circulating online, identified the questions that were both publicly urgent and broad enough for Jenkins to address from his own research, and rebuilt the interview around those themes. He agreed.")}</p></div>
        <article className={`${s.output} ${s.interview}`}><span>{t("FIRST JENKINS INTERVIEW · Sanlian Lifeweek")}</span><h3>{t("Henry Jenkins on Fans’ Rights and Boundaries")}</h3><SourceLink href={sources.firstInterview}>{t("Read the interview")}</SourceLink></article>
      </div>
    </section>

    <section id="public-questions" className={`${s.section} ${s.participation} ${s.columnStory}`}>
      <header className={s.sectionHeading}><p className={s.kicker}>{t("04 · FROM EXPERT INTERVIEW TO PUBLIC QUESTIONS")}</p><h2>{locale==='zh'?'第一次采访之后':'After the first interview'}</h2></header>
      <aside className={s.blogRecord}>
        <p>{locale==='zh'?'2020年3月24日，詹金斯在个人博客 Pop Junctions 上刊登了这次采访的英文版，也补回了两个因篇幅限制而未能在中文版中刊出的问答。':'On March 24, 2020, Jenkins published the interview in English on Pop Junctions, restoring two questions and responses omitted from the Chinese edition for reasons of space.'}</p>
        <blockquote lang="en">“I was surprised by the scale of interest in these remarks.”</blockquote>
        {locale==='zh'&&<p>“没想到这些话会引起这么多人的关注。”</p>}
        <p className={s.recordSource}>— Henry Jenkins, Pop Junctions, March 24, 2020</p>
        <p>{locale==='zh'?'在引言中，他还记录了采访发表后不到24小时的读者反响。':'In his introduction, he also recorded the reader response less than 24 hours after publication.'}</p>
        <dl className={s.earlyFigures}><div><dt>Weibo</dt><dd>{locale==='zh'?'219万阅读':'2.19 million views'}</dd></div><div><dt>WeChat</dt><dd>{locale==='zh'?'8万阅读':'80,000 views'}</dd></div></dl>
        <SourceLink href="https://henryjenkins.org/blog/2020/3/24/an-archive-not-of-their-own-fan-fiction-controversy-in-china">{locale==='zh'?'阅读亨利·詹金斯个人博客刊载的英文扩展版采访':'Read the expanded English interview on Henry Jenkins’s blog'}</SourceLink>
        <p>{locale==='zh'?'第一次采访发表后，我和新媒体团队一起向读者征集问题，准备与詹金斯进行第二次对话。':'After seeing the response, I worked with the new-media team to invite readers to submit questions for a second conversation with Jenkins.'}</p>
        <p>{locale==='zh'?'我把收到的问题按主题整理，再带着读者反复提到的问题与他继续讨论。':'I grouped the submissions by topic and brought the questions that came up most often into our follow-up interview.'}</p>
        <SourceLink href={sources.questions}>{locale==='zh'?'查看读者问题征集启事':'View the call for questions'}</SourceLink>
      </aside>
    </section>

    <section className={s.section}>
      <header className={s.sectionHeading}><p className={s.kicker}>{t("05 · CROSS-MEDIA RESPONSE")}</p><h2>{locale==='zh'?'与詹金斯的视频对话':'Video conversations with Henry Jenkins'}</h2></header>
      <div className={s.copy}><p>{t("I moved the follow-up stage into video so the expert conversation and the questions raised by readers could circulate in a more accessible form across platforms.")}</p></div>
      <div className={s.videoDirectory} id="videos"><p className={s.kicker}>BILIBILI · {locale==='zh'?'中文视频 / 2020':'VIDEOS IN CHINESE / 2020'}</p><div>{[
        [sources.seriesOne,'大神来了！詹金斯解读“肖战粉丝事件”（上集）','Jenkins on the Xiao Zhan fan controversy — Part 1','2020.03.23'],
        [sources.seriesTwo,'大神来了！詹金斯解读“肖战粉丝事件”（中集）','Jenkins on the Xiao Zhan fan controversy — Part 2','2020.03.26'],
        [sources.seriesThree,'大神来了！詹金斯解读“肖战粉丝事件”（下集）','Jenkins on the Xiao Zhan fan controversy — Part 3','2020.03.30'],
        [sources.response,'肖战粉丝事件名扬海外，国际大神扒饭圈文化','The Xiao Zhan controversy and fan culture: a conversation with Jenkins','2020.04.12']
      ].map(([href,zhTitle,enTitle,date])=><article key={href}><small>{date}</small><h3><SourceLink href={href}>{locale==='zh'?zhTitle:enTitle}</SourceLink></h3>{locale==='en'&&<p lang="zh">{zhTitle}</p>}</article>)}</div></div>
      <p className={s.projectScale}>{locale==='zh'?'整个系列跨平台获得数千万浏览，并征集到 1,000 多个公众问题。':'Across platforms, the series reached tens of millions of views and collected more than 1,000 public questions.'}</p>
    </section>

    <section className={`${s.section} ${s.outcomeSection}`}>
      <header className={s.sectionHeading}><p className={s.kicker}>{t("06 · FROM FANDOM CONFLICT TO THE BUSINESS OF ATTENTION")}</p><h2>{t("What keeps conflict circulating?")}</h2></header>
      <div className={s.researchGrid}>
        <div className={s.copy}><p>{t("The audience response itself became new reporting material. When the first Jenkins interview appeared, my newsroom and I received abusive messages, complaint calls, and emails demanding that I be dismissed.")}</p><p>{t("Within the fandom, some participants urged others to stop the attacks: continued harassment would reinforce the public image of fans as irrational or aggressive. Yet a smaller stream of hostility persisted after the initial peak.")}</p><p>{t("That made me realise group emotion alone could not explain what I was seeing. Outrage, repetition, recommendation, and visibility were also being shaped by platform incentives. I began asking what keeps conflict circulating after the original event has peaked.")}</p><p>{t("I extended the reporting into algorithms, traffic, platform governance, fandom economies, and celebrity production, including the commercial use of boys’ love adaptations to launch new stars. In this later context, I interviewed Jenkins again about traffic, platform incentives, attention, and networked publics.")}</p>
          <div className={s.followUp} aria-label={t("Follow-up reporting")}>
            <span className={s.kicker}>{t("FURTHER READING")}</span>
            <ul>
              <li><SourceLink href={sources.platformAlgorithms}>{t("Algorithms and fandom conflict")}</SourceLink><p>{t("I asked Yin Yiyi, a Beijing Normal University faculty member and fandom researcher, how social-media rankings and algorithms make fan activity valuable to the entertainment business.")}</p></li>
              <li><SourceLink href={sources.fandomEconomies}>{t("Boys’ love adaptations and star-making")}</SourceLink><p>{t("Fans and Bai Meijiadai, a Liaoning University journalism and communication lecturer who studies fandom, discuss how viewers go from liking a fictional couple to following the actors, and why star-making teams want couple fans to support just one celebrity.")}</p></li>
              <li><SourceLink href={sources.secondInterview}>{t("Second Jenkins interview")}</SourceLink><p>{t("USC media scholar Henry Jenkins discusses why fans share stories and gifts, spend money and quarrel, and what media companies misunderstand about their choices.")}</p></li>
            </ul>
          </div>
        </div>
        <figure className={s.coverEvidence} data-reveal="media">
          <figcaption><span>{t("SPECIAL ISSUE / COVER")}</span><strong>{t("Dangerous Traffic")}</strong></figcaption>
          <Image src="/project-assets/platforms-dangerous-traffic.jpg" alt={t("Dangerous Traffic special-issue cover from Sanlian Lifeweek")} width={600} height={789} />
        </figure>
      </div>
    </section>



    <CaseNavigation locale={locale} path="/platforms-fandom-public-knowledge"/><footer className={s.footer}><Link prefetch={false} href={localeHref(locale, "/")}>{t("← Selected work")}</Link><a href="mailto:lutesama@gmail.com">{t("lutesama@gmail.com")}</a></footer>
  </main>;
}
