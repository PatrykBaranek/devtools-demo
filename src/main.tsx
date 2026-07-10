import { createRoot } from 'react-dom/client'
import { TanStackDevtools } from '@tanstack/react-devtools'
import { formDevtoolsPlugin } from '@tanstack/react-form-devtools'
import './index.css'
import App from './App.tsx'

// Note: intentionally NOT wrapped in <StrictMode>. StrictMode double-invokes
// render functions in development to help surface impure renders — great
// practice for a real app, but it would make the on-screen render counters
// in this demo jump by 2 instead of 1, which is confusing to narrate live.
// Mention this trade-off explicitly if it comes up — see HOW_TO_PRESENT.md.
createRoot(document.getElementById('root')!).render(
  <>
    <App />
    {/*
      Mounted once, globally. This is what puts the "TanStack Devtools"
      floating trigger on the page — click it to open the panel and
      select the Form plugin tab. React DevTools and SWR DevTools are
      separate browser extensions and don't need anything mounted here.
    */}
    <TanStackDevtools plugins={[formDevtoolsPlugin()]} />
  </>,
)
