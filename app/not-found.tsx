import Link from 'next/link'
export default function Missing() {
  return (
    <section className="pad center">
      <h1>Page unavailable</h1>
      <Link className="btn olive" href="/">
        Return home
      </Link>
    </section>
  )
}
