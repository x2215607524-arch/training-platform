import NetworkTaskList, { type NetworkTask } from './NetworkTaskList';
import NetworkCheckItems from './NetworkCheckItems';
import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { ChevronLeft, ChevronRight, SlidersHorizontal, Play, RefreshCw, Monitor, PowerOff, Camera, Trash2, AlignLeft, Unplug, Eye, ArrowLeft, Box, Cable, ChevronDown, Globe, Grip, MousePointer2, Plus, Save, Server, Shield, Type, X, ZoomIn, ZoomOut } from 'lucide-react';
import ProjectVMWorkspace from './ProjectVMWorkspace';
import FloatingProjectConsole from './FloatingProjectConsole';
import TopologyCanvas from './TopologyCanvas';
import TopologyDeviceProperties from './TopologyDeviceProperties';
import TopologyPermissions from './TopologyPermissions';
import { canDeleteNode, initialTopology, portsOf, freePorts, readTopology, withStatusExamples, type Device, type Kind, type Topology } from '@/lib/topologyData';
import { uniqueDeviceName } from '@/lib/topologyGeometry';

const contextMenuIcons: Record<string, typeof Cable> = {
  '设备属性': SlidersHorizontal,
  '初始化': Play,
  '同步状态': RefreshCw,
  '开机': Play,
  '打开控制台': Monitor,
  '强制关机': PowerOff,
  '快照列表': Camera,
  '对齐': AlignLeft,
  '删除': Trash2,
  '连线模式': Cable,
  '退出连线': Unplug,
  '刷新': RefreshCw,
  '显示/隐藏连线端口': Eye,
};

const palette: { title: string; items: { name: string; kind: Kind }[] }[] = [
  { title: '节点', items: [{ name: 'Windows 1', kind: 'vm' }, { name: 'Windows 2', kind: 'vm' }, { name: 'Ubuntu', kind: 'vm' }, { name: 'GPU 节点', kind: 'vm' }] },
  { title: '网络', items: [{ name: '简单交换机', kind: 'switch' }, { name: '物理网桥', kind: 'bridge' }] },
  { title: '其他', items: [{ name: '文本框', kind: 'text' }, { name: '矩形框', kind: 'rectangle' }, { name: '线段', kind: 'line' }, { name: '虚线', kind: 'dashed' }] },
];
const control = 'px-3 py-2 rounded border border-neutral-200 bg-white text-neutral-600 hover:text-[#fa541c] hover:border-orange-200 cursor-pointer disabled:text-[#ffbb96] disabled:cursor-not-allowed text-xs';
function DeviceIcon({ kind, size = 34 }: { kind: Kind; size?: number }) {
  const Icon = kind === 'line' || kind === 'dashed' ? Cable : kind === 'vm' ? Server : kind === 'switch' ? Box : kind === 'bridge' ? Globe : kind === 'text' ? Type : Grip;
  return <Icon size={size} strokeWidth={1.4} />;
}

export default function NetworkProjectWorkspace({ projectId, title, canEdit, onBack, workspaceLabel = "网络仿真 · 在线出题" }: { projectId: number; title: string; canEdit: boolean; onBack: () => void; workspaceLabel?: string }) {
  const storageKey = `network-project-topology-${projectId}`;
  const consoleQuery = new URLSearchParams(location.hash.split('?')[1] || '');
  const standaloneConsole = consoleQuery.has('console');
  const [leftCollapsed, setLeftCollapsed] = useState(false);
  const [rightCollapsed, setRightCollapsed] = useState(false);
  const [topology, setTopology] = useState<Topology>(() => {
    try { const saved = readTopology(JSON.parse(localStorage.getItem(consoleQuery.get('consoleSnapshot') || storageKey) || 'null')); if (saved) return saved.version === 2 ? saved : withStatusExamples(saved); } catch { /* Use the sample when no saved topology is available. */ }
    return initialTopology();
  });
  const [selected, setSelected] = useState<string[]>([]);
  const root = useRef<HTMLDivElement>(null);
  const [managementMenu, setManagementMenu] = useState<string | null>(null);
  const [permissionOpen, setPermissionOpen] = useState(false);
  const [checksOpen, setChecksOpen] = useState(false);
  const [tasksOpen, setTasksOpen] = useState(false);
  const [tasks, setTasks] = useState<NetworkTask[]>([]);
  const [terminalMode, setTerminalMode] = useState('内嵌窗口');
  const [canvasCommand, setCanvasCommand] = useState<{ id: number; name: string }>();
  useEffect(() => { const close = () => setManagementMenu(null); const escape = (event: KeyboardEvent) => { if (event.key === 'Escape') { close(); setTasksOpen(false); setPermissionOpen(false); } }; window.addEventListener('pointerdown', close); window.addEventListener('keydown', escape); return () => { window.removeEventListener('pointerdown', close); window.removeEventListener('keydown', escape); }; }, []);
  const [mode, setMode] = useState<'select' | 'connect'>('select');
  const [source, setSource] = useState<string | null>(null);
  const [showPorts, setShowPorts] = useState(false);
  const [message, setMessage] = useState('');
  const [context, setContext] = useState<{ x: number; y: number; ids: string[] } | null>(null);
  const [draftName, setDraftName] = useState('');
  const [draftBridge, setDraftBridge] = useState('');
  const [consoleIds, setConsoleIds] = useState<string[] | null>(() => { const value = new URLSearchParams(location.hash.split('?')[1] || '').get('console'); return value ? value.split(',') : null; });
  const [confirm, setConfirm] = useState<{ action: '删除' | '强制关机'; ids: string[] } | null>(null);
  const [snapshotIds, setSnapshotIds] = useState<string[] | null>(null);
  const [snapshots, setSnapshots] = useState<{ id: string; name: string; data: Topology }[]>([]);
  const [pendingBridge, setPendingBridge] = useState<{ name: string; point?: { x: number; y: number } } | null>(null);
  const [bridgeChoice, setBridgeChoice] = useState('');
  useEffect(() => {
    if (!pendingBridge) return;
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') setPendingBridge(null); };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [pendingBridge]);
  const operationTimers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const usedNames = useRef(new Set<string>());
  usedNames.current = new Set(topology.devices.map(item => item.name));
  useEffect(() => () => operationTimers.current.forEach(clearTimeout), []);
  const device = topology.devices.find(item => item.id === selected[0]);
  const choose = (ids: string[]) => {
    setSelected(ids); const item = topology.devices.find(node => node.id === ids[0]);
    if (item) { setDraftName(item.name); setDraftBridge(item.bridge || ''); }
  };
  const add = (name: string, kind: Kind, point?: { x: number; y: number }, bridge?: string) => {
    if (!canEdit) return;
    if (kind === 'bridge' && !bridge) {
      setPendingBridge({ name, point }); setBridgeChoice(''); setContext(null); return;
    }
    const generatedName = uniqueDeviceName(name, usedNames.current);
    usedNames.current.add(generatedName);
    const item: Device = { id: crypto.randomUUID(), name: generatedName, kind, x: point?.x ?? 180 + topology.devices.length % 5 * 140, y: point?.y ?? 150 + Math.floor(topology.devices.length / 5) * 120, bridge: bridge || 'vmbr0', status: kind === 'switch' || kind === 'bridge' ? '正在运行' : '未初始化', image: kind === 'vm' ? name : '' };
    setTopology(previous => ({ ...previous, devices: [...previous.devices, item] })); setSelected([item.id]); setDraftName(item.name); setDraftBridge(item.bridge || '');
  };
  const action = (name: string, ids = selected) => {
    setContext(null); if (!canEdit && !['打开控制台', '快照列表', '同步状态'].includes(name)) return;
    if (['初始化', '开机', '打开控制台'].includes(name) && ids.length) {
      const now = new Date().toLocaleString('zh-CN', { hour12: false });
      const records = topology.devices.filter(device => ids.includes(device.id) && device.kind === 'vm').map(device => ({ id: crypto.randomUUID(), name, deviceName: device.name, deviceId: device.id, status: name === '初始化' ? '演示执行中' : '已演示', startedAt: now, endedAt: name === '初始化' ? '' : now, createdAt: now }));
      setTasks(previous => [...records, ...previous].slice(0, 100));
      if (name === '初始化') operationTimers.current.push(setTimeout(() => setTasks(previous => previous.map(task => records.some(record => record.id === task.id) ? { ...task, status: '已演示', endedAt: new Date().toLocaleString('zh-CN', { hour12: false }) } : task)), 2800));
    }
    if (name === '删除' || name === '强制关机') { setConfirm({ action: name, ids }); return; }
    if (name === '快照列表') { setSnapshotIds(ids); return; }
    if (name === '打开控制台') {
      const vms = ids.filter(id => topology.devices.find(item => item.id === id)?.kind === 'vm');
      if (vms.length) { if (terminalMode === '独立窗口') { const [route, query = ''] = location.hash.split('?'); const params = new URLSearchParams(query); params.set('console', vms.join(',')); const snapshotKey = `${storageKey}-console-${crypto.randomUUID()}`; try { localStorage.setItem(snapshotKey, JSON.stringify(topology)); params.set('consoleSnapshot', snapshotKey); } catch { setMessage('无法保存控制台所需的设备信息，请检查浏览器存储空间。'); return; } const opened = window.open(`${location.pathname}${location.search}${route}?${params}`, '_blank'); if (!opened) setMessage('浏览器阻止了独立控制台窗口，请允许弹窗或选择内嵌窗口。'); } else setConsoleIds(previous => [...new Set([...(previous || []), ...vms])]); } else setMessage('请选择虚机节点打开控制台。'); return;
    }
    if (name === '同步状态') { setMessage('当前显示本地演示状态，真实设备状态需接入虚机服务。'); return; }
    if (name === '连线模式') { setMode('connect'); setSource(null); return; }
    if (name === '初始化' || name === '开机') {
      setTopology(previous => ({ ...previous, devices: previous.devices.map(item => ids.includes(item.id) && item.kind === 'vm' ? { ...item, status: name === '初始化' ? '排队初始化' : '正在运行' } : item) }));
      if (name === '初始化') {
        operationTimers.current.push(setTimeout(() => setTopology(previous => ({ ...previous, devices: previous.devices.map(item => ids.includes(item.id) && item.status === '排队初始化' ? { ...item, status: '正在初始化' } : item) })), 1200));
        operationTimers.current.push(setTimeout(() => setTopology(previous => ({ ...previous, devices: previous.devices.map(item => ids.includes(item.id) && item.status === '正在初始化' ? { ...item, status: '关机' } : item) })), 2800));
      }
      setMessage(`${name}流程已演示，未调用真实虚机服务。`);
    }
    if (name === '对齐') {
      const base = topology.devices.find(item => item.id === ids[0]);
      if (base) setTopology(previous => ({ ...previous, devices: previous.devices.map(item => ids.includes(item.id) ? { ...item, y: base.y } : item) }));
    }
  };
  const alignNodes = (ids: string[], direction: string) => {
    if (!canEdit) return;
    const nodes = topology.devices.filter(item => ids.includes(item.id));
    if (nodes.length < 2) return;
    const left = Math.min(...nodes.map(item => item.x - (item.kind === 'rectangle' ? 64 : 56)));
    const right = Math.max(...nodes.map(item => item.x + (item.kind === 'rectangle' ? 64 : 56)));
    const top = Math.min(...nodes.map(item => item.y - 46)); const bottom = Math.max(...nodes.map(item => item.y + 46));
    setTopology(previous => ({ ...previous, devices: previous.devices.map(item => !ids.includes(item.id) ? item : { ...item, x: direction === '左对齐' ? left + (item.kind === 'rectangle' ? 64 : 56) : direction === '右对齐' ? right - (item.kind === 'rectangle' ? 64 : 56) : direction === '垂直居中' ? (left + right) / 2 : item.x, y: direction === '顶部对齐' ? top + 46 : direction === '底部对齐' ? bottom - 46 : direction === '水平居中' ? (top + bottom) / 2 : item.y }) }));
  };
  const save = () => { try { localStorage.setItem(storageKey, JSON.stringify(topology)); setMessage('拓扑已保存到当前浏览器。'); } catch { setMessage('本地保存失败，请检查浏览器存储空间。'); } };
  const menu = (event: MouseEvent, ids: string[]) => { event.preventDefault(); event.stopPropagation(); choose(ids); setContext({ x: Math.min(event.clientX, window.innerWidth - 180), y: Math.max(60, Math.min(event.clientY, window.innerHeight - 370)), ids }); };
  const networkOnlyMenu = context?.ids.some(id => topology.devices.some(item => item.id === id && (item.kind === 'switch' || item.kind === 'bridge')));
  const closeConsole = () => {
    setConsoleIds(null);
    if (standaloneConsole) {
      const [route, query = ''] = location.hash.split('?');
      const params = new URLSearchParams(query);
      params.delete('console'); params.delete('consoleSnapshot');
      history.replaceState(history.state, '', `${location.pathname}${location.search}${route}?${params}`);
    }
  };
  const closeConsoleMachine = (id: string) => {
    const remaining = (consoleIds || []).filter(deviceId => deviceId !== id);
    if (!remaining.length) { closeConsole(); return; }
    setConsoleIds(remaining);
    if (standaloneConsole) {
      const [route, query = ''] = location.hash.split('?');
      const params = new URLSearchParams(query); params.set('console', remaining.join(','));
      history.replaceState(history.state, '', `${location.pathname}${location.search}${route}?${params}`);
    }
  };
  const consoleMachines = topology.devices.filter(item => consoleIds?.includes(item.id)).map(item => ({ ...item, type: '虚机', resourcePool: '网络仿真资源池' }));
  if (standaloneConsole && consoleIds) return <ProjectVMWorkspace title={title} canEdit={canEdit} onBack={closeConsole} onCloseMachine={closeConsoleMachine} machines={consoleMachines} />;

  return <div ref={root} className="fixed inset-0 z-50 flex flex-col bg-[#f5f6f8] text-[13px] text-neutral-700" onPointerDown={() => setContext(null)}>
    <header className="h-14 shrink-0 bg-white border-b border-neutral-200 flex justify-between items-center px-5 gap-4"><div className="flex gap-4 items-center min-w-0"><button onClick={onBack} className="flex gap-1 items-center hover:text-[#fa541c] cursor-pointer shrink-0"><ArrowLeft size={17} />返回</button><span className="h-4 w-px bg-neutral-200" /><h1 title={title} className="truncate font-semibold">{title}</h1><span className="shrink-0 bg-blue-50 text-blue-600 text-xs rounded px-2 py-1">{workspaceLabel}</span></div><div className="flex items-center gap-3">{canEdit && <button className="border border-neutral-200 rounded px-4 py-2 hover:text-[#fa541c] bg-white" onClick={() => setChecksOpen(true)}>检查项配置</button>}<button disabled={!canEdit} onClick={save} className="bg-[#fa541c] text-white rounded px-4 py-2 flex items-center gap-2 cursor-pointer disabled:bg-[#ffbb96]"><Save size={15} />保存拓扑</button></div></header>
    <div className="bg-white px-5 flex justify-between gap-3 border-b border-neutral-200 shrink-0"><nav className="flex gap-2 py-2">{['设备管理', '拓扑管理', '权限管理'].map(name => <div key={name} className="relative" onPointerDown={event => event.stopPropagation()}><button aria-expanded={managementMenu === name} onClick={() => setManagementMenu(managementMenu === name ? null : name)} className={`flex gap-2 items-center px-4 py-2 rounded-[4px] cursor-pointer ${managementMenu === name ? 'bg-orange-50 text-[#fa541c]' : 'hover:bg-neutral-50'}`}>{name}<ChevronDown size={14} /></button>{managementMenu === name && <div className="absolute top-full left-0 mt-2 w-60 rounded-[4px] border border-neutral-200 bg-white shadow-xl p-1.5 z-[70] text-xs">{name === '设备管理' ? <>{['全部初始化', '全部开机', '全部强制关机', '全部打开控制台', '任务列表'].map(label => <button key={label} disabled={label !== '任务列表' && (!canEdit || !topology.devices.some(item => item.kind === 'vm'))} className="block w-full text-left px-3 py-2.5 rounded-[4px] hover:bg-orange-50 hover:text-[#fa541c] disabled:text-[#ffbb96] disabled:cursor-not-allowed cursor-pointer" onClick={() => { setManagementMenu(null); if (label === '任务列表') setTasksOpen(true); else action(label.slice(2), topology.devices.filter(item => item.kind === 'vm').map(item => item.id)); }}>{label}</button>)}</> : name === '权限管理' ? <button className="w-full text-left px-3 py-2.5 rounded-[4px] hover:bg-orange-50 cursor-pointer" onClick={() => { setPermissionOpen(true); setManagementMenu(null); }}>权限管理</button> : <>
      {['刷新', '全屏', '连线模式', '退出连线'].map(label => <button key={label} disabled={label === '连线模式' && !canEdit || label === '退出连线' && mode !== 'connect'} className="block w-full text-left px-3 py-2.5 rounded-[4px] hover:bg-orange-50 hover:text-[#fa541c] disabled:text-[#ffbb96] disabled:cursor-not-allowed cursor-pointer" onClick={async () => { setManagementMenu(null); if (label === '刷新') setCanvasCommand({ id: Date.now(), name: label }); else if (label === '全屏') { try { if (document.fullscreenElement) await document.exitFullscreen(); else await root.current?.requestFullscreen(); } catch { setMessage('当前浏览器不支持全屏，请使用浏览器的全屏功能。'); } } else { setMode(label === '连线模式' ? 'connect' : 'select'); setSource(null); } }}>{label}</button>)}
      {['对齐', '全局对齐'].map(label => <details key={label} className="border-t border-neutral-100"><summary className="px-3 py-2.5 cursor-pointer">{label}</summary><div className="grid grid-cols-2 gap-1 p-1">{['左对齐', '右对齐', '顶部对齐', '底部对齐', '水平居中', '垂直居中'].map(direction => <button key={direction} disabled={!canEdit || (label === '对齐' ? selected.length < 2 : topology.devices.length < 2)} className="p-2 text-left hover:bg-orange-50 rounded-[4px] disabled:text-[#ffbb96] cursor-pointer" onClick={() => { const ids = label === '对齐' ? selected : topology.devices.map(item => item.id); alignNodes(ids, direction); setManagementMenu(null); }}>{direction}</button>)}</div></details>)}
      <div className="flex items-center justify-between px-3 py-2 border-t border-neutral-100"><span>缩放</span><div className="flex gap-2">{['缩小', '放大'].map(label => <button key={label} className={control} onClick={() => setCanvasCommand({ id: Date.now(), name: label })}>{label}</button>)}</div></div>
      <label className="block px-3 py-2 border-t border-neutral-100">终端默认打开方式<select aria-label="终端默认打开方式" value={terminalMode} onChange={event => { setTerminalMode(event.target.value); setManagementMenu(null); }} className="w-full mt-2 border border-neutral-200 rounded-[4px] p-2 bg-white"><option>内嵌窗口</option><option>独立窗口</option></select></label>
    </>}</div>}</div>)}</nav><span className="self-center text-xs text-neutral-400">虚机操作为演示 · 拓扑支持本地保存</span></div>
    {message && <div role="status" className="bg-orange-50 px-5 py-2 text-orange-700 flex justify-between">{message}<button aria-label="关闭提示" onClick={() => setMessage('')} className="cursor-pointer"><X size={15} /></button></div>}
    {<div className="flex flex-1 min-h-0">
      <div className={`relative shrink-0 flex flex-col min-h-0 bg-[#222d32] ${leftCollapsed ? 'w-0' : ''}`}>
        <button type="button" aria-label={leftCollapsed ? '展开设备面板' : '收起设备面板'} aria-expanded={!leftCollapsed} aria-controls="network-device-palette" title={leftCollapsed ? '展开设备面板' : '收起设备面板'} onClick={() => setLeftCollapsed(value => !value)} className="absolute top-1/2 -translate-y-1/2 -right-6 z-20 w-6 h-12 flex items-center justify-center rounded-r bg-[#344249] text-neutral-200 hover:bg-[#455a64] hover:text-white cursor-pointer shadow-md">{leftCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}</button>
        <div id="network-device-palette" data-network-dark-panel hidden={leftCollapsed} style={{ display: leftCollapsed ? 'none' : 'flex' }} className="flex-1 min-h-0">      <aside className="w-52 shrink-0 bg-[#222d32] overflow-y-auto p-3 space-y-3">{palette.map(group => <details key={group.title} open><summary className="text-white flex justify-between items-center cursor-pointer py-3"><span>{group.title}</span><ChevronDown size={15} /></summary><div className="grid grid-cols-2 gap-2 p-2 bg-white rounded">{group.items.map(item => <button disabled={!canEdit} key={item.name} draggable={canEdit} onDragStart={event => event.dataTransfer.setData('application/topology-node', JSON.stringify(item))} onClick={() => add(item.name, item.kind)} className="text-[11px] py-3 text-neutral-600 flex flex-col gap-2 items-center hover:bg-blue-50 cursor-grab"><span className="text-blue-500"><DeviceIcon kind={item.kind} /></span>{item.name}</button>)}</div></details>)}<p className="text-neutral-400 text-xs leading-5">拖拽设备至画布；Ctrl + 滚轮缩放；空格 + 左键平移；框选后可批量拖动；靠近设备自动吸附。</p></aside></div>

      </div>
      <TopologyCanvas topology={topology} setTopology={setTopology} selected={selected} choose={choose} canEdit={canEdit} mode={mode} setMode={setMode} source={source} setSource={setSource} showPorts={showPorts} setShowPorts={setShowPorts} add={add} menu={menu} command={canvasCommand} />
      <div className={`relative shrink-0 flex flex-col min-h-0 bg-[#222d32] ${rightCollapsed ? 'w-0' : ''}`}>
        <button type="button" aria-label={rightCollapsed ? '展开设备属性面板' : '收起设备属性面板'} aria-expanded={!rightCollapsed} aria-controls="network-device-properties" title={rightCollapsed ? '展开设备属性面板' : '收起设备属性面板'} onClick={() => setRightCollapsed(value => !value)} className="absolute top-1/2 -translate-y-1/2 -left-6 z-20 w-6 h-12 flex items-center justify-center rounded-l bg-[#344249] text-neutral-200 hover:bg-[#455a64] hover:text-white cursor-pointer shadow-md">{rightCollapsed ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}</button>
        <div id="network-device-properties" data-network-dark-panel hidden={rightCollapsed} style={{ display: rightCollapsed ? 'none' : 'flex' }} className="w-72 flex-1 min-h-0">      {device?.kind === 'vm' ? <TopologyDeviceProperties device={device} canEdit={canEdit} names={topology.devices.filter(item => item.id !== device.id).map(item => item.name)} onSave={patch => { if (!canEdit) return; setTopology(previous => ({ ...previous, devices: previous.devices.map(item => item.id === device.id ? { ...item, ...patch } : item) })); setMessage('设备属性已更新，请保存拓扑。'); }} /> : <aside className="w-72 shrink-0 min-h-0 bg-[#222d32] text-neutral-200 p-4 flex flex-col overflow-y-auto"><h2 className="font-semibold pb-4 border-b border-neutral-600">设备属性</h2>{device ? <div className="mt-5 space-y-5"><div><label htmlFor="topology-device-name" className="block mb-2 text-xs">名称 <span className="text-orange-400">*</span></label><input id="topology-device-name" value={draftName} maxLength={128} disabled={!canEdit} onChange={event => setDraftName(event.target.value)} className="w-full bg-[#344249] border border-neutral-600 rounded px-2 py-2 text-white" /></div>{device.kind === 'bridge' && <div><label htmlFor="topology-device-bridge" className="block mb-2 text-xs">所属网桥 <span className="text-orange-400">*</span></label><select id="topology-device-bridge" value={draftBridge} disabled={!canEdit} onChange={event => setDraftBridge(event.target.value)} className="w-full bg-[#344249] border border-neutral-600 rounded px-2 py-2 text-white"><option value="" disabled>请选择所属网桥</option>{Array.from(new Set(['vmbr0', 'vmbr1', 'vmbr2', 'vmbr3', 'vmbr4', ...(device.bridge ? [device.bridge] : [])])).map(bridge => <option key={bridge} value={bridge}>{bridge}</option>)}</select></div>}{device.kind === 'vm' && <div><span className="block mb-2 text-xs">端口数量（模板固定）</span><div className="w-full bg-[#344249] border border-neutral-600 rounded p-2">{portsOf(device).length} 个端口</div><p className="mt-2 text-xs text-neutral-400">已用 {portsOf(device).length - freePorts(topology, device.id).length} / {portsOf(device).length} · 每个端口支持一条连线</p></div>}<p className="text-xs text-neutral-400">{device.kind === 'vm' ? `环境类型：虚机 · ${device.status}` : device.kind === 'switch' || device.kind === 'bridge' ? `拓扑辅助节点 · ${device.status}` : '拓扑辅助节点'}</p>{!canDeleteNode(device) && <p className="text-xs text-[#ffbb96]">当前状态不可删除</p>}<div className="flex gap-2"><button className="px-4 py-2 border border-neutral-500 rounded cursor-pointer" onClick={() => choose(selected)}>取消</button><button disabled={!canEdit} className="px-4 py-2 bg-[#fa541c] text-white rounded cursor-pointer disabled:bg-[#ffbb96]" onClick={() => { if (device.kind === 'bridge' && !draftBridge) { setMessage('请选择所属网桥。'); return; } if (!draftName.trim()) { setMessage('设备名称不能为空。'); return; } if (topology.devices.some(item => item.id !== device.id && item.name === draftName.trim())) { setMessage('设备名称已存在，请使用拓扑内唯一的名称。'); return; } setTopology(previous => ({ ...previous, devices: previous.devices.map(item => item.id === device.id ? { ...item, name: draftName.trim(), ...(device.kind === 'bridge' ? { bridge: draftBridge } : {}) } : item) })); setMessage('设备属性已更新，请保存拓扑。'); }}>保存</button></div></div> : <p className="text-neutral-400 text-xs mt-5">选择节点查看和编辑设备属性</p>}<div className="mt-auto text-xs text-neutral-400 leading-6 pt-6">节点 {topology.devices.length} · 连线 {topology.links.length}<br />右击或双击连线可删除连线</div></aside>}</div>
      </div>
    </div>}
    {consoleIds && !standaloneConsole && <FloatingProjectConsole title={`${title} · 节点控制台`} canEdit={canEdit} onClose={closeConsole} onCloseMachine={closeConsoleMachine} machines={consoleMachines} />}
    {checksOpen && <NetworkCheckItems projectId={projectId} devices={topology.devices.filter(device => device.kind === 'vm' || device.kind === 'switch' || device.kind === 'bridge')} onClose={() => setChecksOpen(false)} />}
    {pendingBridge && <div className="fixed inset-0 z-[90] bg-black/45 flex items-center justify-center p-4" onClick={() => setPendingBridge(null)}>
      <section role="dialog" aria-modal="true" aria-labelledby="add-physical-bridge-title" className="bg-white rounded-lg shadow-xl w-full max-w-[440px]" onClick={event => event.stopPropagation()}>
        <header className="px-6 py-4 border-b border-neutral-100 flex justify-between items-center"><h2 id="add-physical-bridge-title" className="font-semibold text-base">添加物理网桥</h2><button aria-label="关闭" className="text-neutral-400 cursor-pointer" onClick={() => setPendingBridge(null)}><X size={18} /></button></header>
        <form onSubmit={event => { event.preventDefault(); if (!['vmbr0', 'vmbr1', 'vmbr2', 'vmbr3', 'vmbr4'].includes(bridgeChoice)) return; add(pendingBridge.name, 'bridge', pendingBridge.point, bridgeChoice); setPendingBridge(null); }}>
          <div className="p-6"><label htmlFor="new-physical-bridge" className="block mb-2">所属网桥 <span className="text-[#fa541c]">*</span></label><select autoFocus id="new-physical-bridge" required value={bridgeChoice} onChange={event => setBridgeChoice(event.target.value)} className="w-full border border-neutral-200 rounded px-3 py-2 bg-white focus:outline-none focus:border-[#fa541c]"><option value="" disabled>请选择所属网桥</option>{['vmbr0', 'vmbr1', 'vmbr2', 'vmbr3', 'vmbr4'].map(name => <option key={name} value={name}>{name}</option>)}</select><p className="text-xs text-neutral-400 mt-3">选择并确认后，物理网桥才会加入画布。</p></div>
          <footer className="border-t border-neutral-100 px-6 py-4 flex justify-end gap-3"><button type="button" className={control} onClick={() => setPendingBridge(null)}>取消</button><button type="submit" disabled={!bridgeChoice || !canEdit} className="bg-[#fa541c] hover:bg-[#e84a15] text-white rounded px-4 py-2 cursor-pointer disabled:bg-[#ffbb96] disabled:cursor-not-allowed">确认添加</button></footer>
        </form>
      </section>
    </div>}
    {permissionOpen && <TopologyPermissions devices={topology.devices} palette={palette} storageKey={`${storageKey}-permissions`} canEdit={canEdit} onClose={() => setPermissionOpen(false)} onSaved={() => { setPermissionOpen(false); setMessage('学生拓扑权限已保存，教师在线出题操作不受限制。'); }} />}
    {tasksOpen && <NetworkTaskList tasks={tasks} onClose={() => setTasksOpen(false)} />}
    {context && <div onPointerDown={event => event.stopPropagation()} style={{ left: context.x, top: context.y }} className="fixed z-[80] bg-white shadow-xl border border-neutral-200 rounded py-1 min-w-40 text-xs">{(context.ids.length ? networkOnlyMenu ? ['设备属性', '删除', '连线模式'] : ['设备属性', '初始化', '同步状态', '开机', '打开控制台', '强制关机', '快照列表', ...(context.ids.length > 1 ? ['对齐'] : []), '删除', '连线模式'] : ['连线模式', '退出连线', '刷新', '显示/隐藏连线端口']).map(name => <button key={name} disabled={name === '删除' && !canEdit} title={name === '删除' && context.ids.length === 1 && topology.devices.some(item => context.ids.includes(item.id) && !canDeleteNode(item)) ? '当前状态不可删除' : undefined} onClick={() => { if (name === '设备属性') { choose(context.ids); setContext(null); } else if (name === '退出连线') { setMode('select'); setSource(null); setContext(null); } else if (name === '刷新') { setMessage('画布已刷新。'); setContext(null); } else if (name === '显示/隐藏连线端口') { setShowPorts(!showPorts); setContext(null); } else action(name, context.ids); }} className={`flex items-center gap-2.5 text-left w-full px-4 py-2 hover:bg-orange-50 cursor-pointer disabled:text-neutral-300 disabled:cursor-not-allowed ${name === '删除' ? 'text-red-500 hover:text-red-600' : 'text-neutral-600 hover:text-[#fa541c]'}`}>{(() => { const Icon = contextMenuIcons[name] || Cable; return <Icon size={16} strokeWidth={1.8} className="shrink-0" aria-hidden="true" />; })()}{context.ids.length > 1 && !['设备属性', '连线模式', '对齐'].includes(name) ? '批量' : ''}{name}</button>)}</div>}
    {confirm && <div className="fixed inset-0 z-[90] bg-black/45 flex items-center justify-center p-4"><section role="alertdialog" aria-modal="true" aria-labelledby="confirm-node-operation" className="bg-white rounded-lg p-6 w-full max-w-xl max-h-[85vh] flex flex-col"><h2 id="confirm-node-operation" className="font-semibold text-base">{confirm.ids.length > 1 ? '批量' : ''}{confirm.action}确认</h2>
      {confirm.action === '删除' ? <><p className="my-4 leading-6">删除将强制关机设备并且清退资源，请确认是否删除？</p><p className="mb-3 text-xs text-neutral-500">未初始化、关机、启动异常、正在运行的节点可删除，其他状态不可删除。</p><div className="overflow-auto border border-neutral-200 rounded"><table className="w-full text-left text-xs"><thead className="bg-neutral-50 sticky top-0"><tr><th className="p-3 font-medium">节点名称</th><th className="p-3 font-medium">当前状态</th><th className="p-3 font-medium">备注</th></tr></thead><tbody>{topology.devices.filter(item => confirm.ids.includes(item.id)).map(item => <tr key={item.id} className="border-t border-neutral-100"><td className="p-3 max-w-56 break-all">{item.name}</td><td className="p-3 whitespace-nowrap">{item.status}</td><td className={`p-3 whitespace-nowrap ${canDeleteNode(item) ? 'text-emerald-600' : 'text-[#ffbb96]'}`}>{canDeleteNode(item) ? '可删除' : '不可删除'}</td></tr>)}</tbody></table></div><p className="mt-3 text-xs text-neutral-500">将删除 {topology.devices.filter(item => confirm.ids.includes(item.id) && canDeleteNode(item)).length} 个节点，不可删除的节点将保留；相关连线一并移除。</p><p className="my-3 text-xs text-neutral-400">当前为本地演示，不会操作真实资源。</p></> : <p className="my-5 leading-6">确认对所选 {confirm.ids.length} 个节点执行强制关机吗？虚机未保存的工作可能丢失（当前为演示操作）。</p>}
      <div className="flex gap-3 justify-end mt-3"><button className={control} onClick={() => setConfirm(null)}>取消</button><button disabled={!canEdit || confirm.action === '删除' && !topology.devices.some(item => confirm.ids.includes(item.id) && canDeleteNode(item))} className="bg-[#fa541c] text-white rounded px-4 py-2 cursor-pointer disabled:bg-[#ffbb96] disabled:cursor-not-allowed" onClick={() => { if (!canEdit) return; if (confirm.action === '强制关机') { const now = new Date().toLocaleString('zh-CN', { hour12: false }); setTasks(previous => [...topology.devices.filter(device => confirm.ids.includes(device.id) && device.kind === 'vm').map(device => ({ id: crypto.randomUUID(), name: '强制关机', deviceName: device.name, deviceId: device.id, status: '已演示', startedAt: now, endedAt: now, createdAt: now })), ...previous].slice(0, 100)); } setTopology(previous => { if (confirm.action === '删除') { const ids = new Set(previous.devices.filter(item => confirm.ids.includes(item.id) && canDeleteNode(item)).map(item => item.id)); return { ...previous, devices: previous.devices.filter(item => !ids.has(item.id)), links: previous.links.filter(item => !ids.has(item.from) && !ids.has(item.to)) }; } return { ...previous, devices: previous.devices.map(item => confirm.ids.includes(item.id) && item.kind === 'vm' ? { ...item, status: '关机' } : item) }; }); setSelected([]); setConfirm(null); }}>{confirm.action === '删除' ? '确认删除可删除节点' : '确认'}</button></div></section></div>}

    {snapshotIds && <div className="fixed inset-0 z-[90] bg-black/45 flex items-center justify-center p-4"><section role="dialog" aria-modal="true" className="bg-white rounded-lg p-6 w-full max-w-lg"><h2 className="font-semibold text-base mb-4">快照列表 · 本地演示</h2><p className="text-xs text-neutral-400 mb-4">此处保存拓扑配置快照，不包含虚机磁盘数据。</p><button className={control} disabled={!canEdit} onClick={() => setSnapshots(previous => [...previous, { id: crypto.randomUUID(), name: `快照 ${previous.length + 1} · ${new Date().toLocaleTimeString()}`, data: structuredClone(topology) }])}><Plus size={13} className="inline mr-1" />创建快照</button><div className="my-4 max-h-64 overflow-auto">{snapshots.length ? snapshots.map(item => <div key={item.id} className="py-3 border-b border-neutral-100 flex justify-between gap-3"><span>{item.name}</span><button className="text-[#fa541c] cursor-pointer" disabled={!canEdit} onClick={() => { if (!canEdit) return; setTopology(structuredClone(item.data)); setSnapshotIds(null); setMessage('已恢复本地拓扑快照。'); }}>恢复拓扑</button></div>) : <p className="text-neutral-400 py-5 text-center">暂无快照</p>}</div><footer className="flex justify-end"><button className={control} onClick={() => setSnapshotIds(null)}>关闭</button></footer></section></div>}
  </div>;
}
