import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronDown, Check } from 'lucide-react';

type QuestionSelectProps = {
  value: string | string[];
  onChange: (value: any) => void;
  options: { value: string; label: string; disabled?: boolean }[];
  label: string;
  popupOwner?: string;
  searchable?: boolean;
  multiple?: boolean;
  disabled?: boolean;
  placeholder?: string;
};

export default function QuestionSelect({ value, onChange, options, label, popupOwner, searchable = false, multiple = false, disabled = false, placeholder = '全部' }: QuestionSelectProps) {
  const [query, setQuery] = useState('');
  const visibleOptions = options.filter(option => !option.value || option.label.toLowerCase().includes(query.trim().toLowerCase()));
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState({ left: 0, top: 0, width: 130, maxHeight: 210 });
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const listId = useId();
  const focusOnOpen = useRef(false);

  const close = (restoreFocus = false) => {
    setOpen(false);
    if (restoreFocus) trigger.current?.focus();
  };

  useLayoutEffect(() => {
    if (!open) return;
    const place = () => {
      if (!trigger.current) return;
      const rect = trigger.current.getBoundingClientRect();
      const viewportWidth = document.documentElement.clientWidth;
      const viewportHeight = window.innerHeight;
      if (rect.bottom <= 0 || rect.top >= viewportHeight) {
        setOpen(false);
        return;
      }
      const width = Math.min(Math.max(58, rect.width), viewportWidth - 16);
      const desiredHeight = Math.min(210, options.length * 32 + 10 + (searchable ? 44 : 0));
      const below = Math.max(0, viewportHeight - rect.bottom - 12);
      const above = Math.max(0, rect.top - 12);
      const openBelow = below >= desiredHeight || below >= above;
      const maxHeight = Math.min(210, openBelow ? below : above);
      const height = Math.min(desiredHeight, maxHeight);
      setPosition({
        left: Math.max(8, Math.min(rect.left, viewportWidth - width - 8)),
        top: openBelow ? rect.bottom + 4 : Math.max(8, rect.top - height - 4),
        width,
        maxHeight,
      });
    };
    const onScroll = (event: Event) => {
      if (event.target instanceof Node && menu.current?.contains(event.target)) return;
      place();
    };
    place();
    window.addEventListener('resize', place);
    window.addEventListener('scroll', onScroll, true);
    const observer = new ResizeObserver(place);
    if (trigger.current) observer.observe(trigger.current);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', place);
      window.removeEventListener('scroll', onScroll, true);
    };
  }, [open, options.length, searchable]);

  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!root.current?.contains(target) && !menu.current?.contains(target)) close();
    };
    document.addEventListener('pointerdown', outside);
    if (focusOnOpen.current) {
      focusOnOpen.current = false;
      const selected = menu.current?.querySelector<HTMLButtonElement>('[aria-selected="true"]');
      (selected || menu.current?.querySelector<HTMLButtonElement>('[role="option"]'))?.focus();
    }
    return () => document.removeEventListener('pointerdown', outside);
  }, [open]);

  const keyboard = (event: import('react').KeyboardEvent) => {
    if (event.key === 'Escape' && open) {
      event.stopPropagation();
      event.preventDefault();
      close(true);
    } else if (event.key === 'Tab' && open) {
      close(true);
    } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (!open) {
        focusOnOpen.current = true;
        setOpen(true);
      } else {
        const buttons = Array.from((menu.current as HTMLDivElement).querySelectorAll<HTMLButtonElement>('[role="option"]'));
        const index = buttons.indexOf(document.activeElement as HTMLButtonElement);
        buttons[(index + (event.key === 'ArrowDown' ? 1 : -1) + buttons.length) % buttons.length]?.focus();
      }
    }
  };

  return <div className="question-themed-select" ref={root} onKeyDown={keyboard}>
    <button type="button" ref={trigger} disabled={disabled} aria-label={label} aria-haspopup="listbox" aria-controls={open ? listId : undefined} aria-expanded={open} onClick={() => (setQuery(''), setOpen(!open))}>
      {Array.isArray(value) ? value.join('、') || placeholder : options.find(option => option.value === value)?.label || placeholder}<ChevronDown size={14}/>
    </button>
    {open && createPortal(
      <div className="teacher-questions">
        <div ref={menu} id={listId} role="listbox" aria-label={label} aria-multiselectable={multiple || undefined} className="question-themed-select-menu" data-question-select-owner={popupOwner} style={{ position: 'fixed', ...position, zIndex: 240 }}>
          {searchable && <input autoFocus aria-label={`搜索${label}`} placeholder={`搜索${label}`} value={query} onChange={event => setQuery(event.target.value)} style={{ width: 'calc(100% - 16px)', margin: '4px 8px 8px', padding: '6px 8px', border: '1px solid #d1d5db', borderRadius: 4 }} />}
          {visibleOptions.filter(option => option.value).length === 0 && query && <div role="status" style={{ padding: '8px 12px', color: '#737373' }}>暂无匹配选项</div>}
          {visibleOptions.map(option => <button type="button" role="option" disabled={option.disabled} aria-selected={Array.isArray(value) ? value.includes(option.value) : option.value === value} key={option.value} onClick={() => { onChange(multiple && Array.isArray(value) ? value.includes(option.value) ? value.filter(item => item !== option.value) : [...value, option.value] : option.value); if (!multiple) close(true); }}>
            {option.label}{(Array.isArray(value) ? value.includes(option.value) : option.value === value) && <Check size={14}/>}
          </button>)}
        </div>
      </div>, document.body
    )}
  </div>;
}
