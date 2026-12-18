import type {Locale} from '../i18n';
import {ImageLightbox,InspectableImage} from '../image-lightbox';
import s from './nature.module.css';
export function PackagingStory({locale}:{locale:Locale}){
  const zh=locale==='zh';
  const picture=(src:string,cn:string,en:string)=><InspectableImage locale={locale} src={src} alt={zh?cn:en} label={zh?cn:en}/>;
  return <ImageLightbox locale={locale} className={s.objectSpread}>
    <h2>{zh?'《中国蝴蝶生态大图鉴》':'Living Butterflies of China'}</h2>
    <section>
      <h3>{zh?'01　礼盒与包装设计':'01　Gift box & packaging'}</h3>
      <div className={s.packagePlate}>
        <div>
          {picture('/project-assets/nature-making-packaging-box.jpg','礼盒成品','Finished gift box')}
          {picture('/project-assets/nature-making-open-box.jpg','开盒与内衬','Inside the box')}
          {picture('/project-assets/nature-making-bookfair.jpg','杭州书展现场','Hangzhou Book Fair')}
        </div>
        {picture('/editorial-assets/dieline.webp','展开图、烫银与内衬设计','Dieline, silver foil and insert design')}
        <div className={s.plateKey}><span>{zh?'礼盒成品、内衬与杭州书展现场':'Gift box, interior and Hangzhou Book Fair'}</span><span>{zh?'展开图、烫银与内衬设计':'Dieline, silver foil and insert design'}</span></div>
      </div>
      <p className={s.sales}>{zh?'礼盒已售出 100 多套':'Over 100 gift sets sold'}</p>
      <div className={s.deadline}><strong>{zh?'30 天':'30 days'}</strong><p>{zh?'出版社只给了我们 30 天。我设计了礼盒、内衬和配套物件，并与厂商协调打样和生产。图鉴的编著与物种资料由作者团队完成。':'Working to a 30-day deadline, I designed the box, inserts and accompanying objects, then coordinated sampling and production with the manufacturers. The authors wrote the guide and prepared the species material.'}</p></div>
    </section>
    <section>
      <h3>{zh?'02　配套物件':'02　Accompanying objects'}</h3>
      <div className={s.objectPlate}>
        <figure>{picture('/editorial-assets/hat.webp','刺绣渔夫帽','Embroidered bucket hat')}<figcaption>{zh?'刺绣渔夫帽':'Embroidered bucket hat'}</figcaption></figure>
        <figure>{picture('/editorial-assets/cards-trim.webp','蝴蝶生境卡片','Butterfly habitat cards')}<figcaption>{zh?'蝴蝶生境卡片':'Butterfly habitat cards'}</figcaption></figure>
        <figure>{picture('/editorial-assets/grip-cut.webp','手机气囊支架','Phone grip')}<figcaption>{zh?'手机气囊支架':'Phone grip'}</figcaption></figure>
        <figure>{picture('/editorial-assets/acrylic.webp','亚克力立牌效果图','Acrylic stand rendering')}<figcaption>{zh?'亚克力立牌效果图':'Acrylic stand rendering'}</figcaption></figure>
        <figure>{picture('/editorial-assets/bookplates.webp','藏书票','Bookplates')}<figcaption>{zh?'藏书票':'Bookplates'}</figcaption></figure>
      </div>
    </section>
  </ImageLightbox>
}
export function CommissionResearch({locale}:{locale:Locale}){const zh=locale==='zh';const figure=(file:string,cn:string,en:string)=><figure><InspectableImage locale={locale} src={'/editorial-assets/'+file+'.webp'} alt={zh?cn:en} label={zh?cn:en}/><figcaption>{zh?cn:en}</figcaption></figure>;return <section className={`${s.shell} ${s.commissionResearch}`}><header><h2>{zh?'拍摄之前的调查':'Research for the film'}</h2><p>{zh?'前期调查由我和文浩共同完成。我们考察深圳不同月份的蝴蝶活动，寻找停栖、访花和吸水等适合拍摄的行为，并从五个候选地点中评估物种多样性、景观和拍摄可达性。':'Wenhao and I researched seasonal butterfly activity in Shenzhen, looking for opportunities to film resting, nectaring and mud-puddling. We assessed five possible locations for species diversity, landscape and production access.'}</p></header><ImageLightbox locale={locale} className={s.researchImages}><div>{figure('shes-seasonal-records','深圳蝴蝶活动季节记录：7月相对活跃，支持了拍摄计划。','Seasonal butterfly records in Shenzhen indicated relatively high activity in July, supporting the filming plans.')}<div className={s.behaviourImages}>{figure('shes-resting','停栖','Resting')}{figure('shes-nectaring','访花','Nectaring')}{figure('shes-mud-puddling','吸水','Mud-puddling')}</div></div><div className={s.locationImages}>{figure('shes-map','深圳马峦山，五个候选拍摄地之一。','Maluan Mountain, Shenzhen: one of five shortlisted locations.')}{figure('shes-waterfall','蜜源植物、蝴蝶多样性与瀑布生境。','Flowering nectar plants, butterfly diversity and waterfall habitats.')}</div></ImageLightbox><p className={s.researchCredit}>{zh?'原始研究图表与现场材料：文浩、陈璐。':'Original research chart and field materials: Wenhao and Chen Lu.'}</p></section>}
