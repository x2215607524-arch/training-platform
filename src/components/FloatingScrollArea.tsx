import { useEffect, useId, useRef, useState, type ReactNode } from 'react';

/** A scrollbar overlay that does not reserve space in the content layout. */
export default function FloatingScrollArea({ children }: { children: ReactNode }) {
  const viewportId = useId();
  const viewport = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const drag = useRef<{ pointer: number; y: number; scroll: number } | null>(null);
  const [metrics, setMetrics] = useState({ height: 0, top: 0, travel: 0, range: 0 });
  const [dragging, setDragging] = useState(false);
  useEffect(() => {
    const view = viewport.current;
    if (!view) return;
    const update = () => {
      const track = Math.max(0, view.clientHeight - 16);
      const range = Math.max(0, view.scrollHeight - view.clientHeight);
      const height = range ? Math.min(track, Math.max(36, track * view.clientHeight / view.scrollHeight)) : 0;
      const travel = track - height;
      setMetrics({ height, travel, range, top: range ? view.scrollTop / range * travel : 0 });
    };
    const observer = new ResizeObserver(update);
    observer.observe(view);
    if (content.current) observer.observe(content.current);
    view.addEventListener('scroll', update, { passive: true });
    update();
    return () => { observer.disconnect(); view.removeEventListener('scroll', update); };
  }, []);
  return <div className="relative flex-1 min-h-0">
    <div id={viewportId} ref={viewport} className="teacher-home-scroll-viewport h-full overflow-auto" tabIndex={0} aria-label="教师首页内容">
      <div ref={content} className="p-6 min-h-full flex flex-col">{children}</div>
    </div>
    {metrics.height > 0 && <div className="absolute right-1 top-2 bottom-2 w-2 pointer-events-none">
      <div role="scrollbar" aria-controls={viewportId} aria-label="教师首页滚动条" aria-orientation="vertical" aria-valuemin={0} aria-valuemax={100} aria-valuenow={metrics.travel ? Math.round(metrics.top / metrics.travel * 100) : 0} tabIndex={0}
        style={{ height: metrics.height, transform: `translateY(${metrics.top}px)` }}
        className={`w-1.5 rounded-full pointer-events-auto touch-none cursor-pointer transition-colors bg-neutral-400/45 hover:bg-neutral-500/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-400 ${dragging ? '!bg-neutral-500/70' : ''}`}
        onKeyDown={event => { const view = viewport.current; if (!view) return; if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End'].includes(event.key)) { event.preventDefault(); if (event.key === 'Home') view.scrollTop = 0; else if (event.key === 'End') view.scrollTop = metrics.range; else view.scrollTop += (event.key.includes('Up') ? -1 : 1) * (event.key.startsWith('Page') ? view.clientHeight : 40); } }}
        onPointerDown={event => { if (event.button !== 0 || !viewport.current) return; event.preventDefault(); drag.current = { pointer: event.pointerId, y: event.clientY, scroll: viewport.current.scrollTop }; setDragging(true); event.currentTarget.setPointerCapture(event.pointerId); }}
        onPointerMove={event => { if (!drag.current || drag.current.pointer !== event.pointerId || !viewport.current || !metrics.travel) return; viewport.current.scrollTop = drag.current.scroll + (event.clientY - drag.current.y) * metrics.range / metrics.travel; }}
        onPointerUp={event => { drag.current = null; setDragging(false); if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId); }}
        onPointerCancel={() => { drag.current = null; setDragging(false); }} onLostPointerCapture={() => { drag.current = null; setDragging(false); }} />
    </div>}
  </div>;
}
