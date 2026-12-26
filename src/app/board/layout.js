import { brandMetadata } from '../../lib/site-lang'

const zhMeta = {
  title: '威海手机维修求助_免费咨询检测',
  description: '威海手机电脑维修求助与咨询。屏幕碎、电池不耐用、不开机、进水……免费检测先报价，2007年至今。',
  keywords: '威海手机维修求助,威海电脑维修咨询,威海修手机,威海修电脑,免费检测,手机维修,电脑维修',
  robots: { index: true, follow: true },
  alternates: {
    canonical: 'https://www.crazy-repair.com/board',
  },
}

export async function generateMetadata() {
  return brandMetadata('board', zhMeta)
}

export default function Layout({ children }) {
  return children
}
