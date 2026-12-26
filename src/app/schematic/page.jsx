import { getSiteLang } from '@/lib/site-lang'
export const dynamic = 'force-dynamic'
import Navbar from '@/components/Navbar'
import SharePost from '@/components/SharePost'

const S = {
  h1: { fontSize: 26, fontWeight: 800, marginBottom: 8 },
  lead: { color: '#333', lineHeight: 1.8, marginBottom: 6 },
  h3: { fontSize: 18, fontWeight: 700, marginTop: 22, marginBottom: 8 },
  p: { lineHeight: 1.9, color: '#333', margin: '4px 0' },
}

export async function generateMetadata() {
  const { lang } = await getSiteLang()
  if (lang === 'en') {
    return {
      title: 'Crazy Repair Schematic Library — 138GB / 126 Encrypted Packs',
      description: '138GB offline repair schematic library, 126 encrypted packs: boardview point maps, schematics PDF, HD diagrams, repair photos, BIOS/EC. One machine, one code, lifetime use + free updates.',
      alternates: {
        canonical: 'https://www.crazy-repair.com/en/schematic',
        languages: {
          'zh-CN': 'https://www.crazy-repair.com/schematic',
          en: 'https://www.crazy-repair.com/en/schematic',
          'x-default': 'https://www.crazy-repair.com/schematic',
        },
      },
      openGraph: {
        title: 'Crazy Repair Schematic Library — 138GB offline repair schematics',
        description: '126 encrypted packs: boardview, schematics PDF, HD diagrams, repair photos, BIOS/EC. One machine, one code, lifetime use.',
        url: 'https://www.crazy-repair.com/en/schematic',
        siteName: 'Crazy Repair',
        type: 'website',
        locale: 'en_US',
        images: [{ url: 'https://www.crazy-repair.com/videos/schematic-intro-en-poster.jpg' }],
      },
      twitter: { card: 'summary_large_image', title: 'Crazy Repair Schematic Library', description: '138GB offline repair schematic library · 126 encrypted packs' },
    }
  }
  return {
    title: 'Crazy维修 图纸库 — 视频介绍（138GB / 126 个加密图纸包）',
    description: '138GB 离线维修图纸库，126 个加密图纸包：点位图、原理图 PDF、高清图、维修彩图、BIOS/EC。一机一码，终身使用 + 终身免费更新。',
    alternates: {
      canonical: 'https://www.crazy-repair.com/schematic',
      languages: {
        'zh-CN': 'https://www.crazy-repair.com/schematic',
        en: 'https://www.crazy-repair.com/en/schematic',
        'x-default': 'https://www.crazy-repair.com/schematic',
      },
    },
    openGraph: {
      title: 'Crazy维修 图纸库 — 138GB 离线维修图纸库（126 个加密图纸包）',
      description: '138GB 离线维修图纸库，126 个加密图纸包：点位图、原理图 PDF、高清图、维修彩图、BIOS/EC。一机一码，终身使用。',
      url: 'https://www.crazy-repair.com/schematic',
      siteName: 'Crazy维修',
      type: 'website',
      locale: 'zh_CN',
      images: [{ url: 'https://www.crazy-repair.com/videos/schematic-intro-cn-poster.jpg' }],
    },
    twitter: { card: 'summary_large_image', title: 'Crazy维修 图纸库 — 138GB 离线维修图纸库', description: '126 个加密图纸包 · 点位图·原理图·高清图' },
  }
}

export default async function SchematicPage() {
  const { lang } = await getSiteLang()
  const en = lang === 'en'
  const T = (zh, e) => (en ? e : zh)
  return (
    <>
      <Navbar />
      <main style={{ maxWidth: 860, margin: '0 auto', padding: '24px 16px 60px', color: '#111' }}>
        <h1 style={S.h1}>{T('Crazy维修 图纸库', 'Crazy Repair Schematic Library')}</h1>
        <SharePost
          title={T('Crazy维修 图纸库（138GB / 126 个加密图纸包）', 'Crazy Repair Schematic Library (138GB / 126 encrypted packs)')}
          text={T(
            '138GB 离线维修图纸库，126 个加密图纸包：点位图、原理图 PDF、高清图、维修彩图、BIOS/EC。一机一码，终身使用 + 终身免费更新。',
            '138GB offline repair schematic library, 126 encrypted packs: boardview, schematics PDF, HD diagrams, repair photos, BIOS/EC. One machine, one code, lifetime use + free updates.'
          )}
        />
        <p style={S.lead}>
          {T(
            '手机 · 平板 · 笔记本 · 台式机主板 · 显卡：',
            'Phones · tablets · laptops · desktop motherboards · graphics cards: '
          )}
          <b>{T('原理图 PDF、点位图、高清图、维修彩图、BIOS/EC、维修案例', 'schematics PDF, boardview, HD diagrams, repair photos, BIOS/EC, repair cases')}</b>
          {T('，全部加密离线阅读。', ' — all encrypted and readable offline.')}
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, margin: '14px 0 6px' }}>
          <a href="/schematic/video" style={{ background: '#0b62d6', color: '#fff', padding: '10px 18px', borderRadius: 10, fontWeight: 700, textDecoration: 'none' }}>{T('▶ 视频介绍（中文）', '▶ Video intro (Chinese)')}</a>
          <a href="/schematic/video-en" style={{ background: '#111827', color: '#fff', padding: '10px 18px', borderRadius: 10, fontWeight: 700, textDecoration: 'none' }}>▶ Video (English)</a>
        </div>

        <section style={{ marginTop: 18 }}>
          <h2 style={S.h3}>{T('品牌 · 分类', 'Brands · Categories')}</h2>
          <p style={S.p}>{T('手机、平板、笔记本、台式机主板、显卡、游戏机、维修视频课程。', 'Phones, tablets, laptops, desktop motherboards, graphics cards, game consoles and repair video courses.')}</p>
          <p style={S.p}>
            {T('百度网盘 / Google Drive 下载，加密离线使用；', 'Download via Baidu Netdisk / Google Drive, encrypted for offline use; ')}
            <b>{T('一机一码', 'one machine, one code')}</b>
            {T('，此电脑终身使用 + 终身免费更新。', ', lifetime use on this computer + free lifetime updates.')}
          </p>
        </section>

        <section>
          <h3 style={S.h3}>{T('软件功能', 'App features')}</h3>
          <p style={S.p}>{T('• 左侧按 ', '• Browse on the left by ')}<b>{T('分类 → 品牌 → 型号', 'category → brand → model')}</b>{T(' 浏览，可搜索', ', with search')}</p>
          <p style={S.p}>{T('• 中间按 ', '• Grouped in the middle by ')}<b>{T('点位图 / 原理图 PDF / 高清图 / 维修彩图 / 案例 / 特殊格式', 'boardview / schematics PDF / HD diagrams / repair photos / cases / special formats')}</b>{T(' 分组显示', '')}</p>
          <p style={S.p}>{T('• PDF 支持翻页、缩放（Ctrl+滚轮 或 ＋/－）', '• PDFs support paging and zoom (Ctrl+wheel or +/-)')}</p>
          <p style={S.p}>{T('• 高清图 / 彩图直接查看，同样可缩放', '• HD diagrams / photos open directly, also zoomable')}</p>
          <p style={S.p}>{T('• 点位图（.brd/.bvr/.asc/.cad 等）用内置 OpenBoardView 一键打开', '• Boardview files (.brd/.bvr/.asc/.cad) open in the built-in OpenBoardView with one click')}</p>
          <p style={S.p}>{T('• 一机一码激活，离线可用；此电脑终身使用 + 终身免费更新', '• One machine, one code activation; works offline; lifetime use on this computer + free updates')}</p>
        </section>

        <section>
          <h3 style={S.h3}>{T('图纸库简介', 'About the library')}</h3>
          <p style={S.p}>
            {T('190 个加密图纸包、约 220GB：手机 18 组、笔记本 5 组、台式机主板 48 个品牌、显卡 NVIDIA、维修视频课程 8 套。', '190 encrypted packs, about 220GB: 18 phone sets, 5 laptop sets, 48 desktop motherboard brands, NVIDIA graphics cards, 8 repair video courses.')}<br />
            {T('全部 AES-256 加密；每页带你的机器码水印。', 'All AES-256 encrypted; every page carries your machine-code watermark.')}
          </p>
        </section>

        <section>
          <h3 style={S.h3}>{T('关于 Crazy维修', 'About Crazy Repair')}</h3>
          <p style={S.p}>
            {T('Crazy维修（CRAZY REPAIR）自 2007 年起专注第三方精密维修：手机、平板、笔记本、台式机，从板级到芯片级，从故障诊断到数据抢救。', 'Crazy Repair has focused on third-party precision repair since 2007: phones, tablets, laptops and desktops — from board level to chip level, from diagnosis to data rescue.')}<br />
            {T('官网 www.crazy-repair.com ｜ 论坛 www.gudaoforum.com', 'Website www.crazy-repair.com | Forum www.gudaoforum.com')}
          </p>
        </section>

        <section style={{ marginTop: 26 }}>
          <h3 style={S.h3}>{T('图纸库介绍视频', 'Intro video')}</h3>
          <video controls playsInline preload="metadata" poster="/videos/schematic-intro-cn-poster.jpg" style={{ width: '100%', borderRadius: 12, border: '1px solid #e5e7eb', background: '#000' }} src="/videos/schematic-intro-cn-20261224.mp4" />
          <video controls playsInline preload="metadata" poster="/videos/schematic-intro-en-poster.jpg" style={{ width: '100%', borderRadius: 12, border: '1px solid #e5e7eb', background: '#000', marginTop: 12 }} src="/videos/schematic-intro-en-20261224.mp4" />
          <p style={{ marginTop: 12, fontSize: 15 }}>
            {T('视频版页面：', 'Video pages: ')}<a href="/schematic/video" style={{ color: '#0b62d6', textDecoration: 'underline' }}>中文</a>
            {' ｜ '}
            <a href="/schematic/video-en" style={{ color: '#0b62d6', textDecoration: 'underline' }}>English</a>
          </p>
        </section>
      </main>
    </>
  )
}
