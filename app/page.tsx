import {
  Hero,
  Featured,
  Collection,
  Artist,
  Studio,
  Journey,
  FAQs,
  Invitation,
} from '@/components/Sections'
import Gallery from '@/components/Gallery'
import Reviews from '@/components/Reviews'
import { brand } from '@/content/site'
import { meta } from '@/content/seo'
export const metadata = meta(
  '/',
  '',
  'Discover bridal makeup, HD makeup, airbrush makeup, party makeup, hair styling and more at ' +
    brand.name +
    ' by ' +
    brand.founder +
    '. Call ' +
    brand.phone +
    ' for enquiries.',
)
export default function Home() {
  return (
    <>
      <Hero />
      <Featured />
      <Collection />
      <Artist />
      <Gallery preview />
      <Studio />
      <Journey />
      <Reviews />
      <FAQs />
      <Invitation />
    </>
  )
}
