import { Artist, Studio, Invitation } from '@/components/Sections'
import { meta } from '@/content/seo'
import { brand } from '@/content/site'
export const metadata = meta(
  '/about',
  'About ' + brand.founder,
  'Meet ' +
    brand.founder +
    ', founder and professional makeup artist behind ' +
    brand.name +
    ', and explore her approach to bridal beauty.',
)
export default function About() {
  return (
    <>
      <Artist page />
      <Studio />
      <Invitation />
    </>
  )
}
