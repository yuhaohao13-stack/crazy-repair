import './globals.css'
import { SiteProvider } from '../lib/SiteContext'
import LangLinkFix from '../components/LangLinkFix'
import LayoutBottom from '../components/LayoutBottom'
import { headers, cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import geoip from 'geoip-lite'
import { getSiteLang, alternateUrls, ROOT_META } from '../lib/site-lang'

// IP → 国家（x-forwarded-for 首段；内网/查不到 → 中文）
function countryFromIp(ip) {
  const clean = (ip || '').trim().replace(/^::ffff:/, '')
  if (!clean || clean === '::1' || clean.startsWith('127.') || clean.startsWith('10.') || clean.startsWith('192.168.') || clean.startsWith('172.16.')) return null
  try {
    const hit = geoip.lookup(clean)
    return hit && hit.country ? hit.country : null
  } catch { return null }
}

// 语言路由：cookie 手动选择 > IP 国家（非 CN → en）> 默认 zh
export async function resolveLangAndRedirect() {
  const h = await headers()
  const enPath = h.get('x-site-en') === '1'
  const path = h.get('x-site-path') || '/'
  const search = h.get('x-site-search') || ''
  const ck = (await cookies()).get('site_lang')?.value
  const country = countryFromIp((h.get('x-forwarded-for') || '').split(',')[0] || h.get('x-real-ip') || '')
  const geoEn = !!country && country !== 'CN'
  const want = ck === 'en' ? 'en' : ck === 'zh' ? 'zh' : (geoEn ? 'en' : 'zh')
  if (!enPath && want === 'en') {
    redirect('/en' + (path === '/' ? '' : path) + search)
  }
  if (enPath && want === 'zh') {
    redirect((path === '/' ? '/' : path) + search)
  }
  return { lang: enPath ? 'en' : 'zh', path }
}

export async function generateMetadata() {
  const { lang, path } = await getSiteLang()
  const m = ROOT_META[lang]
  const urls = alternateUrls(path)
  return {
    title: { default: m.title, template: m.template },
    description: m.description,
    keywords: m.keywords,
    robots: { index: true, follow: true },
    alternates: { canonical: lang === 'en' ? urls.en : urls.zh, languages: urls.languages },
    openGraph: {
      title: m.ogTitle,
      description: m.ogDesc,
      url: lang === 'en' ? urls.en : urls.zh,
      siteName: m.siteName,
      type: 'website',
      locale: m.locale,
      images: [
        { url: 'https://www.crazy-repair.com/favicon.svg', width: 512, height: 512, alt: m.siteName },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: m.ogTitle,
      description: m.ogDesc,
      images: ['https://www.crazy-repair.com/favicon.svg'],
    },
  }
}

export default async function RootLayout({ children }) {
  const { lang } = await resolveLangAndRedirect()
  const en = lang === 'en'
  const jsonLd = en ? {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Crazy Repair',
    alternateName: 'Crazy Repair Weihai',
    description: 'Phone, tablet and computer repair in Weihai, China since 2007. Free diagnosis, transparent pricing, 30-day warranty. iPhone, Samsung, Huawei, Xiaomi, OPPO, vivo, OnePlus, Lenovo, Dell, HP, ASUS and MacBook repair.',
    foundingDate: '2007',
    foundingLocation: { '@type': 'Place', address: { '@type': 'PostalAddress', addressLocality: 'Weihai', addressRegion: 'Shandong', addressCountry: 'CN' } },
    address: { '@type': 'PostalAddress', streetAddress: 'No. 31 Ximen, Huancui District', addressLocality: 'Weihai', addressRegion: 'Shandong', addressCountry: 'CN' },
    email: 'yuhaohao13@gmail.com',
    openingHours: 'Mo-Su 08:00-19:00',
    url: 'https://www.crazy-repair.com/en',
    image: 'https://www.crazy-repair.com/favicon.svg',
    priceRange: '¥¥',
    areaServed: [{ '@type': 'City', name: 'Weihai' }, { '@type': 'AdministrativeArea', name: 'Huancui District' }],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Phone & Computer Repair Services',
      itemListElement: [
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Phone Screen Replacement' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Phone Battery Replacement' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Computer Motherboard Repair' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Data Recovery' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Water Damage Repair' } },
      ],
    },
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', bestRating: '5', ratingCount: '500+' },
    sameAs: ['https://www.gudaoforum.com'],
  } : {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Crazy维修',
    alternateName: 'Crazy Repair',
    description: '威海手机电脑维修，2007年至今奋斗在维修一线。免费检测，价格透明，30天质保。专业维修iPhone、Samsung、华为、小米、OPPO、vivo、OnePlus、联想、戴尔、惠普、华硕等全品牌手机电脑。',
    foundingDate: '2007',
    foundingLocation: { '@type': 'Place', address: { '@type': 'PostalAddress', addressLocality: '威海', addressRegion: '山东', addressCountry: 'CN' } },
    address: { '@type': 'PostalAddress', streetAddress: '西门31号', addressLocality: '环翠区', addressRegion: '威海', addressCountry: 'CN' },
    email: 'yuhaohao13@gmail.com',
    openingHours: 'Mo-Su 08:00-19:00',
    url: 'https://www.crazy-repair.com',
    image: 'https://www.crazy-repair.com/favicon.svg',
    priceRange: '¥¥',
    areaServed: [{ '@type': 'City', name: '威海' }, { '@type': 'AdministrativeArea', name: '环翠区' }],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: '手机电脑维修服务',
      itemListElement: [
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: '手机屏幕更换' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: '手机电池更换' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: '电脑主板维修' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: '数据恢复' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: '进水维修' } },
      ],
    },
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', bestRating: '5', ratingCount: '500+' },
    sameAs: ['https://www.gudaoforum.com'],
  }

  return (
    <html lang={en ? 'en' : 'zh-CN'}>
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="apple-touch-icon" href="/favicon.svg" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="apple-mobile-web-app-title" content={en ? 'Crazy Repair' : 'Crazy维修'} />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="theme-color" content="#2563eb" />
        <meta name="baidu-site-verification" content="codeva-lWVEr795Rr" />
        <meta name="google-site-verification" content="googlef817775b448da06d" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {!en && (
        <script dangerouslySetInnerHTML={{ __html: `
(function(){
    var bp = document.createElement('script');
    var curProtocol = window.location.protocol.split(':')[0];
    if (curProtocol === 'https') {
        bp.src = 'https://zz.bdstatic.com/linksubmit/push.js';
    }
    else {
        bp.src = 'http://push.zhanzhang.baidu.com/push.js';
    }
    var s = document.getElementsByTagName('script')[0];
    s.parentNode.insertBefore(bp, s);
})();
        `}} />
        )}
      </head>
      <body>
        <SiteProvider initialLang={lang}>
          <LangLinkFix />
          {children}
          <LayoutBottom />
        </SiteProvider>
      </body>
    </html>
  )
}
