import { useEffect, useState } from 'react'
import { SITE } from './site'

export type OpenStatus = { open: boolean; closesAt?: string; opensAt?: string; opensDay?: number; daysAhead?: number; day: number }

export const fmt = (m: number) => (m >= 1440 ? '24:00' : `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`)

// Current weekday + minutes in the business's own time zone.
function nowInZone(): { day: number; min: number } {
  const parts = new Intl.DateTimeFormat('en-US', { timeZone: SITE.timeZone, weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date())
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? ''
  return { day: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday')), min: Number(get('hour')) * 60 + Number(get('minute')) }
}

export function getStatus(): OpenStatus {
  const { day, min } = nowInZone()
  const today = SITE.hours[day]
  if (today && min >= today[0] && min < today[1]) return { open: true, closesAt: fmt(today[1]), day }
  if (today && min < today[0]) return { open: false, opensAt: fmt(today[0]), opensDay: day, daysAhead: 0, day }
  for (let i = 1; i <= 7; i++) {
    const d = (day + i) % 7
    const h = SITE.hours[d]
    if (h) return { open: false, opensAt: fmt(h[0]), opensDay: d, daysAhead: i, day }
  }
  return { open: false, day }
}

export function useOpenStatus() {
  const [s, setS] = useState(getStatus)
  useEffect(() => {
    const id = setInterval(() => setS(getStatus()), 60_000)
    return () => clearInterval(id)
  }, [])
  return s
}
