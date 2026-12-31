export const dynamic = "force-static"
import { base, publicSite } from '@/content/seo'
export default function robots() {
  return {
    rules: { userAgent: '*', disallow: publicSite ? '/api/' : '/' },
    sitemap: new URL('/sitemap.xml', base).href,
  }
}
