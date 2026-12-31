import { findService, occasions } from './site'
export const today = () =>
  new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Kolkata' }).format(new Date())
export const labels = {
  name: 'Full Name',
  mobile: 'Mobile Number',
  email: 'Email Address',
  occasion: 'Occasion',
  service: 'Required Makeup Service',
  bridal: 'Bridal Package Enquiry',
  date: 'Event Date',
  time: 'Preferred Time',
  location: 'Event Location',
  people: 'Number of People',
  notes: 'Additional Requirements',
  consent: 'Consent to be contacted',
}
export const blank = {
  name: '',
  mobile: '',
  email: '',
  occasion: '',
  service: '',
  bridal: false,
  date: '',
  time: '',
  location: '',
  people: '1',
  notes: '',
  consent: false,
  website: '',
}
export type Data = typeof blank
export type Errors = Partial<Record<keyof Data, string>>
export function validate(d: Data) {
  const errors: Errors = {}
  if (d.name.trim().length < 2 || d.name.length > 100 || !/[\p{L}]/u.test(d.name))
    errors.name = 'Enter your full name.'
  if (!/^\+?[\d ()-]{7,24}$/.test(d.mobile.trim()) || !/^\d{7,15}$/.test(d.mobile.replace(/\D/g, '')))
    errors.mobile = 'Enter a valid mobile number with 7 to 15 digits.'
  if (d.email && (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email) || d.email.length > 160))
    errors.email = 'Enter a valid email or leave this blank.'
  if (!occasions.includes(d.occasion)) errors.occasion = 'Choose your occasion.'
  if (!findService(d.service) && d.service !== 'discuss')
    errors.service = 'Choose a service or ask for guidance.'
  const parsed = Date.parse(d.date)
  if (
    !/^\d{4}-\d\d-\d\d$/.test(d.date) ||
    !Number.isFinite(parsed) ||
    new Date(parsed).toISOString().slice(0, 10) !== d.date ||
    d.date < today()
  )
    errors.date = 'Choose today or a future event date.'
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(d.time)) errors.time = 'Choose a preferred time.'
  if (d.location.trim().length < 2 || d.location.length > 150)
    errors.location = 'Enter the event venue or town.'
  if (!/^[1-9]\d{0,2}$/.test(d.people)) errors.people = 'Enter a whole number from 1 to 999.'
  if (d.notes.length > 1200) errors.notes = 'Use 1,200 characters or fewer.'
  if (!d.consent) errors.consent = 'Please confirm we can contact you about this enquiry.'
  if (d.website) errors.website = 'Unable to process this request.'
  return errors
}
export function isData(x: unknown): x is Data {
  if (!x || typeof x !== 'object' || Array.isArray(x)) return false
  const record = x as Record<string, unknown>
  return (
    Object.keys(record).length === Object.keys(blank).length &&
    Object.entries(blank).every(([k, v]) => Object.hasOwn(record, k) && typeof record[k] === typeof v)
  )
}
