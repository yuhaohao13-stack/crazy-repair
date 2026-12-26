import brands from '../../lib/brand-page-meta'
import { brandMetadata } from '../../lib/site-lang'

const slug = 'computer-repair'
const meta = brands[slug]

export async function generateMetadata() {
  return brandMetadata(slug, meta)
}

export default function BrandLayout({children}) {
  return children
}
