import { useRef } from 'react'

/**
 * Tracks how many times the calling component has rendered. This is a
 * teaching aid that stands in for what React DevTools' "highlight updates
 * when components render" setting shows you visually in the real browser
 * extension.
 */
export function useRenderCount(_name: string) {
  const count = useRef(0)
  count.current += 1
  return count.current
}
