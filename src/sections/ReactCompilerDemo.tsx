import { useState } from 'react'
import { RenderNode } from '../components/RenderNode'
import { useRenderCount } from '../hooks/useRenderCount'
import {
  badge,
  badgeGood,
  btn,
  btnPrimary,
  callout,
  panel,
  panelHead,
  panelTitle,
  sectionEyebrow,
  sectionHead,
  sectionLede,
  sectionTitle,
  treeIndent,
} from '../lib/ui'

interface RowProps {
  label: string
  onSelect: (label: string) => void
}

// No React.memo wrapper and (upstream) no useCallback — yet React Compiler
// auto-memoizes it because its parent (CompilerDemo) carries "use memo".
function CompilerRow({ label, onSelect }: RowProps) {
  const count = useRenderCount(`CompilerRow "${label}"`)
  return (
    <RenderNode name={`<CompilerRow /> "${label}"`} count={count}>
      <button className={btn} onClick={() => onSelect(label)} type="button">
        wybierz
      </button>
    </RenderNode>
  )
}

const ITEMS = ['Alpha', 'Bravo', 'Charlie', 'Delta']

// Opted into React Compiler via the "use memo" directive (annotation mode in
// vite.config.ts). The compiler memoizes this component's JSX and the inline
// `onSelect` handler, so the CompilerRow children stay referentially stable
// and skip re-rendering when the unrelated `tick` state changes — no manual
// React.memo or useCallback anywhere.
function CompilerDemo() {
  'use memo'

  const parentRenders = useRenderCount('CompilerDemo (parent)')
  const [tick, setTick] = useState(0)
  const [selected, setSelected] = useState<string | null>(null)

  // Deliberately NOT wrapped in useCallback — the compiler stabilizes it.
  const onSelect = (label: string) => setSelected(label)

  return (
    <div className={panel}>
      <div className={panelHead}>
        <h2 className={panelTitle}>Drzewo komponentów</h2>
        <span className={badge}>memo: AUTO</span>
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-5">
        <button
          className={`${btn} ${btnPrimary.compiler}`}
          onClick={() => setTick((t) => t + 1)}
          type="button"
        >
          zwiększ niepowiązany stan ({tick})
        </button>
        <span className={badge}>
          rendery rodzica: <span className="text-compiler-accent-text">{parentRenders}</span>
        </span>
        {selected && <span className={`${badge} ${badgeGood}`}>wybrano: {selected}</span>}
      </div>

      <RenderNode name="<CompilerDemo /> — parent (use memo)" count={parentRenders}>
        <div className={treeIndent}>
          {ITEMS.map((label) => (
            <CompilerRow key={label} label={label} onSelect={onSelect} />
          ))}
        </div>
      </RenderNode>
    </div>
  )
}

export function ReactCompilerDemo() {
  return (
    <section>
      <div className={sectionHead}>
        <p className={`${sectionEyebrow} text-compiler-accent-text`}>react compiler</p>
        <h1 className={sectionTitle}>Automatyczna memoizacja</h1>
        <p className={sectionLede}>
          React Compiler wstawia memoizację automatycznie w czasie budowania,
          więc nie musisz ręcznie sięgać po <code>React.memo</code>,{' '}
          <code>useMemo</code> ani <code>useCallback</code>. To demo używa trybu
          adnotacji (<code>compilationMode: 'annotation'</code>) — kompilowane są
          tylko komponenty z dyrektywą <code>"use memo"</code>, więc reszta
          aplikacji pozostaje nietknięta. Kliknij, aby zwiększyć niepowiązany
          stan: rodzic renderuje się ponownie, ale wiersze potomne — nie.
        </p>
      </div>

      <CompilerDemo />

      <div className={callout}>
        <strong>Na co patrzeć:</strong> wiersze powyżej nie używają{' '}
        <code>React.memo</code> ani <code>useCallback</code> — a mimo to nie renderują
        się ponownie, gdy zwiększasz niepowiązany stan. To <strong>React Compiler</strong>{' '}
        wstawił memoizację automatycznie (<code>compilationMode: 'annotation'</code> +
        dyrektywa <code>"use memo"</code>). Porównaj to z ręcznym demem{' '}
        <code>memo</code> + <code>useCallback</code> w zakładce{' '}
        <strong>React DevTools</strong>: ten sam efekt, zero ręcznej memoizacji.
      </div>
    </section>
  )
}
