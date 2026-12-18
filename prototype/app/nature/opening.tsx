'use client';

import {useEffect,useState,type ReactNode} from 'react';
import layout from './nature.module.css';
import s from './opening.module.css';

export function Opening({heading,photo,intro,label,children}:{
  heading:ReactNode; photo:ReactNode; intro:string; label:string; children:ReactNode;
}){
  const [expanded,setExpanded]=useState(false);
  useEffect(()=>{
    function reveal(){
      if(location.hash==='#how-it-started'){
        setExpanded(true);
        requestAnimationFrame(()=>document.getElementById('how-it-started')?.scrollIntoView());
      }
    }
    reveal();
    window.addEventListener('hashchange',reveal);
    return ()=>window.removeEventListener('hashchange',reveal);
  },[]);
  return <div id="opening" className={`${layout.shell} ${s.opening}`}>
    <header>{heading}</header>
    <figure>{photo}</figure>
    <div className={s.intro} id="foundations">
      <p>{intro}</p>
      <button type="button" aria-expanded={expanded} aria-controls="how-it-started"
        onClick={()=>setExpanded(!expanded)}>
        {label}<span aria-hidden="true">{expanded?'−':'+'}</span>
      </button>
    </div>
    <section className={s.story} id="how-it-started" aria-label={label} hidden={!expanded}>
      {children}
    </section>
  </div>
}
