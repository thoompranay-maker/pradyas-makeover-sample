'use client'
import { useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Expand, X } from 'lucide-react'
import { looks, tags } from '@/content/gallery'
import { comparisons } from '@/content/site'
import { Filters, Kicker, Picture, photo } from './ui'
function Comparison({ item }: { item: (typeof comparisons)[number] }) {
  const [percent, set] = useState(50)
  return (
    <figure className="comparison">
      <div>
        <img src={item.after} alt={item.label + ' after makeup'} />
        <img
          style={{ clipPath: 'inset(0 ' + (100 - percent) + '% 0 0)' }}
          src={item.before}
          alt={item.label + ' before makeup'}
        />
      </div>
      <figcaption>{item.label}</figcaption>
      <label>
        After{' '}
        <input
          type="range"
          aria-label="Percentage of before photograph visible"
          min="0"
          max="100"
          value={percent}
          onChange={(e) => set(+e.target.value)}
        />{' '}
        Before
      </label>
    </figure>
  )
}
export default function Gallery({ preview = false }: { preview?: boolean }) {
  const [active, set] = useState(tags[0])
  const [index, select] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null)
  const touch = useRef([0, 0])
  const list = preview
    ? looks.slice(0, 5)
    : looks.filter((l) => active === tags[0] || l.tags.includes(active))
  const item = list[index]
  function move(delta: number) {
    select((i) => (i + delta + list.length) % list.length)
  }
  const Heading = preview ? 'h2' : 'h1'
  const availableTags = tags.filter((t, i) => !i || looks.some((l) => l.tags.includes(t)))
  if (!looks.length) return null
  return (
    <section className={'gallery center pad ' + (preview ? 'preview' : '')}>
      <div className="wrap">
        <div className="intro">
          <Kicker>{preview ? 'Gallery' : 'Beauty Gallery'}</Kicker>
          <Heading>
            The Art of <em>Transformation</em>
          </Heading>
          <p className="italic">Explore the details behind every beautiful look.</p>
          {list.some((l) => !l.consentedClient) && (
            <p className="note">
              AI-generated editorial inspiration. Only images marked “Client work” show client results.
            </p>
          )}
        </div>
        {!preview && (
          <Filters
            options={availableTags}
            active={active}
            onChange={(v) => {
              set(v)
              select(0)
            }}
            label="Filter looks"
          />
        )}
        <p className="sr" aria-live="polite">
          {list.length} looks
        </p>
        <div className="masonry" key={active}>
          {list.map((l, i) => (
            <button
              className="frame"
              key={l.img}
              aria-haspopup="dialog"
              aria-label={'View ' + l.caption}
              onClick={() => {
                select(i)
                dialog.current?.showModal()
              }}
            >
              <Picture id={l.img} alt={l.caption} eager={!preview && i < 3} />
              <Expand />
              {l.consentedClient && <small>Client work</small>}
            </button>
          ))}
        </div>
        {preview ? (
          <Link href="/gallery" className="btn olive end-link">
            Explore the Gallery <ArrowRight size={16} />
          </Link>
        ) : (
          comparisons.filter((c) => c.consent).map((c) => <Comparison key={c.label} item={c} />)
        )}
      </div>
      {item && (
        <dialog
          className="lightbox dark"
          ref={dialog}
          aria-label="Look gallery"
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') move(-1)
            if (e.key === 'ArrowRight') move(1)
          }}
        >
          <button className="close" aria-label="Close gallery" onClick={() => dialog.current?.close()}>
            <X />
          </button>
          {list.length > 1 && (
            <>
              <button className="prev" aria-label="Previous look" onClick={() => move(-1)}>
                <ArrowLeft />
              </button>
              <button className="next" aria-label="Next look" onClick={() => move(1)}>
                <ArrowRight />
              </button>
            </>
          )}
          <div
            className="slide"
            onTouchStart={(e) => {
              touch.current = [e.touches[0].clientX, e.touches[0].clientY]
            }}
            onTouchEnd={(e) => {
              const dx = e.changedTouches[0].clientX - touch.current[0],
                dy = e.changedTouches[0].clientY - touch.current[1]
              if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1)
            }}
          >
            <img key={item.img} src={photo(item.img)} alt={item.caption} loading="lazy" />
            <div aria-live="polite">
              <small>
                {index + 1} / {list.length} ·{' '}
                {item.consentedClient ? 'Client work' : 'AI editorial inspiration'}
              </small>
              <h3>{item.caption}</h3>
            </div>
            <Link
              className="btn gold"
              href={'/contact?look=' + encodeURIComponent(item.img) + '&service=' + item.service}
              onClick={() => dialog.current?.close()}
            >
              Enquire About This Look
            </Link>
          </div>
        </dialog>
      )}
    </section>
  )
}
