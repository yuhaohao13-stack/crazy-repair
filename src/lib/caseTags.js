// 维修案例分类：中文 tag → URL slug 映射
// 用于 /cases 总览锚点跳转分类页 /cases/tag/{slug}
const tagSlugMap = {
  'iPhone': 'iphone',
  'iPad': 'ipad',
  'MacBook': 'macbook',
  '三星': 'samsung',
  'Samsung': 'samsung',
  'Nothing': 'nothing',
  'Realme': 'realme',
  'Google Pixel': 'pixel',
  'Pixel': 'pixel',
  '中兴': 'zte',
  'ZTE': 'zte',
  '华为': 'huawei',
  '小米': 'xiaomi',
  'OPPO': 'oppo',
  'vivo': 'vivo',
  '一加': 'oneplus',
  '荣耀': 'honor',
  '华硕': 'asus',
  '联想': 'lenovo',
  '戴尔': 'dell',
  '惠普': 'hp',
  'HP': 'hp',
  '游戏机': 'console',
  '相机': 'camera',
  '手表': 'watch',
  '耳机': 'headphone',
  'Kobo电子书': 'kobo',
  'Sharp': 'sharp',
  '摩托罗拉': 'motorola',
  '红魔': 'redmagic',
  '电脑/笔记本': 'computer',
  '手机通用': 'phone',
  '其他': 'other',
  '图纸库': 'schematic',
}

const slugTagMap = Object.fromEntries(Object.entries(tagSlugMap).map(([k, v]) => [v, k]))

// 分类展示顺序（手机品牌优先）
const tagOrder = ['iPhone','iPad','MacBook','三星','华为','小米','OPPO','vivo','一加','荣耀','摩托罗拉','红魔','华硕','联想','戴尔','惠普','HP','游戏机','相机','手表','耳机','Kobo电子书','Sharp','电脑/笔记本','手机通用','其他','图纸库']

export { tagSlugMap, slugTagMap, tagOrder }


// 英文标签（2026-12-27）
export const tagLabelEn = {
  'iPhone': 'iPhone', 'iPad': 'iPad', 'MacBook': 'MacBook', '三星': 'Samsung', 'Samsung': 'Samsung',
  'Nothing': 'Nothing', 'Realme': 'Realme', 'Google Pixel': 'Google Pixel', 'Pixel': 'Google Pixel',
  '中兴': 'ZTE', 'ZTE': 'ZTE', '华为': 'Huawei', '小米': 'Xiaomi', 'OPPO': 'OPPO', 'vivo': 'vivo',
  '一加': 'OnePlus', '荣耀': 'Honor', '华硕': 'ASUS', '联想': 'Lenovo', '戴尔': 'Dell', '惠普': 'HP', 'HP': 'HP',
  '游戏机': 'Console', '相机': 'Camera', '手表': 'Watch', '耳机': 'Headphones', 'Kobo电子书': 'Kobo eReader',
  'Sharp': 'Sharp', '摩托罗拉': 'Motorola', '红魔': 'RedMagic', '电脑/笔记本': 'PC / Laptop',
  '手机通用': 'General Phones', '其他': 'Other', '图纸库': 'Schematic Library', '其他安卓': 'Other Android',
  '红米': 'Redmi', '魅族': 'Meizu', '努比亚': 'Nubia', '传音': 'Tecno', '苹果': 'Apple', '平板': 'Tablet'
}
