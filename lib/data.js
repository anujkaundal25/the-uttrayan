// EDIT THIS FILE: replace every sample value with real hotel details before going live.
// phone: shown on the site. tel: the same number in international form, used by "Call" links.
export const contact = {
  email: 'reservations@example.com',
  phone: '+91 98978 12014',
  tel: '+919897812014',
  address: 'The Uttrayan, Purodi New, Chakrata, Birmau, Uttarakhand 248123',
};
// Social profile links (YouTube is still a placeholder: replace it with the hotel's channel).
export const social = { facebook: 'https://www.facebook.com/theuttrayan', instagram: 'https://www.instagram.com/theuttrayan/', youtube: 'https://www.youtube.com' };
// Menu items that have their own page; every other item is a section of the home page.
export const pages = {
  home: '/', rooms: '/rooms', about: '/about', services: '/services', facilities: '/facilities',
  gallery: '/gallery', blog: '/blog', contact: '/contact',
};
// Where a menu item points: its own page if it has one, otherwise its home page section.
// An id may be written with or without its leading "#" ('rooms' or '#rooms').
export const linkHref = (id, onHome) => {
  if (pages[id]) return pages[id];
  const hash = id.startsWith('#') ? id : `#${id}`;
  return onHome ? hash : `/${hash}`;
};
export const links = [
  ['Home', 'home'],
  ['Rooms', '#rooms'],
  ['About', '#about'],
  ['Services', '#services'],
  ['Facilities', '#facilities'],
  ['Gallery', '#gallery'],
  ['Reviews', '#reviews'],
  ['Blog', '#blog'],
  ['Contact', '#contact'],
];
export const stats = [[5,'Years of experience'],[3,'Room types'],[25,'Staff members'],[10,'Facilities'],[1000,'Happy guests']];
// rating: star rating shown on each room card (sample values; use your real guest ratings).
export const rooms = [
  { name:'VIP Deluxe Room', img:'room-deluxe', type:'Balcony view', rating:5, text:'A king bed, warm pine panelling and a private balcony facing the hills.' },
  { name:'VIP Family Room', img:'room-family', type:'Attic room', rating:5, text:'A roomy loft under a timber roof, with a seating corner and soft window light.' },
  { name:'VIP Suite Room', img:'room-suite', type:'Dormer view', rating:4.5, text:'A tall gabled window, two lounge chairs and the mountainside beyond.' },
];
// The 11 room types shown on the /rooms page.
// CHECK BEFORE GOING LIVE: only the Deluxe Room details (up to 3 guests, smart TV, mini-fridge) come from the hotel.
// The other names, guest numbers, descriptions and photo choices are sample values: replace them with the real ones.
// img: main photo, more: two extra photos (all paths inside /public). view: a few words shown under the name.
// price: rate per night in rupees, e.g. price: 5500. Leave it null to show "Rate on request".
export const roomTypes = [
  { name: 'Deluxe Room', img: '/gallery/5.webp', more: ['/images/room.webp', '/gallery/6.webp'], price: null, guests: 3, view: 'Garden side', text: 'A calm, wood-framed room with a king bed, a smart TV and a mini-fridge. Room for up to three guests.' },
  { name: 'Deluxe Balcony Room', img: '/images/room-deluxe.jpg', more: ['/images/about-main.jpg', '/gallery/6.webp'], price: null, guests: 3, view: 'Private balcony', text: 'The Deluxe layout with a balcony of its own, for tea outside while the valley wakes up.' },
  { name: 'Premium Room', img: '/images/room.webp', more: ['/gallery/5.webp', '/images/about-secondary.jpg'], price: null, guests: 3, view: 'Hill view', text: 'Floor-to-ceiling curtains open onto the hills, with a writing desk and a reading chair by the window.' },
  { name: 'Premium Valley Room', img: '/images/about-main.jpg', more: ['/images/room.webp', '/images/about-secondary.jpg'], price: null, guests: 3, view: 'Valley view', text: 'A higher floor and a wider view, with a sit-out that looks straight across the valley.' },
  { name: 'VIP Deluxe Room', img: '/images/room-deluxe.jpg', more: ['/gallery/5.webp', '/images/about-main.jpg'], price: null, guests: 3, view: 'Balcony view', text: 'A king bed, warm pine panelling and a private balcony facing the hills.' },
  { name: 'VIP Family Room', img: '/images/room-family.jpg', more: ['/images/room-suite.jpg', '/gallery/6.webp'], price: null, guests: 4, view: 'Attic room', text: 'A roomy loft under a timber roof, with a seating corner and soft window light.' },
  { name: 'VIP Suite Room', img: '/images/room-suite.jpg', more: ['/images/room-family.jpg', '/images/about-secondary.jpg'], price: null, guests: 3, view: 'Dormer view', text: 'A tall gabled window, two lounge chairs and the mountainside beyond.' },
  { name: 'Attic Room', img: '/images/room-family.jpg', more: ['/images/room-suite.jpg', '/gallery/5.webp'], price: null, guests: 2, view: 'Timber roof', text: 'Tucked under the sloping roof, the quietest room in the house.' },
  { name: 'Family Suite', img: '/gallery/5.webp', more: ['/images/room-family.jpg', '/images/room.webp'], price: null, guests: 4, view: 'Two rooms', text: 'Two connected spaces so families can spread out, share meals and still sleep well.' },
  { name: 'Jacuzzi Suite', img: '/gallery/6.webp', more: ['/images/room-deluxe.jpg', '/images/room.webp'], price: null, guests: 2, view: 'Private jacuzzi', text: 'A suite built around a deep jacuzzi, for long soaks after a day in the cold air.' },
  { name: 'Honeymoon Suite', img: '/images/about-secondary.jpg', more: ['/images/room-deluxe.jpg', '/gallery/6.webp'], price: null, guests: 2, view: 'Sunset balcony', text: 'A private balcony that catches the last light over the ridges, made for two.' },
];

// Experiences shown on the home page and the /services page. text: shown on the /services page.
export const services = [
  {
    title: 'Luxury Stay',
    text: 'Eleven room types, from Deluxe Rooms for up to three guests to roomy family suites, with a smart TV and a mini-fridge in the Deluxe Rooms.',
    fullName: 'Luxury Accommodation & Private Villas',
    image: '/images/room-deluxe.jpg',
    alt: 'Warm, wood-lined guest room at The Uttrayan',
  },
  {
    title: 'Paakuyi Dining',
    text: 'A multi-cuisine restaurant under a timber ceiling, with home-style mountain cooking, buffet and table service, and the Paakuyi Bar for the evening.',
    fullName: 'Multi-Cuisine Restaurant & Paakuyi Bar',
    image: '/images/restaurant.jpg',
    alt: 'Restaurant dining room with warm wooden details',
  },
  {
    title: 'Nature Experiences',
    text: 'Walks through deodar forest, sunrise from the ridges and day trips around Chakrata. Ask the front desk and we will help you plan the day.',
    fullName: 'Adventure Activities & Nature Experiences',
    image: '/images/about-secondary.jpg',
    alt: 'Sunset over the mountain ranges near the hotel',
  },
  {
    title: 'Outdoor Sitting',
    text: 'Tables on the open-air terrace in front of the ridgelines, and a bonfire on cold evenings.',
    fullName: 'Bonfire & Outdoor Sitting Experiences',
    image: '/images/terrace.jpg',
    alt: 'Outdoor sitting terrace overlooking the mountains',
  },
  {
    title: 'Wedding Celebrations',
    text: 'Destination weddings and family events, with decor, catering and rooms for your guests in one place.',
    fullName: 'Destination Weddings & Event Celebrations',
    image: '/images/weddings.webp',
    alt: 'Wedding celebration venue at The Uttrayan',
  },
  {
    title: 'Indoor Games',
    text: 'A games lounge with a pool table for rainy afternoons and long evenings in.',
    fullName: 'Indoor Games & Recreational Activities',
    image: '/images/sports.webp',
    alt: 'Pool table in the indoor games lounge at The Uttrayan',
  },
];

// How a room price is shown: "₹5,500 / night", or "Rate on request" when no price is set.
export const rate = (price) => (price ? `₹${price.toLocaleString('en-IN')} / night` : 'Rate on request');

export const reviews = [
  // img: photo shown beside the review (file name in public/images, without .jpg)
  { name:'Vanshika Singh', img:'room-deluxe', alt:'Deluxe room with a private balcony', text:'An impressive property with aesthetically pleasing architecture, well maintained rooms, and excellent amenities. F&B deserves a special mention — fresh and flavourful, with every meal being super satisfying! The staff is courteous and attentive, ensuring a pleasant stay throughout. Overall, an exceptional experience that reflects quality, comfort, and genuine hospitality. Highly recommended!' },
  { name:'Prince Rastogi', img:'restaurant', alt:'The Uttrayan restaurant', text:'Had a wonderful stay at The Uttrayan! The hotel has a great location, clean and comfortable rooms, and a peaceful atmosphere. The staff was courteous, friendly, and always helpful whenever we needed anything. The overall hospitality was excellent, and the property was well-maintained. We really enjoyed our stay and would definitely recommend The Uttrayan to anyone looking for a comfortable and pleasant stay. Would love to visit again!' },
  { name:'Gaurav Bajaj', img:'lounge', alt:'The Uttrayan lounge', text:'Amazing experience. Best property in town. Great staff. You must reach out to SARA in their Sales team — she is excellent at making great deals. Thank you, The Uttrayan Team.' },
];
export const facilities = [
  ['Restaurant','restaurant.jpg','Utensils','Buffet and table dining under a timber ceiling.'],
  ['Bar and lounge','bar.jpg','Wine','Velvet seating beside an arched, softly lit bar.'],
  ['Games lounge','sports.webp','CircleDot','Play a round at the pool table.'],
  ['Open-air terrace','terrace.jpg','Mountain','Tables set out in front of the ridgelines.'],
];
export const posts = [
  { img:'about-secondary', tag:'Views', title:'An evening on the balcony', text:'Watch the ridges turn blue as the light fades.', more:'Carry a warm layer, order something hot and give yourself an unhurried hour outside.' },
  { img:'restaurant', tag:'Dining', title:'A slow mountain breakfast', text:'Start the day at an easy pace.', more:'Choose a table, take your time and plan the day over a second cup.' },
  { img:'terrace', tag:'Travel', title:'Packing for the hills', text:'A short list for changing weather.', more:'Layers, comfortable shoes, sun protection and a light rain jacket cover most days.' },
];
export const mail = (subject, body = '') => `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
