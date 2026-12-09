import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const SiteContext = createContext(null)

const getSaved = (key, fallback) => {
  if (typeof window === 'undefined') return fallback
  try { return localStorage.getItem(key) || fallback } catch { return fallback }
}

export function SiteProvider({ children }) {
  const [lang, setLang] = useState(() => getSaved('alamakin-language', 'ar'))
  const [theme, setTheme] = useState(() => getSaved('alamakin-theme', 'dark'))

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('alamakin-language', lang)
      localStorage.setItem('alamakin-theme', theme)
    } catch {}
  }, [lang, theme])

  const value = useMemo(() => ({ lang, setLang, theme, setTheme }), [lang, theme])
  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>
}

export function useSite() {
  const ctx = useContext(SiteContext)
  if (!ctx) throw new Error('useSite must be used inside SiteProvider')
  return ctx
}
