import { brandMetadata } from '../../lib/site-lang'

const zhMeta = {
  title: '威海手机电脑维修服务项目_Crazy维修_全品牌维修',
  description: 'Crazy维修服务项目：手机服务（iPhone/三星/华为/小米/OPPO/vivo/一加/荣耀等）、电脑服务（MacBook/联想/戴尔/惠普/华硕/宏基/微星/Surface等）、其他数码服务（iPad/平板/手表/耳机/相机/游戏机）。威海环翠区西门31号，免费检测，先报价后维修，30天质保。',
  keywords: '威海手机维修,威海电脑维修,手机维修服务项目,电脑维修服务项目,威海iPhone维修,威海MacBook维修,威海平板维修,威海手表维修,环翠区手机维修,品牌维修',
  alternates: { canonical: 'https://www.crazy-repair.com/services' },
  openGraph: {
    title: '服务项目 - 手机 / 电脑 / 其他数码维修 | Crazy维修',
    description: '威海Crazy维修服务项目：手机、电脑、其他数码设备全品牌维修。免费检测，先报价后维修。',
    url: 'https://www.crazy-repair.com/services',
    siteName: 'Crazy维修',
    type: 'website',
  },
}

export async function generateMetadata() {
  return brandMetadata('services', zhMeta)
}

export default function Layout({ children }) {
  return children
}
