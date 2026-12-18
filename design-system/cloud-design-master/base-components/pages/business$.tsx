import React from 'react'
import { Link } from 'react-router-dom'

export const title = '业务组件'
export const sort = 100

export default function BusinessComponents() {
  return (
    <section>
      <h1>业务组件</h1>
      <p>基于基础组件组合的业务场景示例。</p>
      <Link to="/business-table">业务组件表格</Link>
    </section>
  )
}
