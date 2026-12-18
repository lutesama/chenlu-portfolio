import {SiteHeader} from '../wireframe';
import {CaseNavigation} from '../case-navigation';
import {pageMetadata} from '../locale-metadata';
import type {Locale} from '../i18n';
import {EditorialProjects} from '../publications/editorial-projects';
import s from '../publications/publications.module.css';
export const metadata=pageMetadata('/shaonian');
export default function Shaonian({locale='en'}:{locale?:Locale}={}){
 return <div className={s.page}><SiteHeader locale={locale} path="/shaonian"/>
 <main className={s.shell}><h1>{locale==='zh'?'《少年》杂志与编辑设计':'Shaonian — Editorial Design'}</h1>
 <EditorialProjects locale={locale}/></main><CaseNavigation path="/shaonian" locale={locale}/></div>
}
