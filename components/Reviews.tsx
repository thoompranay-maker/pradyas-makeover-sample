'use client'
import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { reviews } from '@/content/site'
export default function Reviews({ page = false }: { page?: boolean }) {
  const [i, change] = useState(0)
  const r = reviews[i],
    Heading = page ? 'h1' : 'h2'
  if (!r) return null
  return (
    <section className="center reviews pad narrow">
      <Heading>
        Words from Our <em>Clients</em>
      </Heading>
      <p>Beautiful moments, shared in their own words.</p>
      <div aria-live="polite">
        {r.consentedPhoto && <img src={r.consentedPhoto} alt={r.name} width="88" height="88" />}
        <blockquote>“{r.review}”</blockquote>
        <p>
          {r.name} · {r.service}
        </p>
        {r.verifiedRating && <p>{r.verifiedRating} / 5</p>}
        {r.sourceURL && (
          <a className="text-link" href={r.sourceURL}>
            Read original
          </a>
        )}
      </div>
      {reviews.length > 1 && (
        <div className="actions">
          <button
            aria-label="Previous review"
            onClick={() => change((i + reviews.length - 1) % reviews.length)}
          >
            <ArrowLeft />
          </button>
          <button aria-label="Next review" onClick={() => change((i + 1) % reviews.length)}>
            <ArrowRight />
          </button>
        </div>
      )}
      {!page && (
        <Link href="/testimonials" className="text-link">
          All testimonials
        </Link>
      )}
    </section>
  )
}
