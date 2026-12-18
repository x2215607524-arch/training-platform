import React, {
  createContext,
  forwardRef,
  useContext,
  useEffect,
  useImperativeHandle,
  useRef,
  useState
} from 'react'
import { Props, useValue } from './shared'
type Rule = {
  required?: boolean
  message?: string
  min?: number
  max?: number
  pattern?: RegExp
  validator?: (
    rule: Rule,
    value: any,
    callback: (error?: string | Error) => void
  ) => any
}
export class Field {
  private values: Props = {}
  private defaults: Props = {}
  private errors: Record<string, string[]> = {}
  private rules: Record<string, Rule[]> = {}
  private dependencies: Record<string, string[]> = {}
  private epochs: Record<string, number> = {}
  private listeners = new Set<() => void>()
  subscribe = (fn: () => void) => { this.listeners.add(fn); return () => { this.listeners.delete(fn) } }
  private emit() { this.listeners.forEach(fn => fn()) }
  getValue = (name: string) => this.values[name]
  getValues = (names?: string[]) => names ? Object.fromEntries(names.map(name => [name, this.values[name]])) : ({...this.values})
  getError = (name: string) => this.errors[name]
  getErrors = (names?: string[]) => names ? Object.fromEntries(names.filter(name => this.errors[name]).map(name => [name,this.errors[name]])) : ({...this.errors})
  getNames = () => Object.keys(this.rules)
  setValue = (name: string, value: any) => {
    this.values[name] = value; this.epochs[name] = (this.epochs[name] || 0) + 1; delete this.errors[name]; this.emit()
    const affected = Object.keys(this.dependencies).filter(key => this.dependencies[key].includes(name))
    if (affected.length) void this.validate(affected)
  }
  setValues = (values: Props) => { for(const [name,value] of Object.entries(values)) {this.values[name]=value;this.epochs[name]=(this.epochs[name]||0)+1;delete this.errors[name]} this.emit() }
  setError = (name: string, error: string|string[]) => { this.errors[name]=Array.isArray(error)?error:[error];this.emit() }
  setErrors = (errors: Record<string,string|string[]>) => {for(const [name,error] of Object.entries(errors))this.errors[name]=Array.isArray(error)?error:[error];this.emit()}
  clearErrors = (names?:string[]) => {if(names)names.forEach(name=>delete this.errors[name]);else this.errors={};this.emit()}
  setDefaults = (values:Props) => {this.defaults={...this.defaults,...values};this.setValues(values)}
  reset = (names?:string[]) => {for(const name of names||[...new Set([...Object.keys(this.rules),...Object.keys(this.values)])]) {this.values[name]=this.defaults[name];this.epochs[name]=(this.epochs[name]||0)+1;delete this.errors[name]}this.emit()}
  resetToDefault = this.reset
  remove = (name:string) => {delete this.values[name];delete this.rules[name];delete this.errors[name];delete this.defaults[name];delete this.dependencies[name];this.epochs[name]=(this.epochs[name]||0)+1;this.emit()}
  register = (name:string,rules:Rule[]=[],initial?:any,dependencies:string[]=[]) => {this.rules[name]=rules;this.dependencies[name]=dependencies;if(initial!==undefined&&!Object.prototype.hasOwnProperty.call(this.defaults,name)){this.defaults[name]=initial;if(this.values[name]===undefined)this.values[name]=initial}}
  init = (name:string,opts:Props={}) => {this.register(name,opts.rules,opts.initValue,opts.dependencies);const valueName=opts.valueName||'value';const trigger=opts.trigger||'onChange';return {name,[valueName]:this.getValue(name)??(valueName==='checked'?false:''),[trigger]:(...args:any[])=>{const value=opts.getValueFromEvent?opts.getValueFromEvent(...args):args[0]?.target?args[0].target[valueName]:args[0];this.setValue(name,value)},onBlur:()=>void this.validate([name])}}
  async validate(names?:string[]|((errors:any,values:Props)=>void),cb?:(errors:any,values:Props)=>void) {
    const callback=typeof names==='function'?names:cb;const selected=Array.isArray(names)?names:Object.keys(this.rules);const snapshot=this.getValues();const tokens=Object.fromEntries(selected.map(name=>[name,this.epochs[name]=(this.epochs[name]||0)+1]));const found:Record<string,string[]>={}
    for(const name of selected) {const value=snapshot[name];for(const rule of this.rules[name]||[]) {let message='';if(rule.required&&(value==null||value===''||(Array.isArray(value)&&!value.length)))message=rule.message||'此项为必填';else if(value!=null&&value!=='') {if(rule.min!==undefined&&(typeof value==='number'?value:value.length)<rule.min)message=rule.message||`最小值/长度为${rule.min}`;if(rule.max!==undefined&&(typeof value==='number'?value:value.length)>rule.max)message=rule.message||`最大值/长度为${rule.max}`;if(rule.pattern){rule.pattern.lastIndex=0;if(!rule.pattern.test(String(value)))message=rule.message||'格式不正确'}if(rule.validator&&!message){try {await new Promise<void>((resolve,reject)=>{const result=rule.validator!(rule,value,error=>error?reject(error):resolve());if(result?.then)result.then(resolve,reject);else if(result===false)reject(rule.message||'验证失败');else if(result instanceof Error||typeof result==='string')reject(result);else if(result!==undefined||rule.validator!.length<3)resolve()})}catch(e){message=String(e instanceof Error?e.message:e)}}}if(message){found[name]=[message];break}}
      if(tokens[name]===this.epochs[name]){if(found[name])this.errors[name]=found[name];else delete this.errors[name]}
    }
    this.emit();const errors=Object.keys(found).length?found:null;callback?.(errors,snapshot);return {errors,values:snapshot}
  }
  validatePromise = async(names?:string[]) => {const result=await this.validate(names);if(result.errors)throw result.errors;return result.values}
  static useField(){const ref=useRef<Field|null>(null);if(!ref.current)ref.current=new Field();const [,render]=useState(0);useEffect(()=>ref.current!.subscribe(()=>render(x=>x+1)),[]);return ref.current}
}
const FormContext = createContext<any>(null)
function FormBase({
  children,
  field: provided,
  value,
  defaultValue = {},
  onChange,
  onSubmit,
  ...props
}: Props) {
  const local = Field.useField()
  const field = provided || local
  const [, render] = useState(0)
  useEffect(() => field.subscribe(() => render((x: number) => x + 1)), [field])
  useEffect(() => {
    if(value!==undefined)field.setValues(value);else field.setDefaults(defaultValue)
  }, [field, value])
  return (
    <FormContext.Provider value={{ field, onChange }}>
      <form
        {...props}
        className={`cloud19-form ${props.className || ''}`}
        onSubmit={async (e) => {
          e.preventDefault()
          const result = await field.validate()
          onSubmit?.(result.values, result.errors)
        }}
      >
        {children}
      </form>
    </FormContext.Provider>
  )
}
function FormItem({
  name,
  label,
  rules,
  required,
  children,
  help,
  validateState,
  valuePropName = 'value',
  getValueFromEvent,
  dependencies = [],
  initialValue
}: Props) {
  const ctx = useContext(FormContext)
  const field = ctx?.field as Field | undefined
  const id = React.useId()
  if (name && field)
    field.register(name, rules ?? (required ? [{ required: true }] : []), initialValue, dependencies)
  const error = name && field?.getError(name)?.[0]
  const child =
    React.isValidElement(children) && name && field
      ? React.cloneElement(children as any, {
          id,
          [valuePropName]:
            field.getValue(name) ?? (valuePropName === 'checked' ? false : ''),
          onChange: (v: any, ...args: any[]) => {
            const next = getValueFromEvent
              ? getValueFromEvent(v, ...args)
              : v?.target
              ? valuePropName === 'checked'
                ? v.target.checked
                : v.target.value
              : v
            field.setValue(name, next)
            ctx.onChange?.(field.getValues(), { name, value: next })
            ;(children.props as any).onChange?.(v, ...args)
          },
          onBlur: (...args: any[]) => { void field.validate([name]); (children.props as any).onBlur?.(...args) },
          'aria-invalid': !!error,
          'aria-describedby': `${id}-help`
        })
      : children
  return (
    <div className="cloud19-form-item">
      <label htmlFor={id}>
        {required && <span className="cloud19-error">* </span>}
        {label}
      </label>
      <div>
        {child}
        <div
          id={`${id}-help`}
          className={
            error || validateState === 'error'
              ? 'cloud19-error'
              : 'cloud19-muted'
          }
          role={error ? 'alert' : undefined}
        >
          {error || help}
        </div>
      </div>
    </div>
  )
}
export const Form = Object.assign(FormBase, {
  Item: FormItem,
  Submit: ({ children = '提交', ...props }: Props) => (
    <button {...props} className="cloud19-button primary" type="submit">
      {children}
    </button>
  ),
  Reset: ({ children = '重置' }: Props) => {
    const ctx = useContext(FormContext)
    return (
      <button
        type="button"
        className="cloud19-button"
        onClick={() => ctx?.field.reset()}
      >
        {children}
      </button>
    )
  }
})
export { Upload } from './Upload'
