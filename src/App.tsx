import { FormEvent, ReactNode, useEffect, useState } from 'react'
import { site } from './config'
import placeholderLogo from './assets/logo-placeholder.svg'

const list = (g: Record<string, string>) => Object.keys(g).sort().map((k) => g[k])
const logo = list(import.meta.glob<string>('./assets/logo.*', { eager: true, query: '?url', import: 'default' }))[0] ?? placeholderLogo
const heroImg = list(import.meta.glob<string>('./assets/hero/*.{jpg,jpeg,png,webp,avif}', { eager: true, query: '?url', import: 'default' }))[0]
const gallery = list(import.meta.glob<string>('./assets/gallery/*.{jpg,jpeg,png,webp,avif}', { eager: true, query: '?url', import: 'default' }))

const waLink = (msg: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`
const sendWa = (msg: string) => window.open(waLink(msg), '_blank', 'noopener')
const naira = (n: number) => `₦${n.toLocaleString('en-NG')}`
const prettyDate = (d: string) => new Date(d + 'T00:00').toLocaleDateString('en-NG', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
const prettyTime = (t: string) => { const [h, m] = t.split(':').map(Number); return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}` }

function useOpenNow() {
  const calc = () => {
    const t = new Intl.DateTimeFormat('en-GB', { timeZone: site.timezone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(new Date())
    return t >= site.hours.open && t < site.hours.close
  }
  const [open, setOpen] = useState(calc)
  useEffect(() => { const i = setInterval(() => setOpen(calc()), 60000); return () => clearInterval(i) }, [])
  return open
}

const input = 'w-full rounded-lg border border-ink/20 bg-white px-3 py-2.5 text-ink placeholder:text-ink/40'
const btn = 'inline-flex items-center justify-center rounded-full px-6 py-3 font-semibold transition-colors'
const Field = ({ label, error, children }: { label: string; error?: string; children: ReactNode }) => (
  <label className="block">
    <span className="mb-1 block text-sm font-medium">{label}</span>
    {children}
    {error && <span role="alert" className="mt-1 block text-sm text-red-600">{error}</span>}
  </label>
)
const Section = ({ id, className = '', children }: { id: string; className?: string; children: ReactNode }) => (
  <section id={id} className={`px-5 py-16 sm:py-24 ${className}`}><div className="mx-auto max-w-6xl">{children}</div></section>
)

function Header() {
  const links = [['Prices', '#prices'], ['Gallery', '#gallery'], ['Book', '#book'], ['Reviews', '#reviews'], ['Visit', '#visit']]
  return (
    <header className="sticky top-0 z-20 border-b border-ink/10 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <a href="#top" className="flex items-center gap-3 font-display text-lg font-bold">
          <img src={logo} alt="" className="h-9 w-9 rounded-lg object-contain" />{site.name}
        </a>
        <nav className="hidden gap-6 text-sm font-medium md:flex" aria-label="Main">
          {links.map(([l, h]) => <a key={h} href={h} className="hover:text-royal">{l}</a>)}
        </nav>
        <a href={`tel:${site.phoneTel}`} className={`${btn} bg-royal py-2 text-sm text-white hover:bg-ink`}>Call now</a>
      </div>
    </header>
  )
}

function Hero() {
  const open = useOpenNow()
  return (
    <section id="top" className="px-5 pb-16 pt-12 sm:pt-20">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[1.3fr_1fr]">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-mist px-4 py-1.5 text-sm font-medium">
            <span className={`h-2.5 w-2.5 rounded-full ${open ? 'bg-green-500' : 'bg-ink/30'}`} />
            {open ? 'Open now, until 8pm' : 'Closed now, opens at 9am'}
          </p>
          <h1 className="mt-6 font-display text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-7xl">{site.name}</h1>
          <p className="mt-5 max-w-xl text-xl text-ink/80">{site.motto}.</p>
          <p className="mt-2 text-ink/70">{site.address}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#book" className={`${btn} bg-royal text-white hover:bg-ink`}>Book an appointment</a>
            <a href={`tel:${site.phoneTel}`} className={`${btn} border-2 border-royal text-royal hover:bg-sky`}>Call {site.phoneDisplay}</a>
          </div>
        </div>
        <div className="pole mx-auto w-full max-w-sm rounded-t-full p-3">
          <div className="grid aspect-[3/4] place-items-center overflow-hidden rounded-t-full bg-mist">
            {heroImg ? <img src={heroImg} alt={`${site.name} barber at work`} className="h-full w-full object-cover" />
              : <img src={logo} alt={site.name} className="h-32 w-32 object-contain" />}
          </div>
        </div>
      </div>
    </section>
  )
}

function Prices() {
  return (
    <Section id="prices" className="bg-mist">
      <div className="grid gap-10 md:grid-cols-[1fr_1.6fr]">
        <div>
          <h2 className="font-display text-4xl font-bold">Services and prices</h2>
          <p className="mt-3 max-w-sm text-ink/70">Walk in or book ahead. Not sure which style suits you? Ask your barber.</p>
        </div>
        <ul className="divide-y divide-ink/10">
          {site.services.map((s) => (
            <li key={s.name} className="flex items-baseline justify-between gap-4 py-4">
              <div><p className="text-lg font-semibold">{s.name}</p><p className="text-sm text-ink/60">{s.note}</p></div>
              <p className="font-display text-xl font-bold text-royal">{naira(s.price)}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}

function Gallery() {
  return (
    <Section id="gallery">
      <h2 className="font-display text-4xl font-bold">Our work</h2>
      <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3">
        {gallery.length ? gallery.map((src, i) => (
          <img key={src} src={src} alt={`Haircut by ${site.name}, photo ${i + 1}`} loading="lazy" className="aspect-square w-full rounded-xl object-cover" />
        )) : Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="grid aspect-square place-items-center rounded-xl bg-sky p-4 text-center text-sm text-ink/60">
            {i === 0 ? 'Add your photos to src/assets/gallery and they appear here' : ''}
          </div>
        ))}
      </div>
    </Section>
  )
}

function Booking() {
  const [f, setF] = useState({ name: '', date: '', time: '' })
  const [err, setErr] = useState<Record<string, string>>({})
  const set = (k: string) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value })
  const submit = (e: FormEvent) => {
    e.preventDefault()
    const er: Record<string, string> = {}
    if (!f.name.trim()) er.name = 'Enter your name.'
    if (!f.date) er.date = 'Choose a date.'
    if (!f.time) er.time = 'Choose a time.'
    setErr(er)
    if (Object.keys(er).length) return
    sendWa(`Hello ${site.name}, I would like to book an appointment.\nName: ${f.name.trim()}\nDate: ${prettyDate(f.date)}\nTime: ${prettyTime(f.time)}`)
  }
  return (
    <Section id="book" className="bg-ink text-white">
      <div className="grid items-start gap-10 md:grid-cols-2">
        <div>
          <h2 className="font-display text-4xl font-bold">Book your slot</h2>
          <p className="mt-3 max-w-md text-white/80">Pick a date and time. Your request opens in WhatsApp so we can confirm it with you. {site.hours.label}.</p>
          <a href={`tel:${site.phoneTel}`} className="mt-6 inline-block text-lg font-semibold underline underline-offset-4">Prefer to call? {site.phoneDisplay}</a>
        </div>
        <form onSubmit={submit} noValidate className="space-y-4 rounded-2xl bg-white p-6 text-ink">
          <Field label="Your name" error={err.name}><input className={input} value={f.name} onChange={set('name')} autoComplete="name" /></Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Date" error={err.date}><input type="date" className={input} value={f.date} onChange={set('date')} /></Field>
            <Field label="Time" error={err.time}><input type="time" className={input} value={f.time} onChange={set('time')} /></Field>
          </div>
          <button className={`${btn} w-full bg-royal text-white hover:bg-ink`}>Send booking on WhatsApp</button>
        </form>
      </div>
    </Section>
  )
}

function Reviews() {
  const [f, setF] = useState({ name: '', text: '', rating: 5 })
  const [err, setErr] = useState('')
  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!f.name.trim() || !f.text.trim()) return setErr('Add your name and a short review.')
    setErr('')
    sendWa(`Hello ${site.name}, I would like to leave a review.\nRating: ${f.rating}/5\nName: ${f.name.trim()}\nReview: ${f.text.trim()}`)
  }
  return (
    <Section id="reviews">
      <h2 className="font-display text-4xl font-bold">Customer reviews</h2>
      <div className="mt-8 grid gap-10 md:grid-cols-2">
        <div>
          {site.reviews.length ? (
            <ul className="space-y-5">
              {site.reviews.map((r) => (
                <li key={r.name + r.text} className="rounded-xl bg-mist p-5">
                  <p className="text-royal" aria-label={`${r.rating} out of 5 stars`}>{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</p>
                  <p className="mt-2">{r.text}</p><p className="mt-2 text-sm font-semibold">{r.name}</p>
                </li>
              ))}
            </ul>
          ) : <p className="rounded-xl bg-mist p-5 text-ink/70">No reviews yet. Visited us? Be the first to leave one.</p>}
        </div>
        <form onSubmit={submit} noValidate className="space-y-4 rounded-2xl border border-ink/15 p-6">
          <h3 className="font-display text-xl font-bold">Leave a review</h3>
          <div role="radiogroup" aria-label="Rating" className="flex gap-1 text-3xl text-royal">
            {[1, 2, 3, 4, 5].map((n) => (
              <button type="button" key={n} role="radio" aria-checked={f.rating === n} aria-label={`${n} star${n > 1 ? 's' : ''}`} onClick={() => setF({ ...f, rating: n })}>{n <= f.rating ? '★' : '☆'}</button>
            ))}
          </div>
          <Field label="Your name"><input className={input} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></Field>
          <Field label="Your review" error={err}><textarea rows={4} className={input} value={f.text} onChange={(e) => setF({ ...f, text: e.target.value })} /></Field>
          <button className={`${btn} w-full bg-royal text-white hover:bg-ink`}>Send review on WhatsApp</button>
          {site.googleReviewUrl && <a href={site.googleReviewUrl} target="_blank" rel="noopener noreferrer" className={`${btn} w-full border-2 border-royal text-royal hover:bg-sky`}>Review us on Google</a>}
        </form>
      </div>
    </Section>
  )
}

function Visit() {
  const q = encodeURIComponent(site.coords ? `${site.coords.lat},${site.coords.lng}` : site.address)
  return (
    <Section id="visit" className="bg-mist">
      <div className="grid gap-8 md:grid-cols-[1fr_1.4fr]">
        <div>
          <h2 className="font-display text-4xl font-bold">Visit us</h2>
          <p className="mt-4 text-lg">{site.address}</p>
          <p className="mt-2 text-ink/70">{site.hours.label}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a className={`${btn} bg-royal text-white hover:bg-ink`} target="_blank" rel="noopener noreferrer" href={`https://www.google.com/maps/search/?api=1&query=${q}`}>Open in Google Maps</a>
            <a className={`${btn} border-2 border-royal text-royal hover:bg-sky`} target="_blank" rel="noopener noreferrer" href={`https://maps.apple.com/?q=${q}`}>Open in Apple Maps</a>
          </div>
        </div>
        <iframe title={`Map of ${site.name}`} loading="lazy" className="h-80 w-full rounded-2xl border-0" src={`https://www.google.com/maps?q=${q}&output=embed`} />
      </div>
    </Section>
  )
}

export default function App() {
  return (
    <>
      <Header />
      <main><Hero /><Prices /><Gallery /><Booking /><Reviews /><Visit /></main>
      <footer className="bg-ink px-5 py-8 text-center text-sm text-white/80">
        <p className="font-semibold text-white">{site.name}</p>
        <p>{site.motto}</p>
        <p className="mt-2">© {new Date().getFullYear()} {site.name}. {site.phoneDisplay}</p>
      </footer>
      <a href={waLink(`Hello ${site.name}, I have a question.`)} target="_blank" rel="noopener noreferrer"
        className={`${btn} fixed bottom-4 right-4 z-30 bg-green-600 py-3 text-white shadow-lg hover:bg-green-700`}>Chat on WhatsApp</a>
    </>
  )
}
