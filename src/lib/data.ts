// Sample content. Replace with the real ZAP / TOS tour content, prices and photos.
export type Tour = {
  slug: string;
  title: string;
  category: 'Culture' | 'Nature' | 'Beach' | 'Experience';
  duration: string;
  price: number; // USD per person (placeholder)
  area: string;
  summary: string;
  highlights: string[];
  itinerary: { time: string; text: string }[];
  includes: string[];
  tone: number;
  image?: string;
};

export const tours: Tour[] = [
  {
    slug: 'angkor-sunrise-temples',
    title: 'Angkor Wat Sunrise & Temples',
    category: 'Culture',
    duration: '1 day',
    price: 45,
    area: 'Siem Reap',
    summary: 'Watch the sun rise behind Angkor Wat, then explore Bayon and Ta Prohm with a licensed guide.',
    highlights: ['Angkor Wat at sunrise', 'Bayon faces', 'Ta Prohm tree roots', 'Licensed English-speaking guide'],
    itinerary: [
      { time: '04:45', text: 'Hotel pickup by tuk-tuk or car' },
      { time: '05:30', text: 'Sunrise at Angkor Wat' },
      { time: '08:30', text: 'Breakfast break, then Angkor Thom and the Bayon' },
      { time: '11:00', text: 'Ta Prohm and Banteay Kdei' },
      { time: '13:00', text: 'Lunch and return to hotel' },
    ],
    includes: ['Hotel pickup', 'Guide', 'Water and cold towels', 'Temple pass is not included (buy on arrival)'],
    tone: 0,
    image: '/Siem Reap Tour/Day 1 Angkor Highlights/01 Angkor Wat/photo_1.jpg',
  },
  {
    slug: 'tonle-sap-floating-village',
    title: 'Tonle Sap Floating Village Sunset',
    category: 'Nature',
    duration: 'Half day',
    price: 35,
    area: 'Siem Reap',
    summary: 'Take a boat through a floating community on Southeast Asia\'s largest lake and end with sunset on the water.',
    highlights: ['Boat ride on Tonle Sap', 'Floating houses and schools', 'Sunset on the lake'],
    itinerary: [
      { time: '14:30', text: 'Pickup from your hotel' },
      { time: '15:30', text: 'Board the boat and visit the floating village' },
      { time: '17:30', text: 'Sunset on the lake' },
      { time: '18:30', text: 'Return to Siem Reap' },
    ],
    includes: ['Round-trip transport', 'Boat and guide', 'Water'],
    tone: 1,
    image: '/Siem Reap Tour/Day 3 Culture and Tonle Sap/04 Tonle Sap Sunset/photo_1.jpg',
  },
  {
    slug: 'countryside-tuk-tuk-cooking',
    title: 'Countryside by Tuk-Tuk & Khmer Cooking Class',
    category: 'Experience',
    duration: '1 day',
    price: 40,
    area: 'Siem Reap',
    summary: 'Ride through rice fields and villages, then cook three Khmer dishes with a local host.',
    highlights: ['Village and rice field ride', 'Market visit', 'Hands-on cooking class'],
    itinerary: [
      { time: '08:30', text: 'Pickup and village ride by tuk-tuk' },
      { time: '10:30', text: 'Local market visit for ingredients' },
      { time: '11:30', text: 'Cooking class: amok, fresh spring rolls and a dessert' },
      { time: '14:00', text: 'Eat what you cooked, then return to hotel' },
    ],
    includes: ['Tuk-tuk', 'Ingredients and recipes', 'Lunch'],
    tone: 2,
    image: '/Siem Reap Tour/Day 3 Culture and Tonle Sap/02 Old Market/photo_1.jpg',
  },
  {
    slug: 'phnom-penh-city-highlights',
    title: 'Phnom Penh City Highlights',
    category: 'Culture',
    duration: '1 day',
    price: 50,
    area: 'Phnom Penh',
    summary: 'Royal Palace, Silver Pagoda, the National Museum and the riverside in one well-paced day.',
    highlights: ['Royal Palace and Silver Pagoda', 'National Museum', 'Central Market and riverside'],
    itinerary: [
      { time: '08:00', text: 'Royal Palace and Silver Pagoda' },
      { time: '10:30', text: 'National Museum of Cambodia' },
      { time: '12:00', text: 'Lunch near the riverside' },
      { time: '14:00', text: 'Central Market and free time' },
    ],
    includes: ['Air-conditioned car', 'Guide', 'Water'],
    tone: 0,
  },
  {
    slug: 'koh-rong-island-escape',
    title: 'Koh Rong Island Escape',
    category: 'Beach',
    duration: '3 days',
    price: 180,
    area: 'Sihanoukville & Islands',
    summary: 'Two nights on Koh Rong with beach time, snorkeling and a night of bioluminescent plankton when conditions allow.',
    highlights: ['Ferry transfers', 'Snorkeling trip', 'Beach bungalow stay'],
    itinerary: [
      { time: 'Day 1', text: 'Transfer to Sihanoukville, ferry to Koh Rong, beach sunset' },
      { time: 'Day 2', text: 'Island snorkeling trip and free beach time' },
      { time: 'Day 3', text: 'Morning swim, ferry back and onward transfer' },
    ],
    includes: ['Ferry tickets', '2 nights bungalow', 'Snorkeling gear'],
    tone: 2,
  },
];

export const tourCategories = ['All', 'Culture', 'Nature', 'Beach', 'Experience'] as const;

export const destinations = [
  { slug: 'siem-reap', name: 'Siem Reap', region: 'North-west', bestTime: 'Nov to Mar', tone: 0,
    image: '/Siem Reap Tour/Day 1 Angkor Highlights/01 Angkor Wat/photo_1.jpg',
    blurb: 'Gateway to the Angkor temples, with a lively old town, night markets and the Tonle Sap lake nearby.',
    highlights: ['Angkor Wat, Bayon, Ta Prohm', 'Tonle Sap floating villages', 'Pub Street and night markets'] },
  { slug: 'phnom-penh', name: 'Phnom Penh', region: 'Centre', bestTime: 'Nov to Mar', tone: 1, image: '',
    blurb: 'The capital sits where the Mekong and Tonle Sap rivers meet, mixing royal heritage, museums and a strong food scene.',
    highlights: ['Royal Palace and Silver Pagoda', 'National Museum', 'Riverside and Russian Market'] },
  { slug: 'sihanoukville', name: 'Sihanoukville & Islands', region: 'South coast', bestTime: 'Nov to May', tone: 2, image: '',
    blurb: 'Jumping-off point for Koh Rong and Koh Rong Samloem, with clear water and quiet beaches.',
    highlights: ['Koh Rong and Koh Rong Samloem', 'Snorkeling and diving', 'Beach bungalows'] },
];

export const faqs = [
  { q: 'Do I need a visa for Cambodia?', a: 'Most visitors need a visa. Many nationalities can apply for an e-visa online before travel. Rules change, so confirm on the official Cambodia e-visa website before you book flights.' },
  { q: 'When is the best time to visit?', a: 'November to March is cooler and drier, which suits temples and city tours. April to May is hot. June to October is the green, rainy season with fewer visitors.' },
  { q: 'What should I wear at temples?', a: 'Cover shoulders and knees at Angkor and at pagodas. Light, breathable clothing and comfortable shoes work best.' },
  { q: 'Which currency should I bring?', a: 'US dollars are widely used, with Cambodian riel for small change. Carry small bills. Cards work in hotels and larger restaurants.' },
  { q: 'How do I book and pay?', a: 'Send a booking request on the Booking page. We confirm availability and price by email, then share payment details. Payment terms are in our Terms & Conditions.' },
  { q: 'Can I change or cancel a booking?', a: 'Yes, subject to the cancellation rules in our Terms & Conditions. Contact us as early as possible.' },
];
