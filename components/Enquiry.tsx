'use client'
import { useSearchParams } from 'next/navigation'
import { useEffect, useState, useRef } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { services, occasions, brand, packages, findService } from '@/content/site'
import { looks } from '@/content/gallery'
import { blank, labels, validate, today, type Data, type Errors } from '@/content/booking'
import { Call } from './ui'
import Copy from './Copy'
export default function Enquiry({ online }: { online: boolean }) {
  const query = useSearchParams(),
    key = query.toString()
  const [hydrated, ready] = useState(false)
  const [d, set] = useState<Data>(blank)
  const [errors, show] = useState<Errors>({})
  const [stage, change] = useState<'edit' | 'pending' | 'prepared' | 'accepted' | 'error'>('edit')
  const result = useRef<HTMLDivElement>(null)
  const loadedKey = useRef<string | null>(null)
  useEffect(() => {
    if (loadedKey.current === key) return
    loadedKey.current = key
    ready(true)
    const q = new URLSearchParams(key)
    const look = looks.find((l) => l.img === q.get('look'))
    const pack = q.has('package') ? packages[Number(q.get('package'))] : undefined
    const bridal = q.get('bridal') === 'yes'
    const service = findService(q.get('service') || '')?.id || look?.service || (bridal ? 'bridal' : '')
    const notes = look
      ? 'I’m interested in this look — ' + look.caption + '.'
      : pack
        ? 'I would like to discuss ' + pack.name + '.'
        : q.has('pricing')
          ? 'Please share pricing for this service.'
          : ''
    let plan: Partial<Data> = {}
    if (q.has('planner'))
      try {
        const raw = sessionStorage.getItem('bridal-preferences')
        if (raw) {
          sessionStorage.removeItem('bridal-preferences')
          const v = JSON.parse(raw)
          plan = {
            occasion: v.occasion,
            date: v.date,
            location: v.location,
            people: v.people,
            notes: v.notes,
          }
        }
      } catch {}
    set({
      ...blank,
      service,
      bridal,
      occasion: bridal ? 'Wedding' : service === 'haldi' ? 'Haldi' : '',
      notes,
      ...plan,
    })
    change('edit')
    show({})
  }, [key])
  useEffect(() => {
    if (['prepared', 'accepted', 'error'].includes(stage)) result.current?.focus()
  }, [stage])
  const summary = [
    'Enquiry for ' + brand.name,
    ...(Object.keys(labels) as (keyof typeof labels)[])
      .filter((k) => d[k] !== '')
      .map(
        (k) =>
          labels[k] +
          ' — ' +
          (k === 'service'
            ? findService(d.service)?.name || 'Please advise'
            : typeof d[k] === 'boolean'
              ? d[k]
                ? 'Yes'
                : 'No'
              : d[k]),
      ),
  ].join('\n')
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (stage === 'pending') return
    const err = validate(d)
    show(err)
    const first = Object.keys(err)[0]
    if (first) {
      document.getElementById(first)?.focus()
      return
    }
    if (!online) {
      change('prepared')
      return
    }
    change('pending')
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(d),
        signal: AbortSignal.timeout(12000),
      })
      if (res.status === 202 && (await res.json()).accepted === true) {
        change('accepted')
        set(blank)
        return
      }
    } catch {}
    change('error')
  }
  function update(k: keyof Data, value: string | boolean) {
    set({ ...d, [k]: value })
    show({ ...errors, [k]: undefined })
    change('edit')
  }
  function field(k: keyof typeof labels) {
    const check = k === 'consent' || k === 'bridal'
    const required = !['email', 'notes', 'bridal'].includes(k)
    const attributes = {
      id: k,
      name: k,
      required,
      'aria-invalid': !!errors[k],
      'aria-describedby': errors[k] ? k + '-error' : undefined,
    }
    const v = String(d[k])
    const props = {
      ...attributes,
      value: v,
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
        update(k, e.target.value),
    }
    const type =
      (
        { mobile: 'tel', email: 'email', time: 'time', date: 'date', people: 'number' } as Record<
          string,
          string
        >
      )[k] || 'text'
    return (
      <div
        className={(check || k === 'service' || k === 'notes' ? 'wide ' : '') + (check ? 'check' : '')}
        key={k}
      >
        {check && (
          <input
            {...attributes}
            type="checkbox"
            checked={Boolean(d[k])}
            onChange={(e) => update(k, e.target.checked)}
          />
        )}
        <label htmlFor={k}>
          {k === 'consent' ? 'I consent to being contacted about my enquiry.' : labels[k]}
          {required ? ' *' : k === 'email' ? ' (optional)' : ''}
        </label>
        {check ? null : k === 'notes' ? (
          <textarea {...props} rows={3} maxLength={1200} />
        ) : k === 'service' || k === 'occasion' ? (
          <select {...props}>
            <option value="">Please select</option>
            {k === 'service' ? (
              <>
                {services.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
                <option value="discuss">Help me decide</option>
              </>
            ) : (
              occasions.map((s) => <option key={s}>{s}</option>)
            )}
          </select>
        ) : (
          <input
            {...props}
            autoComplete={k === 'name' ? 'name' : type === 'email' || type === 'tel' ? type : 'off'}
            type={type}
            min={k === 'date' ? today() : k === 'people' ? 1 : undefined}
            max={k === 'people' ? 999 : undefined}
            maxLength={k === 'location' ? 150 : k === 'email' ? 160 : k === 'mobile' ? 24 : 100}
          />
        )}
        {errors[k] && (
          <span id={k + '-error'} role="alert">
            {errors[k]}
          </span>
        )}
      </div>
    )
  }
  return (
    <div className="form-box" id="enquiry">
      {stage === 'accepted' ? (
        <div tabIndex={-1} ref={result} role="status">
          <h2>Enquiry received</h2>
          <p>Your appointment still needs direct confirmation from {brand.name}.</p>
          <Call simple />
        </div>
      ) : (
        <>
          <h2>Booking enquiry</h2>
          <p>
            {online
              ? 'Send your event details for discussion. An enquiry does not reserve a date.'
              : 'Prepare your details here, then call the artist. This form stays on your device and does not send or reserve a booking.'}
          </p>
          <small>* Required fields</small>
          <form method="post" noValidate onSubmit={submit}>
            <fieldset disabled={!hydrated || stage === 'pending'} className="fields">
              <input
                type="text"
                tabIndex={-1}
                className="trap"
                aria-hidden="true"
                aria-label="Leave blank"
                autoComplete="off"
                id="website"
                name="website"
                value={d.website}
                onChange={(e) => update('website', e.target.value)}
              />
              {(Object.keys(labels) as (keyof typeof labels)[]).map(field)}
            </fieldset>
            {errors.website && <p role="alert">{errors.website}</p>}
            <div className="form-actions">
              <button className="btn olive" type="submit" disabled={!hydrated || stage === 'pending'}>
                {stage === 'pending' ? 'Sending…' : online ? 'Send Booking Enquiry' : 'Prepare Enquiry'}
                <ArrowRight size={16} />
              </button>
              <Link className="text-link" href="/privacy">
                Privacy Policy
              </Link>
            </div>
          </form>
          {(stage === 'prepared' || stage === 'error') && (
            <div className="result" tabIndex={-1} ref={result}>
              <h3>{stage === 'error' ? 'Delivery unverified' : 'Your enquiry is ready to copy'}</h3>
              <p role="status">
                {stage === 'error'
                  ? 'We couldn’t verify receipt. Please call the artist to check before resending.'
                  : 'Nothing has been sent. Call the artist to discuss your details.'}{' '}
                Your date is not reserved.
              </p>
              <pre>{summary}</pre>
              <div className="actions">
                <Copy text={summary} label="Copy Enquiry" />
                <Call />
              </div>
            </div>
          )}
        </>
      )}
    </div>
  )
}
