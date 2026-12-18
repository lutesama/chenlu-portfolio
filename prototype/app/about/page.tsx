import { type Locale, translator, localeHref } from '../i18n';
import copy from './copy.zh';
import { pageMetadata } from '../locale-metadata';
import { SiteHeader } from '../wireframe';
import s from './about.module.css';

export const metadata = pageMetadata('/about');

const questions = [
  ['Human + AI judgment', 'How can AI support human judgment without prematurely replacing it?', 'AI 与人的判断', 'AI 怎样帮助人做判断，而不急着替人决定？'],
  ['Participation and shared knowledge', 'What makes people move from receiving information to contributing knowledge?', '分享与积累知识', '怎样让人们不只接收信息，也愿意分享自己的经验和知识？'],
  ['AI and creative work', 'How does conversational AI change how people develop ideas, write, design and collaborate?', 'AI 与创作', '与 AI 对话，会怎样改变我们构思、写作、设计和协作的方式？'],
];

export default function About({ locale = 'en' }: { locale?: Locale } = {}) {
  const t = translator(locale, copy);
  return <div className={s.page}>
    <a className={s.skip} href="#about-opening">{t("Skip to About")}</a><SiteHeader locale={locale} path="/about" />
    <main className={s.shell}>
      <section id="about-opening" className={s.hero}>
        <div><h1>{t("About")}</h1>{(locale==='zh'?['我本科读的是数字媒体技术，后来去了英国学博物馆学。毕业后，我做了近十年的编辑和记者，采访过艺术家、考古学家、计算机科学家，也跟着博物爱好者去野外找蝴蝶。','有些采访结束后，我们的联系还在继续。比如，当年接受我采访的一位蝴蝶观察者，如今成了我的合作伙伴。','这几年，我又开始写程序、做产品，也尝试把一些想法做成可以拿在手里的东西。']:['I studied digital media technology before moving to the UK to study museum studies. I then spent nearly a decade working as an editor and journalist, interviewing artists, archaeologists and computer scientists, and joining naturalists in the field to look for butterflies.','Some of those conversations continued long after the articles were published. One of the butterfly watchers I interviewed is now my collaborator.','In recent years, I have returned to programming and product development. I have also started making physical objects.']).map(text=><p key={text}>{text}</p>)}</div>
        <div><img src="/home-assets/portrait.jpg" alt={t("Chen Lu beside a lake")} width="800" height="533" /><div className={s.contact}><p>Chen Lu</p><dl><dt>{t("Email")}</dt><dd><a href="mailto:lutesama@gmail.com">lutesama@gmail.com</a></dd></dl></div></div>
      </section>
      <section className={s.section}>
        <p className={s.label}>{t("01 · FROM TECHNOLOGY TO NARRATIVE")}</p>
        <div><h2>{t("Learning how to make things mean something")}</h2><p className={s.education}>{t("BEng Digital Media Technology")}<br/>{t("Central China Normal University · 2009–2013")}</p><p>{t("I studied Digital Media Technology at Central China Normal University, where programming, visual design and interactive media sat alongside animation, 3D modelling and rendering, and virtual-reality technologies.")}</p><p>{t("My training moved between code and visual production, including software development, web design and digital media projects. During my undergraduate years, I also participated in a student innovation project exploring an AR guide for the Hubei Provincial Museum—an early experience of applying digital technology in a cultural setting.")}</p></div>
      </section>
      <section className={s.section}>
        <p className={s.label}>{t("02 · LEARNING TO BUILD AN ARGUMENT")}</p>
        <div><h2>{t("Museum studies changed the way I thought about narrative")}</h2><p className={s.education}>{t("MSc Museum Studies")}<br/>{t("University of Leicester · 2013–2015")}</p><p>{t("Museum Studies at Leicester gave me a very different kind of training. I read more, wrote constantly, and learned how to build an argument from evidence rather than simply produce an output.")}</p><p>{t("My dissertation, previously presented in my portfolio as ")}<em>{t("How to Establish a Digital Business Model for Museums?")}</em>{t(", received a Distinction.")}</p></div>
      </section>
      <section className={s.section}>
        <p className={s.label}>{t("03 · A DECADE OF NARRATIVE PRACTICE")}</p>
        <div><h2>{t("Reporting became the place where I learned in public")}</h2><p>{t("After returning to China, I spent the next decade practising that skill in public: first around museums, art and technology, and later through long-form reporting at Sanlian Lifeweek.")}</p><p>{t("Journalism taught me how to move between specialist knowledge, interviews, archives, fieldwork, public controversy, and ordinary experience—and how to find the question that makes those materials legible to someone outside the field.")}</p><p>{t("Alongside editorial work, photography has remained another way I observe and record the world.")}</p></div>
      </section>
      <section className={s.section}>
        <p className={s.label}>{t("04 · RETURNING TO TECHNOLOGY")}</p>
        <div><h2>{t("AI changed my relationship with making")}</h2><p>{t("AI has changed my relationship with technology again.")}</p><p>{t("Many things that once required specialised technical production are becoming dramatically easier to prototype. That has made me less interested in technology as a craft in itself, and more interested in what kinds of narratives, interactions, and forms of participation become possible when the technical barrier falls.")}</p><p>{t("Building Xiaoyangfang has been part of that return: instead of only explaining systems through journalism, I can now participate in designing one.")}</p><p>{t("I am increasingly interested in how AI shapes judgment, authorship, participation, creative work, and the relationship between expert and public knowledge.")}</p></div>
      </section>
      <section className={s.section}>
        <h2 className={s.label}>{t("05 · CURRENTLY")}</h2>
        <div><p>{t("Currently, I am building Xiaoyangfang, working independently on editorial and cultural collaborations, and exploring how AI might change the ways we research, make, and tell stories.")}</p><p>{t("Reading and conversations are often my starting point. From there I follow the material through interviews, field visits and writing; with Xiaoyangfang, that also means prototypes and revisions to a working product.")}</p><nav className={s.links} aria-label={t("Explore and contact")}><a href={localeHref(locale, '/#selected')}>{t("Cases →")}</a><a href={localeHref(locale, '/publications')}>{t("Publications →")}</a><a href={localeHref(locale, '/photography')}>{t("Photography →")}</a></nav></div>
      </section>
      <section className={`${s.section} ${s.questions}`} id="current-questions">
        <h2 className={s.label}>{locale === 'zh' ? '目前在想的问题' : 'Questions I’m currently exploring'}</h2>
        <div>{questions.map(([, question, , chineseQuestion]) => <p key={question}>{locale === 'zh' ? chineseQuestion : question}</p>)}</div>
      </section>
    </main>
  </div>;
}
