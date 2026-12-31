'use client'
import { useState, useEffect } from 'react'
import { filters, services, findService } from '@/content/site'
import { Filters } from './ui'
import { Card } from './Sections'
export default function Catalogue() {
  const [active, set] = useState('All Services')
  useEffect(() => {
    function show() {
      const id = location.hash.slice(1)
      if (!findService(id)) return
      set('All Services')
      requestAnimationFrame(() =>
        document.getElementById(id)?.scrollIntoView({ block: 'start', behavior: 'instant' }),
      )
    }
    show()
    window.addEventListener('hashchange', show)
    return () => window.removeEventListener('hashchange', show)
  }, [])
  const results = services.filter((s) => active === 'All Services' || filters[s.category] === active)
  return (
    <>
      <Filters
        label="Service categories"
        options={['All Services', ...filters]}
        active={active}
        onChange={(s) => {
          set(s)
          history.replaceState(null, '', location.pathname)
        }}
      />
      <span aria-live="polite" className="sr">
        {results.length} services shown
      </span>
      <div key={active} className="grid catalogue">
        {results.map((s, i) => (
          <Card key={s.id} s={s} full eager={i < 3} />
        ))}
      </div>
    </>
  )
}
