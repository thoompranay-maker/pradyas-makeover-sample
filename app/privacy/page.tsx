import { brand } from '@/content/site'
import { meta } from '@/content/seo'
import { destination } from '@/content/destination'
import { Call } from '@/components/ui'
export const metadata = meta(
  '/privacy',
  'Privacy Policy',
  'How your enquiry details and preferences are used when you contact ' + brand.name + '.',
)
export const dynamic = 'force-static'
export default function Privacy() {
  return (
    <section className="pad narrow prose policy">
      <h1>Privacy Policy</h1>
      <h2>Booking details</h2>
      <p>
        {destination()
          ? 'When you submit the form, we share your contact information, event details and preferences with the configured booking provider to respond to your enquiry. The website does not keep a separate database of your submissions.'
          : 'Your booking form stays in your browser. Preparing an enquiry does not send it to the artist. You choose which information to share when you call or paste your summary elsewhere.'}
      </p>
      <p>
        We use the details you provide to discuss your event, availability, prices and any appointment
        you choose to arrange. Please leave sensitive medical or payment information out of your
        enquiry.
      </p>
      <h2>Your device</h2>
      <p>
        The bridal planner runs on your device. If you transfer your plan to the form, this tab
        temporarily holds your preferences until the form reads them or you close the tab. Copying a
        summary places its contents on your device’s clipboard.
      </p>
      <p>
        This site uses no advertising trackers. The hosting service may process network details to
        deliver pages and protect the site. Your phone provider handles calls you place.
      </p>
      <h2>Contact and choices</h2>
      <p>
        To withdraw permission to contact you, ask how long your information is held, or request access,
        corrections or deletion, call {brand.name}.
      </p>
      <Call simple />
      {brand.bookingPolicies && (
        <>
          <h2 id="policies">Booking policies</h2>
          <p>{brand.bookingPolicies}</p>
        </>
      )}
    </section>
  )
}
