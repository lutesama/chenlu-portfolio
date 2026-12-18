import type { Locale } from '../i18n';
import { InspectableImage } from '../image-lightbox';
import s from './nature.module.css';

export function Phone({src,alt,locale,screen=false}:{src:string;alt:string;locale:Locale;screen?:boolean}){
  return <InspectableImage locale={locale} src={src} label={alt} alt={alt}
    className={screen?s.screen:s.device}/>;
}
