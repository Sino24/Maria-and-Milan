export interface Invite {
  label: string
  pageTitle: string
  coverDate: string
  target: string
  date: { day: string; month: string; year: string; time: string; ampm: string }
  longDate: string
  place: string
  verse: { text: string; ref: string }
}

export const INVITE: Invite = {
  label: 'Engagement',
  pageTitle: 'Maria & Milan | Engagement Invitation',
  coverDate: 'Saturday · 30 January 2027',
  target: '2027-01-30T10:30:00+05:30',
  date: { day: '30', month: 'JAN', year: '2027', time: '10:30', ampm: 'AM' },
  longDate: '30 January 2027',
  place: 'St. Thomas Syro-Malabar Forane Church, Velichiyani',
  verse: {
    text: '“And if one prevail against him, two shall withstand him; and a threefold cord is not quickly broken.”',
    ref: 'Ecclesiastes 4:12',
  },
}

export const FAMILIES = [
  {
    role: 'Parents of the bride',
    prefix: 'Mr. & Mrs.',
    names: ['George Varghese', 'Tessy George'],
    address: 'Plappallil (H), 31st Mile,\nMundakayam, Kottayam',
  },
  {
    role: 'Parents of the groom',
    prefix: 'Mr. & Mrs.',
    names: ['Tomy Paul', 'Sherly Tomy'],
    address: 'Kooliyattu (H), Parakkamugal,\nKakkanad, Kochi',
  },
]

export const CHURCH = {
  name: 'St. Thomas Syro-Malabar Forane Church',
  place: 'Velichiyani, Kanjirappally, Kottayam',
  mapQuery: 'St. Thomas Syro-Malabar Forane Church Velichiyani Kanjirappally',
  time: '10:30 AM',
  tag: 'Engagement ceremony',
}

export const PARTY = {
  time: '11:30 AM',
  venue: 'Nokian Atrium',
  address: '26th Mile, Kanjirappally, Kottayam',
  mapQuery: 'Nokian Atrium 26th Mile Kanjirappally',
  tag: 'Engagement party',
}

export const SCHEDULE = [
  { time: '9:00 AM', what: 'Prayer at home' },
  { time: '10:30 AM', what: 'Engagement ceremony at Church' },
  { time: '11:30 AM', what: 'Reception' },
  { time: '11:35 AM', what: 'Main course' },
  { time: '1:00 PM', what: 'Farewell' },
]

export const CAL = {
  ceremony: {
    start: '20270130T050000Z',
    end: '20270130T073000Z',
    title: 'Engagement of Maria & Milan',
    location: 'St. Thomas Syro-Malabar Forane Church, Velichiyani, Kanjirappally',
    details: 'Engagement ceremony of Maria George and Milan Tomy at 10:30 AM, followed by the engagement party at Nokian Atrium.',
  },
}

export const mapUrl = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`
export const dirUrl = (q: string) => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(q)}`
export const embedUrl = (q: string) => `https://maps.google.com/maps?q=${encodeURIComponent(q)}&z=15&output=embed`
export const calendarUrl = (c: { start: string; end: string; title: string; location: string; details: string }) =>
  `https://www.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(c.title)}` +
  `&dates=${c.start}/${c.end}&location=${encodeURIComponent(c.location)}&details=${encodeURIComponent(c.details)}`
