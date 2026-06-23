export type Event = {
  id: number
  title: string
  date: string
  time: string
  venue: string
  postcode?: string
  tags: string[]
  day: string
  price?: string
  bookingUrl?: string
  status: 'Approved' | 'Pending'
}

export const events: Event[] = [
  {
    id: 1,
    title: "Women's Bouldering Social",
    date: '2026-06-25',
    time: '19:30',
    day: 'Thursday',
    venue: 'The Castle Climbing Centre',
    postcode: 'N4 2HA',
    tags: ["Women's socials", 'Social', 'Beginner-friendly'],
    price: 'Standard entry',
    bookingUrl: '#',
    status: 'Approved'
  },
  {
    id: 2,
    title: 'Pride Peak Social',
    date: '2026-06-28',
    time: '15:00',
    day: 'Sunday',
    venue: 'Stronghold Climbing Centre',
    postcode: 'N4 2HA',
    tags: ['Queer socials', 'Social', 'Community'],
    price: 'Free with entry',
    bookingUrl: '#',
    status: 'Approved'
  },
  {
    id: 3,
    title: 'Central Meet & Greet',
    date: '2026-07-10',
    time: '19:00',
    day: 'Friday',
    venue: 'Vertical Freedom Bloomsbury',
    postcode: 'WC1',
    tags: ['Social', 'Bouldering', 'After-work'],
    price: 'Standard entry',
    bookingUrl: '#',
    status: 'Approved'
  },
  {
    id: 4,
    title: 'Beginner Bouldering Night',
    date: '2026-07-14',
    time: '18:30',
    day: 'Tuesday',
    venue: 'VauxWall East',
    postcode: 'SE1',
    tags: ['Beginner-friendly', 'Coaching', 'Social'],
    price: '£18',
    bookingUrl: '#',
    status: 'Approved'
  }
]
