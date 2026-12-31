import { base, routes, pagePath } from '@/content/seo'
export const dynamic = 'force-static'
export default function sitemap() {
  return routes.map((path) => ({ url: new URL(pagePath(path), base).href }))
}
