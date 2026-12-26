import { NextResponse } from 'next/server'

const rateLimit = new Map()
const WINDOW = 60000 // 1 minute
const MAX_REQS = 60

// /en 前缀 → 内部 rewrite 到原路径；真正的语言判定与跳转在 RootLayout（Node 运行时，可用 geoip-lite）
export function proxy(request) {
  const { pathname } = request.nextUrl

  if (
    pathname.startsWith('/api/') ||
    pathname.startsWith('/_next/') ||
    pathname.startsWith('/uploads/') ||
    /\.(svg|png|jpg|jpeg|gif|webp|ico|css|js|woff2?|xml|txt|json|mp4|webm|pdf)$/i.test(pathname)
  ) {
    return NextResponse.next()
  }

  const ip = (request.headers.get('x-forwarded-for') || '').split(',')[0].trim() || request.headers.get('x-real-ip') || 'unknown'
  const now = Date.now()
  const windowStart = now - WINDOW
  if (!rateLimit.has(ip)) rateLimit.set(ip, [])
  const timestamps = rateLimit.get(ip).filter(t => t > windowStart)
  if (timestamps.length >= MAX_REQS) {
    return new NextResponse('Too Many Requests', { status: 429, headers: { 'Retry-After': '60' } })
  }
  timestamps.push(now)
  rateLimit.set(ip, timestamps)

  const isEnPath = pathname === '/en' || pathname.startsWith('/en/')
  const basePath = isEnPath ? (pathname.slice(3) || '/') : pathname
  const requestHeaders = new Headers(request.headers)
  requestHeaders.set('x-site-path', basePath)
  requestHeaders.set('x-site-search', request.nextUrl.search || '')
  requestHeaders.set('x-site-en', isEnPath ? '1' : '0')

  if (isEnPath) {
    const url = request.nextUrl.clone()
    url.pathname = basePath
    const res = NextResponse.rewrite(url, { request: { headers: requestHeaders } })
    res.headers.set('Content-Language', 'en')
    res.headers.set('Vary', 'Cookie, X-Forwarded-For')
    return res
  }

  return NextResponse.next({ request: { headers: requestHeaders } })
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)']
}
