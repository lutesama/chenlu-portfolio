'use client';
import { useState } from 'react';
import { ImageLightbox, InspectableImage } from './image-lightbox';
import type { Locale } from './i18n';
import s from './park-gallery.module.css';
export function ParkGallery({name,locale}:{name:'manovich'|'liu';locale:Locale}) {
  const [page,setPage]=useState(1);
  const zh=locale==='zh';
  return <div className={s.gallery}>
    <ImageLightbox locale={locale} name={name}>{[1,2,3].map(n=><figure key={n} hidden={page!==n} className={s.spread}>
      <InspectableImage locale={locale} label={`${name} · ${n}/3`} src={`/park-assets/${name}-${n}.${name==='liu'?'webp':'jpg'}`} alt={`${name==='liu'?'Liu Chuang':'AI Manovich'} · ${zh?'中文原刊':'Original Chinese edition'} · ${n}/3`} />
    </figure>)}</ImageLightbox>
    <div className={s.bar}><p aria-live="polite">{zh?'中文原刊':'Original Chinese edition'} <span>{String(page).padStart(2,'0')} / 03</span></p><nav aria-label={zh?'原刊页码':'Publication pages'}>{[1,2,3].map(n=><button key={n} type="button" aria-label={`${zh?'第':'Page '}${n}${zh?'页':''}`} aria-current={n===page?'page':undefined} onClick={()=>setPage(n)}>{String(n).padStart(2,'0')}</button>)}</nav></div>
  </div>;
}
