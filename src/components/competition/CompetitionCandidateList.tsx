import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { competitionDrawerStyles as styles } from './competitionDrawerStyles';
import { Button } from '@/components/ui/button';
type Candidate = { account: string; name: string; phone: string; group: string };
export default function CompetitionCandidateList({ open, title, onBack, onNotify }: { open: boolean; title: string; onBack: () => void; onNotify: (message: string) => void }) {
  const [rows, setRows] = useState<Candidate[]>([{ account: 'zhaochenyang', name: 'zhaochenyang', phone: '15600000000', group: '理想公司' }]);
  const [selected, setSelected] = useState<string[]>([]);
  const [adding, setAdding] = useState(false);
  const [draft, setDraft] = useState<Candidate>({ account: '', name: '', phone: '', group: '' });
  const [error, setError] = useState('');
  const [removing, setRemoving] = useState<string[] | null>(null);
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden'; panel.current?.focus();
    const key = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { if (adding) setAdding(false); else if (removing) setRemoving(null); else onBack(); }
      if (event.key === 'Tab') {
        const nodes = panel.current?.querySelectorAll<HTMLElement>('button:not(:disabled), input, [tabindex="0"]');
        if (!nodes?.length) return;
        const first = nodes[0], last = nodes[nodes.length - 1];
        if (event.shiftKey && (document.activeElement === first || document.activeElement === panel.current)) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', key);
    return () => { document.body.style.overflow = overflow; document.removeEventListener('keydown', key); previous?.focus(); };
  }, [open, adding, removing]);
  const exportRows = () => {
    const cell = (value: string) => '"' + (/^[=+@\-]/.test(value) ? "'" : '') + value.replace(/"/g, '""') + '"';
    const data = rows.filter(row => selected.includes(row.account));
    const csv = '\uFEFF' + [['账号', '姓名', '手机号', '用户组'], ...data.map(row => [row.account, row.name, row.phone, row.group])].map(row => row.map(cell).join(',')).join('\r\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    const a = document.createElement('a'); a.href = url; a.download = '考生名单.csv'; a.click(); URL.revokeObjectURL(url); onNotify(`已导出 ${data.length} 名考生`);
  };
  if (!open) return null;
  return createPortal(<div className={styles.overlay} onClick={onBack}>
    <div ref={panel} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby="candidate-drawer-title" className={`${styles.panel} max-w-[1100px]`} onClick={event => event.stopPropagation()}>
    <header className={styles.header}><div className="min-w-0"><h2 id="candidate-drawer-title" className={styles.title}>考生名单</h2><p className="text-xs text-neutral-500 truncate mt-1">{title}</p></div><button aria-label="关闭考生名单" className={styles.close} onClick={onBack}><X size={18} /></button></header>
    <div className={styles.body}>
    <div className="bg-white border border-neutral-200 rounded-lg overflow-hidden"><div className="px-6 py-4 border-b flex justify-between items-center gap-3"><span className="text-sm text-neutral-500">已选择 {selected.length} 人</span><div className="flex gap-3"><Button variant="outline" onClick={() => { setSelected([]); onNotify('考生名单已刷新'); }}>刷新</Button><Button variant="outline" disabled={!selected.length} onClick={exportRows}>批量导出</Button><Button variant="outline" disabled={!selected.length} onClick={() => setRemoving([...selected])}>批量移除</Button><Button className="bg-[#fa541c] hover:bg-[#e84a15] text-white" onClick={() => { setAdding(true); setError(''); }}>添加</Button></div></div>
    <div className="overflow-auto"><table className="w-full text-sm text-left min-w-[720px]"><thead className="bg-neutral-50 text-neutral-500"><tr><th className="px-5 py-4"><input aria-label="全选考生" type="checkbox" className="accent-[#fa541c]" checked={rows.length > 0 && selected.length === rows.length} ref={el => { if (el) el.indeterminate = selected.length > 0 && selected.length < rows.length; }} onChange={e => setSelected(e.target.checked ? rows.map(row => row.account) : [])} /></th>{['账号', '姓名', '手机号', '用户组', '操作'].map(label => <th className="px-5 py-4 font-medium" key={label}>{label}</th>)}</tr></thead><tbody>{rows.map(row => <tr key={row.account} className="border-t border-neutral-100 hover:bg-neutral-50/50"><td className="px-5 py-4"><input aria-label={`选择考生 ${row.account}`} className="accent-[#fa541c]" type="checkbox" checked={selected.includes(row.account)} onChange={e => setSelected(prev => e.target.checked ? [...prev, row.account] : prev.filter(id => id !== row.account))} /></td>{[row.account, row.name, row.phone, row.group].map((value, i) => <td className="px-5 py-4" key={i}>{value}</td>)}<td className="px-5 py-4"><button className="text-red-500" onClick={() => setRemoving([row.account])}>移除</button></td></tr>)}{!rows.length && <tr><td colSpan={6} className="p-16 text-center text-neutral-400">暂无考生，请点击添加</td></tr>}</tbody></table></div><footer className="border-t px-6 py-4 text-right text-sm text-neutral-500">共 {rows.length} 人</footer></div>
    {adding && <div className="fixed inset-0 z-[250] bg-black/45 flex items-center justify-center p-4"><form role="dialog" aria-modal="true" aria-labelledby="add-candidate-title" className="bg-white rounded-lg shadow-xl p-6 w-full max-w-lg space-y-4" onSubmit={e => { e.preventDefault(); const value = Object.fromEntries(Object.entries(draft).map(([k, v]) => [k, String(v).trim()])) as Candidate; if (Object.values(value).some(v => !v)) { setError('请完整填写考生信息'); return; } if (!/^1\d{10}$/.test(value.phone)) { setError('请输入正确的11位手机号'); return; } if (rows.some(row => row.account === value.account)) { setError('该账号已在考生名单中'); return; } setRows(prev => [...prev, value]); setAdding(false); setDraft({ account: '', name: '', phone: '', group: '' }); onNotify('考生添加成功'); }}><h2 id="add-candidate-title" className="font-semibold text-lg">添加考生</h2>{([['account', '账号'], ['name', '姓名'], ['phone', '手机号'], ['group', '用户组']] as const).map(([key, label]) => <label key={key} className="block text-sm">{label}<input required maxLength={key === 'phone' ? 11 : 100} value={draft[key]} onChange={e => setDraft(prev => ({ ...prev, [key]: e.target.value }))} className="block mt-2 border border-neutral-200 rounded w-full px-3 py-2 focus:outline-none focus:border-[#fa541c]" /></label>)}{error && <p role="alert" className="text-red-500 text-sm">{error}</p>}<footer className="flex justify-end gap-3"><Button type="button" variant="outline" onClick={() => setAdding(false)}>取消</Button><Button className="bg-[#fa541c] text-white" type="submit">确认添加</Button></footer></form></div>}
    {removing && <div className="fixed inset-0 z-[250] bg-black/45 flex items-center justify-center p-4"><section role="alertdialog" aria-modal="true" aria-labelledby="remove-candidate-title" className="bg-white rounded-lg p-6 w-full max-w-md"><h2 id="remove-candidate-title" className="font-semibold">确认移除考生</h2><p className="text-sm text-neutral-600 my-5">确定从本场竞赛移除所选 {removing.length} 名考生吗？此操作不会删除用户账号。</p><footer className="flex justify-end gap-3"><Button variant="outline" autoFocus onClick={() => setRemoving(null)}>取消</Button><Button className="bg-red-600 text-white hover:bg-red-700" onClick={() => { setRows(prev => prev.filter(row => !removing.includes(row.account))); setSelected(prev => prev.filter(id => !removing.includes(id))); onNotify(`已移除 ${removing.length} 名考生`); setRemoving(null); }}>确认移除</Button></footer></section></div>}
    </div><footer className={styles.footer}><Button variant="outline" className={styles.secondary} onClick={onBack}>关闭</Button></footer></div></div>, document.body);
}
