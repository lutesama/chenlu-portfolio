import type {Locale} from '../i18n';
import {ImageLightbox,InspectableImage} from '../image-lightbox';
import s from '../shaonian/feature.module.css';

export function EditorialProjects({locale}:{locale:Locale}){
 const zh=locale==='zh';
 const picture=(file:string,alt:string)=><InspectableImage locale={locale} src={'/editorial-assets/'+file+'.webp'} label={alt} alt={alt}/>;
 const groups=zh?[
  ['外貌萌属性','从双马尾、黑长直到虎牙，先看一眼就能辨认的特征。'],
  ['精神萌属性','用“高冷”“傲娇”“天然呆”等词，区分角色待人接物的方式。'],
  ['世界观类型','从校园青春到异世界，按角色生活的环境和故事类型分类。']
 ]:[
  ['Appearance','Twin ponytails, long black hair or a pointed tooth give a character a distinctive silhouette or smile.'],
  ['Personality','An aloof manner, a sharp tongue that hides affection, or an absent-minded streak.'],
  ['Story Worlds','The worlds characters inhabit, from everyday school life to an alternate universe.']
 ];
 return <ImageLightbox locale={locale} className={s.feature}>
  <section id="editorial-projects">
   <h2>{zh?'萌的解剖':'Anatomy of Moe'}</h2>
   <small>{zh?'《少年》 · 2025 年 5 月 · 第 42–45 页':'Shaonian · May 2025 · pp. 42–45'}</small>
   <div className={s.spread}>
    <figure>{picture('shaonian-moe-42-43',zh?'《萌的解剖》第 42–43 页':'Anatomy of Moe, pp. 42–43')}
     <figcaption>{zh?'第 42–43 页 · 插画：Sanzhuanghuahuo':'pp. 42–43 · Illustration by Sanzhuanghuahuo'}</figcaption>
    </figure>
    <aside><h3>{zh?'专题策划':'Editorial context'}</h3>
     <p>{zh?'为什么有些角色让人一看就觉得“萌”？我为《少年》的动漫与流行文化专题策划了这篇四页图解，邀请插画师一起向年轻读者解释这种感受。':'In anime culture, moe describes the affection a viewer feels for a character. For an issue on animation and popular culture, I developed a four-page illustrated feature exploring what draws young readers to particular characters.'}</p>
     <h3>{zh?'我的工作':'My role'}</h3>
     <p>{zh?'选题策划、案例分类、撰写解说，并与插画师协调人物和文字的位置。':'I selected and grouped the examples, wrote the explanations and worked with the illustrator on the placement of each character.'}</p>
    </aside>
   </div>
  </section>
  <section id="vocabulary">
   <h2>{zh?'把“萌”分成三类':'Organising the vocabulary of moe'}</h2>
   <div className={s.spread}>
    <figure>{picture('shaonian-moe-44-45',zh?'《萌的解剖》第 44–45 页':'Anatomy of Moe, pp. 44–45')}
     <figcaption>{zh?'第 44–45 页 · 分类与撰文：陈璐':'pp. 44–45 · Classification and writing by Chen Lu'}</figcaption>
    </figure>
    <aside>{groups.map(([name,body],i)=><div key={name}><h3>0{i+1}　{name}</h3><p>{body}</p></div>)}
     <p className={s.note}>{zh?'我和插画师逐一核对角色与解说，让读者能从画面里找到文字说的特征。':'The illustrator and I checked each example against its caption so readers could spot the traits described in the text.'}</p>
    </aside>
   </div>
  </section>
  <section id="xu-bo">
   <h2>{zh?'小时候，我只是一个爱看动画片的小孩':'“I was just a kid who loved cartoons”'}</h2>
   <div className={s.pages}>{[62,63,64].map(n=><figure key={n}>{picture('shaonian-xu-'+n,zh?'徐博采访 · 第 '+n+' 页':'Xu Bo interview, p. '+n)}</figure>)}</div>
   <div className={s.line}>
    <small>{zh?'《少年》 · 2025 年 5 月 · 第 62–64 页':'Shaonian · May 2025 · pp. 62–64'}</small>
    <p>{zh?'分子互动创始人徐博谈童年看的动画片，以及后来如何走上角色创作之路。':'Xu Bo, founder of Fenzi Interactive, on the cartoons he loved as a child and how he came to create characters of his own.'}</p>
    <small>{zh?'采访、撰文与视觉协调：陈璐':'Interview, writing and visual coordination by Chen Lu'}</small>
   </div>
  </section>
  <section id="disney">
   <h2>{zh?'如何把 Stitch626 号实验品变成人见人爱的毛绒玩偶？':'How Experiment 626 became a beloved plush toy'}</h2>
   <small>{zh?'《少年》 · 2025 年 5 月 · 第 20–21 页':'Shaonian · May 2025 · pp. 20–21'}</small>
   <div className={s.spread}>
    <figure>{picture('disney-spread',zh?'迪士尼专题完整跨页':'Disney feature, full spread')}
     <figcaption>{zh?'文章与插画：迪士尼中国创意团队':'Text and illustrations by Disney China’s creative team'}</figcaption>
    </figure>
    <aside><h3>{zh?'与迪士尼中国合作':'Working with Disney China'}</h3>
     <p>{zh?'从动画角色到手中的玩偶，设计师怎样保留史迪奇的神态？我向迪士尼中国提出这个选题，邀请创意团队用一个玩具的制作过程回答小读者的问题。':'How do designers keep Stitch’s expression when turning a cartoon character into a toy? I pitched the idea to Disney China and invited the creative team to walk young readers through the process.'}</p>
     <h3>{zh?'我的工作':'My role'}</h3>
     <p>{zh?'选题提案、内容协调与编辑，和团队一起梳理从角色研究到打样生产的步骤。':'I proposed the feature, coordinated the contributions and edited the sequence from character research to prototyping and production.'}</p>
    </aside>
   </div>
  </section>
 </ImageLightbox>
}
