import React,{createContext,forwardRef,useContext,useSyncExternalStore} from 'react'
import {Props} from './shared'
const Context=createContext<Props>({})
let defaults:Props={locale:{},language:'zh-cn',prefix:'next-'}
const listeners=new Set<()=>void>()
const subscribe=(listener:()=>void)=>{listeners.add(listener);return()=>listeners.delete(listener)}
const update=(value:Props)=>{defaults={...defaults,...value};listeners.forEach(fn=>fn())}
function Provider({children,...value}:Props){const global=useSyncExternalStore(subscribe,()=>defaults,()=>defaults);const parent=useContext(Context);return <Context.Provider value={{...global,...parent,...value}}>{children}</Context.Provider>}
export const ConfigProvider=Object.assign(Provider,{Consumer:Context.Consumer,useConfig:()=>{const global=useSyncExternalStore(subscribe,()=>defaults,()=>defaults);return {...global,...useContext(Context)}},setLocale:(locale:any)=>update({locale}),getLocale:()=>defaults.locale,setLanguage:(language:string)=>update({language}),getLanguage:()=>defaults.language,setConfig:(value:Props)=>update(value),getConfig:()=>({...defaults}),config:(Component:any,options:Props={})=>forwardRef<any,Props>(function Configured(props,ref){const config=ConfigProvider.useConfig();const name=options.componentName||Component.displayName||Component.name;return <Component {...config} {...props} locale={props.locale??config.locale?.[name]??config.locale} ref={ref}/>})})
