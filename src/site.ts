import { COMMON } from './i18n'
import { H, gallery, mapsDir, mapsEmbed, mapsSearch, u, type Hours, type Intent } from './base'
export type { Lang, Action } from './base'

// Verified on Google Maps (Dec 2026). Re-check before launch.
const PLACE = 'The Hair Space, Agim Ramadani, Prishtinë'
const daily: [number, number] = [H(9), H(20)]
export const SITE = {
  name: 'The Hair Space',
  short: 'The Hair Space',
  tagline: { sq: 'Sallon flokësh · Prishtinë', en: 'Hair salon · Prishtina' },
  storageKey: 'thehairspace-lang',
  address: 'Agim Ramadani, Prishtinë 10000, Kosovo',
  phoneDisplay: '+383 49 669 762',
  phoneHref: 'tel:+38349669762',
  rating: 4.8,
  reviews: 201,
  ratingBars: [188, 8, 4, 1, 0],
  mapsReviews: mapsSearch(PLACE),
  mapsDirections: mapsDir(PLACE),
  mapsEmbed: mapsEmbed(PLACE),
  timeZone: 'Europe/Belgrade',
  hours: [daily, daily, daily, daily, daily, daily, daily] as Hours,
}

// Stock photos (Unsplash License). NOT the salon's own photos.
export const IMG = {
  hero: u('1633681926022-84c23e8cb2d6', 1400, 1600),
  heroPos: 'center',
  about: u('1634449571010-02389ed0f9b0', 1200, 1400),
  services: ['1492106087820-71f1a00d2b11', '1470259078422-826894b933aa', '1522337360788-8b13dee7a37e', '1580618672591-eb180b1a973f'].map((id) => u(id, 900, 675)),
  gallery: gallery(['1521590832167-7bcbfaa6381f', '1560066984-138dadb4c035', '1600948836101-f9ffda59d250', '1519699047748-de8e457a634e', '1595476108010-b4d1f102b1b1', '1562322140-8baeececf3df']),
}

export const T = {
  sq: {
    ...COMMON.sq,
    title: 'The Hair Space | Sallon flokësh në Prishtinë',
    nav: [['services', 'Shërbimet'], ['reviews', 'Vlerësimet'], ['gallery', 'Galeria'], ['faq', 'Pyetje'], ['contact', 'Kontakti']] as [string, string][],
    hero: {
      eyebrow: 'Sallon flokësh · Prishtinë',
      title: 'Flokë që flasin',
      titleAccent: 'për ju.',
      sub: 'Ngjyrosje, balayage, zgjatime dhe trajtime keratine, në një ambient mikpritës. Hapur çdo ditë, 09:00–20:00.',
      imgAlt: 'Ambient i ndritshëm sallon flokësh (fotografi ilustruese)',
      card: { label: 'Hapur çdo ditë', value: '09:00 – 20:00', sub: 'Edhe të dielën' },
    },
    stats: [['4.8★', 'Vlerësimi në Google'], ['201', 'Vlerësime'], ['7/7', 'Ditë në javë'], ['20', 'Përmendje për ngjyrën']] as [string, string][],
    services: {
      eyebrow: 'Shërbimet', title: 'Çfarë bëjmë më mirë.', sub: 'Shërbimet që klientët tanë përmendin më shpesh në vlerësime.', ask: 'Pyesni për këtë',
      items: [
        ['Ngjyrosje flokësh', 'Ngjyra e përzgjedhur sipas jush, me këshilla të personalizuara.', 'Flokë me ngjyrë pastel (fotografi ilustruese)'],
        ['Balayage & zbardhje', 'Kalime natyrale drite dhe zbardhje e kujdesshme.', 'Flokë me ngjyrë të gjallë (fotografi ilustruese)'],
        ['Zgjatime flokësh', 'Më shumë gjatësi dhe volum.', 'Flokë të gjata me valë (fotografi ilustruese)'],
        ['Trajtim me keratinë', 'Flokë më të lëmuara dhe më të shëndetshme.', 'Tharje flokësh në sallon (fotografi ilustruese)'],
      ] as [string, string, string][],
      note: 'Shërbimet janë propozuar nga vlerësimet publike në Google dhe duhet të konfirmohen nga pronari.',
    },
    about: {
      eyebrow: 'Rreth nesh', title: 'Një hapësirë ku ndiheni mirë.',
      p: 'Klientët e The Hair Space flasin për ambientin mikpritës, ekipin e vëmendshëm dhe këshillat e personalizuara. Me 201 vlerësime dhe nota 4.8 në Google, ne jemi vendi për ngjyrën tuaj të radhës.',
      points: ['Ambient mikpritës', 'Ekip i vëmendshëm', 'Këshilla të personalizuara'],
      imgAlt: 'Larje flokësh në sallon (fotografi ilustruese)',
    },
    reviews: {
      eyebrow: 'Vlerësimet', title: 'Çfarë thonë klientët.',
      themes: [['Ngjyra e flokëve', 20], ['Ambient mikpritës', 18], ['Zgjatime', 11], ['Ekip i vëmendshëm', 7], ['Trajtim me keratinë', 7], ['Parukiere e kujdesshme', 5]] as [string, number][],
    },
    gallery: { eyebrow: 'Galeria', title: 'Frymëzim për pamjen tuaj.', alts: ['Sallon me karrige rozë', 'Sallon modern bardh e zi', 'Sallon me pasqyra të rrumbullakëta', 'Flokë kaçurrela natyrale', 'Larje flokësh', 'Tharje me stil'] },
    faq: {
      eyebrow: 'Pyetje', title: 'Pyetjet më të shpeshta.',
      items: [
        ['Cili është orari juaj?', 'Jemi hapur çdo ditë, nga e hëna deri të dielën, 09:00–20:00.'],
        ['Ku ndodheni?', 'Në rrugën Agim Ramadani, Prishtinë.'],
        ['Si mund të rezervoj termin?', 'Na telefononi në +383 49 669 762.'],
        ['Sa kushton ngjyrosja?', 'Çmimi varet nga gjatësia e flokëve dhe shërbimi. Na telefononi për një ofertë.'],
        ['A punoni të dielën?', 'Po, edhe të dielën 09:00–20:00.'],
      ] as [string, string][],
    },
    contact: { eyebrow: 'Kontakti', title: 'Rezervoni vizitën tuaj.' },
  },
  en: {
    ...COMMON.en,
    title: 'The Hair Space | Hair Salon in Prishtina',
    nav: [['services', 'Services'], ['reviews', 'Reviews'], ['gallery', 'Gallery'], ['faq', 'FAQ'], ['contact', 'Contact']] as [string, string][],
    hero: {
      eyebrow: 'Hair salon · Prishtina',
      title: 'Hair that speaks',
      titleAccent: 'for you.',
      sub: 'Colour, balayage, extensions and keratin treatments in a welcoming space. Open every day, 09:00–20:00.',
      imgAlt: 'Bright hair salon interior (illustrative photo)',
      card: { label: 'Open every day', value: '09:00 – 20:00', sub: 'Sundays too' },
    },
    stats: [['4.8★', 'Google rating'], ['201', 'Reviews'], ['7/7', 'Days a week'], ['20', 'Mentions of colour']] as [string, string][],
    services: {
      eyebrow: 'Services', title: 'What we do best.', sub: 'The services our clients mention most often in their reviews.', ask: 'Ask about this',
      items: [
        ['Hair colour', 'A shade chosen for you, with personal advice.', 'Pastel coloured hair (illustrative photo)'],
        ['Balayage & bleaching', 'Natural light transitions and careful bleaching.', 'Vivid coloured hair (illustrative photo)'],
        ['Hair extensions', 'More length and volume.', 'Long wavy hair (illustrative photo)'],
        ['Keratin treatment', 'Smoother, healthier-looking hair.', 'Blow-dry in a salon (illustrative photo)'],
      ] as [string, string, string][],
      note: 'Services proposed from public Google reviews; to be confirmed by the owner.',
    },
    about: {
      eyebrow: 'About', title: 'A space where you feel good.',
      p: 'Clients of The Hair Space talk about the welcoming atmosphere, the attentive team and personal advice. With 201 reviews and a 4.8 rating on Google, we are the place for your next colour.',
      points: ['Welcoming atmosphere', 'Attentive team', 'Personalised advice'],
      imgAlt: 'Hair wash in a salon (illustrative photo)',
    },
    reviews: {
      eyebrow: 'Reviews', title: 'What clients say.',
      themes: [['Hair colour', 20], ['Welcoming atmosphere', 18], ['Extensions', 11], ['Attentive team', 7], ['Keratin treatment', 7], ['Caring hairdresser', 5]] as [string, number][],
    },
    gallery: { eyebrow: 'Gallery', title: 'Inspiration for your look.', alts: ['Salon with pink chairs', 'Modern black and white salon', 'Salon with round mirrors', 'Natural curly hair', 'Hair wash', 'Styled blow-dry'] },
    faq: {
      eyebrow: 'FAQ', title: 'Frequently asked questions.',
      items: [
        ['What are your opening hours?', "We're open every day, Monday to Sunday, 09:00–20:00."],
        ['Where are you?', 'On Agim Ramadani street, Prishtina.'],
        ['How do I book?', 'Call us on +383 49 669 762.'],
        ['How much does colouring cost?', 'It depends on hair length and the service. Call us for a quote.'],
        ['Are you open on Sundays?', 'Yes, Sundays too, 09:00–20:00.'],
      ] as [string, string][],
    },
    contact: { eyebrow: 'Contact', title: 'Book your visit.' },
  },
}

export const CHAT = {
  emoji: '✂️',
  sq: { title: 'Asistenti i The Hair Space', hello: 'Përshëndetje! 👋 Jam asistenti virtual i The Hair Space. Si mund t’ju ndihmoj?', chips: ['A jeni hapur tani?', 'Orari', 'Ku ndodheni?', 'Shërbimet', 'Çmimet', 'Rezervo termin'] },
  en: { title: 'The Hair Space Assistant', hello: "Hi! 👋 I'm The Hair Space's virtual assistant. How can I help?", chips: ['Are you open now?', 'Opening hours', 'Where are you?', 'Services', 'Prices', 'Book an appointment'] },
}

export const CHAT_INTENTS: Intent[] = [
  { re: /ngjyr|balayage|zbardh|bleach|colou?r|highlight/, sq: 'Po, bëjmë ngjyrosje, balayage dhe zbardhje. 🎨 Ngjyra përzgjidhet sipas jush; telefononi për termin dhe çmim.', en: 'Yes, we do colour, balayage and bleaching. 🎨 The shade is chosen for you; call us for an appointment and a quote.', actions: ['call'] },
  { re: /zgjat|extension/, sq: 'Po, bëjmë zgjatime flokësh. Telefononi për konsultë dhe çmim.', en: 'Yes, we do hair extensions. Call us for a consultation and a quote.', actions: ['call'] },
  { re: /keratin/, sq: 'Po, ofrojmë trajtime me keratinë. Telefononi për termin.', en: 'Yes, we offer keratin treatments. Call us to book.', actions: ['call'] },
  { re: /meshkuj|burra|\bmen\b|barber|rroj|beard|mjeker/, sq: 'Për shërbimet për meshkuj, ju lutemi na telefononi që t’ju informojmë.', en: 'For men’s services, please give us a call and we’ll let you know.', actions: ['call'] },
]
