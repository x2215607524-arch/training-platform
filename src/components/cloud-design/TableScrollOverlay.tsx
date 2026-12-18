import { useEffect, useState, type RefObject } from 'react';

export default function TableScrollOverlay({ viewport }: { viewport: RefObject<HTMLDivElement | null> }) {
  const [visible, setVisible] = useState(false);
  const [bars, setBars] = useState<{ axis: 'x' | 'y'; left: number; top: number; width: number; height: number; ratio: number }[]>([]);
  useEffect(() => {
    const view = viewport.current;
    if (!view) return;
    let timer: ReturnType<typeof setTimeout>;
    const measure = () => {
      const width = view.clientWidth, height = view.clientHeight;
      const xRange = view.scrollWidth - width, yRange = view.scrollHeight - height;
      const viewRect = view.getBoundingClientRect();
      const parentRect = view.closest('.cty-table')!.getBoundingClientRect();
      const originLeft = viewRect.left - parentRect.left;
      const originTop = viewRect.top - parentRect.top;
      // Sticky cells can move independently of the thead's normal-flow box.
      const headerBottom = Math.max(viewRect.top, ...Array.from(view.querySelectorAll('thead th')).map(cell => (cell as HTMLElement).getBoundingClientRect().bottom));
      const headerHeight = Math.min(height, Math.max(0, headerBottom - viewRect.top));
      const verticalTrack = Math.max(0, height - headerHeight - 12);
      const xSize = Math.min(width - 12, Math.max(32, (width - 12) * width / view.scrollWidth));
      const ySize = Math.min(verticalTrack, Math.max(32, verticalTrack * Math.max(0, height - headerHeight) / Math.max(1, view.scrollHeight - headerHeight)));
      setBars([
        ...(xRange > 0 ? [{ axis: 'x' as const, left: originLeft + 6 + view.scrollLeft / xRange * (width - 12 - xSize), top: originTop + height - 9, width: xSize, height: 5, ratio: xRange / (width - 12 - xSize) }] : []),
        ...(yRange > 0 ? [{ axis: 'y' as const, left: originLeft + width - 9, top: originTop + headerHeight + 6 + view.scrollTop / yRange * (verticalTrack - ySize), width: 5, height: ySize, ratio: yRange / Math.max(1, verticalTrack - ySize) }] : []),
      ]);
    };
    const scroll = () => { measure(); setVisible(true); clearTimeout(timer); timer = setTimeout(() => setVisible(false), 800); };
    const observer = new ResizeObserver(measure);
    observer.observe(view);
    if (view.firstElementChild) observer.observe(view.firstElementChild);
    view.addEventListener('scroll', scroll, { passive: true });
    measure();
    return () => { clearTimeout(timer); observer.disconnect(); view.removeEventListener('scroll', scroll); };
  }, [viewport]);
  return <>{bars.map(bar => <div key={bar.axis} aria-hidden="true"
    onPointerDown={event => {
      if (bar.axis !== 'x' || event.button !== 0 || !viewport.current) return;
      event.preventDefault();
      const view = viewport.current;
      const startX = event.clientX, startScroll = view.scrollLeft;
      event.currentTarget.setPointerCapture(event.pointerId);
      const thumb = event.currentTarget;
      const move = (moveEvent: PointerEvent) => { view.scrollLeft = startScroll + (moveEvent.clientX - startX) * bar.ratio; };
      const end = () => { thumb.removeEventListener('pointermove', move); thumb.removeEventListener('pointerup', end); thumb.removeEventListener('pointercancel', end); thumb.removeEventListener('lostpointercapture', end); };
      thumb.addEventListener('pointermove', move);
      thumb.addEventListener('pointerup', end);
      thumb.addEventListener('pointercancel', end);
      thumb.addEventListener('lostpointercapture', end);
    }} style={{ position: 'absolute', left: bar.left, top: bar.top, width: bar.width, height: bar.height, borderRadius: 8, background: 'rgba(156, 163, 175, .48)', zIndex: 8, opacity: bar.axis === 'x' || visible ? 1 : 0, pointerEvents: bar.axis === 'x' ? 'auto' : 'none', touchAction: 'none', cursor: bar.axis === 'x' ? 'grab' : undefined, transition: 'opacity 180ms ease' }} />)}</>;
}
