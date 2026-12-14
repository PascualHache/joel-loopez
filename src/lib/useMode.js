import { useEffect } from 'react'

/**
 * Sets the page mode on <html> (`data-mode`, see tokens.css) while the calling
 * page is mounted, and returns it to 'dia', the default, on unmount.
 */
export function useMode(mode) {
  useEffect(() => {
    const root = document.documentElement
    root.dataset.mode = mode
    return () => {
      root.dataset.mode = 'dia'
    }
  }, [mode])
}
