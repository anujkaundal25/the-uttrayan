// EDIT THIS FILE: replace every sample value with real hotel details before going live.
// phone: shown on the site. tel: the same number in international form, used by "Call" links.
export const contact = {
  email: 'reservations@example.com',
  phone: '+91 98978 12014',
  tel: '+919897812014',
  address: 'The Uttrayan, Purodi New, Chakrata, Birmau, Uttarakhand 248123',
  // Google Maps page the address links to.
  mapUrl: 'https://www.google.com/maps/place/The+Uttrayan/@30.6615123,77.8953074,749m/data=!3m2!1e3!4b1!4m9!3m8!1s0x390f350043c72efd:0xbf2d959372286130!5m2!4m1!1i2!8m2!3d30.6615123!4d77.8953074!16s%2Fg%2F11v_1qzmny?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D',
};
// Social profile links (YouTube is still a placeholder: replace it with the hotel's channel).
export const social = { facebook: 'https://www.facebook.com/theuttrayan', instagram: 'https://www.instagram.com/theuttrayan/', youtube: 'https://www.youtube.com' };
// Menu items that have their own page; every other item is a section of the home page.
export const pages = {
  home: '/', rooms: '/rooms', about: '/about', services: '/services', facilities: '/facilities',
  gallery: '/gallery', blog: '/blog', faq: '/faq', contact: '/contact',
};
// Where a menu item points: its own page if it has one, otherwise its home page section.
// An id may be a page path ('/gallery'), a page name ('gallery'), or a home section with or without "#" ('#faq').
export const linkHref = (id, onHome) => {
  if (id.startsWith('/')) return id;
  if (pages[id]) return pages[id];
  const hash = id.startsWith('#') ? id : `#${id}`;
  return onHome ? hash : `/${hash}`;
};
export const links = [
  ['Home', '/'],
  ['About', 'about'],
  ['Rooms', '/rooms'],
  ['Services', '#services'],
  ['Gallery', '/gallery'],
  ['FAQ', '/faq'],
  ['Contact', '/contact'],
];
export const stats = [[5,'Years of experience'],[9,'Room types'],[25,'Staff members'],[10,'Facilities'],[1000,'Happy guests']];
// rating: star rating shown on each room card (sample values; use your real guest ratings).
export const rooms = [
  { name:'VIP Deluxe Room', img:'room-deluxe', type:'Balcony view', rating:5, text:'A king bed, warm pine panelling and a private balcony facing the hills.' },
  { name:'VIP Family Room', img:'room-family', type:'Attic room', rating:5, text:'A roomy loft under a timber roof, with a seating corner and soft window light.' },
  { name:'VIP Suite Room', img:'room-suite', type:'Dormer view', rating:4.5, text:'A tall gabled window, two lounge chairs and the mountainside beyond.' },
];
// The room types shown on the /rooms page, with their starting price per night in rupees.
// features: the last one ("Ideal for ...") is shown as the room's description; the others get an icon each.
// img: main photo, more: two extra photos (paths inside /public). PHOTOS: several rooms share photos for now;
// swap in real photos of each room when you have them. price: set to null to show "Rate on request".
export const roomTypes = [
  { name: 'Deluxe Room', price: 5892, img: '/gallery/5.webp', more: ['/images/room.webp', '/gallery/6.webp'],
    features: ['King-size bed', 'Mountain views', 'Smart TV and mini-fridge', 'Private bathroom', 'Ideal for couples or 2 guests'] },
  { name: 'Premium Room', price: 7787, img: '/images/room-deluxe.jpg', more: ['/images/about-main.jpg', '/images/about-secondary.jpg'],
    features: ['King-size bed', 'Private mountain-view balcony', 'Valley and forest views', 'Smart TV and mini-fridge', 'Ideal for couples'] },
  { name: 'Corporate Room', price: 8207, img: '/images/room.webp', more: ['/gallery/5.webp', '/gallery/6.webp'],
    features: ['Three individual beds', 'Smart TV', 'Mini-fridge', 'Private bathroom', 'Ideal for colleagues and small groups'] },
  { name: 'Family Bunk Bedroom', price: 9885, img: '/images/room-family.jpg', more: ['/images/room.webp', '/gallery/6.webp'],
    features: ['One double bed', 'Two bunk beds', 'Private bathroom', 'Mountain-view option', 'Ideal for families with children or groups of up to 4'] },
  { name: 'Queen Villa', price: 12221, img: '/images/room-suite.jpg', more: ['/images/room-family.jpg', '/images/about-main.jpg'],
    features: ['Two-level villa', 'King-size bed on each floor', 'Two bathrooms', 'Mountain views', 'Ideal for families of up to 4'] },
  { name: "King's Villa", price: 14018, img: '/images/room-family.jpg', more: ['/gallery/6.webp', '/images/room-suite.jpg'],
    features: ['Double-decker villa', 'Two king-size beds', 'Two levels', 'Jacuzzi-equipped bathroom', 'Ideal for families or groups of 4'] },
  { name: 'Royal Villa', price: 14198, img: '/images/room-suite.jpg', more: ['/images/about-secondary.jpg', '/gallery/6.webp'],
    features: ['Three-level villa', 'Spacious sitting area', 'Balcony with Himalayan views', 'Jacuzzi-equipped bathroom', 'Ideal for families and groups of up to 6'] },
  { name: 'Family Suite', price: 14737, img: '/images/room-deluxe.jpg', more: ['/gallery/5.webp', '/images/room.webp'],
    features: ['Two king-size beds', 'Spacious interiors', 'Private bathroom', 'Smart TV and mini-fridge', 'Ideal for families of up to 4'] },
  { name: 'Interconnected Room', price: 15575, img: '/gallery/5.webp', more: ['/images/room-deluxe.jpg', '/images/room.webp'],
    features: ['Two connected rooms', 'Internal connecting door', 'Separate sleeping spaces', 'More privacy for family members', 'Ideal for larger families or groups'] },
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

// "Paakuyi Dining" -> "paakuyi-dining": the anchor id of each service on the /services page.
export const slugify = (text) => text.toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
// Each room's page address: "King's Villa" -> /rooms/kings-villa.
export const roomSlug = (room) => slugify(room.name);
export const roomHref = (room) => `/rooms/${roomSlug(room)}`;
// The submenu under "Services" in the header menu, shown as image cards.
// slug: the section it opens on /services. icon: a key of the icon map in components/ui/Header.js.
// items: a further submenu (Events). href: a page of its own, used instead of the /services section.
const eventsSlug = slugify('Wedding Celebrations');
export const serviceMenu = [
  {
    label: 'Events', slug: eventsSlug, icon: 'events', image: '/images/weddings.webp',
    items: [
      { label: 'Weddings', slug: eventsSlug, href: '/weddings', icon: 'weddings', image: '/images/weddings.webp' },
      { label: 'Corporate Events', slug: eventsSlug, href: '/corporate-events', icon: 'corporate', image: '/images/lounge.jpg' },
      { label: 'Birthday Parties', slug: eventsSlug, href: '/birthday-parties', icon: 'birthday', image: '/images/terrace.jpg' },
    ],
  },
  { label: 'Restaurant', slug: slugify('Paakuyi Dining'), href: '/restaurant', icon: 'restaurant', image: '/images/restaurant.jpg' },
  { label: 'Bars', slug: slugify('Paakuyi Dining'), href: '/bar', icon: 'bar', image: '/images/bar.jpg' },
];

// How a room price is shown: "Starts at ₹5,892", or "Rate on request" when no price is set.
export const rate = (price) => (price ? `Starts at ₹${price.toLocaleString('en-IN')}` : 'Rate on request');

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
