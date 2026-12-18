'use client';
import {useEffect} from 'react';
import type {Locale} from '../i18n';
const destinations:Record<string,string>={'selected-writing':'field-notes','field-storytelling':'field-notes','commissioned-context':'commissions','book-to-objects':'objects','xiaoyangfang':'xiaoyangfang','design-decisions':'xiaoyangfang','after-launch':'xiaoyangfang','questions':'xiaoyangfang','status':'xiaoyangfang'};
export function NatureAnchorBridge({locale,section}:{locale:Locale;section:string}){
 useEffect(()=>{const frame=requestAnimationFrame(()=>{if(window.location.hash==='#project-content')document.getElementById('project-content')?.scrollIntoView({block:'start'});});const route=()=>{const hash=window.location.hash.slice(1);const target=destinations[hash];if(target&&target!==section)window.location.replace((locale==='zh'?'/zh':'')+'/nature'+(target==='xiaoyangfang'?'':'/'+target)+'#'+(hash==='questions'||hash==='status'?'after-launch':hash));};route();window.addEventListener('hashchange',route);return()=>{cancelAnimationFrame(frame);window.removeEventListener('hashchange',route)}},[locale,section]);return null;
}
