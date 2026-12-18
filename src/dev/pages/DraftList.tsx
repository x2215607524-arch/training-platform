import { useOutletContext } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { drafts } from '../registry';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { buttonVariants } from '@/components/ui/button';
export default function DraftList(){
 const {query}=useOutletContext<{query:string}>(); const items=drafts.filter(x=>Object.values(x).join(' ').toLowerCase().includes(query.toLowerCase()));
 return <section><h1 className="text-2xl font-semibold">页面草稿</h1><p className="text-sm text-slate-500 mt-2 mb-6">独立预览实验方案，评审通过后再接入业务页面。</p><div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">{items.map(x=><Card key={x.id}><CardHeader><div className="text-xs text-primary mb-3">{x.audience} · {x.status}</div><CardTitle>{x.name}</CardTitle><CardDescription>{x.description}</CardDescription></CardHeader><CardContent><p className="text-xs text-slate-500">{x.version} · 更新于 {x.updatedAt}</p></CardContent><CardFooter className="flex-wrap gap-3"><a className={buttonVariants({size:'sm'})} href={`#/dev/preview/${x.id}`}>打开预览</a><a className="text-sm text-primary inline-flex items-center gap-1" href={`#/dev/preview/${x.id}`} target="_blank" rel="noopener noreferrer">独立标签页<ExternalLink size={14}/></a></CardFooter></Card>)}</div>{!items.length&&<p role="status" className="p-10 text-center text-slate-500">没有匹配的草稿</p>}</section>;
}
