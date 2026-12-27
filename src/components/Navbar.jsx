'use client'
import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Search as SearchIcon, X, User, LogOut, MessageSquare, Star, ChevronDown, Wrench, Monitor } from 'lucide-react'
import modelDB from '../data/modelDB'
import { useSite } from '../lib/SiteContext'

export default function Navbar() {
  const { lang, setLang, setShowContact } = useSite()
  const router = useRouter()
  // 手动切换语言：写 cookie 覆盖 IP 自动判断，并跳到对应前缀 URL
  const toggleLang = () => {
    const next = lang === 'zh' ? 'en' : 'zh'
    document.cookie = 'site_lang=' + next + '; path=/; max-age=31536000; SameSite=Lax'
    setLang(next)
    const p = window.location.pathname
    const base = p === '/en' ? '/' : (p.startsWith('/en/') ? p.slice(3) : p)
    const target = next === 'en' ? (base === '/' ? '/en' : '/en' + base) : base
    router.push(target + window.location.search)
  }
  const [query, setQuery] = useState('')
  const [showResults, setShowResults] = useState(false)
  const [showSearch, setShowSearch] = useState(false)
  const [user, setUser] = useState(null)
  const [showUserMenu, setShowUserMenu] = useState(false)
  const [unread, setUnread] = useState(0)
  const inputRef = useRef(null)
  const resultsRef = useRef(null)
  const userMenuRef = useRef(null)

  const t = (zh, en) => lang === 'zh' ? zh : en

  useEffect(() => {
    const token = localStorage.getItem('crazy_user_token')
    if (token) {
      fetch('/api/auth/me', { headers: { Authorization: `Bearer ${token}` } })
        .then(r => { if (r.status === 401) { localStorage.removeItem('crazy_user_token'); return null }; return r.json() })
        .then(d => { if (d?.user) setUser(d.user) })
        .catch(() => {})
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('crazy_user_token')
    setUser(null)
    setShowUserMenu(false)
  }

  // 维修求助未读数（仅管理员）：本地记录已读 id，未读 = 全部 id - 已读
  useEffect(() => {
    if (!user?.is_admin) { setUnread(0); return }
    let cancelled = false
    const compute = async () => {
      try {
        const rs = new Set(JSON.parse(localStorage.getItem('crazy_board_read') || '[]').map(String))
        const res = await fetch('/api/messages?ids=1')
        const d = await res.json()
        const ids = d.ids || []
        if (!cancelled) setUnread(ids.filter(id => !rs.has(String(id))).length)
      } catch { /* ignore */ }
    }
    compute()
    const onEvt = () => compute()
    window.addEventListener('board-read-changed', onEvt)
    window.addEventListener('storage', onEvt)
    return () => {
      cancelled = true
      window.removeEventListener('board-read-changed', onEvt)
      window.removeEventListener('storage', onEvt)
    }
  }, [user])

  const results = (() => {
    if (!query || query.length < 1) return []
    const q = query.toLowerCase()
    return modelDB
      .filter(item =>
        item.model.toLowerCase().includes(q) ||
        item.brand.toLowerCase().includes(q) ||
        item.issues.some(i => i.toLowerCase().includes(q))
      )
      .slice(0, 8)
  })()

  useEffect(() => {
    const handler = (e) => {
      if (resultsRef.current && !resultsRef.current.contains(e.target) &&
          inputRef.current && !inputRef.current.contains(e.target)) {
        setShowResults(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  useEffect(() => {
    const handler = (e) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setShowUserMenu(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const grouped = {}
  results.forEach(item => {
    const key = item.brand
    if (!grouped[key]) grouped[key] = []
    grouped[key].push(item)
  })

  return (
    <div className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-12">
          {/* 左侧：Logo */}
          <div className="flex items-center gap-2 shrink-0">
            <a href="/" className="flex items-center gap-1.5 hover:opacity-80 transition-opacity shrink-0">
              <span className="text-lg">🔧</span>
              <span className="font-bold text-sm text-gray-900">Crazy维修</span>
            </a>
          </div>

          {/* --- 桌面端导航 --- */}
          <div className="hidden md:flex items-center gap-2 text-xs text-gray-600">
            <div className="relative group">
              <a href="/services" className="hover:text-blue-600 whitespace-nowrap flex items-center gap-0.5">
                {t('服务项目', 'Services')} <ChevronDown size={10} />
              </a>
              {/* pt-1 把「按钮→菜单」之间的间隙纳入悬停区，鼠标下移时不会丢 hover；
                  鼠标离开按钮+菜单整体后才缩回；进入菜单内会一直展开到点击跳转 */}
              <div className="absolute top-full left-0 pt-1 z-[60] hidden group-hover:block">
              <div className="bg-white rounded-xl border border-gray-200 shadow-lg py-1.5 min-w-[160px]">
                <div className="px-3 py-1 text-xs font-bold text-gray-400">{t('📱 手机', '📱 Phones')}</div>
                <a href="/iphone-repair" className="block px-3 py-1.5 text-xs text-gray-700 hover:bg-gray-50">{t('iPhone 维修', 'iPhone Repair')}</a>
                <a href="/samsung-repair" className="block px-3 py-1.5 text-xs text-gray-700 hover:bg-gray-50">{t('Samsung 维修', 'Samsung Repair')}</a>
                <a href="/huawei-repair" className="block px-3 py-1.5 text-xs text-gray-700 hover:bg-gray-50">{t('Huawei 维修', 'Huawei Repair')}</a>
                <a href="/xiaomi-repair" className="block px-3 py-1.5 text-xs text-gray-700 hover:bg-gray-50">{t('Xiaomi 维修', 'Xiaomi Repair')}</a>
                <hr className="my-1 border-gray-50" />
                <div className="px-3 py-1 text-xs font-bold text-gray-400">{t('💻 电脑', '💻 Computers')}</div>
                <a href="/macbook-repair" className="block px-3 py-1.5 text-xs text-gray-700 hover:bg-gray-50">{t('MacBook 维修', 'MacBook Repair')}</a>
                <a href="/lenovo-repair" className="block px-3 py-1.5 text-xs text-gray-700 hover:bg-gray-50">{t('Lenovo 维修', 'Lenovo Repair')}</a>
                <a href="/dell-repair" className="block px-3 py-1.5 text-xs text-gray-700 hover:bg-gray-50">{t('Dell 维修', 'Dell Repair')}</a>
                <hr className="my-1 border-gray-50" />
                <a href="/services" className="block px-3 py-1.5 text-xs text-blue-600 hover:bg-gray-50">{t('查看全部服务 →', 'View All Services →')}</a>
              </div>
              </div>
            </div>

            <a href="/board" className="hover:text-blue-600 whitespace-nowrap flex items-center gap-0.5">
              <MessageSquare size={10} /> {t('维修求助', 'Repair Help')}
            </a>
            <a href="/cases" className="hover:text-blue-600 whitespace-nowrap flex items-center gap-0.5">
              <Wrench size={10} /> {t('维修案例', 'Repair Cases')}
            </a>

            <a href="/schematic" className="hover:text-blue-600 whitespace-nowrap flex items-center gap-0.5 font-medium text-blue-600">
              {t('Crazy维修图纸', 'Schematics')}
            </a>

            <Link href="/lcd"
              className="flex items-center gap-1 text-blue-600 hover:text-blue-700 whitespace-nowrap font-medium">
              <Monitor size={14} /> {t('电脑液晶通用查询', 'LCD Lookup')}
            </Link>

            {showResults && query && results.length > 0 && (
              <div ref={resultsRef} className="absolute top-full mt-1 right-0 bg-white rounded-xl border border-gray-200 shadow-xl z-[60] max-h-80 overflow-y-auto" style={{width: '380px'}}>
                {Object.entries(grouped).map(([brand, items], gi) => (
                  <div key={gi}>
                    <div className="px-3 py-1.5 bg-gray-50 text-xs font-bold text-gray-500 uppercase tracking-wider sticky top-0">{brand}</div>
                    {items.map((item, i) => (
                      <a key={i} href={item.page}
                        className="flex items-center justify-between px-3 py-2 hover:bg-blue-50 transition-colors border-b border-gray-50 last:border-0"
                        onClick={() => { setShowResults(false); setShowSearch(false) }}>
                        <div>
                          <span className="font-medium text-gray-800 text-sm">{item.model}</span>
                          <div className="flex flex-wrap gap-1 mt-0.5">
                            {item.issues.slice(0, 3).map((issue, j) => (
                              <span key={j} className="text-xs bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded">{issue}</span>
                            ))}
                          </div>
                        </div>
                        <span className="text-blue-600 text-xs shrink-0 ml-2">{t('查看 →', 'Go →')}</span>
                      </a>
                    ))}
                  </div>
                ))}
              </div>
            )}
            {showResults && query && results.length === 0 && (
              <div className="absolute top-full mt-1 right-0 bg-white rounded-xl border border-gray-200 shadow-xl z-[60] p-3 text-center" style={{width: '280px'}}>
                <p className="text-gray-500 text-xs">{t('没找到？加微信问我', 'Not found? DM me')}</p>
                <button onClick={() => { setShowContact(true); setShowResults(false) }} className="mt-1 bg-blue-600 text-white text-xs px-3 py-1 rounded-lg">{t('📱 微信咨询', '📱 WeChat')}</button>
              </div>
            )}
          </div>

          {/* --- 右侧：操作按钮（桌面端+手机端） --- */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* 手机端：求助 + 客户评价(仅图标) + 小游戏 */}
            <a href="/board" className="md:hidden text-xs text-gray-500 hover:text-blue-600 flex items-center gap-0.5" title={t('维修求助', 'Repair Help')}>
              <MessageSquare size={14} /><span className="sm:hidden">{t('求助', 'Help')}</span>
            </a>
            <a href="/cases" className="md:hidden text-xs text-gray-500 hover:text-blue-600 flex items-center gap-0.5" title={t('维修案例', 'Repair Cases')}>
              <Wrench size={14} /><span className="sm:hidden">{t('案例', 'Cases')}</span>
            </a>
            <a href="/schematic" className="md:hidden text-xs text-blue-600 hover:text-blue-700 flex items-center gap-0.5 font-medium" title={t('Crazy维修图纸', 'Schematic Library')}>
              <Monitor size={14} /><span className="sm:hidden">{t('图纸', 'Schematics')}</span>
            </a>

            {/* 古道维修论坛 - 仅桌面端显示（手机端快捷栏已精简，2026-09-03 去古字） */}
            <a href="https://www.gudaoforum.com" target="_blank" rel="noopener"
              className="text-xs text-gray-500 hover:text-blue-600 hidden sm:inline-flex items-center">{t('古道维修论坛', 'Gudao Forum')}</a>

            {/* 抖音 */}
            <a href="https://v.douyin.com/NvUr5C82ZDM/" target="_blank" rel="noopener"
              className="flex items-center gap-1 bg-gradient-to-r from-[#00f2fe] to-[#fe2c55] text-white hover:opacity-90 text-xs font-bold px-2.5 py-1.5 rounded-lg transition-all shadow-sm shrink-0"
              title={lang === 'en' ? 'HaoGe Repairs — Douyin (TikTok China)' : '浩哥维修实录 @Crazy维修 抖音'}>
              <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" className="shrink-0">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.88 2.89 2.89 0 0 1-2.88-2.88 2.89 2.89 0 0 1 2.88-2.88c.35 0 .69.06 1.01.18V8.48a6.34 6.34 0 0 0-1.01-.08C5.9 8.4 3 11.3 3 14.86c0 3.56 2.9 6.46 6.46 6.46 3.56 0 6.46-2.9 6.46-6.46V9.33a8.28 8.28 0 0 0 4.67 1.4v-3.4a4.84 4.84 0 0 1-1-.64z"/>
              </svg>
              <span className="hidden sm:inline">{t('浩哥维修实录 → 抖音', 'HaoGe Repairs → TikTok')}</span>
            </a>

            {/* YouTube */}
            <a href="https://www.youtube.com/@crazyrepairsg" target="_blank" rel="noopener"
              className="flex items-center gap-1 bg-[#ff0000] hover:bg-[#d90000] text-white text-xs font-bold px-2.5 py-1.5 rounded-lg transition-all shadow-sm shrink-0"
              title={lang === 'en' ? 'Crazy Repair repair videos @crazyrepairsg on YouTube' : 'Crazy Repair 维修视频 @crazyrepairsg YouTube'}>
              <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" className="shrink-0">
                <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z"/>
              </svg>
              <span className="hidden sm:inline">{t('维修视频 → YouTube', 'Repair Videos → YouTube')}</span>
            </a>

            {/* 手机端：液晶通用查询入口 */}
            <Link href="/lcd" className="md:hidden text-gray-500 hover:text-blue-600" title={t('电脑液晶通用查询', 'LCD Lookup')}>
              <Monitor size={16} />
            </Link>

            {/* 语言切换 */}
            <button onClick={toggleLang}
              className="text-xs px-2 py-1 rounded border border-gray-300 text-gray-500 hover:text-gray-800"
            >{lang === 'zh' ? 'EN' : '中文'}</button>

            {/* 用户菜单（已登录） */}
            {user && (
              <div className="relative" ref={userMenuRef}>
                <button onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center gap-1 text-xs bg-blue-50 text-blue-700 hover:bg-blue-100 px-2 py-1 rounded-lg transition-colors">
                  <User size={12} />
                  <span className="max-w-[50px] sm:max-w-[60px] truncate">{user.username}</span>
                  {user.is_admin && (
                    <span className={`min-w-[16px] h-4 px-1 rounded-full text-[10px] leading-4 text-center font-semibold ${unread > 0 ? 'bg-red-500 text-white' : 'bg-gray-200 text-gray-500'}`}>{unread}</span>
                  )}
                  <ChevronDown size={10} />
                </button>
                {showUserMenu && (
                  <div className="absolute top-full right-0 mt-1 bg-white rounded-xl border border-gray-200 shadow-lg z-[60] py-1 min-w-[120px]">
                    <a href="/profile" className="block px-3 py-2 text-xs text-gray-700 hover:bg-gray-50 flex items-center gap-1.5">
                      <User size={12} /> {t('个人中心', 'Profile')}
                    </a>
                    <a href="/board" className="block px-3 py-2 text-xs text-gray-700 hover:bg-gray-50 flex items-center gap-1.5">
                      <MessageSquare size={12} /> {t('维修求助', 'Repair Help')}
                      {user.is_admin && (
                        <span className={`ml-auto min-w-[16px] h-4 px-1 rounded-full text-[10px] leading-4 text-center font-semibold ${unread > 0 ? 'bg-red-500 text-white' : 'bg-gray-200 text-gray-500'}`}>{unread}</span>
                      )}
                    </a>
                    {user.is_admin && (
                      <a href="/admin" className="block px-3 py-2 text-xs text-amber-600 hover:bg-gray-50 flex items-center gap-1.5">
                        <Star size={12} /> {t('管理后台', 'Admin Panel')}
                      </a>
                    )}
                    <hr className="my-1 border-gray-100" />
                    <button onClick={handleLogout}
                      className="w-full text-left px-3 py-2 text-xs text-red-500 hover:bg-gray-50 flex items-center gap-1.5">
                      <LogOut size={12} /> {t('退出登录', 'Log Out')}
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* 登录按钮（未登录） */}
            {!user && (
              <a href="/login"
                className="text-xs border border-blue-300 text-blue-600 hover:bg-blue-50 font-medium px-3 py-1.5 rounded-lg transition-colors">
                {t('登录', 'Login')}
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
