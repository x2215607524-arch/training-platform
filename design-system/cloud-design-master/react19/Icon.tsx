import React,{useEffect} from 'react'
import {Props} from './shared'
import {iconNames} from './icon-names'
import './icons.css'
const sizes:Record<string,number>={xxs:8,xs:12,small:16,medium:20,large:24,xl:32,xxl:48,xxxl:64}
function IconBase({type,size='medium',className='',style,...props}:Props){return <i {...props} className={`cloud19-icon cloud19-icon-${type} ${className}`} role={props['aria-hidden']?undefined:'img'} aria-label={props['aria-label']||type} style={{fontSize:typeof size==='number'?size:sizes[size]??'inherit',...style}}/>}
const scripts=new Map<string,Promise<void>>()
export const Icon=Object.assign(IconBase,{names:iconNames,createFromIconfontCN:({scriptUrl,extraCommonProps={}}:Props={})=>function CustomIcon({type,size=20,...props}:Props){useEffect(()=>{if(!scriptUrl||scripts.has(scriptUrl))return;const loaded=new Promise<void>((resolve,reject)=>{const script=document.createElement('script');script.src=scriptUrl;script.async=true;script.dataset.cloud19Icon=scriptUrl;script.onload=()=>resolve();script.onerror=()=>{scripts.delete(scriptUrl);script.remove();reject(new Error('自定义图标加载失败'))};document.body.appendChild(script)});scripts.set(scriptUrl,loaded);void loaded.catch(()=>{})},[]);return <svg {...extraCommonProps} {...props} role="img" aria-label={props['aria-label']||type} width={typeof size==='number'?size:sizes[size]??20} height={typeof size==='number'?size:sizes[size]??20} fill="currentColor"><use href={`#${type}`}/></svg>}})
