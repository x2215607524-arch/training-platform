import React, { useId, useState } from 'react'
export type Props = Record<string, any>
export function useValue<T>(
  value: T | undefined,
  initial: T,
  onChange?: (v: T, ...args: any[]) => void
): [T, (v: T, ...args: any[]) => void] {
  const [local, setLocal] = useState(initial)
  return [
    value === undefined ? local : value,
    (next, ...args) => {
      if (value === undefined) setLocal(next)
      onChange?.(next, ...args)
    }
  ]
}
export function useStableId(prefix: string) {
  return `${prefix}-${useId().replace(/:/g, '')}`
}
export function options(data: any[] = [], children?: React.ReactNode): any[] {
  return data.length
    ? data.map((x) => (typeof x === 'object' ? x : { value: x, label: x }))
    : React.Children.toArray(children)
        .filter(React.isValidElement)
        .map((x: any) => ({
          value: x.props.value,
          label: x.props.children,
          disabled: x.props.disabled
        }))
}
export function dateText(value: any, type = 'date'): string {
  if (value == null || value === '') return ''
  if (typeof value === 'string')
    return type === 'month'
      ? value.slice(0, 7)
      : type === 'time'
      ? value.slice(0, 5)
      : value.slice(0, 10)
  if (typeof value.format === 'function')
    return value.format(
      type === 'month' ? 'YYYY-MM' : type === 'time' ? 'HH:mm' : 'YYYY-MM-DD'
    )
  if (value instanceof Date && !isNaN(+value))
    return type === 'time'
      ? `${String(value.getHours()).padStart(2, '0')}:${String(
          value.getMinutes()
        ).padStart(2, '0')}`
      : `${value.getFullYear()}-${String(value.getMonth() + 1).padStart(
          2,
          '0'
        )}${
          type === 'month' ? '' : `-${String(value.getDate()).padStart(2, '0')}`
        }`
  return ''
}
