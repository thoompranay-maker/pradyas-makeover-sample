import Link from 'next/link'
import { brand, featured, nav, reviews } from '@/content/site'
import { Logo, Call } from './ui'
export function Social() {
  return (
    <>
      {brand.whatsappURL && <a href={brand.whatsappURL}>WhatsApp</a>}
      {brand.instagramURL && <a href={brand.instagramURL}>Instagram</a>}
      {brand.mapsURL && <a href={brand.mapsURL}>Google Maps</a>}
      {brand.email && <a href={'mailto:' + brand.email}>{brand.email}</a>}
      {brand.hours && <p>{brand.hours}</p>}
    </>
  )
}
export default function Footer() {
  return (
    <footer className="dark">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Link href="/">
              <Logo />
            </Link>
            <p className="italic">{brand.tagline}</p>
          </div>
          <div>
            <h2>Quick navigation</h2>
            {nav.map(([s, u]) => (
              <Link href={u} key={u}>
                {s}
              </Link>
            ))}
            {reviews.length > 0 && <Link href="/testimonials">Testimonials</Link>}
            <Link href="/faq">FAQs</Link>
          </div>
          <div>
            <h2>Featured services</h2>
            {featured.map((s) => (
              <a key={s.id} href={'/services/#' + s.id}>
                {s.name}
              </a>
            ))}
          </div>
          <div>
            <h2>Enquiries</h2>
            <Call simple />
            <Social />
            <Link href="/privacy">Privacy Policy</Link>
            {brand.bookingPolicies && <Link href="/privacy#policies">Booking Policies</Link>}
            <a href="#top">Back to top ↑</a>
          </div>
        </div>
        <div className="colophon">
          <small>
            © {new Date().getFullYear()} {brand.name}
          </small>
          <span>
            Founder <b>{brand.founder}</b>
          </span>
        </div>
      </div>
    </footer>
  )
}
