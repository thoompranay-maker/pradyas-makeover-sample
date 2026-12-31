import Catalogue from '@/components/Catalogue'
import { Kicker } from '@/components/ui'
import { campaign } from '@/content/site'
import { Invitation } from '@/components/Sections'
import { meta } from '@/content/seo'
export const metadata = meta(
  '/services',
  'Makeup Services',
  'Explore Bridal Makeup, Hair Styling, Saree Draping, HD Makeup, Natural Makeup, Airbrush Makeup and special occasion looks. Enquire for pricing.',
)
export default function Services() {
  return (
    <>
      <section className="wrap pad center">
        <div className="intro">
          <Kicker>{campaign}</Kicker>
          <h1>
            Makeup <em>Services</em>
          </h1>
        </div>
        <Catalogue />
      </section>
      <Invitation />
    </>
  )
}
