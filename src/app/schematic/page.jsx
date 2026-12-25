export const metadata = {
  title: 'Crazy维修 图纸库 — 视频介绍（138GB / 126 个加密图纸包）',
  description: '138GB 离线维修图纸库，126 个加密图纸包：点位图、原理图 PDF、高清图、维修彩图、BIOS/EC。一机一码，终身使用 + 终身免费更新。',
  openGraph: {
    title: 'Crazy维修 图纸库 — 138GB 离线维修图纸库（126 个加密图纸包）',
    description: '138GB 离线维修图纸库，126 个加密图纸包：点位图、原理图 PDF、高清图、维修彩图、BIOS/EC。一机一码，终身使用 + 终身免费更新。',
    url: 'https://www.crazy-repair.com/schematic',
    siteName: 'Crazy维修',
    type: 'website',
    locale: 'zh_CN',
    images: [{ url: 'https://www.crazy-repair.com/videos/schematic-intro-cn-poster.jpg' }],
  },
  twitter: { card: 'summary_large_image', title: 'Crazy维修 图纸库 — 138GB 离线维修图纸库', description: '126 个加密图纸包 · 点位图·原理图·高清图·维修彩图', images: ['https://www.crazy-repair.com/videos/schematic-intro-cn-poster.jpg'] },
}

import Navbar from '@/components/Navbar'
import SharePost from '@/components/SharePost'

const S = {
  h1: { fontSize: 26, fontWeight: 800, marginBottom: 8 },
  lead: { color: '#333', lineHeight: 1.8, marginBottom: 6 },
  h3: { fontSize: 18, fontWeight: 700, marginTop: 22, marginBottom: 8 },
  p: { lineHeight: 1.9, color: '#333', margin: '4px 0' },
}

export default function SchematicPage() {
  return (
    <>
      <Navbar />
      <main style={{ maxWidth: 860, margin: '0 auto', padding: '24px 16px 60px', color: '#111' }}>
      <h1 style={S.h1}>Crazy维修 图纸库</h1>
      <SharePost
        title="Crazy维修 图纸库（138GB / 126 个加密图纸包）"
        text="138GB 离线维修图纸库，126 个加密图纸包：点位图、原理图 PDF、高清图、维修彩图、BIOS/EC。一机一码，终身使用 + 终身免费更新。"
      />
      <p style={S.lead}>
        手机 · 平板 · 笔记本 · 台式机主板 · 显卡：<b>原理图 PDF、点位图、高清图、维修彩图、BIOS/EC、维修案例</b>，全部加密离线阅读。
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, margin: '14px 0 6px' }}>
        <a href="/schematic/video" style={{ background: '#0b62d6', color: '#fff', padding: '10px 18px', borderRadius: 10, fontWeight: 700, textDecoration: 'none' }}>▶ 视频介绍（中文）</a>
        <a href="/schematic/video-en" style={{ background: '#111827', color: '#fff', padding: '10px 18px', borderRadius: 10, fontWeight: 700, textDecoration: 'none' }}>▶ Video (English)</a>
      </div>

      <section style={{ marginTop: 18 }}>
        <h2 style={S.h3}>品牌 · 分类</h2>
        <p style={S.p}>手机、平板、笔记本、台式机主板、显卡、游戏机、维修视频课程。</p>
        <p style={S.p}>
          百度网盘 / Google Drive 下载，加密离线使用；<b>一机一码</b>，此电脑终身使用 + 终身免费更新。
        </p>
      </section>

      <section>
        <h3 style={S.h3}>软件功能</h3>
        <p style={S.p}>• 左侧按 <b>分类 → 品牌 → 型号</b> 浏览，可搜索</p>
        <p style={S.p}>• 中间按 <b>点位图 / 原理图 PDF / 高清图 / 维修彩图 / 案例 / 特殊格式</b> 分组显示</p>
        <p style={S.p}>• PDF 支持翻页、缩放（Ctrl+滚轮 或 ＋/－）</p>
        <p style={S.p}>• 高清图 / 彩图直接查看，同样可缩放</p>
        <p style={S.p}>• 点位图（.brd/.bvr/.asc/.cad 等）用内置 OpenBoardView 一键打开</p>
        <p style={S.p}>• 一机一码激活，离线可用；此电脑终身使用 + 终身免费更新</p>
      </section>

      <section>
        <h3 style={S.h3}>图纸库简介</h3>
        <p style={S.p}>
          190 个加密图纸包、约 220GB：手机 18 组、笔记本 5 组、台式机主板 48 个品牌、显卡 NVIDIA、维修视频课程 8 套。<br />
          全部 AES-256 加密；每页带你的机器码水印。
        </p>
      </section>

      <section>
        <h3 style={S.h3}>关于 Crazy维修</h3>
        <p style={S.p}>
          Crazy维修（CRAZY REPAIR）自 2007 年起专注第三方精密维修：手机、平板、笔记本、台式机，从板级到芯片级，从故障诊断到数据抢救。<br />
          官网 www.crazy-repair.com ｜ 论坛 www.gudaoforum.com
        </p>
      </section>

      <section style={{ marginTop: 26 }}>
        <h3 style={S.h3}>图纸库介绍视频</h3>
        <video controls playsInline preload="metadata" poster="/videos/schematic-intro-cn-poster.jpg" style={{ width: '100%', borderRadius: 12, border: '1px solid #e5e7eb', background: '#000' }} src="/videos/schematic-intro-cn-20261224.mp4" />
        <video controls playsInline preload="metadata" poster="/videos/schematic-intro-en-poster.jpg" style={{ width: '100%', borderRadius: 12, border: '1px solid #e5e7eb', background: '#000', marginTop: 12 }} src="/videos/schematic-intro-en-20261224.mp4" />
        <p style={{ marginTop: 12, fontSize: 15 }}>
          视频版页面：<a href="/schematic/video" style={{ color: '#0b62d6', textDecoration: 'underline' }}>中文</a>
          {' ｜ '}
          <a href="/schematic/video-en" style={{ color: '#0b62d6', textDecoration: 'underline' }}>English</a>
        </p>
      </section>

      <section style={{ marginTop: 30 }}>
        <h3 style={S.h3}>About the Library (English)</h3>
        <p style={S.p}>
          Phones, tablets, laptops, desktop motherboards and GPUs: <b>schematic PDFs, boardview files, photos, repair color notes, BIOS/EC, repair cases</b> — all encrypted and readable offline.
        </p>
        <p style={S.p}>
          Browse by <b>category → brand → model</b>; files are grouped as boardview / schematics PDF / photos / color notes / cases / special formats. PDF paging and zoom (Ctrl+wheel or +/−); boardview files open with the built-in OpenBoardView.
        </p>
        <p style={S.p}>
          190 encrypted packs, about 220GB; AES-256 encrypted, every page carries your machine-code watermark. One license per computer, offline, lifetime use with lifetime free updates.
        </p>
      </section>
      </main>
    </>
  )
}
