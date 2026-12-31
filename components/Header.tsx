'use client'
import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { Menu, X, Phone, ArrowUp } from 'lucide-react'
import { nav, reviews, call, brand } from '@/content/site'
import { Logo, Booking } from './ui'
export default function Header() {
  const path = usePathname().replace(/\/$/, '') || '/'
  const [solid, setSolid] = useState(false)
  const modal = useRef<HTMLDialogElement>(null)
  const links = (list: string[][]) =>
    list.map(([text, url]) => (
      <Link
        key={url}
        href={url}
        aria-current={path === url ? 'page' : undefined}
        onClick={() => modal.current?.close()}
      >
        {text}
      </Link>
    ))
  useEffect(() => {
    function scroll() {
      setSolid(window.scrollY > 45)
    }
    scroll()
    window.addEventListener('scroll', scroll, { passive: true })
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('seen')
            observer.unobserve(e.target)
          }
        }),
      { rootMargin: '0px 0px 60px' },
    )
    document.querySelectorAll('.rise').forEach((e) => observer.observe(e))
    modal.current?.close()
    return () => {
      window.removeEventListener('scroll', scroll)
      observer.disconnect()
    }
  }, [path])
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className={path === '/' && !solid ? 'header over' : 'header'}>
        <div className="header-row">
          <Link href="/" aria-label={brand.name + ' home'}>
            <Logo />
          </Link>
          <nav className="links" aria-label="Main">
            {links(nav)}
          </nav>
          <div className="header-action">
            {path === '/contact' ? (
              <a className="btn gold" href={call}>
                <Phone size={16} />
                Call {brand.phone}
              </a>
            ) : (
              <Booking calendar />
            )}
            <button
              className="hamburger"
              aria-label="Open navigation"
              aria-haspopup="dialog"
              onClick={() => modal.current?.showModal()}
            >
              <Menu />
            </button>
          </div>
        </div>
      </header>
      <dialog className="mobile-nav dark" ref={modal} aria-label="Site navigation">
        <button className="close" aria-label="Close navigation" onClick={() => modal.current?.close()}>
          <X />
        </button>
        <Logo />
        <nav aria-label="Mobile">
          {links([
            ...nav,
            ...(reviews.length ? [['Testimonials', '/testimonials']] : []),
            ['FAQs', '/faq'],
          ])}
        </nav>
        <a className="btn outline" href={call}>
          <Phone size={16} />
          Call {brand.phone}
        </a>
      </dialog>
      <button
        aria-label="Back to top"
        className={'up ' + (solid ? 'shown' : '')}
        onClick={() => {
          window.scrollTo(0, 0)
          document.querySelector<HTMLElement>('.header a')?.focus({ preventScroll: true })
        }}
      >
        <ArrowUp size={19} />
      </button>
    </>
  )
}
