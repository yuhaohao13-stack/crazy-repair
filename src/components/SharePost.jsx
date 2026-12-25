'use client'
import { useState } from 'react'

/**
 * 标题后的分享区：分享按钮 + 一键复制分享文案
 * 分享出去的永远是干净链接（去掉查询参数）
 */
export default function SharePost({ title = '', text = '', en = false }) {
  const [state, setState] = useState('')

  const getUrl = () =>
    typeof window !== 'undefined' ? window.location.origin + window.location.pathname : ''

  const flash = (s) => {
    setState(s)
    setTimeout(() => setState(''), 2000)
  }

  const onShare = async () => {
    const url = getUrl()
    try {
      if (typeof navigator !== 'undefined' && navigator.share) {
        await navigator.share({ title, text, url })
        return
      }
    } catch (e) {
      if (e && e.name === 'AbortError') return
    }
    try {
      await navigator.clipboard.writeText(text + '\n' + url)
      flash(en ? 'Link copied' : '已复制')
    } catch {}
  }

  const onCopyText = async () => {
    try {
      await navigator.clipboard.writeText(text + '\n' + getUrl())
      flash(en ? 'Text copied' : '文案已复制')
    } catch {}
  }

  const btn = {
    display: 'inline-flex', alignItems: 'center', gap: 6,
    borderRadius: 999, padding: '6px 14px', fontSize: 13, cursor: 'pointer',
    border: '1px solid #bfdbfe', background: '#eff6ff', color: '#1d4ed8', fontWeight: 600,
  }

  return (
    <div style={{ marginTop: 10, marginBottom: 6 }}>
      <p style={{ fontSize: 13, color: '#555', lineHeight: 1.7, margin: '0 0 8px' }}>{text}</p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
        <button type="button" onClick={onShare} style={btn}>
          🔗 {state === '已复制' || state === 'Link copied' ? state : (en ? 'Share this page' : '分享此页')}
        </button>
        <button type="button" onClick={onCopyText} style={{ ...btn, background: '#fff', color: '#374151', borderColor: '#e5e7eb' }}>
          📋 {state === '文案已复制' || state === 'Text copied' ? state : (en ? 'Copy share text' : '复制分享文案')}
        </button>
      </div>
    </div>
  )
}
