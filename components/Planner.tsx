'use client'
import { useState, useRef } from 'react'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import { occasions } from '@/content/site'
import { Call, Kicker } from './ui'
import Copy from './Copy'
import { today } from '@/content/booking'
const titles = [
  'Choose your occasion',
  'Choose your preferred look',
  'Choose your preferred makeup finish',
  'Select additional interests',
  'Your event preferences',
  'Your bridal look',
]
const options = [
  occasions,
  [
    'Soft and Natural',
    'Traditional Bridal',
    'Soft Glam',
    'Bold and Glamorous',
    'Contemporary Elegance',
    'Help Me Decide',
  ],
  ['Natural', 'Matte', 'Glossy', 'HD', 'Airbrush', 'Need Artist Recommendation'],
  ['Hair Styling', 'Saree Draping', 'Bridesmaid Makeup', 'Groom Makeover'],
]
export default function Planner() {
  const [transferError, report] = useState(false)
  const [step, go] = useState(0)
  const [p, set] = useState<string[][]>([[], [], [], []])
  const [event, update] = useState({ date: '', location: '', people: '1', other: '' })
  const title = useRef<HTMLHeadingElement>(null)
  const summary = [
    'Bridal look preferences',
    'Occasion — ' + p[0],
    'Look — ' + p[1],
    'Finish — ' + p[2],
    'Additional interests — ' + (p[3].join(', ') || 'None selected'),
    'Date — ' + (event.date || 'To discuss'),
    'Location — ' + (event.location || 'To discuss'),
    'People — ' + (event.people || 'To discuss'),
    'Other details — ' + (event.other || 'None'),
  ].join('\n')
  function transfer() {
    try {
      sessionStorage.setItem(
        'bridal-preferences',
        JSON.stringify({
          occasion: p[0][0],
          date: event.date,
          location: event.location,
          people: event.people,
          notes: summary,
        }),
      )
      location.assign('/contact/?bridal=yes&planner=yes')
    } catch {
      report(true)
    }
  }
  function jump(i: number) {
    go(i)
    requestAnimationFrame(() => {
      title.current?.focus({ preventScroll: true })
      document.getElementById('planner')?.scrollIntoView({ block: 'start' })
    })
  }
  return (
    <section id="planner" className="pad planner center">
      <div className="narrow">
        <Kicker>Bridal Look Planner</Kicker>
        <h2>
          Find Your <em>Bridal Look</em>
        </h2>
        <p>
          These preferences are for discussion only. They don’t confirm package inclusions,
          availability, pricing or an appointment.
        </p>
        <div className="progress">
          {Array.from({ length: 5 }, (_, i) => (
            <button
              key={i}
              aria-label={'Edit step ' + (i + 1)}
              aria-current={step === i ? 'step' : undefined}
              disabled={step < i}
              onClick={() => jump(i)}
            >
              {step > i ? <Check size={16} /> : i + 1}
            </button>
          ))}
        </div>
        <h3 ref={title} tabIndex={-1}>
          {titles[step]}
        </h3>
        {step < 5 ? (
          <form
            onSubmit={(e) => {
              e.preventDefault()
              jump(step + 1)
            }}
          >
            {step < 4 ? (
              <div className="options" role="group" aria-label={titles[step]}>
                {options[step].map((v) => {
                  const selected = p[step].includes(v)
                  return (
                    <button
                      key={v}
                      type="button"
                      aria-pressed={selected}
                      onClick={() =>
                        set(
                          p.map((x, i) =>
                            i !== step
                              ? x
                              : step === 3
                                ? selected
                                  ? x.filter((y) => y !== v)
                                  : [...x, v]
                                : [v],
                          ),
                        )
                      }
                    >
                      {selected && <Check size={16} />}
                      {v}
                    </button>
                  )
                })}
              </div>
            ) : (
              <div className="fields">
                <label>
                  Event date
                  <input
                    min={today()}
                    type="date"
                    value={event.date}
                    onChange={(e) => update({ ...event, date: e.target.value })}
                  />
                </label>
                <label>
                  Event location
                  <input
                    maxLength={120}
                    value={event.location}
                    onChange={(e) => update({ ...event, location: e.target.value })}
                  />
                </label>
                <label>
                  Number of people
                  <input
                    type="number"
                    min="1"
                    max="999"
                    value={event.people}
                    onChange={(e) => update({ ...event, people: e.target.value })}
                  />
                </label>
                <label>
                  Additional requirements
                  <textarea
                    maxLength={600}
                    value={event.other}
                    onChange={(e) => update({ ...event, other: e.target.value })}
                  />
                </label>
              </div>
            )}
            <div className="actions">
              {step > 0 && (
                <button className="btn outline" type="button" onClick={() => jump(step - 1)}>
                  <ArrowLeft size={17} /> Back
                </button>
              )}
              <button className="btn olive" disabled={step < 3 && !p[step].length}>
                {step === 4 ? 'Create Summary' : step === 3 && !p[step].length ? 'Skip' : 'Next'}{' '}
                <ArrowRight size={17} />
              </button>
            </div>
          </form>
        ) : (
          <>
            <pre>{summary}</pre>
            <div className="actions">
              <Copy key={summary} label="Copy Summary" text={summary} />
              <Call />
            </div>
            <div className="actions">
              <button className="text-link" onClick={() => jump(0)}>
                Edit preferences
              </button>
              <button className="text-link" onClick={transfer}>
                Use in booking enquiry <ArrowRight size={16} />
              </button>
            </div>
            {transferError && <p role="alert">Storage is unavailable. Copy your summary instead.</p>}
          </>
        )}
      </div>
    </section>
  )
}
