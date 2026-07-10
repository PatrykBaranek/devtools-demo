import { memo, useCallback, useMemo, useState } from 'react'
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
  switchRoot,
  switchThumb,
  switchTrack,
  treeIndent,
} from '../lib/ui'

interface RowProps {
  label: string
  onSelect: (label: string) => void
}

// Not memoized on purpose — always re-renders when its parent renders,
// regardless of whether its own props actually changed.
function NaiveRow({ label, onSelect }: RowProps) {
  const count = useRenderCount(`NaiveRow "${label}"`)
  return (
    <RenderNode name={`<NaiveRow /> "${label}"`} count={count}>
      <button className={btn} onClick={() => onSelect(label)} type="button">
        wybierz
      </button>
    </RenderNode>
  )
}

// Memoized — only re-renders when `label` or `onSelect` actually change
// by reference. Pair this with a stable onSelect (useCallback) upstream.
const OptimizedRow = memo(function OptimizedRow({ label, onSelect }: RowProps) {
  const count = useRenderCount(`OptimizedRow "${label}"`)
  return (
    <RenderNode name={`<OptimizedRow /> "${label}"`} count={count}>
      <button className={btn} onClick={() => onSelect(label)} type="button">
        wybierz
      </button>
    </RenderNode>
  )
})

const ITEMS = ['Alpha', 'Bravo', 'Charlie', 'Delta']

export function ReactDevtoolsDemo() {
  const [tick, setTick] = useState(0)
  const [optimized, setOptimized] = useState(false)
  const [selected, setSelected] = useState<string | null>(null)
  const parentRenders = useRenderCount('ReactDevtoolsDemo (parent)')

  // Stable reference — required for React.memo on the child to actually pay off.
  const handleSelect = useCallback((label: string) => setSelected(label), [])

  // Only recomputed when `optimized` changes — best-practice pairing for memo.
  const items = useMemo(() => ITEMS, [])

  return (
    <section>
      <div className={sectionHead}>
        <p className={`${sectionEyebrow} text-react-accent`}>react devtools</p>
        <h1 className={sectionTitle}>Zobacz, co się przerenderowuje</h1>
        <p className={sectionLede}>
          To jest żywe drzewo komponentów, a nie zrzut ekranu. Kliknij{' '}
          <strong>zwiększ</strong> i patrz, jak każdy wiersz się podświetla — to
          właśnie błąd. Przełącz przełącznik, aby zobaczyć, jak <code>React.memo</code> +{' '}
          <code>useCallback</code> zatrzymuje wiersze, które w rzeczywistości się nie
          zmieniły. Otwórz prawdziwą zakładkę <strong>Components</strong> w React DevTools
          i włącz „Highlight updates when components render”, aby zobaczyć to natywnie, albo
          nagraj to w zakładce <strong>Profiler</strong>.
        </p>
      </div>

      <div className={panel}>
        <div className={panelHead}>
          <h2 className={panelTitle}>Sterowanie</h2>
          <span className={badge}>{optimized ? 'memo: WŁ.' : 'memo: WYŁ.'}</span>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <button
            className={`${btn} ${btnPrimary.react}`}
            onClick={() => setTick((t) => t + 1)}
            type="button"
          >
            zwiększ stan rodzica ({tick})
          </button>

          <label className={switchRoot} data-on={optimized}>
            <span className={switchTrack}>
              <span className={switchThumb} />
            </span>
            <input
              type="checkbox"
              checked={optimized}
              onChange={(e) => setOptimized(e.target.checked)}
              className="hidden"
            />
            optymalizuj z memo + useCallback
          </label>

          {selected && <span className={`${badge} ${badgeGood}`}>wybrano: {selected}</span>}
        </div>
      </div>

      <div className={panel}>
        <div className={panelHead}>
          <h2 className={panelTitle}>Drzewo komponentów</h2>
          <span className={badge}>
            rendery rodzica: <span className="text-react-accent">{parentRenders}</span>
          </span>
        </div>

        <RenderNode name="<ReactDevtoolsDemo /> — parent" count={parentRenders}>
          <div className={treeIndent}>
            {items.map((label) =>
              optimized ? (
                <OptimizedRow key={label} label={label} onSelect={handleSelect} />
              ) : (
                <NaiveRow key={label} label={label} onSelect={handleSelect} />
              ),
            )}
          </div>
        </RenderNode>
      </div>

      <div className={callout}>
        <strong>Na co patrzeć w prawdziwych devtools:</strong> przy memo{' '}
        <em>wyłączonym</em>, zwiększenie stanu rodzica ponownie renderuje każdy wiersz
        (wykres płomieniowy Profilera jest wypełniony od góry do dołu). Przy memo{' '}
        <em>włączonym</em> podświetla się tylko węzeł rodzica — wiersze są pomijane, bo
        ich propsy nie zmieniły się przez referencję. Dlatego właśnie{' '}
        <code>useCallback</code> ma znaczenie: bez niego przy każdym renderze powstaje
        nowa funkcja <code>onSelect</code> i memo nie pomoże, niezależnie od tego, jak
        opakujesz komponent potomny.
      </div>

      <div className={panel}>
        <div className={panelHead}>
          <h2 className={panelTitle}>Profiler w React DevTools</h2>
        </div>
        <ol className="ml-0 list-decimal space-y-2.5 pl-5 text-[13.5px] leading-[1.6] text-text-muted [&_strong]:text-text">
          <li>
            Otwórz React DevTools i przejdź do zakładki <strong>Profiler</strong> (wymaga
            builda deweloperskiego/profilującego — ta aplikacja działa w trybie dev).
          </li>
          <li>
            W ustawieniach Profilera (ikona koła zębatego) włącz opcję{' '}
            <strong>„Record why each component rendered while profiling”</strong>.
          </li>
          <li>
            Kliknij <strong>Record</strong>, wejdź w interakcję z demem memo powyżej
            (zwiększ stan / przełącz memo), a następnie kliknij <strong>Stop</strong>.
          </li>
          <li>
            Przeanalizuj <strong>wykres płomieniowy</strong> (flame graph — szerokość =
            koszt renderu; szary = brak ponownego renderu) i przełącz na{' '}
            <strong>ranked chart</strong>, aby zobaczyć najkosztowniejsze commity.
          </li>
          <li>
            Zaznacz komponent, aby zobaczyć <strong>„Why did this render?”</strong> (zmiana
            propsów / stanu / hooków) oraz oś czasu commitów; porównaj commit z memo{' '}
            <em>wyłączonym</em> i <em>włączonym</em>.
          </li>
        </ol>
      </div>

      <div className={callout}>
        <strong>Na co patrzeć:</strong> przy włączonym memo/kompilatorze większość węzłów
        na wykresie płomieniowym jest szara („Did not render”), a{' '}
        <code>actualDuration</code> każdego commitu spada. Profiler w React DevTools mierzy
        prawdziwe commity z poziomu rozszerzenia — nie trzeba niczego dodawać do aplikacji,
        aby to działało.
      </div>
    </section>
  )
}
