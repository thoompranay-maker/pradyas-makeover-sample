import Link from 'next/link'
import { ArrowUpRight, CalendarDays, Phone } from 'lucide-react'
import { brand, bookingLabel, call, byline } from '@/content/site'
export function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={'logo ' + className}>
      <picture>
        <source type="image/svg+xml" srcSet="/brand/Pradyas-Makeover-Master.svg" />
        <img src="/brand/master.png" alt={brand.name + ' ' + byline} width="1600" height="1600" />
      </picture>
    </span>
  )
}
export function Booking({
  href = '/contact',
  label = bookingLabel,
  calendar = false,
}: {
  href?: string
  label?: string
  calendar?: boolean
}) {
  return (
    <Link href={href} className="btn gold">
      {calendar && <CalendarDays size={17} />} {label}
      {!calendar && <ArrowUpRight size={18} />}
    </Link>
  )
}
export function Call({ simple = false }: { simple?: boolean }) {
  return (
    <a className={simple ? 'call' : 'btn outline'} href={call}>
      <Phone size={17} />
      {simple ? '' : 'Call '}
      {brand.phone}
    </a>
  )
}
export function Kicker({ children }: { children: React.ReactNode }) {
  return <div className="kicker">{children}</div>
}
export function photo(id: string) {
  return id.startsWith('/') ? id : '/images/' + id + '.webp'
}
export function Picture({ id, alt, eager = false }: { id: string; alt: string; eager?: boolean }) {
  return (
    <img
      src={photo(id)}
      alt={alt}
      width="550"
      height="690"
      className="photo"
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
    />
  )
}
export function Filters({
  options,
  active,
  onChange,
  label,
}: {
  options: string[]
  active: string
  onChange: (s: string) => void
  label: string
}) {
  return (
    <div role="group" aria-label={label} className="filters">
      {options.map((s) => (
        <button key={s} aria-pressed={s === active} onClick={() => onChange(s)}>
          {s}
        </button>
      ))}
    </div>
  )
}
