export const metadata = {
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
  alternates: { canonical: 'https://www.crazy-repair.com/en/schematic/video', languages: { 'zh-CN': 'https://www.crazy-repair.com/schematic/video', en: 'https://www.crazy-repair.com/en/schematic/video', 'x-default': 'https://www.crazy-repair.com/schematic/video' } },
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

export default function SchematicVideoEnPage() {
  return (
    <>
      <Navbar />
      <div style={{ maxWidth: 860, margin: '0 auto', padding: '14px 16px 0' }}>
        <a href="/schematic" style={{ color: '#0b62d6', textDecoration: 'none', fontWeight: 600 }}>← Back to Schematic Library</a>
      </div>
      <main style={{ maxWidth: 860, margin: '0 auto', padding: '24px 16px 60px', color: '#111' }}>
        <h1 style={S.h1}>Crazy Repair Schematic Library — Video</h1>
        <SharePost
          en
          title="Crazy Repair Schematic Library — Video (138GB, 126 encrypted packs)"
          text="138GB offline repair schematic library, 126 encrypted packs: boardview, schematic PDFs, HD images, repair photos, BIOS/EC. One machine, one code, lifetime use + free lifetime updates."
        />
        <p style={S.lead}>
          138GB offline repair schematic library, 126 encrypted packs: phones, tablets, laptops,
          desktop motherboards and graphics cards. Boardview files, schematic PDFs, HD images,
          repair photos, BIOS/EC — all in one, fully offline.
        </p>

        <section style={{ marginTop: 18 }}>
          <video controls playsInline preload="metadata" poster="/videos/schematic-intro-en-poster.jpg"
            style={{ width: '100%', borderRadius: 12, border: '1px solid #e5e7eb', background: '#000' }}
            src="/videos/schematic-intro-en-20261224.mp4" />
        </section>
        <section style={{ marginTop: 22 }}>
          <h3 style={S.h3}>Screenshots</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 12, marginTop: 8 }}>
            {['01','02','03','04','05'].map(n => (
              <a key={n} href={'/images/schematic-shots/' + n + '.jpg'} target="_blank" rel="noreferrer">
                <img src={'/images/schematic-shots/' + n + '.jpg'} alt={'Crazy Repair Schematic Library screenshot ' + n} loading="lazy" style={{ width: '100%', borderRadius: 10, border: '1px solid #e5e7eb' }} />
              </a>
            ))}
          </div>
        </section>


        <section style={{ marginTop: 22 }}>
          <h3 style={S.h3}>Download / Order</h3>
          <p style={S.p}>Baidu Pan: <a style={S.a} href="https://pan.baidu.com/s/13GukJgEXpJWp2rcVihwYHQ?pwd=tv2e">https://pan.baidu.com/s/13GukJgEXpJWp2rcVihwYHQ?pwd=tv2e</a> (code: tv2e)</p>
          <p style={S.p}>Google Drive: <a style={S.a} href="https://drive.google.com/drive/folders/1MEODcIKprF-tyyORtjOt3ecGQrqGiHMl">https://drive.google.com/drive/folders/1MEODcIKprF-tyyORtjOt3ecGQrqGiHMl</a></p>
          <p style={S.p}>Price: <b>$199 / 199 CNY</b> — one machine, one code, lifetime use and free lifetime updates.</p>
          <p style={S.p}>Contact: WhatsApp <b>+65 8620 8789</b> | WeChat <b>crazy-repair</b> | www.crazy-repair.com | www.gudaoforum.com</p>
        </section>

        <section style={{ marginTop: 26 }}>
          <h3 style={S.h3}>What the video shows</h3>
          <p style={S.p}>• Browse by category → brand → series → model, or search a model name</p>
          <p style={S.p}>• Boardview files open in the built-in OpenBoardView: zoom, pan, click pins and components</p>
          <p style={S.p}>• Schematic PDFs with paging and zoom (+ / − buttons or scroll wheel)</p>
          <p style={S.p}>• HD images, scans and repair photos with zoom</p>
          <p style={S.p}>• One-click Chinese / English switch</p>
        </section>

        <p style={{ marginTop: 26, fontSize: 14 }}>
          中文视频页：<a style={S.a} href="/schematic/video">/schematic/video</a>
        </p>
      </main>
    </>
  )
}
