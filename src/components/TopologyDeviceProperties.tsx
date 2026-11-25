import { useEffect, useState, type ReactNode } from 'react';
import { AlertCircle, Eye, EyeOff } from 'lucide-react';
import { portsOf, type Device, type DeviceCloudInit } from '@/lib/topologyData';

const input = 'w-full min-w-0 rounded border border-neutral-600 bg-[#344249] px-2.5 py-2 text-xs text-white outline-none focus:border-orange-400 disabled:opacity-60 disabled:cursor-not-allowed';
const emptyCloud: DeviceCloudInit = { interfaces: {}, dns: '', searchDomain: '', username: '', password: '', sshKeys: '' };
function Field({ label, children, required = false }: { label: string; children: ReactNode; required?: boolean }) {
  return <label className="block space-y-2"><span className="text-xs text-neutral-300">{required && <span className="text-orange-400 mr-1">*</span>}{label}</span>{children}</label>;
}
function ReadOnly({ label, value }: { label: string; value: string; key?: string }) {
  return <Field label={label}><input readOnly aria-readonly="true" title={`${label}（只读）`} value={value} className="w-full min-w-0 rounded border border-[#d9dfe7] bg-[#f3f5f8] px-2.5 py-2 text-xs text-[#929ba8] outline-none cursor-default selection:bg-orange-200 selection:text-neutral-700" /></Field>;
}
export default function TopologyDeviceProperties({ device, canEdit, names, onSave }: { device: Device; canEdit: boolean; names: string[]; onSave: (patch: Partial<Device>) => void }) {
  const [name, setName] = useState(device.name);
  const [autoStart, setAutoStart] = useState(!!device.autoStart);
  const [cloud, setCloud] = useState<DeviceCloudInit>(() => structuredClone(device.cloudInit || emptyCloud));
  const [visible, setVisible] = useState(false);
  const [error, setError] = useState('');
  const reset = () => { setName(device.name); setAutoStart(!!device.autoStart); setCloud(structuredClone(device.cloudInit || emptyCloud)); setError(''); setVisible(false); };
  useEffect(reset, [device.id, device.name, device.autoStart, device.cloudInit]);
  const update = (key: Exclude<keyof DeviceCloudInit, 'interfaces'>, value: string) => setCloud(previous => ({ ...previous, [key]: value }));
  const advanced = device.advanced || {};
  return <aside className="w-72 shrink-0 bg-[#222d32] text-neutral-200 flex flex-col min-h-0">
    <h2 className="font-semibold px-4 py-4 border-b border-neutral-600 shrink-0">设备属性</h2>
    <form className="flex flex-col flex-1 min-h-0" onSubmit={event => {
      event.preventDefault(); if (!canEdit) return;
      if (!/^[A-Za-z](?:[A-Za-z0-9_-]*[A-Za-z0-9])?$/.test(name.trim())) { setError('名称须以字母开头，只能包含字母、数字、下划线及连字符，不能以特殊符号结尾。'); return; }
      if (names.includes(name.trim())) { setError('设备名称已存在，请使用唯一名称。'); return; }
      onSave({ name: name.trim(), autoStart, cloudInit: cloud }); setError('');
    }}>
      <div className="overflow-y-auto flex-1 p-4 space-y-6">
        <section className="space-y-4"><h3 className="text-sm font-semibold border-b border-neutral-600 pb-3">基本信息</h3>
          <Field label="名称" required><input maxLength={128} required value={name} disabled={!canEdit} onChange={event => setName(event.target.value)} className={input} /></Field>
          <p className="text-xs leading-5 text-orange-300">修改设备名称会导致绑定的检查项失效，请谨慎操作。</p><p className="text-[11px] leading-5 text-neutral-400">以大小写字母开头，可包含数字、下划线和连字符，不支持以特殊符号结尾。</p>
          <ReadOnly label="模板名称" value={device.image || '--'} />
          <Field label="是否自动开机" required><select value={autoStart ? 'auto' : 'manual'} disabled={!canEdit} onChange={event => setAutoStart(event.target.value === 'auto')} className={input}><option value="manual">手动开机</option><option value="auto">自动开机</option></select></Field>
          <ReadOnly label="规格" value={device.specification || '1C1G'} />
          <p className="text-xs text-neutral-400">状态：{device.status} · 固定 {portsOf(device).length} 个端口</p>
        </section>
        <section className="space-y-4"><h3 className="text-sm font-semibold border-b border-neutral-600 pb-3">cloudinit 信息</h3>
          <p className="flex gap-2 text-xs leading-5 text-orange-200 bg-[#344249] rounded p-3"><AlertCircle size={15} className="shrink-0 mt-0.5" />这些配置通过 cloud-init 生效；设备不支持 cloud-init 时，以下配置不会生效。</p>
          {portsOf(device).map(port => { const config = cloud.interfaces[port] || { mode: 'none' as const }; const change = (patch: Partial<typeof config>) => setCloud(previous => ({ ...previous, interfaces: { ...previous.interfaces, [port]: { ...config, ...patch } } })); return <div key={port} className="border border-neutral-600 rounded p-3 space-y-3"><ReadOnly label="网卡名称" value={port} /><Field label="IP 配置方式"><select value={config.mode} disabled={!canEdit} onChange={event => change({ mode: event.target.value as typeof config.mode })} className={input}><option value="none">不配置</option><option value="dhcp">DHCP</option><option value="static">静态 IP</option></select></Field>{config.mode === 'static' && <><Field label="IP 地址 / 前缀长度"><input required disabled={!canEdit} value={config.address || ''} placeholder="192.168.1.10/24" onChange={event => change({ address: event.target.value })} className={input} /></Field><Field label="网关"><input disabled={!canEdit} value={config.gateway || ''} onChange={event => change({ gateway: event.target.value })} className={input} /></Field></>}</div>; })}
          <Field label="DNS 服务器"><input disabled={!canEdit} value={cloud.dns} onChange={event => update('dns', event.target.value)} placeholder="多个地址以逗号分隔" className={input} /></Field>
          <Field label="DNS 搜索域"><input disabled={!canEdit} value={cloud.searchDomain} onChange={event => update('searchDomain', event.target.value)} className={input} /></Field>
          <Field label="用户名"><input autoComplete="off" disabled={!canEdit} value={cloud.username} onChange={event => update('username', event.target.value)} className={input} /></Field>
          <Field label="用户密码"><span className="relative block"><input type={visible ? 'text' : 'password'} autoComplete="new-password" disabled={!canEdit} value={cloud.password} onChange={event => update('password', event.target.value)} className={`${input} pr-9`} /><button type="button" aria-label={visible ? '隐藏密码' : '显示密码'} className="absolute right-2 top-2 text-neutral-400 cursor-pointer" onClick={() => setVisible(!visible)}>{visible ? <EyeOff size={16} /> : <Eye size={16} />}</button></span></Field>
          <Field label="SSH 公钥列表"><textarea rows={3} disabled={!canEdit} value={cloud.sshKeys} onChange={event => update('sshKeys', event.target.value)} placeholder="每行一个 SSH 公钥" className={`${input} resize-y font-mono`} /></Field>
        </section>
        <section className="space-y-4"><h3 className="text-sm font-semibold border-b border-neutral-600 pb-3">高级信息</h3><p className="text-[11px] leading-5 text-neutral-400">以下参数由设备模板提供，仅支持查看。</p>{[
          ['CPU 核心数限制', advanced.cpuLimit ?? '0'], ['系统平台', advanced.platform ?? 'q35'], ['CPU 架构', advanced.architecture ?? 'x86_64'], ['KVM 虚拟化加速', advanced.kvm ?? '1'], ['启用 NUMA', advanced.numa ?? '1'], ['SCSI 控制器类型', advanced.scsi ?? 'virtio-scsi-single'], ['qemu 的参数', advanced.qemuArgs ?? ''], ['终端默认打开类型', advanced.terminal ?? '串口终端'], ['操作系统', advanced.os ?? 'l26'], ['BIOS', advanced.bios ?? 'ovmf'],
        ].map(([label, value]) => <ReadOnly key={label} label={label} value={value} />)}</section>
      </div>
      <footer className="p-4 border-t border-neutral-600 shrink-0">{error && <p role="alert" className="text-xs text-red-300 mb-3">{error}</p>}<div className="flex justify-end gap-2"><button type="button" onClick={reset} className="px-4 py-2 border border-neutral-500 rounded cursor-pointer">取消</button><button type="submit" disabled={!canEdit} className="px-4 py-2 bg-[#fa541c] text-white rounded cursor-pointer disabled:bg-[#ffbb96] disabled:cursor-not-allowed">保存</button></div></footer>
    </form>
  </aside>;
}
