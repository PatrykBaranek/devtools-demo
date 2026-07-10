import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    // React Compiler in annotation mode: only functions carrying a "use memo"
    // directive are compiled. This scopes the compiler to the opt-in demo
    // (CompilerDemo) and leaves the rest of the app untouched. The preset even
    // pre-filters to files containing "use memo", so nothing else is processed.
    babel({ presets: [reactCompilerPreset({ compilationMode: 'annotation' })] }),
    tailwindcss(),
  ],
})
