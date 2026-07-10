// Shared Tailwind class strings for the repeated UI primitives. Keeping these
// in one place mirrors the old shared CSS classes (.panel, .btn, .badge, …)
// while staying 100% utility-based. Tailwind's source scanner reads the string
// literals here, so every class below is emitted.

export const panel = 'mb-5 rounded-lg border border-border bg-surface p-[22px]'
export const panelHead = 'mb-4 flex flex-wrap items-center justify-between gap-3'
export const panelTitle = 'm-0 font-display text-[15px] font-semibold'

export const btn =
  'cursor-pointer rounded-sm border border-border bg-surface-raised px-3.5 py-2.5 font-body text-[13.5px] font-semibold text-text transition hover:border-text-faint active:scale-[.98] disabled:cursor-not-allowed disabled:opacity-45'

export const btnPrimary = {
  react: 'border-react-accent bg-react-accent text-[#06222b]',
  swr: 'border-swr-accent bg-swr-accent text-[#100c2e]',
  form: 'border-form-accent bg-form-accent text-[#300910]',
  compiler: 'border-compiler-accent bg-compiler-accent text-[#052e22]',
}

export const badge =
  'rounded-full border border-border px-2 py-0.5 font-mono text-[11px] tracking-[0.03em] text-text-muted'

export const badgeGood =
  'text-good border-[color-mix(in_srgb,var(--color-good)_40%,var(--color-border))]'

// section header
export const sectionHead = 'mb-7 max-w-[720px]'
export const sectionEyebrow = 'm-0 mb-2 font-mono text-xs uppercase tracking-[0.1em]'
export const sectionTitle = 'm-0 mb-2.5 font-display text-3xl tracking-[-0.01em]'
export const sectionLede = 'm-0 text-[15px] leading-[1.55] text-text-muted'

export const callout =
  'my-5 rounded-md border border-border bg-surface px-4 py-3.5 text-[13.5px] leading-[1.6] text-text-muted [&_strong]:text-text'

// form fields
export const field = 'mb-4'
export const fieldLabel = 'mb-1.5 block text-[12.5px] font-semibold text-text-muted'
export const fieldControl =
  'w-full rounded-sm bg-surface-inset px-3 py-2.5 font-body text-[13.5px] text-text transition-colors focus:border-form-accent focus:outline-none'
export const fieldError = 'mt-[5px] text-xs text-bad'
export const fieldMeta =
  'mt-[5px] flex justify-between font-mono text-[11.5px] text-text-faint'
export const checkboxRow = 'flex items-center gap-2 text-[13.5px] text-text-muted'

// toggle switch (label carries `group` + data-on; children react to it)
export const switchRoot =
  'group inline-flex cursor-pointer select-none items-center gap-2.5 text-[13.5px] text-text-muted'
export const switchTrack =
  'relative h-[22px] w-[38px] shrink-0 rounded-full border border-border bg-surface-inset transition-colors group-data-[on=true]:border-react-accent group-data-[on=true]:bg-react-accent-dim'
export const switchThumb =
  'absolute left-0.5 top-0.5 h-4 w-4 rounded-full bg-text-faint transition group-data-[on=true]:translate-x-4 group-data-[on=true]:bg-react-accent'

// react demo
export const renderNode =
  'relative overflow-hidden rounded-md border border-border bg-surface-inset p-3.5'
export const renderNodeLabel =
  'mb-2 flex items-center justify-between font-mono text-xs text-text-faint'
export const renderNodeCount = 'font-bold text-react-accent'
export const treeIndent = 'ml-[22px] mt-2.5 grid gap-2.5 border-l border-dashed border-border pl-4'

// swr demo
export const userRow =
  'mb-2 flex cursor-pointer items-center justify-between gap-2.5 rounded-sm border bg-surface-inset px-3 py-2.5'
export const userRowName = 'text-[13.5px]'
export const userRowEmail = 'font-mono text-xs text-text-faint'
export const starBtn =
  'cursor-pointer border-0 bg-none text-base text-text-faint data-[active=true]:text-warn'
export const skeleton =
  'mb-2 h-[42px] animate-shimmer rounded-sm bg-[linear-gradient(90deg,var(--color-surface-inset)_25%,var(--color-surface-raised)_37%,var(--color-surface-inset)_63%)] bg-[length:400%_100%]'
