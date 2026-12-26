'use client'
import { createContext, useContext, useState } from 'react'

const SiteContext = createContext(null)

export function SiteProvider({ children, initialLang = 'zh' }) {
  const [showContact, setShowContact] = useState(false)
  const [lang, setLang] = useState(initialLang === 'en' ? 'en' : 'zh')

  return (
    <SiteContext.Provider value={{ showContact, setShowContact, lang, setLang }}>
      {children}
    </SiteContext.Provider>
  )
}

export function useSite() {
  const ctx = useContext(SiteContext)
  if (!ctx) throw new Error('useSite must be used within SiteProvider')
  return ctx
}
