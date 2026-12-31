import './globals.css'
import localFont from 'next/font/local'
import { brand, services } from '@/content/site'
import { base, publicSite } from '@/content/seo'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
const display = localFont({
  src: [
    {
      path: '../node_modules/@fontsource-variable/cormorant-garamond/files/cormorant-garamond-latin-wght-normal.woff2',
      weight: '300 700',
      style: 'normal',
    },
    {
      path: '../node_modules/@fontsource-variable/cormorant-garamond/files/cormorant-garamond-latin-wght-italic.woff2',
      weight: '300 700',
      style: 'italic',
    },
  ],
  variable: '--display',
  display: 'swap',
})
const sans = localFont({
  src: '../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2',
  weight: '200 800',
  variable: '--sans',
  display: 'swap',
})
export const metadata = {
  metadataBase: base,
  icons: { icon: '/brand/emblem.png', apple: '/brand/emblem.png' },
  robots: { index: publicSite, follow: publicSite },
}
export const viewport = { themeColor: '#252F19' }
const schema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: brand.name,
  url: base.href,
  logo: new URL('/brand/master.png', base).href,
  telephone: brand.phone,
  slogan: brand.tagline,
  founder: { '@type': 'Person', name: brand.founder, jobTitle: 'Professional Makeup Artist' },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Makeup services',
    itemListElement: services.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: s.name, description: s.description },
    })),
  },
}
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={display.variable + ' ' + sans.variable}>
      <body id="top">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
        />
        <Header />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
