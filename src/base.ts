// Shared helpers and types for template v2. Business data lives in site.ts.
export type Lang = 'sq' | 'en'
export type Action = 'call' | 'directions'
export type Hours = ([number, number] | null)[] // index = JS weekday (0 = Sunday), minutes from midnight
export type Intent = { re: RegExp; sq: string; en: string; actions?: Action[] }

export const u = (id: string, w: number, h?: number) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=75&w=${w}${h ? `&h=${h}` : ''}`
export const gallery = (ids: string[]) => ids.map((id) => ({ thumb: u(id, 700, 860), full: u(id, 1600) }))
export const mapsSearch = (s: string) => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(s)
export const mapsDir = (s: string) => 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(s)
export const mapsEmbed = (s: string) => 'https://www.google.com/maps?q=' + encodeURIComponent(s) + '&output=embed'
export const H = (h: number, m = 0) => h * 60 + m
