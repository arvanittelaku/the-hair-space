import type { Lang } from './site'
import type { OpenStatus } from './hours'

const days: Record<Lang, string[]> = {
  sq: ['E diel', 'E hënë', 'E martë', 'E mërkurë', 'E enjte', 'E premte', 'E shtunë'],
  en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
}
export const dayName = (lang: Lang, d: number) => days[lang][d]

// "today" / "tomorrow" / "on Monday" for the next opening.
export function whenText(lang: Lang, s: OpenStatus) {
  if (s.daysAhead === 0) return lang === 'sq' ? 'sot' : 'today'
  if (s.daysAhead === 1) return lang === 'sq' ? 'nesër' : 'tomorrow'
  const sqAcc = ['të dielën', 'të hënën', 'të martën', 'të mërkurën', 'të enjten', 'të premten', 'të shtunën']
  return lang === 'sq' ? sqAcc[s.opensDay ?? 1] : `on ${dayName(lang, s.opensDay ?? 1)}`
}

export const COMMON = {
  sq: {
    skip: 'Kalo te përmbajtja', call: 'Telefononi', callNow: 'Telefononi tani', directions: 'Udhëzimet', chat: 'Bisedë', chatWithUs: 'Bisedoni me ne', askAssistant: 'Pyetni asistentin',
    openNow: 'Hapur tani', closedNow: 'Mbyllur tani', until: 'deri në', opensAt: 'hapet', closed: 'Mbyllur',
    menu: 'Menyja', closeMenu: 'Mbyll menynë', langLabel: 'Zgjidhni gjuhën', newTab: '(hapet në skedë të re)', mainNav: 'Navigimi kryesor', quick: 'Veprime të shpejta', backTop: 'kthehu në fillim', figures: 'Shifrat', breakdown: 'Shpërndarja e vlerësimeve',
    of: 'nga', based: 'bazuar në', reviewsLabel: 'vlerësime në Google', mentions: 'përmendje', themesTitle: 'Çfarë përmendin më shpesh klientët', readReviews: 'Lexoni të gjitha vlerësimet', reviewsNote: 'Të dhëna nga Google Maps në kohën e hulumtimit.',
    open: 'Hap fotografinë', prev: 'E mëparshmja', next: 'E radhës', closeImg: 'Mbyll', scrollL: 'Lëviz majtas', scrollR: 'Lëviz djathtas',
    addr: 'Adresa', phone: 'Telefoni', hours: 'Orari', mapTitle: 'Harta',
    galleryNote: 'Fotografi ilustruese për këtë propozim. Do të zëvendësohen me fotografi reale të biznesit.',
    rights: 'Të gjitha të drejtat e rezervuara.', demo: 'Koncept uebfaqeje i përgatitur si propozim. Informacionet e biznesit dhe përmbajtja vizuale i nënshtrohen miratimit të pronarit.',
  },
  en: {
    skip: 'Skip to content', call: 'Call', callNow: 'Call now', directions: 'Directions', chat: 'Chat', chatWithUs: 'Chat with us', askAssistant: 'Ask the assistant',
    openNow: 'Open now', closedNow: 'Closed now', until: 'until', opensAt: 'opens', closed: 'Closed',
    menu: 'Menu', closeMenu: 'Close menu', langLabel: 'Choose language', newTab: '(opens in a new tab)', mainNav: 'Main navigation', quick: 'Quick actions', backTop: 'back to top', figures: 'Key figures', breakdown: 'Rating breakdown',
    of: 'out of', based: 'based on', reviewsLabel: 'Google reviews', mentions: 'mentions', themesTitle: 'What clients mention most', readReviews: 'Read all reviews', reviewsNote: 'Data from Google Maps at the time of research.',
    open: 'Open photo', prev: 'Previous', next: 'Next', closeImg: 'Close', scrollL: 'Scroll left', scrollR: 'Scroll right',
    addr: 'Address', phone: 'Phone', hours: 'Hours', mapTitle: 'Map',
    galleryNote: "Illustrative photography for this proposal. To be replaced with the business's own photos.",
    rights: 'All rights reserved.', demo: 'Website concept prepared as a proposal. Business information and visual content subject to owner approval.',
  },
}
