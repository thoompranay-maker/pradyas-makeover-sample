import { Suspense } from 'react'
import { brand, bookingLabel } from '@/content/site'
import { destination } from '@/content/destination'
import { meta } from '@/content/seo'
import { Kicker, Logo, Call } from '@/components/ui'
import { Social } from '@/components/Footer'
import Enquiry from '@/components/Enquiry'
export const dynamic = 'force-static'
export const metadata = meta(
  '/contact',
  'Contact & Booking',
  'Call ' +
    brand.phone +
    ' to discuss your event, check your date and enquire about makeup with ' +
    brand.founder +
    '.',
)
export default function Contact() {
  return (
    <section className="dark contact pad">
      <div className="wrap split">
        <div className="prose">
          <Logo />
          <Kicker>Makeup Bookings Open</Kicker>
          <h1>
            Let’s Create Your <em>Perfect Look</em>
          </h1>
          <p>
            Tell us about your special occasion and let’s explore a look that feels beautifully you.
          </p>
          <strong className="announcement">{bookingLabel}</strong>
          <Call simple />
          <Social />
        </div>
        <Suspense fallback={<p>Preparing your form…</p>}>
          <Enquiry online={!!destination()} />
        </Suspense>
      </div>
    </section>
  )
}
