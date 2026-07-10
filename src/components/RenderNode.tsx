import type { ReactNode } from 'react'
import { renderNode, renderNodeCount, renderNodeLabel } from '../lib/ui'

// Shared "component node" card: shows a component's name and its live render
// count. Used by the manual-memo demo (React DevTools tab) and the React
// Compiler demo.
export function RenderNode({
  name,
  count,
  children,
}: {
  name: string
  count: number
  children?: ReactNode
}) {
  return (
    <div className={renderNode}>
      <div className={renderNodeLabel}>
        <span>{name}</span>
        <span>
          rendery: <span className={renderNodeCount}>{count}</span>
        </span>
      </div>
      {children}
    </div>
  )
}
