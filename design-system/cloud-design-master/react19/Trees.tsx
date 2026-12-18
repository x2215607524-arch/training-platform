import { Popup } from './Overlays'
import React from 'react'
import { Props, useValue } from './shared'
export function Tree({dataSource=[],expandedKeys,defaultExpandedKeys=[],selectedKeys,defaultSelectedKeys=[],checkedKeys,defaultCheckedKeys=[],onExpand,onSelect,onCheck,checkable=false,checkStrictly=false,multiple=false,disabled=false,loadData}:Props){
 const [expanded,expand]=useValue<any[]>(expandedKeys,defaultExpandedKeys,onExpand);const [selected,select]=useValue<any[]>(selectedKeys,defaultSelectedKeys,onSelect);const [checked,check]=useValue<any[]>(checkedKeys,defaultCheckedKeys,onCheck);const [loading,setLoading]=React.useState<any[]>([]);const keyOf=(node:any)=>node.key??node.value;
 const complete=(input:any[])=>{const result=new Set(input);const half=new Set<any>();const visit=(node:any,ancestor=false)=>{if(node.disabled||node.checkboxDisabled)return false;const key=keyOf(node);const selected=ancestor||result.has(key);if(selected)result.add(key);const children=(node.children||[]).filter((c:any)=>!c.disabled&&!c.checkboxDisabled);if(children.length){const states=children.map((c:any)=>visit(c,selected));if(states.every(Boolean)){result.add(key);return true}result.delete(key);if(states.some(Boolean)||children.some((c:any)=>half.has(keyOf(c))))half.add(key);return false}return result.has(key)};dataSource.forEach((n:any)=>visit(n));return {result,half}};
 const normalized=checkStrictly?{result:new Set(checked),half:new Set<any>()}:complete(checked);const toggleCheck=(node:any,isChecked:boolean)=>{const next=new Set(normalized.result);const key=keyOf(node);const update=(n:any)=>{if(n.disabled||n.checkboxDisabled)return;isChecked?next.add(keyOf(n)):next.delete(keyOf(n));if(!checkStrictly)(n.children||[]).forEach(update)};update(node);if(!checkStrictly){const clearParents=(nodes:any[],ancestors:any[]=[])=>nodes.forEach(n=>{if(keyOf(n)===key)ancestors.forEach(a=>next.delete(keyOf(a)));if(n.children)clearParents(n.children,[...ancestors,n])});clearParents(dataSource)}const result=checkStrictly?{result:next,half:new Set<any>()}:complete([...next]);check([...result.result],{node,checked:isChecked,indeterminateKeys:[...result.half]})};
 const toggleExpand=async(node:any)=>{const key=keyOf(node);if(!expanded.includes(key)&&loadData&&!node.children?.length){setLoading(prev=>[...prev,key]);try{await loadData(node)}finally{setLoading(prev=>prev.filter(x=>x!==key))}}expand(expanded.includes(key)?expanded.filter(x=>x!==key):[...expanded,key],{node})};
 const walk=(nodes:any[],depth=0):React.ReactNode=><ul role={depth?'group':'tree'} className="cloud19-tree">{nodes.map(n=>{const key=keyOf(n);const has=n.children?.length>0||!!loadData&&!n.isLeaf;const label=n.label??n.title;return <li key={key} role="treeitem" aria-expanded={has?expanded.includes(key):undefined} aria-selected={selected.includes(key)}><div className="cloud19-group">{has&&<button type="button" disabled={loading.includes(key)} aria-label={`展开${label}`} onClick={()=>void toggleExpand(n)}>{loading.includes(key)?'…':expanded.includes(key)?'−':'+'}</button>}{checkable&&<input aria-label={`勾选${label}`} type="checkbox" disabled={disabled||n.disabled||n.checkboxDisabled} checked={normalized.result.has(key)} ref={el=>{if(el)el.indeterminate=normalized.half.has(key)}} onChange={e=>toggleCheck(n,e.target.checked)}/>}<button type="button" disabled={disabled||n.disabled} onClick={()=>select(multiple?(selected.includes(key)?selected.filter(x=>x!==key):[...selected,key]):[key],{node:n})}>{label}</button></div>{has&&expanded.includes(key)&&walk(n.children||[],depth+1)}</li>})}</ul>;return walk(dataSource)
}
function flatten(nodes: any[], path: any[] = []): any[] {
  return nodes.flatMap((n) => {
    const next = [...path, n]
    return [{ ...n, path: next }, ...flatten(n.children || [], next)]
  })
}
export function TreeSelect({
  dataSource = [],
  value,
  defaultValue = '',
  onChange,
  placeholder = '请选择',
  multiple = false,
  disabled
}: Props) {
  const [current, change] = useValue(value, defaultValue, onChange)
  const list = flatten(dataSource)
  return (
    <select
      className="cloud19-input"
      aria-label="树选择器"
      disabled={disabled}
      multiple={multiple}
      value={current}
      onChange={(e) => {
        const decode = (v: string) =>
          list.find((n) => String(n.value ?? n.key) === v)?.value ?? v
        change(
          multiple
            ? Array.from(
                e.target.selectedOptions as HTMLCollectionOf<HTMLOptionElement>
              ).map((x) => decode(x.value))
            : decode(e.target.value)
        )
      }}
    >
      {!multiple && <option value="">{placeholder}</option>}
      {list.map((n) => (
        <option
          key={n.value ?? n.key}
          value={n.value ?? n.key}
          disabled={n.disabled}
        >
          {n.path.map((x: any) => x.label ?? x.title).join(' / ')}
        </option>
      ))}
    </select>
  )
}
export function Cascader({
  dataSource = [],
  value,
  defaultValue = '',
  onChange,
  disabled
}: Props) {
  const [current, change] = useValue(value, defaultValue, onChange)
  const list = flatten(dataSource)
  const selected = list.find((n) => n.value === current)
  const path = selected?.path || []
  const levels = [
    dataSource,
    ...path.filter((n: any) => n.children?.length).map((n: any) => n.children)
  ]
  return (
    <div className="cloud19-group">
      {levels.map((nodes: any[], i: number) => (
        <select
          className="cloud19-input"
          key={i}
          aria-label={`级联第${i + 1}级`}
          value={path[i]?.value ?? ''}
          disabled={disabled}
          onChange={(e) => {
            const node = nodes.find((n) => String(n.value) === e.target.value)
            change(node?.value ?? '', node)
          }}
        >
          <option value="">请选择</option>
          {nodes.map((n) => (
            <option key={n.value} value={n.value} disabled={n.disabled}>
              {n.label}
            </option>
          ))}
        </select>
      ))}
    </div>
  )
}
export function CascaderSelect({dataSource=[],value,defaultValue='',onChange,multiple=false,disabled,placeholder='请选择',changeOnSelect=false}:Props){const [current,change]=useValue<any>(value,defaultValue,onChange);const [open,setOpen]=React.useState(false);const [search,setSearch]=React.useState('');const nodes=flatten(dataSource).filter(n=>changeOnSelect||!n.children?.length);const selected=multiple?(Array.isArray(current)?current:[]):[current];const label=nodes.filter(n=>selected.includes(n.value)).map(n=>n.path.map((x:any)=>x.label).join(' / ')).join(', ');return <Popup visible={open} onVisibleChange={setOpen} trigger={<button type="button" className="cloud19-input" disabled={disabled}>{label||placeholder}</button>}><input aria-label="搜索级联选项" className="cloud19-input" value={search} onChange={e=>setSearch(e.target.value)}/><div role="listbox" aria-multiselectable={multiple}>{nodes.filter(n=>n.path.map((x:any)=>x.label).join('/').toLowerCase().includes(search.toLowerCase())).map(n=><button type="button" key={n.value} role="option" aria-selected={selected.includes(n.value)} disabled={n.path.some((x:any)=>x.disabled)} onClick={()=>{change(multiple?(selected.includes(n.value)?selected.filter((x:any)=>x!==n.value):[...selected,n.value]):n.value,n);if(!multiple)setOpen(false)}}>{n.path.map((x:any)=>x.label).join(' / ')}</button>)}</div></Popup>}

export function Transfer({
  dataSource = [],
  value,
  defaultValue = [],
  onChange,
  disabled
}: Props) {
  const [current, change] = useValue<any[]>(value, defaultValue, onChange)
  const [left, setLeft] = React.useState<string[]>([])
  const [right, setRight] = React.useState<string[]>([])
  const list = (target: boolean) => (
    <select
      multiple
      size={6}
      aria-label={target ? '已选项' : '待选项'}
      value={target ? right : left}
      disabled={disabled}
      onChange={(e) =>
        (target ? setRight : setLeft)(
          Array.from(
            e.target.selectedOptions as HTMLCollectionOf<HTMLOptionElement>
          ).map((x) => x.value)
        )
      }
    >
      {dataSource
        .filter((n: any) => current.includes(n.value) === target)
        .map((n: any) => (
          <option key={n.value} value={n.value} disabled={n.disabled}>
            {n.label}
          </option>
        ))}
    </select>
  )
  const actual = (keys: string[]) =>
    dataSource
      .filter((n: any) => keys.includes(String(n.value)))
      .map((n: any) => n.value)
  return (
    <div className="cloud19-group">
      {list(false)}
      <div>
        <button
          disabled={disabled || !left.length}
          onClick={() => {
            change([...new Set([...current, ...actual(left)])])
            setLeft([])
          }}
        >
          添加 →
        </button>
        <button
          disabled={disabled || !right.length}
          onClick={() => {
            change(current.filter((k) => !actual(right).includes(k)))
            setRight([])
          }}
        >
          ← 移除
        </button>
      </div>
      {list(true)}
    </div>
  )
}
