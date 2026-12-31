import type { Metadata } from 'next'
import { brand, nav, reviews } from './site'
export const base = new URL(process.env.SITE_URL || 'https://pradyas-makeover.purposefulcycle32.chatgpt.site')
export const routes = [
  ...nav.map(([, path]) => path),
  '/faq',
  '/privacy',
  ...(reviews.length ? ['/testimonials'] : []),
]
export function pagePath(path: string) { return path === '/' ? path : path + '/' }
export function meta(path: string, label: string, description: string): Metadata {
  const title = label
    ? label + ' | ' + brand.name
    : brand.name + ' | Bridal & Professional Makeup by ' + brand.founder
  return {
    title,
    description,
    alternates: { canonical: pagePath(path) },
    openGraph: {
      title,
      description,
      type: 'website',
      siteName: brand.name,
      url: pagePath(path),
      images: [
        {
          url: '/brand/share.jpg',
          width: 1200,
          height: 630,
          alt: brand.name + ' bridal beauty campaign',
        },
      ],
    },
    twitter: { card: 'summary_large_image', title, description, images: ['/brand/share.jpg'] },
  }
}
export const publicSite = process.env.ALLOW_INDEXING !== 'false'
