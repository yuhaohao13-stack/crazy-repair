import { brandMetadata } from '../../lib/site-lang'

const zhMeta = {
  title: '电脑液晶通用查询 - 液晶屏通用型号对照 | Crazy Repair 新加坡',
  description: '输入液晶编号（如 NV156FHM-N4V、LP140WH2）或笔记本电脑型号，查询同规格可通用液晶屏型号与对应电脑品牌机型。新加坡手机电脑维修 · Crazy Repair。',
  keywords: [
    '电脑液晶通用查询', '笔记本屏幕通用型号', '液晶屏型号对照', '屏幕互换查询',
    'NV156FHM 通用', 'LP140WH2 通用', '笔记本换屏 型号查询', 'laptop LCD panel compatibility',
    'LCD panel cross reference', 'laptop screen replacement model', 'phone repair Singapore',
    'board level repair Singapore', 'Crazy Repair', '新加坡电脑维修', '笔记本换屏 新加坡',
  ],
  alternates: { canonical: 'https://www.crazy-repair.com/lcd' },
  openGraph: {
    title: '电脑液晶通用查询 | Crazy Repair',
    description: '输入液晶编号或电脑型号，查通用液晶型号与对应机型。',
    url: 'https://www.crazy-repair.com/lcd',
    type: 'website',
  },
}

export async function generateMetadata() {
  return brandMetadata('lcd', zhMeta)
}

export default function Layout({ children }) {
  return children
}
