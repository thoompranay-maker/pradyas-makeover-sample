import Link from 'next/link'
import {
  ArrowRight,
  ArrowUpRight,
  ArrowDown,
  Flower2,
  Heart,
  Gem,
  MessageCircle,
  NotebookPen,
  CalendarCheck,
  Search,
  Plus,
} from 'lucide-react'
import {
  brand,
  featured,
  call,
  packageLine,
  campaign,
  steps,
  Service,
  services,
  packages,
} from '@/content/site'
import { questions } from '@/content/faq'
import { Booking, Call, Picture, Logo, Kicker } from './ui'

export function Hero() {
  return (
    <section className="hero dark">
      <picture className="hero-image">
        <source
          media="(max-width: 800px)"
          srcSet="/images/bride-small.webp 520w, /images/bride-mobile.webp 872w"
          sizes="100vw"
        />
        <img
          alt="Indian bridal beauty in olive silk, jasmine and antique gold"
          src="/images/hero.webp"
          srcSet="/images/hero-1080.webp 1080w, /images/hero.webp 1672w"
          sizes="100vw"
          width="1672"
          height="941"
          fetchPriority="high"
        />
      </picture>
      <div className="hero-copy center">
        <Logo className="hero-mark" />
        <div className="tag">
          <i />
          {brand.tagline}
          <i />
        </div>
        <h1>
          Your Beauty. Your Moment.
          <br />
          <em>Our Artistry.</em>
        </h1>
        <p>
          From timeless bridal elegance to effortless natural beauty, discover makeup artistry created
          around your features, your personality and your special moments.
        </p>
        <div className="actions">
          <Booking />
          <Link className="btn outline" href="/bridal-packages">
            Explore Bridal Packages
          </Link>
        </div>
        <Link className="announcement" href="/bridal-packages">
          <Gem size={17} />
          {packageLine}
        </Link>
      </div>
      <a className="scroll" href="#featured" aria-label="Scroll to featured services">
        <ArrowDown size={20} />
      </a>
    </section>
  )
}

export function Card({
  s,
  full = false,
  eager = false,
}: {
  s: Service
  full?: boolean
  eager?: boolean
}) {
  const Heading = full ? 'h2' : 'h3'
  return (
    <article id={full ? s.id : undefined} className="service">
      {full ? (
        <div className="frame">
          <Picture id={s.id} alt={s.alt} eager={eager} />
        </div>
      ) : (
        <Link className="frame" href={'/services#' + s.id} aria-label={'Explore ' + s.name}>
          <Picture id={s.id} alt={s.alt} />
        </Link>
      )}
      <Heading>{s.name}</Heading>
      <p>{s.description}</p>
      {full && (
        <>
          <p>
            <strong>Ideal for</strong> {s.occasions}
          </p>
          <p>
            <strong>Make it yours</strong> {s.custom}
          </p>
          {s.price && <p>{s.price}</p>}
        </>
      )}
      <div className="service-links">
        <Link
          className="text-link"
          href={full ? '/contact?service=' + s.id + '&pricing=yes' : '/services#' + s.id}
        >
          {full ? 'Enquire for Pricing' : 'Explore Service'}
          <ArrowRight size={15} />
        </Link>
        <Link
          className="text-link"
          aria-label={'Book your slot now for ' + s.name}
          href={'/contact?service=' + s.id}
        >
          {full ? 'Book your slot now' : 'Book'}
          <ArrowUpRight size={15} />
        </Link>
      </div>
    </article>
  )
}

export function Featured() {
  return (
    <section id="featured" className="wrap pad center">
      <div className="rise intro">
        <Kicker>Featured Services</Kicker>
        <h2>
          Makeup for Every <em>Occasion</em>
        </h2>
        <p className="italic">{campaign}</p>
      </div>
      <div className="grid">
        {featured.map((s) => (
          <Card key={s.id} s={s} />
        ))}
      </div>
      <Link href="/services" className="btn olive end-link">
        Explore All Services <ArrowRight size={17} />
      </Link>
    </section>
  )
}

export function Collection({ page = false }: { page?: boolean }) {
  const Heading = page ? 'h1' : 'h2'
  return (
    <section className="collection dark pad">
      <div className="wrap split">
        <div className="arch">
          <Picture
            id="collection"
            alt="Jasmine, bronze eye makeup and garnet silk in a bridal editorial"
            eager={page}
          />
        </div>
        <div className="rise prose">
          <Kicker>The Bridal Collection</Kicker>
          <Heading>
            A Beautiful Beginning <em>to Your Forever</em>
          </Heading>
          <p>
            Your wedding day deserves a look that feels unmistakably you. Explore bridal makeup
            possibilities designed around your celebrations, personal style, attire and beauty
            preferences.
          </p>
          <strong className="announcement">
            <Gem size={18} />
            {packageLine}
          </strong>
          <div className="actions">
            {page ? (
              <Booking href="/contact?bridal=yes" label="Enquire About Bridal Packages" />
            ) : (
              <Link className="btn gold" href="/bridal-packages">
                Explore Bridal Packages <ArrowRight size={17} />
              </Link>
            )}
            <Link className="text-link" href="/bridal-packages#planner">
              Find Your Bridal Look <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export function BridalOptions() {
  return (
    <section className="wrap pad center">
      <div className="intro">
        <Kicker>Wedding celebrations</Kicker>
        <h2>
          Bridal Makeup <em>Services</em>
        </h2>
      </div>
      <div className="bridal-grid">
        {services.slice(0, 4).map((s) => (
          <Link href={'/services#' + s.id} key={s.id}>
            <div className="frame">
              <Picture id={s.id} alt={s.alt} />
            </div>
            <h3>
              {s.name} <ArrowUpRight size={17} />
            </h3>
          </Link>
        ))}
      </div>
      {packages.map((p, i) => (
        <article className="split package" key={p.name}>
          <Picture id={p.photo} alt={p.name} />
          <div>
            <h3>{p.name}</h3>
            <dl>
              {Object.entries({
                Price: p.price,
                'Makeup technique': p.technique,
                Looks: p.looks,
                'Included services': p.includedServices.join(', '),
                'Hair Styling': p.hairStyling,
                'Saree Draping': p.sareeDraping,
                'Trial availability': p.trialAvailability,
                'Additional services': p.additionalServices.join(', '),
                'Travel charges': p.travelCharges,
                'Booking conditions': p.bookingConditions,
              }).map(([key, v]) =>
                v ? (
                  <div key={key}>
                    <dt>{key}</dt>
                    <dd>{v}</dd>
                  </div>
                ) : null,
              )}
            </dl>
            <Booking href={'/contact?bridal=yes&package=' + i} label="Enquire about this package" />
          </div>
        </article>
      ))}
      <div className="narrow inquiry">
        <Kicker>{packageLine}</Kicker>
        <p>
          Discover the bridal makeup options available for your wedding celebrations. Contact{' '}
          {brand.name} to discuss your preferred look, event dates, package inclusions and personalized
          quotation.
        </p>
        <div className="actions">
          <Booking href="/contact?bridal=yes" label="Enquire About Bridal Packages" />
          <Call />
        </div>
      </div>
    </section>
  )
}

export function Artist({ page = false }: { page?: boolean }) {
  const Heading = page ? 'h1' : 'h2'
  return (
    <section className="pad wrap artist">
      <div className="split">
        <div className="rise prose">
          <Kicker>Meet the Artist</Kicker>
          <Heading>{brand.founder}</Heading>
          <p className="italic">Founder of {brand.name}</p>
          {brand.intro.slice(0, page ? 3 : 1).map((line) => (
            <p key={line}>{line}</p>
          ))}
          {page ? (
            <blockquote>“{brand.tagline}”</blockquote>
          ) : (
            <Link className="text-link" href="/about">
              About the Artist <ArrowRight size={17} />
            </Link>
          )}
        </div>
        <figure className="portrait">
          <Picture
            id={brand.founderPhoto || 'brush'}
            alt={brand.founderPhoto ? brand.founder : 'A blush brush touching a bridal model’s cheek'}
            eager={page}
          />
          <Logo />
          {!brand.founderPhoto && <figcaption>Bridal makeup study · Editorial image</figcaption>}
        </figure>
      </div>
      <div className="values">
        {[Flower2, Gem, Heart].map((Icon, i) => (
          <div key={i}>
            <Icon />
            <span>Real {['Techniques', 'Transformations', 'Confidence'][i]}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
export function Studio() {
  return (
    <section className="studio dark">
      <img
        src="/images/studio.webp"
        srcSet="/images/studio-1080.webp 1080w, /images/studio.webp 1672w"
        sizes="100vw"
        loading="lazy"
        width="1672"
        height="941"
        alt="Campaign still life of a sunlit gold mirror, brushes and palettes on an ivory vanity"
      />
      <div className="wrap pad">
        <div className="prose rise">
          <Logo />
          <h2>
            The Beauty <em>Experience</em>
          </h2>
          <p>
            From choosing the right finish to bringing together the final details of your look, discover
            the artistry behind {brand.name}.
          </p>
          <Link className="text-link" href="/services">
            Discover the services <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  )
}

export function Journey() {
  return (
    <section className="pad wrap center">
      <div className="intro">
        <Kicker>How to Book</Kicker>
        <h2>
          Your Booking <em>Journey</em>
        </h2>
      </div>
      <ol className="steps">
        {steps.map(([title, copy], i) => {
          const Icon = [Search, NotebookPen, MessageCircle, CalendarCheck][i]
          return (
            <li key={title}>
              <span>
                <Icon />
              </span>
              <h3>
                0{i + 1} &nbsp; {title}
              </h3>
              <p>{copy}</p>
            </li>
          )
        })}
      </ol>
      <Link href="/contact" className="btn olive end-link">
        Book Your Slot Now <ArrowUpRight size={17} />
      </Link>
    </section>
  )
}

export function FAQs({ page = false }: { page?: boolean }) {
  const Heading = page ? 'h1' : 'h2'
  return (
    <section className="faq pad">
      <div className="wrap split">
        <div>
          <Kicker>FAQs</Kicker>
          <Heading>
            Frequently Asked <em>Questions</em>
          </Heading>
          {page ? (
            <Call simple />
          ) : (
            <Link className="text-link" href="/faq">
              View all FAQs <ArrowRight size={18} />
            </Link>
          )}
        </div>
        <div>
          {(page ? questions : [0, 2, 4, 10, 11].map((i) => questions[i])).map(([q, a]) => (
            <details key={q}>
              <summary>
                {q}
                <Plus size={18} />
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Invitation() {
  return (
    <section className="dark invite center pad">
      <div className="wrap rise">
        <Kicker>Makeup Bookings Open</Kicker>
        <h2>
          Let’s Create Your <em>Perfect Look</em>
        </h2>
        <p>Tell us about your special occasion and let’s explore a look that feels beautifully you.</p>
        <div className="actions">
          <Booking />
          <Call />
        </div>
      </div>
    </section>
  )
}
