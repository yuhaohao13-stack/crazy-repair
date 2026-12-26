import { brandMetadata } from '../../lib/site-lang'

const zhMeta = {
  title: '客户评价_威海手机电脑维修真实口碑',
  description: 'Crazy维修客户真实评价：换屏、换电池、主板维修服务口碑。威海手机电脑维修2007年至今，免费检测30天质保。',
  keywords: '威海手机维修评价,Crazy维修口碑,威海电脑维修评价,换屏评价,换电池评价,客户评价',
  robots: { index: true, follow: true },
  alternates: {
    canonical: 'https://www.crazy-repair.com/reviews',
  },
}

export async function generateMetadata() {
  return brandMetadata('reviews', zhMeta)
}

export default function Layout({ children }) {
  return children
}
