'use client';
import {useEffect,useState} from 'react';
import type {Locale} from '../i18n';
import s from './publications.module.css';
export function PublicationContents({locale}:{locale:Locale}){
 const [active,setActive]=useState('books');const entries=[['books','Books & Contributions','书籍与出版'],['art','Art, Media & Technology','艺术、媒介与技术'],['science','Science, Technology & Society','科学、技术与社会'],['platforms','Platforms & Digital Culture','平台与数字文化'],['place','Field Reporting, Place & Material Culture','田野报道、地方与物质文化']];
 useEffect(()=>{const update=()=>{let current='books';for(const [id] of entries){const element=document.getElementById(id);if(element&&element.getBoundingClientRect().top<160)current=id;}setActive(current);};update();window.addEventListener('scroll',update,{passive:true});return()=>window.removeEventListener('scroll',update)},[]);
 return <nav className={s.contents} aria-label={locale==='zh'?'出版目录':'Publication contents'}>{entries.map(([id,en,zh],i)=><a key={id} href={'#'+id} aria-current={id===active?'location':undefined}><span>0{i+1}</span>{locale==='zh'?zh:en}</a>)}</nav>
}
