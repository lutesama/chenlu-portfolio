import { type Locale, translator } from '../i18n';
import { pageMetadata } from '../locale-metadata';
import copy from './copy.zh';
import { SiteHeader } from '../wireframe';
import { RevealOnScroll } from '../reveal-on-scroll';
import { ImageLightbox, InspectableImage } from '../image-lightbox';
import s from './photography.module.css';

export const metadata = pageMetadata('/photography');

const series = [
  {
    "title": "01 · Street Moments — New York",
    "portrait": false,
    "rows": [
      [
        {
          "file": "new-york-01.jpg",
          "alt": "People dancing together in a sunlit public space",
          "width": 1620,
          "height": 1080
        }
      ],
      [
        {
          "file": "new-york-02.jpg",
          "alt": "Dancers and onlookers gathered on a paved street",
          "width": 1620,
          "height": 1080
        },
        {
          "file": "new-york-03.jpg",
          "alt": "A dancer surrounded by onlookers in afternoon sunlight",
          "width": 1620,
          "height": 1080
        }
      ],
      [
        {
          "file": "new-york-05.jpg",
          "alt": "A dancer leaning back beside a person in a white dress",
          "width": 1620,
          "height": 1080
        },
        {
          "file": "new-york-06.jpg",
          "alt": "Two people holding hands as they dance outdoors",
          "width": 1620,
          "height": 1080
        }
      ],
      [
        {
          "file": "new-york-07.jpg",
          "alt": "A smiling dancer facing a partner in a red shirt",
          "width": 1620,
          "height": 1080
        },
        {
          "file": "new-york-08.jpg",
          "alt": "People dancing in a circle with a crowd behind them",
          "width": 1620,
          "height": 1080
        }
      ]
    ]
  },
  {
    "title": "02 · Venice — Moments from a Walk",
    "portrait": false,
    "rows": [
      [
        {
          "file": "venice-12.jpg",
          "alt": "A square and its surrounding buildings reflected in standing water",
          "width": 1800,
          "height": 1200
        }
      ],
      [
        {
          "file": "venice-02.jpg",
          "alt": "A narrow canal between warm-coloured buildings",
          "width": 1645,
          "height": 1727
        },
        {
          "file": "venice-03.jpg",
          "alt": "Gondolas passing beneath a crowded stone bridge",
          "width": 1715,
          "height": 1728
        },
        {
          "file": "venice-05.jpg",
          "alt": "Gondolas on a canal between tall buildings",
          "width": 1728,
          "height": 2592
        }
      ],
      [
        {
          "file": "venice-07.jpg",
          "alt": "A waiter serving café guests with musicians behind them",
          "width": 1691,
          "height": 1696
        },
        {
          "file": "venice-09.jpg",
          "alt": "A person at an open window beside a flowering window box",
          "width": 1800,
          "height": 1200
        }
      ],
      [
        {
          "file": "venice-10.jpg",
          "alt": "Flowers beside a shuttered arched window",
          "width": 1728,
          "height": 1728
        },
        {
          "file": "venice-13.jpg",
          "alt": "Decorated masks displayed together in a shop window",
          "width": 1800,
          "height": 1200
        }
      ],
      [
        {
          "file": "venice-15.jpg",
          "alt": "Reflections of buildings in a narrow, shaded canal",
          "width": 2592,
          "height": 1728
        },
        {
          "file": "venice-01.jpg",
          "alt": "An arcaded square and café lights reflected in water",
          "width": 2592,
          "height": 1724
        }
      ]
    ]
  },
  {
    "title": "03 · A Curator at Home",
    "portrait": true,
    "rows": [
      [
        {
          "file": "curator-01.jpg",
          "alt": "A person seated at home beneath a collection of framed artworks",
          "width": 2240,
          "height": 3360
        }
      ]
    ]
  },
  {
    "title": "04 · Editorial Stills — Fragrance",
    "portrait": false,
    "rows": [
      [
        {
          "file": "fragrance-01.jpg",
          "alt": "An ornate fragrance bottle on purple fabric beside dried stems",
          "width": 1080,
          "height": 1620
        },
        {
          "file": "fragrance-02.jpg",
          "alt": "A close view of an ornate fragrance bottle and dried stems",
          "width": 5184,
          "height": 3456
        },
        {
          "file": "fragrance-03.jpg",
          "alt": "A fragrance bottle resting among folds of purple fabric",
          "width": 5184,
          "height": 3456
        }
      ]
    ]
  },
  {
    "title": "05 · Food & Events — Selected Works",
    "portrait": false,
    "rows": [
      [
        {
          "file": "food-events-01.jpg",
          "alt": "Bottles, wine glasses and mixing tools arranged on a table",
          "width": 5184,
          "height": 3456
        },
        {
          "file": "food-events-02.jpg",
          "alt": "Hands pouring from a bottle into a measuring cup",
          "width": 5184,
          "height": 3456
        }
      ],
      [
        {
          "file": "food-events-03.jpg",
          "alt": "Hands spooning fruit from a jug into a glass",
          "width": 5184,
          "height": 3456
        },
        {
          "file": "food-events-05.jpg",
          "alt": "Two people holding glasses of fruit drinks",
          "width": 5184,
          "height": 3456
        }
      ],
      [
        {
          "file": "food-events-06.jpg",
          "alt": "Hands cutting a lobster on a white board",
          "width": 5184,
          "height": 3456
        },
        {
          "file": "food-events-07.jpg",
          "alt": "Sliced cured meat, cheese and olives on a serving board",
          "width": 4741,
          "height": 2442
        }
      ]
    ]
  }
];

export default function Photography({ locale = 'en' }: { locale?: Locale } = {}) {
  const t = translator(locale, copy);
  return <div className={s.page}>
    <RevealOnScroll /><a className={s.skip} href="#photography">{t('Skip to Photography')}</a><SiteHeader locale={locale} path="/photography" />
    <main id="photography" className={s.shell}>
      <h1>{t('Photography')}</h1>
      <p className={s.intro}>{t('Photography has remained a parallel practice for me, spanning personal observation and occasional commissioned work.')}</p>
      {series.map((group,index)=>{
        const photos=group.rows.flat();
        const order=[[1,5,7,2,3,6,8],[1,9,3,7,12,2,5,10,13,15]][index];
        const sequence=order?.map(n=>photos.find(photo=>photo.file.endsWith('-'+String(n).padStart(2,'0')+'.jpg'))!);
        const print=(photo:typeof photos[number])=><figure key={photo.file} style={{flex:photo.width/photo.height}}>
          <InspectableImage locale={locale} label={t(photo.alt)} src={'/about-assets/'+photo.file} alt={t(photo.alt)} width={photo.width} height={photo.height}/>
        </figure>;
        const count=index===0?3:4;
        return <section className={s.series} key={group.title}>
        <h2>{t(group.title)}</h2>
        <ImageLightbox locale={locale} name={t(group.title)} className={sequence?s.essay:group.portrait?s.portrait:s.sequence}>
          {sequence?<><div className={index===0?s.dance:s.lagoon}>{sequence.slice(0,count).map(print)}</div>
            {index===0?<div className={s.follow}>{sequence.slice(count).map(print)}</div>:
              <div className={s.walk}>{[sequence.slice(4,7),sequence.slice(7)].map(row=><div key={row[0].file}>{row.map(print)}</div>)}</div>}</>:
            group.rows.map(row=><div className={s.imageRow} key={row[0].file}>{row.map(print)}</div>)}
        </ImageLightbox>
      </section>})}
    </main>
  </div>;
}
