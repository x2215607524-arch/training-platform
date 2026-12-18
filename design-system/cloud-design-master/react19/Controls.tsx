import React, { createContext, forwardRef, useContext } from 'react'
import { options, Props, useValue } from './shared'
export {ConfigProvider} from './Config'
const GroupContext = createContext<any>(null)
function CheckboxBase({
  checked,
  defaultChecked = false,
  onChange,
  children,
  disabled,
  indeterminate = false,
  value,
  component: Wrapper = 'label',
  ...rest
}: Props) {
  const group = useContext(GroupContext)
  const [local, setLocal] = useValue(checked, defaultChecked, onChange)
  const isChecked = group ? group.value.includes(value) : local
  return (
    <Wrapper className="cloud19-check">
      <input
        {...rest}
        type="checkbox"
        ref={(el) => {
          if (el) el.indeterminate = indeterminate
        }}
        checked={isChecked}
        disabled={disabled || group?.disabled}
        onChange={(e) =>
          group
            ? group.change(
                e.target.checked
                  ? [...group.value, value]
                  : group.value.filter((v: any) => v !== value)
              )
            : setLocal(e.target.checked, e)
        }
      />
      {children}
    </Wrapper>
  )
}
function CheckboxGroup({
  value,
  defaultValue = [],
  onChange,
  dataSource = [],
  children,
  disabled
}: Props) {
  const [current, change] = useValue(value, defaultValue, onChange)
  return (
    <GroupContext.Provider value={{ value: current, change, disabled }}>
      <div className="cloud19-group" role="group">
        {dataSource.length
          ? options(dataSource).map((x) => (
              <CheckboxBase key={x.value} value={x.value} disabled={x.disabled}>
                {x.label}
              </CheckboxBase>
            ))
          : children}
      </div>
    </GroupContext.Provider>
  )
}
export const Checkbox = Object.assign(CheckboxBase, { Group: CheckboxGroup })
export function Switch({
  checked,
  defaultChecked = false,
  onChange,
  disabled,
  checkedChildren = '开',
  unCheckedChildren = '关',
  ...props
}: Props) {
  const [value, change] = useValue(checked, defaultChecked, onChange)
  return (
    <button
      {...props}
      type="button"
      role="switch"
      aria-checked={value}
      disabled={disabled}
      className={`cloud19-switch ${value ? 'is-on' : ''}`}
      onClick={(e) => change(!value, e)}
    >
      <span aria-hidden="true" />
      {value ? checkedChildren : unCheckedChildren}
    </button>
  )
}
export const Select = Object.assign(
  function Select({
    dataSource = [],
    children,
    value,
    defaultValue,
    onChange,
    placeholder = '请选择',
    disabled,
    multiple = false,
    mode,
    ...rest
  }: Props) {
    const multi = multiple || mode === 'multiple'
    const list = options(dataSource, children)
    const [current, change] = useValue(
      value,
      defaultValue ?? (multi ? [] : ''),
      onChange
    )
    const decode = (v: string) =>
      list.find((x) => String(x.value) === v)?.value ?? v
    return (
      <select
        {...rest}
        className={`cloud19-input ${rest.className || ''}`}
        value={current}
        multiple={multi}
        disabled={disabled}
        onChange={(e) => {
          const next = multi
            ? Array.from(
                e.target.selectedOptions as HTMLCollectionOf<HTMLOptionElement>
              ).map((x) => decode(x.value))
            : decode(e.target.value)
          change(next)
        }}
      >
        {!multi && <option value="">{placeholder}</option>}
        {list.map((x) => (
          <option key={x.value} value={x.value} disabled={x.disabled}>
            {x.label}
          </option>
        ))}
      </select>
    )
  },
  { Option: ({ children }: Props) => <>{children}</> }
)
const RadioContext = createContext<any>(null)
function RadioBase({
  value,
  checked,
  defaultChecked = false,
  onChange,
  children,
  disabled,
  name,
  component: Wrapper = 'label',
  ...rest
}: Props) {
  const group = useContext(RadioContext)
  const [current, change] = useValue(checked, defaultChecked, onChange)
  return (
    <Wrapper className="cloud19-check">
      <input
        {...rest}
        type="radio"
        name={group?.name ?? name}
        checked={group ? group.value === value : current}
        disabled={disabled || group?.disabled}
        onChange={(e) =>
          group ? group.change(value, e) : change(e.target.checked, e)
        }
      />
      {children}
    </Wrapper>
  )
}
export const Radio = Object.assign(RadioBase, {
  Group: ({
    value,
    defaultValue,
    onChange,
    dataSource = [],
    children,
    disabled,
    name = 'cloud19-radio'
  }: Props) => {
    const [current, change] = useValue(value, defaultValue, onChange)
    return (
      <RadioContext.Provider value={{ value: current, change, disabled, name }}>
        <div className="cloud19-group" role="radiogroup">
          {dataSource.length
            ? options(dataSource).map((x) => (
                <RadioBase key={x.value} value={x.value} disabled={x.disabled}>
                  {x.label}
                </RadioBase>
              ))
            : children}
        </div>
      </RadioContext.Provider>
    )
  }
})
export function NumberPicker({
  value,
  defaultValue = '',
  onChange,
  min,
  max,
  step = 1,
  disabled,
  ...props
}: Props) {
  const [current, change] = useValue(value, defaultValue, onChange)
  return (
    <input
      {...props}
      type="number"
      className="cloud19-input"
      value={current}
      min={min}
      max={max}
      step={step}
      disabled={disabled}
      onChange={(e) =>
        change(e.target.value === '' ? '' : Number(e.target.value), e)
      }
    />
  )
}
export function Range({
  value,
  defaultValue = 0,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  disabled,
  ...props
}: Props) {
  const [current, change] = useValue(value, defaultValue, onChange)
  return (
    <input
      {...props}
      type="range"
      value={current}
      min={min}
      max={max}
      step={step}
      disabled={disabled}
      onChange={(e) => change(Number(e.target.value), e)}
    />
  )
}
export function Rating({
  value,
  defaultValue = 0,
  onChange,
  count = 5,
  disabled
}: Props) {
  const [current, change] = useValue(value, defaultValue, onChange)
  return (
    <div className="cloud19-group" role="radiogroup" aria-label="评分">
      {Array.from({ length: count }, (_, i) => (
        <button
          key={i}
          role="radio"
          aria-checked={current === i + 1}
          aria-label={`${i + 1}星`}
          disabled={disabled}
          onClick={() => change(i + 1)}
        >
          {i < current ? '★' : '☆'}
        </button>
      ))}
    </div>
  )
}
export const Search = forwardRef<HTMLInputElement, Props>(function Search(
  {
    value,
    defaultValue = '',
    onChange,
    onSearch,
    searchText = '搜索',
    ...props
  },
  ref
) {
  const [current, change] = useValue(value, defaultValue, onChange)
  return (
    <form
      className="cloud19-group"
      onSubmit={(e) => {
        e.preventDefault()
        onSearch?.(current)
      }}
    >
      <input
        {...props}
        ref={ref}
        className="cloud19-input"
        value={current}
        onChange={(e) => change(e.target.value, e)}
      />
      <button type="submit" className="cloud19-button">
        {searchText}
      </button>
    </form>
  )
})
export function Pagination({
  current,
  defaultCurrent = 1,
  total = 0,
  pageSize = 10,
  onChange
}: Props) {
  const max = Math.max(1, Math.ceil(total / pageSize))
  const [value, change] = useValue(current, defaultCurrent, onChange)
  const page = Math.min(max, Math.max(1, value))
  return (
    <nav className="cloud19-group" aria-label="分页">
      <button disabled={page <= 1} onClick={() => change(page - 1)}>
        上一页
      </button>
      <span>
        {page} / {max}
      </span>
      <button disabled={page >= max} onClick={() => change(page + 1)}>
        下一页
      </button>
    </nav>
  )
}
