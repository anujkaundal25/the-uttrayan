// EDIT THIS FILE: the words, dishes and photos on the Restaurant page (/restaurant).
// The dishes below are SAMPLES: replace them with the kitchen's real menu before going live.

export const restaurantName = 'Paakuyi Dining';

// "About the restaurant": paragraphs and three short highlights.
export const about = {
  title: 'A long table in the hills',
  paragraphs: [
    'Our multi-cuisine restaurant is a wide, warm hall under a timber ceiling, with a stone wall draped in greenery and tall windows that look out over the ridges of Chakrata.',
    'The kitchen cooks the way the hills eat: simple, seasonal and generous. Home-style Pahadi dishes sit beside North Indian favourites and familiar classics, served from the buffet or brought to your table.',
  ],
  highlights: [
    { title: 'Multi-cuisine', text: 'Pahadi, North Indian, Chinese and Continental' },
    { title: 'Buffet & table service', text: 'Help yourself, or order from the menu' },
    { title: 'Beside the bar', text: 'Paakuyi Bar is just next door' },
  ],
};

// "Dining experience": moments through the day. No set hours are shown: ask the front desk for timings.
export const experiences = [
  { moment: 'Morning', title: 'Breakfast with a view', text: 'Hot parathas, eggs your way, fruit and masala chai, with the first light on the hills.', image: '/gallery/7.webp', alt: 'Dining tables by tall windows in the morning light' },
  { moment: 'Midday', title: 'Unhurried lunches', text: 'A buffet of dals, sabzis, rice and breads, or something from the menu after a morning on the trails.', image: '/images/restaurant.jpg', alt: 'Restaurant hall with the buffet counter along the wall' },
  { moment: 'Evening', title: 'Dinner under the timber', text: 'Warm lights, slow plates and a glass from the bar next door to end the day.', image: '/gallery/1.webp', alt: 'Restaurant dining room with glowing pendant lamps' },
  { moment: 'Celebrations', title: 'Gatherings & parties', text: 'Birthdays, family dinners and group meals, with a menu planned around your guests.', image: '/gallery/8.webp', alt: 'Stone wall with hanging greenery beside the dining tables' },
];

// "Food menu / cuisine highlights": one card per cuisine. tag: a short label on the card.
export const cuisines = [
  { name: 'Pahadi Kitchen', tag: 'From the hills', dishes: ['Kafuli (spinach & fenugreek curry)', 'Phaanu (slow-cooked lentils)', 'Chainsoo (roasted black gram)', 'Mandua roti', 'Jhangora kheer'] },
  { name: 'North Indian', tag: 'Tandoor & curries', dishes: ['Dal makhani', 'Paneer butter masala', 'Butter chicken', 'Tandoori roti & naan', 'Jeera rice'] },
  { name: 'Chinese', tag: 'Wok-tossed', dishes: ['Veg & chicken noodles', 'Fried rice', 'Chilli paneer', 'Manchurian', 'Hot & sour soup'] },
  { name: 'Continental', tag: 'Comfort plates', dishes: ['Grilled chicken', 'Pasta in red or white sauce', 'Sautéed vegetables', 'Cream of mushroom soup', 'Club sandwich'] },
];

// "Restaurant ambience gallery": photos are dealt into three columns in turn (1st, 2nd, 3rd, then 4th under the 1st...).
// tall: a taller photo. Keep one tall and one short photo in each column so the columns end level.
export const ambience = [
  { src: '/gallery/2.webp', alt: 'Long dining hall with a lit ceiling strip and stone wall', caption: 'The hall', tall: true },
  { src: '/images/restaurant.jpg', alt: 'Restaurant tables set beside the buffet counter', caption: 'The buffet' },
  { src: '/gallery/1.webp', alt: 'Dining room with glowing pendant lamps', caption: 'Lamplight', tall: true },
  { src: '/gallery/8.webp', alt: 'Stone wall with hanging greenery above the tables', caption: 'The stone wall' },
  { src: '/gallery/7.webp', alt: 'Tables by tall windows looking out to the hills', caption: 'Window seats', tall: true },
  { src: '/images/terrace.jpg', alt: 'Open-air terrace overlooking the mountains', caption: 'The terrace' },
];
