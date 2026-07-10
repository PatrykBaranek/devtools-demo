import { useState } from 'react'
import { ReactCompilerDemo } from './sections/ReactCompilerDemo'
import { ReactDevtoolsDemo } from './sections/ReactDevtoolsDemo'
import { SwrDemo } from './sections/SwrDemo'
import { TanStackFormDemo } from './sections/TanStackFormDemo'

type Tab = 'react' | 'compiler' | 'swr' | 'form'

const TABS: { id: Tab; label: string; dotClass: string; activeClass: string }[] = [
  {
    id: 'react',
    label: 'React DevTools',
    dotClass: 'bg-react-accent',
    activeClass: 'bg-react-accent-dim text-react-accent',
  },
  {
    id: 'compiler',
    label: 'React Compiler',
    dotClass: 'bg-compiler-accent',
    activeClass: 'bg-compiler-accent-dim text-compiler-accent-text',
  },
  {
    id: 'swr',
    label: 'SWR',
    dotClass: 'bg-swr-accent',
    activeClass: 'bg-swr-accent-dim text-swr-accent-text',
  },
  {
    id: 'form',
    label: 'TanStack Form',
    dotClass: 'bg-form-accent',
    activeClass: 'bg-form-accent-dim text-form-accent-text',
  },
]

export default function App() {
  const [tab, setTab] = useState<Tab>('react')

  return (
    <div className="grid min-h-screen grid-rows-[auto_1fr]">
      <header className="flex flex-wrap items-center justify-between gap-6 border-b border-border-soft bg-gradient-to-b from-white/[0.02] to-transparent px-7 py-[18px]">
        <div className="flex items-baseline gap-2.5">
          <span className="rounded-sm border border-border px-1.5 py-0.5 font-mono text-[13px] tracking-[0.08em] text-text-faint">
            devtools
          </span>
          <span className="font-display text-lg font-semibold tracking-[-0.01em]">
            Laboratorium debugowania i danych
          </span>
        </div>
        <nav className="flex gap-1.5 rounded-md border border-border-soft bg-surface-inset p-1">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              className={`flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-[8px] px-3.5 py-[9px] font-body text-[13.5px] font-medium transition-colors ${
                tab === t.id ? t.activeClass : 'bg-transparent text-text-muted hover:text-text'
              }`}
              onClick={() => setTab(t.id)}
            >
              <span className={`h-[7px] w-[7px] shrink-0 rounded-full ${t.dotClass}`} />
              {t.label}
            </button>
          ))}
        </nav>
      </header>

      <div className="grid min-h-0">
        <div className="min-w-0 overflow-y-auto px-9 pb-16 pt-8">
          {tab === 'react' && <ReactDevtoolsDemo />}
          {tab === 'compiler' && <ReactCompilerDemo />}
          {tab === 'swr' && <SwrDemo />}
          {tab === 'form' && <TanStackFormDemo />}
        </div>
      </div>
    </div>
  )
}
