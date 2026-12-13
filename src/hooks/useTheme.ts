import { useCallback, useEffect, useRef, useState } from 'react'

export type Theme = 'light' | 'dark'

const THEME_STORAGE_KEY = 'portfolio-theme'
const THEME_COLORS: Record<Theme, string> = {
  light: '#f7f6f2',
  dark: '#07070a',
}

function themeFromDocument(): Theme {
  return document.documentElement.classList.contains('dark')
    ? 'dark'
    : 'light'
}

function readStoredTheme(): Theme | null {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY)
    return stored === 'light' || stored === 'dark' ? stored : null
  } catch {
    return null
  }
}

function storeTheme(theme: Theme) {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme)
  } catch {
    return
  }
}

function updateThemeColor(theme: Theme) {
  const meta = document.querySelector<HTMLMetaElement>(
    'meta[name="theme-color"]',
  )
  if (meta) meta.content = THEME_COLORS[theme]
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() =>
    typeof document === 'undefined' ? 'light' : themeFromDocument(),
  )
  const transitionTimeout = useRef<number | undefined>(undefined)

  const applyTheme = useCallback((next: Theme, animate = false) => {
    const root = document.documentElement
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    if (animate && !reduceMotion) {
      root.classList.add('theme-transition')
      window.clearTimeout(transitionTimeout.current)
      transitionTimeout.current = window.setTimeout(() => {
        root.classList.remove('theme-transition')
      }, 340)
    }

    root.classList.toggle('dark', next === 'dark')
    root.style.colorScheme = next
    updateThemeColor(next)
  }, [])

  const toggleTheme = useCallback(() => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    storeTheme(next)
    applyTheme(next, true)
    setTheme(next)
  }, [applyTheme, theme])

  useEffect(() => {
    updateThemeColor(theme)
  }, [theme])

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const onSystemChange = (event: MediaQueryListEvent) => {
      if (readStoredTheme()) return
      const next: Theme = event.matches ? 'dark' : 'light'
      applyTheme(next, true)
      setTheme(next)
    }

    media.addEventListener('change', onSystemChange)
    return () => media.removeEventListener('change', onSystemChange)
  }, [applyTheme])

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key !== THEME_STORAGE_KEY) return
      if (event.newValue !== 'light' && event.newValue !== 'dark') return
      applyTheme(event.newValue, true)
      setTheme(event.newValue)
    }

    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [applyTheme])

  useEffect(
    () => () => window.clearTimeout(transitionTimeout.current),
    [],
  )

  return { theme, toggleTheme }
}
