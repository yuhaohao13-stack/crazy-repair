import { getAllCaseIndex } from '../../../../lib/case-store'
import Navbar from '../../../../components/Navbar'
import Breadcrumb from '../../../../components/Breadcrumb'
import CaseSearchBox from '../../../../components/CaseSearchBox'
import { slugTagMap, tagLabelEn } from '../../../../lib/caseTags'
import { getSiteLang } from '../../../../lib/site-lang'
import { notFound } from 'next/navigation'

export const dynamic = 'force-dynamic'

// 该分类下所有文章（含管理员站内发布的动态案例）
async function getTagArticles(tag, lang) {
  const all = await getAllCaseIndex(lang)
  return all.filter(c => c.tag === tag)
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const { lang } = await getSiteLang()
  const tag = await resolveTagLoose(slug, lang)
  if (!tag) return { title: lang === 'en' ? 'Category not found' : '分类不存在' }
  const articles = await getTagArticles(tag, lang)
  const count = articles.length
  const label = lang === 'en' ? (tagLabelEn[tag] || tag) : tag
  const base = lang === 'en' ? 'https://www.crazy-repair.com/en/cases/tag/' : 'https://www.crazy-repair.com/cases/tag/'
  if (lang === 'en') {
    return {
      title: label + ' Repair Cases — ' + count + ' real repair write-ups | Crazy Repair',
      description: 'Crazy Repair ' + label + ' repair cases (' + count + ' write-ups with photos): screens, batteries, board repair, liquid damage and more. Weihai phone & computer repair since 2007.',
      alternates: {
        canonical: base + slug,
        languages: {
          'zh-CN': 'https://www.crazy-repair.com/cases/tag/' + slug,
          en: 'https://www.crazy-repair.com/en/cases/tag/' + slug,
          'x-default': 'https://www.crazy-repair.com/cases/tag/' + slug,
        },
      },
    }
  }
  return {
    title: tag + '维修案例_' + count + '篇真实维修记录',
    description: 'Crazy维修' + tag + '维修案例' + count + '篇（含图文）：换屏、换电池、主板维修、进水处理等真实维修过程。威海手机电脑维修2007年至今，免费检测。',
    alternates: {
      canonical: base + slug,
      languages: {
        'zh-CN': 'https://www.crazy-repair.com/cases/tag/' + slug,
        en: 'https://www.crazy-repair.com/en/cases/tag/' + slug,
        'x-default': 'https://www.crazy-repair.com/cases/tag/' + slug,
      },
    },
  }
}

function resolveTag(slug) {
  return slugTagMap[slug] || slugTagMap[String(slug).toLowerCase()]
}

// 旧式/未编码 tag 链接（例 /cases/tag/Google Pixel 10 Pro XL）→ 按真实 tag 名再匹配一次，别给 404
async function resolveTagLoose(slug, lang) {
  const t = resolveTag(slug)
  if (t) return t
  let dec = String(slug || '')
  try { dec = decodeURIComponent(dec) } catch {}
  const want = dec.toLowerCase().replace(/[-_]+/g, ' ').replace(/\s+/g, ' ').trim()
  try {
    const all = await getAllCaseIndex(lang)
    const hit = (all || []).find(c => String(c.tag || '').toLowerCase().replace(/[-_]+/g, ' ').replace(/\s+/g, ' ').trim() === want)
    return hit ? hit.tag : null
  } catch { return null }
}

export default async function CaseTagPage({ params }) {
  const { slug } = await params
  const { lang } = await getSiteLang()
  const tag = await resolveTagLoose(slug, lang)
  if (!tag) notFound()
  const en = lang === 'en'
  const articles = await getTagArticles(tag, lang)
  const label = en ? (tagLabelEn[tag] || tag) : tag

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Breadcrumb items={[{ label: '维修案例库', labelEn: 'Repair Cases', href: '/cases' }, { label: tag + '维修案例', labelEn: label + ' Cases' }]} />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <div className="mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">{en ? label + ' Repair Cases' : tag + '维修案例'}</h1>
          <p className="text-sm text-gray-400 mt-1">{en ? (articles.length + ' write-ups · tap to read the full repair process') : ('共 ' + articles.length + ' 篇 · 点击阅读完整维修过程')}</p>
        </div>
        <CaseSearchBox articles={articles} />
      </div>
    </div>
  )
}
