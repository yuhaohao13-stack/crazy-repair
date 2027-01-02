import { getSiteLang } from '@/lib/site-lang'
import SchematicVideoEnPage from '../video-en/page'

const ZH_META = {
  title: 'Crazy维修 图纸库 · 视频介绍（中文）',
  description: '138GB 离线维修图纸库，126 个加密图纸包：点位图、原理图 PDF、高清图、维修彩图、BIOS/EC。一机一码，终身使用 + 终身免费更新。',
  openGraph: {
    title: 'Crazy维修 图纸库 — 视频介绍（138GB / 126 个加密图纸包）',
    description: '138GB 离线维修图纸库，126 个加密图纸包：点位图、原理图 PDF、高清图、维修彩图、BIOS/EC。一机一码，终身使用 + 终身免费更新。',
    url: 'https://www.crazy-repair.com/schematic/video',
    siteName: 'Crazy维修',
    type: 'website',
    locale: 'zh_CN',
    images: [{ url: 'https://www.crazy-repair.com/videos/schematic-intro-cn-poster.jpg' }],
  },
  twitter: { card: 'summary_large_image', title: 'Crazy维修 图纸库 — 视频介绍', description: '138GB 离线维修图纸库 · 126 个加密图纸包', images: ['https://www.crazy-repair.com/videos/schematic-intro-cn-poster.jpg'] },
}

const EN_META = {
  title: 'Crazy Repair Schematic Library — Video (English)',
  description: '138GB offline repair schematic library, 126 encrypted packs: boardview files, schematic PDFs, HD images, repair photos, BIOS/EC. One machine, one code, lifetime use and free lifetime updates.',
  openGraph: {
    title: 'Crazy Repair Schematic Library — Video (138GB, 126 encrypted packs)',
    description: '138GB offline repair schematic library, 126 encrypted packs: boardview, schematic PDFs, HD images, repair photos, BIOS/EC. One machine, one code, lifetime use and free lifetime updates.',
    url: 'https://www.crazy-repair.com/en/schematic/video',
    siteName: 'Crazy Repair',
    type: 'website',
    locale: 'en_US',
    images: [{ url: 'https://www.crazy-repair.com/videos/schematic-intro-en-poster.jpg' }],
  },
  twitter: { card: 'summary_large_image', title: 'Crazy Repair Schematic Library — Video', description: '138GB offline repair schematic library · 126 encrypted packs', images: ['https://www.crazy-repair.com/videos/schematic-intro-en-poster.jpg'] },
}

export async function generateMetadata() {
  const { lang } = await getSiteLang()
  return {
    ...(lang === 'en' ? EN_META : ZH_META),
    alternates: {
      canonical: lang === 'en' ? 'https://www.crazy-repair.com/en/schematic/video' : 'https://www.crazy-repair.com/schematic/video',
      languages: {
        'zh-CN': 'https://www.crazy-repair.com/schematic/video',
        en: 'https://www.crazy-repair.com/en/schematic/video',
        'x-default': 'https://www.crazy-repair.com/schematic/video',
      },
    },
  }
}

import Navbar from '@/components/Navbar'
import SharePost from '@/components/SharePost'

const S = {
  h1: { fontSize: 26, fontWeight: 800, marginBottom: 8 },
  lead: { color: '#333', lineHeight: 1.8, marginBottom: 6 },
  h3: { fontSize: 18, fontWeight: 700, marginTop: 22, marginBottom: 8 },
  p: { lineHeight: 1.9, color: '#333', margin: '4px 0' },
  a: { color: '#0b62d6', textDecoration: 'underline', wordBreak: 'break-all' },
}

export default async function SchematicVideoCnPage() {
  const { lang } = await getSiteLang()
  if (lang === 'en') return <SchematicVideoEnPage />
  return (
    <>
      <Navbar />
      <div style={{ maxWidth: 860, margin: '0 auto', padding: '14px 16px 0' }}>
        <a href="/schematic" style={{ color: '#0b62d6', textDecoration: 'none', fontWeight: 600 }}>← 返回图纸库</a>
      </div>
      <main style={{ maxWidth: 860, margin: '0 auto', padding: '24px 16px 60px', color: '#111' }}>
        <h1 style={S.h1}>Crazy维修 图纸库 · 视频介绍</h1>
        <SharePost
          title="Crazy维修 图纸库 · 视频介绍（138GB / 126 个加密图纸包）"
          text="138GB 离线维修图纸库，126 个加密图纸包：点位图、原理图 PDF、高清图、维修彩图、BIOS/EC 全都有。一机一码，终身使用 + 终身免费更新。"
        />
        <p style={S.lead}>
          138GB 离线维修图纸库，126 个加密图纸包：手机、平板、笔记本、台式机主板、显卡。
          点位图、原理图 PDF、高清图、维修彩图、BIOS/EC 全都有，不联网打开就查。
        </p>

        <section style={{ marginTop: 18 }}>
          <video controls playsInline preload="metadata" poster="/videos/schematic-intro-cn-poster.jpg"
            style={{ width: '100%', borderRadius: 12, border: '1px solid #e5e7eb', background: '#000' }}
            src="/videos/schematic-intro-cn-20261224.mp4" />
        </section>
        <section style={{ marginTop: 22 }}>
          <h3 style={S.h3}>软件截图</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 12, marginTop: 8 }}>
            {['01','02','03','04','05'].map(n => (
              <a key={n} href={'/images/schematic-shots/' + n + '.jpg'} target="_blank" rel="noreferrer">
                <img src={'/images/schematic-shots/' + n + '.jpg'} alt={'Crazy维修 图纸库 截图 ' + n} loading="lazy" style={{ width: '100%', borderRadius: 10, border: '1px solid #e5e7eb' }} />
              </a>
            ))}
          </div>
        </section>


        <section style={{ marginTop: 22 }}>
          <h3 style={S.h3}>下载 / 购买</h3>
          <p style={S.p}>百度网盘：<a style={S.a} href="https://pan.baidu.com/s/13GukJgEXpJWp2rcVihwYHQ?pwd=tv2e">https://pan.baidu.com/s/13GukJgEXpJWp2rcVihwYHQ?pwd=tv2e</a>（提取码 tv2e）</p>
          <p style={S.p}>谷歌云盘：<a style={S.a} href="https://drive.google.com/drive/folders/1MEODcIKprF-tyyORtjOt3ecGQrqGiHMl">https://drive.google.com/drive/folders/1MEODcIKprF-tyyORtjOt3ecGQrqGiHMl</a></p>
          <p style={S.p}>价格：<b>199 元</b>，一机一码，买一次终身使用 + 终身免费更新。</p>
          <p style={S.p}>联系：WhatsApp <b>+65 8620 8789</b> ｜ 微信 <b>crazy-repair</b> ｜ 官网 www.crazy-repair.com ｜ 论坛 www.gudaoforum.com</p>
        </section>

        <section style={{ marginTop: 26 }}>
          <h3 style={S.h3}>视频里演示了什么</h3>
          <p style={S.p}>• 左侧按 分类 → 品牌 → 系列 → 型号 浏览；也可直接搜索型号</p>
          <p style={S.p}>• 点位图（.pcb/.brd 等）一键用内置 OpenBoardView 打开，可缩放、拖动、点点位看元件</p>
          <p style={S.p}>• 原理图 PDF 支持翻页、放大缩小（＋/－ 按钮或滚轮）</p>
          <p style={S.p}>• 高清图、扫描图、维修彩图同样可放大缩小</p>
          <p style={S.p}>• 中英文一键切换</p>
        </section>

        <p style={{ marginTop: 26, fontSize: 14 }}>
          英文版视频页：<a style={S.a} href="/schematic/video-en">/schematic/video-en</a>
        </p>
      </main>
    </>
  )
}
