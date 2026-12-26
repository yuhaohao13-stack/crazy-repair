'use client'
import { useEffect } from 'react'
import { useSite } from '@/lib/SiteContext'

// 英文模式下：把页面里的站内链接自动补上 /en 前缀（菜单/品牌/按钮进入后不再掉回中文页）
export default function LangLinkFix() {
  const { lang } = useSite()
  useEffect(() => {
    if (lang !== 'en') return
    const onClick = (e) => {
      const a = e.target && e.target.closest ? e.target.closest('a') : null
      if (!a) return
      if (a.target === '_blank' || a.hasAttribute('download')) return
      const href = a.getAttribute('href') || ''
      if (!href.startsWith('/')) return
      if (href.startsWith('/en') || href.startsWith('/api') || href.startsWith('/_next') || href.startsWith('/uploads')) return
      if (href.startsWith('/#')) return
      e.preventDefault()
      window.location.href = '/en' + href
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [lang])
  return null
}
