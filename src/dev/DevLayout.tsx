import { NavLink, Outlet } from 'react-router-dom';
import { useState } from 'react';
import { FlaskConical, ArrowLeft, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
export default function DevLayout() {
  const [query, setQuery] = useState('');
  return <div className="min-h-screen bg-slate-50 text-slate-900">
    <header className="border-b bg-white px-5 py-4 flex flex-wrap items-center gap-4"><FlaskConical className="text-primary"/><strong>开发草稿箱</strong><span className="text-xs rounded-full bg-orange-50 text-primary px-3 py-1">仅开发环境</span><a href="#/" className="ml-auto text-sm flex items-center gap-2"><ArrowLeft size={16}/>返回平台</a></header>
    <div className="max-w-7xl mx-auto p-5 md:p-8"><div className="mb-7 flex flex-wrap justify-between gap-4"><nav aria-label="开发工具" className="flex flex-wrap gap-2">{[['/dev','页面草稿'],['/dev/archives','废弃归档'],['/dev/design','设计样式库'],['/dev/cloud-design','Cloud Design组件库']].map(([to,label])=><NavLink end to={to} key={to} className={({isActive})=>`px-4 py-2 rounded-lg text-sm ${isActive?'bg-primary text-white':'bg-white border text-slate-600'}`}>{label}</NavLink>)}</nav><label className="flex items-center gap-2"><Search size={18}/><Input aria-label="搜索草稿、归档或样式" placeholder="搜索草稿、归档或样式" value={query} onChange={e=>setQuery(e.target.value)}/></label></div><Outlet context={{query}}/></div>
  </div>;
}
