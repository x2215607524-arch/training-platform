import ThemedSelect from './QuestionSelect';
import React from 'react';
import { Popup } from '../../../design-system/cloud-design-master/react19/Overlays';
import { Button, Input } from '../../../design-system/cloud-design-master/react19';
import { Select, NumberPicker, Radio, Checkbox } from '../../../design-system/cloud-design-master/react19/Controls';

/** Preserve DOM-style business callbacks while using Cloud Design controls. */
export function QuestionInput({ onChange, type, ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  if (type === 'radio' || type === 'checkbox') {
    const Control = type === 'radio' ? Radio : Checkbox;
    return <Control {...props} component="span" onChange={(_checked: boolean, event: React.ChangeEvent<HTMLInputElement>) => onChange?.(event)} />;
  }
  if (type === 'number') return <NumberPicker {...props} onChange={(_value: unknown, event: React.ChangeEvent<HTMLInputElement>) => onChange?.(event)} />;
  return <Input {...props} type={type} onChange={(_value: unknown, event: React.ChangeEvent<HTMLInputElement>) => onChange?.(event)} />;
}
export function QuestionTextArea({ onChange, ...props }: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <Input.TextArea {...props} onChange={(_value: unknown, event: React.ChangeEvent<HTMLTextAreaElement>) => onChange?.(event)} />;
}
export function QuestionSelect({ onChange, children, value, disabled, className, ...props }: React.SelectHTMLAttributes<HTMLSelectElement>) {
  const options = React.Children.toArray(children).filter(React.isValidElement).map((child: any) => ({value: String(child.props.value ?? ''), label: child.props.children, disabled: child.props.disabled}));
  return <div className={className}><ThemedSelect value={String(value ?? '')} disabled={disabled} label={String(props['aria-label'] || '请选择')} options={options} onChange={next => onChange?.({target:{value:next},currentTarget:{value:next}} as React.ChangeEvent<HTMLSelectElement>)} /></div>;
}
export function QuestionButton({ variant, type, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: string }) {
  return <Button {...props} htmlType={type || 'button'} type={variant === 'outline' ? 'normal' : props.className?.includes('bg-[#fa541c]') ? 'primary' : 'normal'} />;
}
export function QuestionConfigSelect({ options, onChange, ...props }: { options: (string | { label: string; value: string; disabled?: boolean })[]; onChange: (value: string) => void; value: string; disabled?: boolean; className?: string; placeholder?: string }) {
  return <ThemedSelect {...props} label={props.placeholder || '请选择'} options={options.map(option => typeof option === 'string' ? { label: option, value: option } : option)} onChange={onChange} />;
}

/** Dropdown selection keeps single/multiple selection and removable tag chips. */
export function QuestionDropdown({ value, onChange, options, placeholder, multiple = false, clearable = true, searchable = false }: { value: string | string[]; onChange: (value: any) => void; options: string[]; placeholder: string; multiple?: boolean; clearable?: boolean; searchable?: boolean }) {
  return <ThemedSelect value={value} onChange={onChange} options={[...(!multiple && clearable ? [{value:'',label:placeholder}] : []), ...options.map(value => ({value,label:value}))]} placeholder={placeholder} label={placeholder} multiple={multiple} searchable={searchable} />;
}
