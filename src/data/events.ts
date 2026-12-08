export type PosterKind = 'concert' | 'hands' | 'guitar' | 'woman' | 'kids' | 'shoes' | 'gala';

export type EventCategory = 'Sports' | 'Music' | 'Food' | 'Art';

export type EventItem = {
  id: string;
  title: string;
  category: EventCategory;
  poster: PosterKind;
  dateShort: string;
  date: string;
  time: string;
  venue: string;
  location: string;
  organizer: string;
  going: number;
  price: number;
  about: string;
};

export const EVENTS: EventItem[] = [
  {
    id: 'band',
    title: 'International Band Music Festival',
    category: 'Music',
    poster: 'concert',
    dateShort: 'MAR 14',
    date: '14 March, 2021',
    time: 'Tuesday, 4:00 PM - 9:00 PM',
    venue: 'The Old Truman Brewery',
    location: '91 Brick Lane, London',
    organizer: 'David Silbia',
    going: 20,
    price: 25,
    about: 'Enjoy an energetic evening with international bands, live performances and local food stalls.',
  },
  {
    id: 'mother',
    title: "Jo Malone London’s Mother’s Day Presents",
    category: 'Art',
    poster: 'hands',
    dateShort: 'APR 18',
    date: '18 April, 2026',
    time: 'Saturday, 10:00 AM - 2:00 PM',
    venue: 'Santa Cruz Art Museum',
    location: 'Santa Cruz, California',
    organizer: 'Jo Malone London',
    going: 34,
    price: 18,
    about: 'Celebrate creativity and family with a curated showcase of art, handmade gifts and seasonal treats.',
  },
  {
    id: 'jazz',
    title: 'A Virtual Evening of Smooth Jazz',
    category: 'Music',
    poster: 'guitar',
    dateShort: 'APR 24',
    date: '24 April, 2026',
    time: 'Friday, 7:30 PM - 10:00 PM',
    venue: 'SF Jazz Center',
    location: '201 Franklin St, San Francisco',
    organizer: 'Joan Baker',
    going: 18,
    price: 30,
    about: 'Unwind with an intimate evening of smooth jazz, performed by acclaimed local and guest musicians.',
  },
  {
    id: 'women',
    title: 'Women in Tech Conference',
    category: 'Art',
    poster: 'woman',
    dateShort: 'MAY 02',
    date: '02 May, 2026',
    time: 'Saturday, 9:00 AM - 5:00 PM',
    venue: 'Pier 27',
    location: 'The Embarcadero, San Francisco',
    organizer: 'Ronald C. Kinch',
    going: 42,
    price: 45,
    about: 'Meet inspiring leaders and creators for talks, mentoring sessions and practical career workshops.',
  },
  {
    id: 'kids',
    title: 'International Kids Safe Parents Night Out',
    category: 'Sports',
    poster: 'kids',
    dateShort: 'MAY 10',
    date: '10 May, 2026',
    time: 'Sunday, 4:00 PM - 8:00 PM',
    venue: 'Community Family Center',
    location: 'Downtown Santa Cruz',
    organizer: 'Clara Tolson',
    going: 56,
    price: 12,
    about: 'A fun and safe family evening with games, creative activities and supervised entertainment for children.',
  },
  {
    id: 'jimi',
    title: 'Jimi Hendrix Tribute Concert',
    category: 'Music',
    poster: 'shoes',
    dateShort: 'MAY 16',
    date: '16 May, 2026',
    time: 'Saturday, 8:00 PM - 11:00 PM',
    venue: 'The Catalyst',
    location: '1011 Pacific Ave, Santa Cruz',
    organizer: 'Eric G. Prickett',
    going: 29,
    price: 35,
    about: 'A high-energy tribute concert celebrating Jimi Hendrix with passionate musicians and classic songs.',
  },
  {
    id: 'gala',
    title: 'Gala Music Festival',
    category: 'Music',
    poster: 'gala',
    dateShort: 'JUN 08',
    date: '08 June, 2026',
    time: 'Monday, 5:00 PM - 10:00 PM',
    venue: 'London Royal Hall',
    location: 'Central London, United Kingdom',
    organizer: 'Clara Tolson',
    going: 67,
    price: 50,
    about: 'An unforgettable gala featuring international musicians, a stylish atmosphere and premium live entertainment.',
  },
];

export function getEvent(id?: string): EventItem {
  return EVENTS.find((event) => event.id === id) ?? EVENTS[0];
}
