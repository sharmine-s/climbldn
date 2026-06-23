'use client'

import { useMemo, useState } from 'react'
import { events } from '../data/events'

const days = ['All days', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
const tagOptions = ['All tags', 'Social', 'Beginner-friendly', "Women's socials", 'Queer socials', 'Coaching', 'Bouldering', 'Community']

function formatDate(date: string) {
  return new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' }).format(new Date(date))
}

export default function Home() {
  const [selectedDay, setSelectedDay] = useState('All days')
  const [selectedTag, setSelectedTag] = useState('All tags')

  const filteredEvents = useMemo(() => {
    return events.filter(event => {
      const dayMatch = selectedDay === 'All days' || event.day === selectedDay
      const tagMatch = selectedTag === 'All tags' || event.tags.includes(selectedTag)
      return dayMatch && tagMatch
    })
  }, [selectedDay, selectedTag])

  return (
    <main className="theme-shell">
      <header className="border-b" style={{ borderColor: 'var(--border)', background: 'rgba(16, 41, 52, 0.72)' }}>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3 font-semibold tracking-tight">
            <span className="accent text-2xl">▱</span>
            <span className="text-xl">ClimbLDN</span>
          </div>
          <a href="#submit" className="rounded-full border px-4 py-2 text-sm muted hover:text-white" style={{ borderColor: 'var(--border)' }}>
            Submit event
          </a>
        </div>
      </header>

      <section className="mx-auto max-w-4xl px-6 pb-24 pt-20 text-center">
        <h1 className="text-4xl font-bold tracking-tight md:text-6xl">Bouldering events across London</h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg muted">
          Find socials, beginner nights, queer climbing events, women’s sessions, competitions, and coaching workshops.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-16">
        <div className="border-b pb-4" style={{ borderColor: 'var(--border)' }}>
          <p className="text-sm font-semibold accent">Upcoming events</p>
          <h2 className="mt-5 text-2xl font-semibold">Browse by day and tag</h2>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <select value={selectedDay} onChange={e => setSelectedDay(e.target.value)} className="rounded-xl border px-4 py-3 text-sm" style={{ background: 'var(--panel-2)', borderColor: 'var(--border)', color: 'var(--text)' }}>
            {days.map(day => <option key={day}>{day}</option>)}
          </select>
          <select value={selectedTag} onChange={e => setSelectedTag(e.target.value)} className="rounded-xl border px-4 py-3 text-sm" style={{ background: 'var(--panel-2)', borderColor: 'var(--border)', color: 'var(--text)' }}>
            {tagOptions.map(tag => <option key={tag}>{tag}</option>)}
          </select>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredEvents.map(event => (
            <article key={event.id} className="card overflow-hidden rounded-2xl">
              <div className="flex h-48 items-start justify-between bg-black p-4">
                {/* Tags on top of the image can be added here if needed
                <span className="rounded-md bg-white px-2.5 py-1 text-xs font-semibold text-black">{event.status}</span>
                <span className="rounded-full px-3 py-1 text-xs font-semibold" style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}>{event.day}</span> */}
              </div>
              <div className="space-y-5 p-5">
                <div>
                  <h3 className="text-2xl font-semibold tracking-tight">{event.title}</h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {event.tags.slice(0, 3).map(tag => (
                      <span key={tag} className="rounded-md px-2.5 py-1 text-xs font-semibold" style={{ background: 'var(--chip)' }}>{tag}</span>
                    ))}
                  </div>
                </div>

                <dl className="grid gap-4 text-sm">
                  <div>
                    <dd className="mt-1 text-base">🗓 {event.day} {formatDate(event.date)} {event.time}</dd>
                    <dd className="mt-1 text-base">📍 {event.venue}</dd>
                    <dd className="mt-1 text-base">💷 {event.price}</dd>
                  </div>
                </dl>

                <a href={event.bookingUrl} className="inline-flex w-full justify-center rounded-xl px-4 py-3 text-sm font-semibold" style={{ background: 'var(--accent)', color: '#042126' }}>
                  View details
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="submit" className="mx-auto max-w-3xl px-6 pb-24">
        <div className="card rounded-2xl p-6">
          <h2 className="text-2xl font-semibold">Submit an event</h2>
          <p className="mt-2 muted">For the MVP this can link to a free Google Form, Tally form, or simple email address.</p>
          <a href="mailto:hello@climblndn.com" className="mt-6 inline-flex rounded-xl px-4 py-3 text-sm font-semibold" style={{ background: 'var(--accent)', color: '#042126' }}>
            Email an event
          </a>
        </div>
      </section>
    </main>
  )
}
