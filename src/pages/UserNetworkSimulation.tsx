import { useState } from 'react';
import { Network, Play } from 'lucide-react';
import NetworkProjectWorkspace from '@/components/NetworkProjectWorkspace';

export default function UserNetworkSimulation() {
  const [started, setStarted] = useState(false);
  if (started) return <NetworkProjectWorkspace projectId={101} title="网络仿真实训" canEdit={false} onBack={() => setStarted(false)} workspaceLabel="网络仿真 · 在线实训" />;
  return <div className="space-y-6"><header><h1 className="text-xl font-bold text-neutral-900">网络仿真</h1><p className="text-sm text-neutral-500 mt-2">在仿真环境中学习网络拓扑，查看设备属性与运行状态。</p></header><section className="bg-white border border-neutral-200 rounded-xl overflow-hidden max-w-xl"><div className="bg-blue-50 p-8 flex items-center gap-4 text-blue-600"><Network size={40} /><span className="font-semibold text-lg">网络拓扑实训</span></div><div className="p-6"><h2 className="font-semibold">网络仿真实训</h2><p className="text-sm text-neutral-500 leading-6 mt-3">查看虚拟节点、交换机与网桥组成的网络拓扑，了解设备连接关系，进入控制台开展实训学习。</p><button onClick={() => setStarted(true)} className="mt-5 bg-[#fa541c] hover:bg-[#e84a15] text-white rounded px-4 py-2 flex items-center gap-2"><Play size={15} />进入实训</button></div></section></div>;
}
