import { useState } from 'react';
import { Box, Check, ChevronDown, Globe, LockKeyhole, Minus, Plus, Server, Shield, SlidersHorizontal, UnlockKeyhole, X } from 'lucide-react';
import { competitionDrawerStyles as styles } from './competition/competitionDrawerStyles';
import type { Device, Kind } from '@/lib/topologyData';

const operations = [
  ['snapshotCreate', '快照创建'], ['snapshotRestore', '快照还原'], ['console', '打开控制台'],
  ['power', '开关机'], ['edit', '设备属性修改'], ['view', '设备属性查看'], ['delete', '设备删除'],
] as const;
type Operation = typeof operations[number][0];
type DevicePermissions = Record<Operation, boolean>;
type Permissions = {
  version: 1;
  locked: boolean;
  components: Record<string, { allowed: boolean; limit: number }>;
  devices: Record<string, DevicePermissions>;
};
type Component = { id: string; name: string; category: string };
type PaletteGroup = { title: string; items: { name: string; kind: Kind }[] };
const button = styles.secondary;
const primary = styles.primary;
const allOperations = (): DevicePermissions => Object.fromEntries(operations.map(([key]) => [key, true])) as DevicePermissions;

function load(storageKey: string): Permissions {
  const fallback: Permissions = { version: 1, locked: false, components: {}, devices: {} };
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || 'null');
    if (saved?.version === 1) return { ...fallback, ...saved };
  } catch { /* Earlier versions stored a role label rather than a permission object. */ }
  return fallback;
}
function Toggle({ checked, disabled, label, onChange }: { checked: boolean; disabled: boolean; label: string; onChange: () => void }) {
  return <button type="button" role="switch" aria-checked={checked} aria-label={label} disabled={disabled} onClick={onChange} className={`inline-flex h-5 w-9 shrink-0 items-center rounded-full p-0.5 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${checked ? 'bg-[#fa541c]' : 'bg-neutral-300'}`}><span className={`h-4 w-4 bg-white rounded-full shadow-sm transition-transform ${checked ? 'translate-x-4' : 'translate-x-0'}`} /></button>;
}

export default function TopologyPermissions({ devices, palette, storageKey, canEdit, onClose, onSaved }: {
  devices: Device[]; palette: PaletteGroup[]; storageKey: string; canEdit: boolean; onClose: () => void; onSaved: () => void;
}) {
  const [draft, setDraft] = useState<Permissions>(() => load(storageKey));
  const [tab, setTab] = useState('拓扑权限');
  const [selected, setSelected] = useState<string[]>([]);
  const [batchOperations, setBatchOperations] = useState<Operation[]>([]);
  const [batchAllowed, setBatchAllowed] = useState(true);
  const [error, setError] = useState('');
  const bridges = [...new Set(['vmbr0', 'vmbr1', 'vmbr2', 'vmbr3', 'vmbr4', ...devices.filter(device => device.kind === 'bridge').map(device => device.bridge).filter(Boolean)])];
  const components: Component[] = palette.flatMap(group => group.items.flatMap(item => item.kind === 'bridge'
    ? bridges.map(bridge => ({ id: `bridge:${bridge}`, name: `物理网桥 · ${bridge}`, category: group.title }))
    : [{ id: `${item.kind}:${item.name}`, name: item.name, category: group.title }]));
  const componentRule = (id: string) => draft.components[id] || { allowed: true, limit: 1 };
  const deviceRule = (id: string) => ({ ...allOperations(), ...draft.devices[id] });
  const changeComponent = (id: string, patch: Partial<{ allowed: boolean; limit: number }>) => setDraft(previous => ({ ...previous, components: { ...previous.components, [id]: { ...componentRule(id), ...patch } } }));
  const allSelected = devices.length > 0 && devices.every(device => selected.includes(device.id));
  const checkbox = 'h-4 w-4 accent-[#fa541c] cursor-pointer disabled:cursor-not-allowed';
  const save = () => {
    if (!canEdit) return;
    if (components.some(component => !Number.isSafeInteger(componentRule(component.id).limit) || componentRule(component.id).limit < 0)) { setError('设备数量须为大于等于 0 的整数。'); return; }
    const normalized: Permissions = { ...draft, components: Object.fromEntries(components.map(component => [component.id, componentRule(component.id)])), devices: Object.fromEntries(devices.map(device => [device.id, deviceRule(device.id)])) };
    try { localStorage.setItem(storageKey, JSON.stringify(normalized)); onSaved(); } catch { setError('权限保存失败，请检查浏览器存储空间后重试。'); }
  };
  return <div className={styles.overlay} style={{ zIndex: 100 }} onClick={onClose}>
    <section role="dialog" aria-modal="true" aria-labelledby="topology-permissions-title" className={`${styles.panel} max-w-[1100px]`} onClick={event => event.stopPropagation()}>
      <header className={styles.header}><h2 id="topology-permissions-title" className={`${styles.title} flex gap-2 items-center`}><Shield size={18} className="text-[#fa541c]" />权限管理</h2><button aria-label="关闭权限管理" className={styles.close} onClick={onClose}><X size={18} /></button></header>
      <nav role="tablist" aria-label="权限类型" className={`${styles.tabList} px-6`}>{['拓扑权限', '设备权限'].map(name => <button key={name} role="tab" aria-selected={tab === name} onClick={() => setTab(name)} className={`${styles.tab} gap-2 ${tab === name ? styles.activeTab : styles.inactiveTab}`}>{name === '拓扑权限' ? <Globe size={15} /> : <SlidersHorizontal size={15} />}{name}</button>)}</nav>
      <div role="tabpanel" className={styles.body}>
        <p className="text-neutral-500 leading-6">配置学生使用拓扑的权限，不影响教师在线出题。</p>
        {tab === '拓扑权限' ? <>
          <section className="rounded-[4px] border border-neutral-200 bg-white p-5 space-y-4"><div><h3 className="text-sm font-semibold text-neutral-800">拓扑编辑范围</h3><p className="text-xs text-neutral-400 mt-1.5">选择学生是否可以调整拓扑结构</p></div><div className="grid sm:grid-cols-2 gap-3">{[false, true].map(locked => { const active = draft.locked === locked; const Icon = locked ? LockKeyhole : UnlockKeyhole; return <button key={String(locked)} disabled={!canEdit} onClick={() => setDraft(previous => ({ ...previous, locked }))} className={`text-left rounded-[4px] border p-4 flex gap-3 cursor-pointer transition-colors disabled:cursor-not-allowed disabled:text-[#ffbb96] ${active ? 'border-[#fa541c] bg-orange-50/60' : 'border-neutral-200 hover:border-orange-200'}`}><Icon size={20} className={`shrink-0 mt-0.5 ${active ? 'text-[#fa541c]' : 'text-neutral-400'}`} /><span className="flex-1"><span className="block text-sm font-medium">{locked ? '锁定拓扑' : '允许编辑'}</span><span className="block text-xs text-neutral-500 leading-5 mt-1">{locked ? '仅可按设备权限操作已有设备' : '可在限制数量内添加组件、移动及连线'}</span></span><span className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 mt-1 ${active ? 'border-[#fa541c]' : 'border-neutral-300'}`}>{active && <span className="w-2 h-2 rounded-full bg-[#fa541c]" />}</span></button>; })}</div></section>
          {draft.locked ? <div className="rounded-[4px] border border-dashed border-neutral-300 text-center px-6 py-10 bg-white"><LockKeyhole size={25} className="mx-auto text-neutral-400 mb-3" /><p className="text-sm text-neutral-600">学生不可修改拓扑结构</p><p className="text-xs text-neutral-400 mt-2 leading-5">已配置的组件数量将保留，切换为“允许编辑”后可继续调整。</p></div> : <>
            <div className="flex justify-between items-start gap-3"><div><h3 className="text-sm font-semibold text-neutral-800">组件添加限制</h3><p className="text-xs text-neutral-400 mt-1.5 leading-5">设置学生可新增的数量，不计入教师预置设备；数量为 0 时不可新增。</p></div><label className="text-xs flex items-center gap-2 shrink-0 mt-0.5"><input type="checkbox" aria-label="允许添加全部组件" disabled={!canEdit} checked={components.every(component => componentRule(component.id).allowed)} ref={element => { if (element) element.indeterminate = components.some(component => componentRule(component.id).allowed) && !components.every(component => componentRule(component.id).allowed); }} onChange={event => { const allowed = event.target.checked; setDraft(previous => ({ ...previous, components: Object.fromEntries(components.map(component => [component.id, { ...componentRule(component.id), allowed }])) })); }} className={checkbox} />全部允许</label></div>
            {palette.map(group => { const items = components.filter(component => component.category === group.title); const Icon = group.title === '节点' ? Server : group.title === '网络' ? Globe : Box; return <section key={group.title} className="space-y-3"><h4 className="text-xs text-neutral-500 flex items-center gap-2"><Icon size={14} />{group.title}<span className="text-neutral-400">{items.length}</span><span className="h-px bg-neutral-200 flex-1" /></h4><div className="grid sm:grid-cols-2 gap-3">{items.map(component => { const rule = componentRule(component.id); const disabled = !canEdit || !rule.allowed; return <article key={component.id} className={`rounded-[4px] border p-4 bg-white ${rule.allowed ? 'border-neutral-200' : 'border-neutral-200/70'}`}><div className="flex justify-between items-center gap-3"><span className={`text-sm font-medium break-all ${rule.allowed ? 'text-neutral-700' : 'text-neutral-400'}`}>{component.name}</span><Toggle label={`允许添加${component.name}`} disabled={!canEdit} checked={rule.allowed} onChange={() => changeComponent(component.id, { allowed: !rule.allowed })} /></div><div className="flex justify-between items-center mt-4 gap-3"><span className="text-xs text-neutral-400">允许新增数量</span><div className="inline-flex items-center border border-neutral-200 rounded-[4px] overflow-hidden"><button aria-label={`减少${component.name}数量`} disabled={disabled || rule.limit <= 0} onClick={() => changeComponent(component.id, { limit: rule.limit - 1 })} className="p-2 hover:bg-orange-50 disabled:text-[#ffbb96] disabled:cursor-not-allowed cursor-pointer"><Minus size={13} /></button><input type="number" min={0} step={1} aria-label={`${component.name}允许添加数量`} disabled={disabled} value={rule.limit} onChange={event => changeComponent(component.id, { limit: event.target.value === '' ? 0 : Number(event.target.value) })} className="w-14 text-center text-xs py-1.5 border-x border-neutral-200 outline-none focus:bg-orange-50 disabled:text-[#ffbb96] [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none" /><button aria-label={`增加${component.name}数量`} disabled={disabled} onClick={() => changeComponent(component.id, { limit: rule.limit + 1 })} className="p-2 hover:bg-orange-50 disabled:text-[#ffbb96] disabled:cursor-not-allowed cursor-pointer"><Plus size={13} /></button></div></div></article>; })}</div></section>; })}
          </>}
        </> : <>
          <div className="flex items-center justify-between gap-3"><div><h3 className="text-sm font-semibold text-neutral-800">设备操作权限</h3><p className="text-xs text-neutral-400 mt-1.5">共 {devices.length} 台设备 · 选择设备后可批量设置</p></div><label className="flex items-center gap-2 text-xs"><input type="checkbox" aria-label="选择全部设备" checked={allSelected} ref={element => { if (element) element.indeterminate = selected.length > 0 && !allSelected; }} onChange={event => setSelected(event.target.checked ? devices.map(device => device.id) : [])} className={checkbox} />全选设备</label></div>
          <details className="rounded-[4px] bg-white border border-neutral-200" open={selected.length > 0 || undefined}><summary className="list-none flex justify-between items-center p-4 cursor-pointer text-sm font-medium"><span className="flex gap-2 items-center"><SlidersHorizontal size={16} className="text-[#fa541c]" />批量设置<span className="text-xs text-neutral-400 font-normal">已选 {selected.length} 台</span></span><ChevronDown size={15} className="text-neutral-400" /></summary><div className="px-4 pb-4 space-y-4 border-t border-neutral-100 pt-4"><div className="flex flex-wrap gap-2">{operations.map(([key, label]) => <label key={key} className={`flex items-center gap-2 text-xs border rounded-[4px] px-3 py-2 cursor-pointer ${batchOperations.includes(key) ? 'border-orange-200 bg-orange-50 text-[#fa541c]' : 'border-neutral-200 text-neutral-500'}`}><input type="checkbox" disabled={!canEdit} checked={batchOperations.includes(key)} onChange={event => setBatchOperations(previous => event.target.checked ? [...previous, key] : previous.filter(item => item !== key))} className={checkbox} />{label}</label>)}</div><div className="flex justify-end items-center gap-3"><select aria-label="批量权限值" disabled={!canEdit} value={String(batchAllowed)} onChange={event => setBatchAllowed(event.target.value === 'true')} className="bg-white rounded-[4px] border border-neutral-200 px-3 py-2 text-xs outline-none focus:border-[#fa541c]"><option value="true">允许所选操作</option><option value="false">禁止所选操作</option></select><button disabled={!canEdit || !selected.length || !batchOperations.length} className={primary} onClick={() => setDraft(previous => ({ ...previous, devices: { ...previous.devices, ...Object.fromEntries(selected.map(id => [id, { ...deviceRule(id), ...Object.fromEntries(batchOperations.map(key => [key, batchAllowed])) }])) } }))}>应用到所选设备</button></div></div></details>
          <div className={styles.card}>
            <div className={`${styles.tableHeader} hidden sm:grid grid-cols-[180px_minmax(0,1fr)] gap-5 px-3 py-3`}><span>设备名称</span><span>允许学生执行的操作</span></div>
            <div className="divide-y divide-neutral-100">{devices.map(device => {
              const permissions = deviceRule(device.id);
              const count = operations.filter(([key]) => permissions[key]).length;
              const isSelected = selected.includes(device.id);
              return <div key={device.id} className={`grid sm:grid-cols-[180px_minmax(0,1fr)] gap-3 sm:gap-5 px-4 py-4 transition-colors ${isSelected ? 'bg-orange-50/40' : 'hover:bg-neutral-50/60'}`}>
                <label className="flex gap-2.5 items-start min-w-0 cursor-pointer"><input type="checkbox" aria-label={`选择${device.name}`} checked={isSelected} onChange={event => setSelected(previous => event.target.checked ? [...previous, device.id] : previous.filter(id => id !== device.id))} className={`${checkbox} shrink-0 mt-1`} /><span className="min-w-0"><span title={device.name} className="block text-sm font-medium break-all leading-6 text-neutral-700">{device.name}</span>{device.kind === 'bridge' && <span className="block text-[11px] text-neutral-400 mt-0.5">所属网桥：{device.bridge}</span>}<span className="block text-[11px] text-neutral-400 mt-1">已允许 {count} / {operations.length} 项</span></span></label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 content-start">{operations.map(([key, label]) => <div key={key} className={`flex items-center justify-between gap-2 rounded-[4px] border px-2.5 py-2 ${permissions[key] ? 'border-orange-100 bg-orange-50/50' : 'border-neutral-200 bg-white'}`}><span className={`text-xs ${permissions[key] ? 'text-neutral-700' : 'text-neutral-400'}`}>{label}</span><Toggle label={`${device.name}：${label}`} disabled={!canEdit} checked={permissions[key]} onChange={() => setDraft(previous => ({ ...previous, devices: { ...previous.devices, [device.id]: { ...deviceRule(device.id), [key]: !deviceRule(device.id)[key] } } }))} /></div>)}</div>
              </div>;
            })}</div>
            {!devices.length && <div className="text-center py-12"><Server size={25} className="mx-auto text-neutral-300 mb-3" /><p className="text-sm text-neutral-400">拓扑中暂无设备，请先添加设备。</p></div>}
          </div>
        </>}
      </div>
      <footer className={styles.footer}><span role="alert" className="text-xs text-red-500 mr-auto">{error}</span><button className={button} onClick={onClose}>取消</button><button className={primary} disabled={!canEdit} onClick={save}><span className="inline-flex items-center gap-1.5"><Check size={15} />保存权限</span></button></footer>
    </section>
  </div>;
}
