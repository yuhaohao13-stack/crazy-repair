import { headers } from 'next/headers'

export const SITE_BASE = 'https://www.crazy-repair.com'

// 服务端读取当前请求的语言与基础路径（proxy.js 注入，/en 前缀已被 rewrite 掉）
export async function getSiteLang() {
  const h = await headers()
  const lang = h.get('x-site-en') === '1' ? 'en' : 'zh'
  const path = h.get('x-site-path') || '/'
  return { lang, path }
}

export function alternateUrls(path) {
  const clean = !path || path === '/' ? '' : path
  const zh = SITE_BASE + (clean || '/')
  const en = SITE_BASE + '/en' + clean
  return {
    zh,
    en,
    languages: { 'zh-CN': zh, en: en, 'x-default': zh },
  }
}

export const ROOT_META = {
  zh: {
    title: 'Crazy维修 | 威海手机电脑维修 - 2007年至今',
    template: '%s — Crazy维修官网',
    description: '威海手机维修、电脑维修、换屏、换电池、主板维修、数据恢复。Crazy维修2007年至今奋斗在维修一线，免费检测先报价，价格透明不套路，30天质保。环翠区西门31号。',
    keywords: '威海手机维修,威海电脑维修,威海平板维修,Crazy维修,威海手机换屏,威海电脑维修店,环翠区维修,威海数据恢复,Crazy Repair,Weihai repair',
    ogTitle: 'Crazy维修 | 威海手机电脑维修 - 2007年至今 | 免费检测',
    ogDesc: '威海手机维修、电脑维修、换屏、换电池、主板维修、数据恢复。2007年至今奋斗在维修一线，免费检测，30天质保。',
    siteName: 'Crazy维修',
    locale: 'zh_CN',
  },
  en: {
    title: 'Crazy Repair | Phone & Computer Repair in Weihai, China — Since 2007',
    template: '%s — Crazy Repair',
    description: 'Crazy Repair in Weihai, China since 2007. iPhone, Samsung, Huawei, Xiaomi and MacBook repair — screen replacement, battery replacement, motherboard repair, water damage repair and data recovery. Free diagnosis, transparent pricing, 30-day warranty. No. 31 Ximen, Huancui District, Weihai.',
    keywords: 'Crazy Repair, Weihai phone repair, Weihai computer repair, Samsung repair Weihai, iPhone repair Weihai, MacBook repair Weihai, screen replacement, battery replacement, motherboard repair, data recovery Weihai, Huawei repair, Xiaomi repair, phone repair China',
    ogTitle: 'Crazy Repair | Phone & Computer Repair in Weihai — Since 2007 | Free Diagnosis',
    ogDesc: 'Phone, tablet and computer repair in Weihai, China since 2007. Screen, battery, motherboard, water damage and data recovery. Free diagnosis, 30-day warranty.',
    siteName: 'Crazy Repair',
    locale: 'en_US',
  },
}

// 品牌/服务页英文 SEO 文案（与中文 brand-page-meta 对应）
const BRAND_EN = {
  'phone-repair': { name: 'Phone Repair', title: 'Phone Repair in Weihai | Screen & Battery Replacement | Crazy Repair', description: 'Phone repair in Weihai since 2007 — screen replacement, battery replacement, water damage, motherboard repair and free diagnosis for iPhone, Samsung, Huawei, Xiaomi, OPPO, vivo, OnePlus, Honor and Google Pixel. 30-day warranty.' },
  'iphone-repair': { name: 'iPhone Repair', title: 'iPhone Repair in Weihai | Screen & Battery Replacement | Crazy Repair', description: 'iPhone repair in Weihai — screen replacement, battery replacement, motherboard repair, water damage and Face ID repair for every iPhone model. Free diagnosis, transparent pricing, 30-day warranty since 2007.' },
  'samsung-repair': { name: 'Samsung Repair', title: 'Samsung Repair in Weihai | Galaxy Screen & Battery Replacement | Crazy Repair', description: 'Samsung Galaxy repair in Weihai — screen replacement, battery replacement, motherboard repair, charging port, camera and back glass for Galaxy S, Z Fold, Z Flip, A and Note series. Free diagnosis, 30-day warranty.' },
  'huawei-repair': { name: 'Huawei Repair', title: 'Huawei Repair in Weihai | Screen, Battery & Motherboard | Crazy Repair', description: 'Huawei repair in Weihai — screen replacement, battery replacement, motherboard repair, water damage and software repair for Mate, Pura and nova series. Free diagnosis, 30-day warranty.' },
  'xiaomi-repair': { name: 'Xiaomi Repair', title: 'Xiaomi Repair in Weihai | Screen & Battery Replacement | Crazy Repair', description: 'Xiaomi and Redmi repair in Weihai — screen replacement, battery replacement, charging port and motherboard repair for every Xiaomi model. Free diagnosis, 30-day warranty.' },
  'oppo-repair': { name: 'OPPO Repair', title: 'OPPO Repair in Weihai | Screen & Battery Replacement | Crazy Repair', description: 'OPPO repair in Weihai — screen replacement, battery replacement, charging port and motherboard repair for Reno and Find series. Free diagnosis, 30-day warranty.' },
  'vivo-repair': { name: 'vivo Repair', title: 'vivo Repair in Weihai | Screen & Battery Replacement | Crazy Repair', description: 'vivo repair in Weihai — screen replacement, battery replacement, charging port and motherboard repair for X, Y and iQOO series. Free diagnosis, 30-day warranty.' },
  'oneplus-repair': { name: 'OnePlus Repair', title: 'OnePlus Repair in Weihai | Screen & Battery Replacement | Crazy Repair', description: 'OnePlus repair in Weihai — screen replacement, battery replacement, charging port and motherboard repair for every OnePlus model. Free diagnosis, 30-day warranty.' },
  'google-repair': { name: 'Google Pixel Repair', title: 'Google Pixel Repair in Weihai | Screen & Battery | Crazy Repair', description: 'Google Pixel repair in Weihai — screen replacement, battery replacement and motherboard repair for every Pixel model. Free diagnosis, 30-day warranty.' },
  'honor-repair': { name: 'Honor Repair', title: 'Honor Repair in Weihai | Screen & Battery Replacement | Crazy Repair', description: 'Honor repair in Weihai — screen replacement, battery replacement, motherboard and water damage repair for every Honor model. Free diagnosis, 30-day warranty.' },
  'realme-repair': { name: 'realme Repair', title: 'realme Repair in Weihai | Screen & Battery Replacement | Crazy Repair', description: 'realme repair in Weihai — screen replacement, battery replacement, charging port and motherboard repair. Free diagnosis, 30-day warranty.' },
  'sony-repair': { name: 'Sony Repair', title: 'Sony Xperia Repair in Weihai | Screen & Battery | Crazy Repair', description: 'Sony Xperia repair in Weihai — screen replacement, battery replacement, charging port and motherboard repair. Free diagnosis, 30-day warranty.' },
  'computer-repair': { name: 'Computer Repair', title: 'Computer & Laptop Repair in Weihai | MacBook, Lenovo, Dell, HP | Crazy Repair', description: 'Computer and laptop repair in Weihai — MacBook, Lenovo, Dell, HP, ASUS, Acer, MSI and Surface repair: screen, battery, keyboard, motherboard, SSD upgrade, cleaning and data recovery. Free diagnosis, 30-day warranty.' },
  'macbook-repair': { name: 'MacBook Repair', title: 'MacBook Repair in Weihai | Screen, Battery & Keyboard | Crazy Repair', description: 'MacBook Pro and Air repair in Weihai — screen replacement, battery replacement, keyboard, water damage, charging and logic board repair. Free diagnosis, 30-day warranty.' },
  'tablet-repair': { name: 'Tablet Repair', title: 'Tablet Repair in Weihai | iPad & Android Tablet Screen | Crazy Repair', description: 'Tablet repair in Weihai — iPad and Android tablet screen replacement, battery replacement, charging port and motherboard repair. Free diagnosis, 30-day warranty.' },
  'ipad-repair': { name: 'iPad Repair', title: 'iPad Repair in Weihai | Screen & Battery Replacement | Crazy Repair', description: 'iPad repair in Weihai — screen replacement, battery replacement, charging port and motherboard repair for every iPad model. Free diagnosis, 30-day warranty.' },
  'watch-repair': { name: 'Smartwatch Repair', title: 'Smartwatch Repair in Weihai | Apple Watch & Galaxy Watch | Crazy Repair', description: 'Smartwatch repair in Weihai — Apple Watch and Galaxy Watch screen replacement, battery replacement and water damage repair. Free diagnosis, 30-day warranty.' },
  'console-repair': { name: 'Game Console Repair', title: 'Game Console Repair in Weihai | Switch, PS5, Xbox | Crazy Repair', description: 'Game console repair in Weihai — Nintendo Switch, PlayStation and Xbox HDMI port, charging, overheating and motherboard repair. Free diagnosis, 30-day warranty.' },
  'camera-repair': { name: 'Camera Repair', title: 'Camera & Lens Repair in Weihai | Crazy Repair', description: 'Camera and lens repair in Weihai — lens cleaning, sensor cleaning, lens replacement and body repair. Free diagnosis.' },
  'headphone-repair': { name: 'Headphone Repair', title: 'Headphone & Earbud Repair in Weihai | Crazy Repair', description: 'Headphone and earbud repair in Weihai — battery, charging case, jack and cable repair for AirPods and major brands. Free diagnosis.' },
  'nintendo-repair': { name: 'Nintendo Switch Repair', title: 'Nintendo Switch Repair in Weihai | Joy-Con & Screen | Crazy Repair', description: 'Nintendo Switch repair in Weihai — Joy-Con drift, screen replacement, charging port, battery and motherboard repair. Free diagnosis, 30-day warranty.' },
  'kindle-repair': { name: 'Kindle Repair', title: 'Kindle Repair in Weihai | Screen & Battery Replacement | Crazy Repair', description: 'Kindle repair in Weihai — e-ink screen replacement, battery replacement and charging port repair. Free diagnosis.' },
  'lenovo-repair': { name: 'Lenovo Repair', title: 'Lenovo Laptop Repair in Weihai | ThinkPad & IdeaPad | Crazy Repair', description: 'Lenovo and ThinkPad laptop repair in Weihai — screen, keyboard, battery, motherboard, SSD upgrade and cleaning. Free diagnosis, 30-day warranty.' },
  'dell-repair': { name: 'Dell Repair', title: 'Dell Laptop Repair in Weihai | XPS & Latitude | Crazy Repair', description: 'Dell laptop repair in Weihai — screen, keyboard, battery, motherboard, SSD upgrade and cleaning. Free diagnosis, 30-day warranty.' },
  'hp-repair': { name: 'HP Repair', title: 'HP Laptop Repair in Weihai | Pavilion & EliteBook | Crazy Repair', description: 'HP laptop repair in Weihai — screen, keyboard, battery, motherboard, SSD upgrade and cleaning. Free diagnosis, 30-day warranty.' },
  'asus-repair': { name: 'ASUS Repair', title: 'ASUS Laptop Repair in Weihai | ROG & ZenBook | Crazy Repair', description: 'ASUS laptop repair in Weihai — screen, keyboard, battery, motherboard, SSD upgrade and cleaning. Free diagnosis, 30-day warranty.' },
  'acer-repair': { name: 'Acer Repair', title: 'Acer Laptop Repair in Weihai | Crazy Repair', description: 'Acer laptop repair in Weihai — screen, keyboard, battery, motherboard, SSD upgrade and cleaning. Free diagnosis, 30-day warranty.' },
  'msi-repair': { name: 'MSI Repair', title: 'MSI Laptop Repair in Weihai | Crazy Repair', description: 'MSI laptop repair in Weihai — screen, keyboard, battery, motherboard, SSD upgrade and cleaning. Free diagnosis, 30-day warranty.' },
  'surface-repair': { name: 'Surface Repair', title: 'Microsoft Surface Repair in Weihai | Screen & Battery | Crazy Repair', description: 'Microsoft Surface repair in Weihai — screen replacement, battery replacement, charging port and motherboard repair. Free diagnosis, 30-day warranty.' },
  'hasee-repair': { name: 'Hasee Repair', title: 'Hasee Laptop Repair in Weihai | Crazy Repair', description: 'Hasee laptop repair in Weihai — screen, keyboard, battery, motherboard, SSD upgrade and cleaning. Free diagnosis, 30-day warranty.' },
  'other-repair': { name: 'Other Device Repair', title: 'Other Device Repair in Weihai | Crazy Repair', description: 'Other electronic device repair in Weihai. Bring any device for a free diagnosis. 30-day warranty.' },
}

// 其它主要页面英文 SEO 文案
const PAGE_EN = {
  services: { title: 'Repair Services in Weihai | Phone, Tablet & Computer | Crazy Repair', description: 'Crazy Repair services in Weihai: phone repair (iPhone, Samsung, Huawei, Xiaomi, OPPO, vivo, OnePlus, Honor), computer repair (MacBook, Lenovo, Dell, HP, ASUS, Acer, MSI, Surface) and tablet, watch, headphone, camera and console repair. Free diagnosis, 30-day warranty.' },
  cases: { title: 'Repair Cases & Photos | 1300+ Real Repairs | Crazy Repair Weihai', description: 'Real repair cases from Crazy Repair in Weihai since 2007: iPhone screen replacement, Samsung battery, Huawei motherboard, MacBook upgrades, water damage and more — with photos and step-by-step notes. Free diagnosis, 30-day warranty.' },
  lcd: { title: 'LCD Panel Cross-Reference Lookup | Crazy Repair', description: 'Enter an LCD panel number (e.g. NV156FHM-N4V, LP140WH2) or laptop model to find compatible replacement panels and matching laptop models.' },
  reviews: { title: 'Customer Reviews | Crazy Repair Weihai', description: 'Real customer reviews of Crazy Repair in Weihai — screen replacement, battery replacement and motherboard repair since 2007. Free diagnosis, 30-day warranty.' },
  board: { title: 'Repair Help & Free Diagnosis | Crazy Repair Weihai', description: 'Ask for repair help in Weihai — cracked screen, weak battery, no power, water damage. Free diagnosis, transparent quote, since 2007.' },
  schematic: { title: 'Repair Schematics Library | Phone & Laptop Board Diagrams | Crazy Repair', description: 'Large repair schematic library for phones and laptops — board diagrams, component maps and service manuals for repair technicians.' },
}
// 品牌/服务页统一 generateMetadata（中英自动切换 + hreflang）
export async function brandMetadata(slug, zhMeta) {
  const { lang, path } = await getSiteLang()
  const urls = alternateUrls(path && path !== '/' ? path : '/' + slug)
  const en = BRAND_EN[slug] || PAGE_EN[slug] || {
    name: slug.replace('-', ' '),
    title: (zhMeta && zhMeta.title ? zhMeta.title : 'Crazy Repair') + ' | Crazy Repair Weihai',
    description: ROOT_META.en.description,
  }
  const zh = zhMeta || { title: 'Crazy维修 | 威海手机电脑维修', description: ROOT_META.zh.description, keywords: ROOT_META.zh.keywords }
  const title = lang === 'en' ? en.title : zh.title
  const description = lang === 'en' ? en.description : zh.description
  const keywords = lang === 'en' ? (en.title.split('|').join(', ')+ 'Crazy Repair, Weihai repair') : zh.keywords
  return {
    title: { absolute: title },
    description,
    keywords,
    alternates: { canonical: lang === 'en' ? urls.en : urls.zh, languages: urls.languages },
    openGraph: {
      title,
      description,
      url: lang === 'en' ? urls.en : urls.zh,
      siteName: lang === 'en' ? 'Crazy Repair' : 'Crazy维修',
      type: 'website',
      locale: lang === 'en' ? 'en_US' : 'zh_CN',
    },
    twitter: { card: 'summary_large_image', title, description, images: ['https://www.crazy-repair.com/favicon.svg'] },
  }
}
