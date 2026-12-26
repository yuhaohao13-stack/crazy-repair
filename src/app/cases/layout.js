import { brandMetadata } from '../../lib/site-lang'

const zhMeta = {
  title: '威海手机电脑维修案例_1300+真实维修图文记录',
  description: 'Crazy维修1300+篇真实维修案例文章（含图文过程）：iPhone换屏、三星电池、华为主板、MacBook扩容、进水维修等实战记录，威海手机电脑维修2007年至今。免费检测先报价，30天质保。',
  keywords: '威海维修案例,手机维修案例,电脑维修案例,iPhone换屏案例,主板维修案例,进水维修,MacBook扩容,威海手机维修,威海电脑维修,Crazy维修',
  alternates: {
    canonical: 'https://www.crazy-repair.com/cases',
  },
  openGraph: {
    title: '威海手机电脑维修案例_1300+真实维修图文记录',
    description: 'Crazy维修1300+篇真实维修案例（含图文），2007年至今实战记录。',
    url: 'https://www.crazy-repair.com/cases',
    siteName: 'Crazy维修',
    type: 'website',
  },
}

export async function generateMetadata() {
  return brandMetadata('cases', zhMeta)
}

export default function Layout({ children }) {
  return children
}
