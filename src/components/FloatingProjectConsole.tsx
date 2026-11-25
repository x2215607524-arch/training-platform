import { createPortal } from 'react-dom';
import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { Maximize2, Minus, Monitor, Copy, X } from 'lucide-react';
import ProjectVMWorkspace, { type ProjectVirtualMachine } from './ProjectVMWorkspace';

type Frame = { x: number; y: number; width: number; height: number };
const control = 'p-2 rounded hover:bg-neutral-100 cursor-pointer text-neutral-500 hover:text-[#fa541c]';

export default function FloatingProjectConsole({ title, machines, canEdit, onClose, onCloseMachine }: { title: string; machines: ProjectVirtualMachine[]; canEdit: boolean; onClose: () => void; onCloseMachine?: (id: string) => void }) {
  const overlay = useRef<HTMLDivElement>(null);
  const [portalTarget, setPortalTarget] = useState<Element>(() => document.fullscreenElement || document.body);
  useEffect(() => {
    const updateTarget = () => {
      const fullscreen = document.fullscreenElement;
      // Keep the console mounted when one of its VNC panels enters fullscreen.
      if (fullscreen && overlay.current?.contains(fullscreen)) return;
      setPortalTarget(fullscreen || document.body);
    };
    document.addEventListener('fullscreenchange', updateTarget);
    return () => document.removeEventListener('fullscreenchange', updateTarget);
  }, []);
  const bounds = () => ({ left: 0, top: 0, width: window.innerWidth, height: window.innerHeight });
  const fit = (frame: Frame, icon = false): Frame => {
    const area = bounds();
    const width = icon ? 56 : Math.min(frame.width, area.width);
    const height = icon ? 56 : Math.min(frame.height, area.height);
    return { width, height, x: Math.max(area.left, Math.min(frame.x, area.left + area.width - width)), y: Math.max(area.top, Math.min(frame.y, area.top + area.height - height)) };
  };
  const [frame, setFrame] = useState<Frame>(() => { const area = bounds(); return fit({ x: area.left + 24, y: area.top + 24, width: 960, height: 620 }); });
  const [minimized, setMinimized] = useState(false);
  const [iconPosition, setIconPosition] = useState(() => ({ x: frame.x, y: frame.y }));
  const [maximized, setMaximized] = useState(false);
  const restoreFrame = useRef(frame);
  const gesture = useRef<{ x: number; y: number; frame: Frame; icon: boolean; resize: boolean; moved: boolean } | null>(null);
  const moved = useRef(false);
  useEffect(() => {
    const adjust = () => { setFrame(previous => fit(previous)); setIconPosition(previous => fit({ ...previous, width: 56, height: 56 }, true)); };
    window.addEventListener('resize', adjust);
    return () => window.removeEventListener('resize', adjust);
  }, []);
  const start = (event: PointerEvent, icon = false, resize = false) => {
    if (event.button !== 0 || (event.target as Element).closest('button') && !icon) return;
    event.preventDefault(); event.stopPropagation();
    moved.current = false;
    gesture.current = { x: event.clientX, y: event.clientY, frame: icon ? { ...iconPosition, width: 56, height: 56 } : frame, icon, resize, moved: false };
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const move = (event: PointerEvent) => {
    const current = gesture.current; if (!current) return;
    const dx = event.clientX - current.x, dy = event.clientY - current.y;
    if (Math.hypot(dx, dy) < 3 && !current.moved) return;
    moved.current = true; current.moved = true;
    if (current.icon) setIconPosition(fit({ ...current.frame, x: current.frame.x + dx, y: current.frame.y + dy }, true));
    else { setMaximized(false); setFrame(fit(current.resize ? { ...current.frame, width: Math.max(360, current.frame.width + dx), height: Math.max(260, current.frame.height + dy) } : { ...current.frame, x: current.frame.x + dx, y: current.frame.y + dy })); }
  };
  const finish = (event: PointerEvent) => { gesture.current = null; if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId); };
  const toggleMaximize = () => {
    if (maximized) setFrame(fit({ ...restoreFrame.current, width: 960, height: 620 }));
    else { restoreFrame.current = frame; const area = bounds(); setFrame({ x: area.left, y: area.top, width: area.width, height: area.height }); }
    setMaximized(!maximized);
  };
  return createPortal(<div ref={overlay} className="fixed inset-0 z-[240] pointer-events-none" onPointerDown={event => event.stopPropagation()}>
    <section role="dialog" aria-label="节点控制台" style={{ left: frame.x, top: frame.y, width: frame.width, height: frame.height, display: minimized ? 'none' : 'flex' }} className="absolute pointer-events-auto flex-col bg-white rounded-lg border border-neutral-200 shadow-2xl overflow-hidden">
      <header className="h-11 shrink-0 flex items-center justify-between gap-2 px-3 border-b border-neutral-200 bg-neutral-50 cursor-move select-none touch-none" onPointerDown={start} onPointerMove={move} onPointerUp={finish} onPointerCancel={finish} onDoubleClick={event => { if (!(event.target as Element).closest('button')) toggleMaximize(); }}>
        <span className="flex items-center gap-2 min-w-0"><Monitor size={16} className="text-[#fa541c] shrink-0" /><span className="truncate text-xs font-medium" title={title}>{machines.length > 1 ? `${machines.length} 台虚机` : machines[0]?.name || '虚机'} · 控制台</span></span>
        <div className="flex shrink-0"><button aria-label="最小化控制台" title="最小化" className={control} onClick={() => { setIconPosition(fit({ ...frame, width: 56, height: 56 }, true)); setMinimized(true); }}><Minus size={15} /></button><button aria-label={maximized ? '恢复正常大小' : '最大化控制台'} title={maximized ? '恢复正常大小' : '最大化控制台'} className={`${control} flex items-center gap-1.5`} onClick={toggleMaximize}>{maximized ? <Copy size={15} /> : <Maximize2 size={15} />}</button><button aria-label="关闭悬浮控制台" className={control} onClick={onClose}><X size={15} /></button></div>
      </header>
      <div className="relative flex-1 min-h-0 overflow-auto"><ProjectVMWorkspace embedded title={title} machines={machines} canEdit={canEdit} onBack={onClose} onCloseMachine={onCloseMachine} /></div>
      <div aria-label="拖动调整控制台大小" title="拖动调整大小" className="absolute bottom-0 right-0 w-4 h-4 cursor-se-resize touch-none border-b-2 border-r-2 border-orange-300" onPointerDown={event => start(event, false, true)} onPointerMove={move} onPointerUp={finish} onPointerCancel={finish} />
    </section>
    {minimized && <button aria-label="恢复控制台" title={`${machines[0]?.name || title} · 点击恢复，拖动移动`} style={{ left: iconPosition.x, top: iconPosition.y }} className="absolute pointer-events-auto w-14 h-14 rounded-xl shadow-lg bg-[#fa541c] text-white flex flex-col items-center justify-center gap-1 cursor-move select-none touch-none" onPointerDown={event => start(event, true)} onPointerMove={move} onPointerUp={finish} onPointerCancel={finish} onClick={() => { if (!moved.current) { const restored = fit({ ...iconPosition, width: 960, height: 620 }); setFrame(restored); restoreFrame.current = restored; setMaximized(false); setMinimized(false); } }}><Monitor size={20} /><span className="text-[10px]">控制台</span></button>}
  </div>, portalTarget);
}
