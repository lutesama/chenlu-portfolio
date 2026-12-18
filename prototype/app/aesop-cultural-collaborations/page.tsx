import {CaseNavigation} from '../case-navigation';
import type {Locale} from '../i18n';
import {pageMetadata} from '../locale-metadata';
import {SiteHeader} from '../wireframe';
import {ImageLightbox,InspectableImage} from '../image-lightbox';
import s from './aesop.module.css';
export const metadata = pageMetadata('/aesop-cultural-collaborations');

const huangDengBooks = [
  { title: "《我的二本学生》", image: "/aesop-assets/aesop-huang-my-students.jpg" },
  { title: "《把自己作为方法》", image: "/aesop-assets/aesop-huang-self-as-method.jpg" },
  { title: "《江城》", image: "/aesop-assets/aesop-huang-river-town.jpg" },
  { title: "《社会学的想象力》", image: "/aesop-assets/aesop-huang-sociological-imagination.jpg" },
  { title: "《精英的傲慢》", image: "/aesop-assets/aesop-huang-tyranny-of-merit.jpg" },
];

const articles = {
  chiLi: "https://mp.weixin.qq.com/s/t3T393uKqqBPfHWuIHcyrw?newsid=11195&openid=d2ef7tKVqg1_ATWUiWSKTnFpr_AHu5ZKlDIM_BI2AEDVAT_BPFsL0fKaSS0PShJVRGfuEIVnObs3Zq_AF&scene=1&click_id=213871193",
  huangDeng: "https://mp.weixin.qq.com/s/S63KXTG5ZPTL9fGgVDpwJQ",
  pawTeaser: "https://mp.weixin.qq.com/s/TJCEYPZtZ4eaX8ZfFOB-Nw",
  pawEvent: "https://mp.weixin.qq.com/s/WBRDGWjsWSpcBww6HVm1Zw",
};

export default function Aesop({locale='en'}:{locale?:Locale}={}){
 const zh=locale==='zh';
 const photo=(src:string,cn:string,en:string)=>{
  const alt=zh?cn:en;
  return <InspectableImage locale={locale} src={'/editorial-assets/'+src+'.webp'} label={alt} alt={alt}/>;
 };
 const read=(href:string,cn:string,en:string)=><a href={href} target="_blank" rel="noopener noreferrer">{zh?cn:en} ↗</a>;
 const titles=['My Second-Tier University Students','Self as Method','River Town','The Sociological Imagination','The Tyranny of Merit'];
 return <div className={s.paper}>
  <SiteHeader locale={locale} path="/aesop-cultural-collaborations"/>
  <main className={s.case}>
   <header><h1>Aesop</h1><p>{zh?'中国 · 创意策划、文化研究与内容制作':'China · Creative development, cultural research and editorial production'}</p></header>
   <p className={s.intro}>{zh?'我负责提出选题与创意方案、推荐并联络受访者，独立完成采访、撰写与编辑工作。':'I developed and pitched story ideas, identified and approached potential interviewees, conducted interviews, and wrote and edited the commissioned pieces.'}</p>
   <ImageLightbox locale={locale} name="Aesop">
    <section id="library" className={s.library}>
     <div>
      <h2>{zh?'女性文学图书馆':'Women’s Literature Library'}</h2>
      <small>{zh?'武汉 · 2026 年 6–7 月':'Wuhan · June–July 2026'}</small>
      {photo('library-room','武汉门店的女性文学图书馆','Women’s Literature Library in Wuhan')}
      <p>{zh?'为庆祝两家新店开幕，Aesop 将女性文学图书馆带到武汉。围绕“见山，见水，见她”，我从文学作品里的武汉日常入手，寻找一位与这座城市有深厚联系的女作家。':'For two store openings in Wuhan, Aesop brought its Women’s Literature Library to the city. The theme was “See the Mountains, See the Waters, See Her”. I looked at how women writers portrayed everyday life in Wuhan to find a voice for the project.'}</p>
     </div>
     <div>
      <h3>{zh?'从武汉写到池莉':'Writing Wuhan with Chi Li'}</h3>
      <p>{zh?'品牌起初另有人选。我提议采访池莉，因为几代读者正是从她的小说里认识了武汉。Aesop 采纳了这个建议，我联系池莉，邀她接受采访。从她熟悉的街巷聊到写作，我把这次对话写成一篇特稿，想看看“武汉女作家”这个称呼之外的池莉。':'Aesop initially had another writer in mind. I proposed Chi Li because generations of readers have come to know Wuhan through her novels. Aesop agreed, and I secured an interview with her. Drawing on our conversation about the city and her writing, I wrote a feature that looked beyond the label of “woman writer from Wuhan”.'}</p>
      {read(articles.chiLi,'除了“武汉女作家”，我们还能怎样谈池莉？','Read the interview with Chi Li')}
      {photo('aesop-library-books','女性文学图书馆的出版物','Printed material from the Women’s Literature Library')}
     </div>
    </section>
    <section id="paw" className={s.paw}>
     <div>
      <h2>Paw Parlour</h2>
      <small>{zh?'中国 · 2026 年 7 月':'China · July 2026'}</small>
      {photo('paw-store','门店里的狗与工作人员','A dog watching a member of the store team')}
     </div>
     <div className={s.pawCopy}>
      <h3>{zh?'听一只狗说说日常':'A Dog’s View of Everyday Life'}</h3>
      <p>{zh?'狗狗会怎样评价人类的洗澡习惯？为 Aesop 狗狗沐浴露写预热文章时，我让一只狗用第一人称讲述嗅闻、打滚的乐趣，再借它对洗澡的抱怨引出产品。':'I wrote both stories in a dog’s voice. In the preview, its delight in sniffing and rolling gave way to complaints about bath time, my cue to introduce Aesop’s dog shampoo.'}</p>
      <p>{zh?'写活动邀请时，我让它当起东道主，招呼读者和狗狗来 Paw Parlour 吃饼干、拍照、洗爪。':'In the invitation, the dog played host, inviting readers and their companions to Paw Parlour for biscuits, photos and a paw wash.'}</p>
      <div className={s.pawLinks}>
       {read(articles.pawTeaser,'一只狗的生活意见','Read the preview')}
       {read(articles.pawEvent,'阅读门店活动邀请','Read the invitation')}
      </div>
     </div>
     <div className={s.detail}>
      {photo('aesop-paw-hands','握住狗爪的手','A paw held in two hands')}
      {photo('aesop-dog','抬头望向镜头的小狗','A dog looking up')}
     </div>
     <div className={s.excerpt}>
      <blockquote>{zh?<><span>“我是一个严肃的读者。</span><span>只不过，我读得</span><span>离地面近一些。”</span></>:'“I am a serious reader. I simply read a little closer to the ground.”'}</blockquote>
      <cite>{zh?'《一只狗的生活意见》节选':'Campaign preview, translated from Chinese'}</cite>
     </div>
     <div className={s.biscuit}>
      {photo('aesop-dog-event','写着 Aesop 的狗饼干','A dog sniffing an Aesop biscuit')}
     </div>
    </section>
    <section id="teachers" className={s.teachers}>
     <div>
      <h2>{zh?'教师节 · 黄灯':'Teachers’ Day with Huang Deng'}</h2>
      <small>{zh?'中国 · 2026 年 9 月':'China · September 2026'}</small>
      <figure>{photo('huang-deng-hands','家访时记录的劳动者双手','Working hands photographed during a home visit')}<figcaption>{zh?'摄影：黄灯':'Photograph by Huang Deng'}</figcaption></figure>
      <p>{zh?'为教师节的护手霜系列策划选题时，我提议写写老师从学生身上学到了什么。读到黄灯多年记录学生生活的文章，我把她列入推荐的三位作者中。Aesop 选定她后，我联系了黄灯。采访时，我们从一篇题为《风》的学生习作聊起。':'For Teachers’ Day, I pitched a story about what teachers learn from students. While researching potential interviewees, I was drawn to Huang Deng’s accounts of her students’ lives. Aesop chose her from the three authors I proposed. I contacted Huang and opened our interview with a student essay called “Wind”.'}</p>
      {read(articles.huangDeng,'一所茶室｜吹进教室的风','Read the Teachers’ Day story')}
     </div>
     <div>
      <div className={s.balm}>
       <p>{zh?'家访时，黄灯拍下学生父母劳动的双手。我在撰写和编辑文章时，用这组照片串起她在课堂之外对学生的了解，也让护手这一主题自然进入故事。':'On home visits, Huang photographed the hands of her students’ parents at work. As I wrote and edited the piece, I used these photographs to connect hand care with what Huang learned about her students beyond the classroom.'}</p>
       <InspectableImage locale={locale} src="/aesop-assets/aesop-teachers-day-hand-balm.png" label="Aesop" alt={zh?'教师节护手霜系列':'Aesop hand balms for Teachers’ Day'}/>
      </div>
      <p className={s.selection}>{zh?'我还负责项目的制作协调，并为店内图书馆策划选书，邀请黄灯推荐了这五本书。':'I also coordinated production and planned the in-store reading selection, inviting Huang to recommend these five books.'}</p>
      <div className={s.books}>{huangDengBooks.map(({title,image},i)=><figure key={image}>
       <InspectableImage locale={locale} src={image} label={title} alt={title}/>
       <figcaption>{zh?title:titles[i]}</figcaption>
      </figure>)}</div>
     </div>
    </section>
    <p className={s.credit}>{zh?'品牌摄影与活动资料：Aesop':'Campaign photography and materials courtesy of Aesop.'}</p>
   </ImageLightbox>
  </main>
  <CaseNavigation locale={locale} path="/aesop-cultural-collaborations"/>
 </div>
}
