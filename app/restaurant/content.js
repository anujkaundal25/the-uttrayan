// EDIT THIS FILE: the words and photos on the Restaurant page (/restaurant).
// The menu in the menu book is in lib/restaurantdata.js.

export const restaurantName = 'Paakuyi Dining';

export const hero = {
  tagline: 'Savour. Share. Slow down.',
  text: 'A wide, warm hall under a timber ceiling, with North Indian, tandoor, Chinese and comfort food, buffet and table service, and the ridges of Chakrata outside the windows.',
  image: '/gallery/2.webp',
  imageAlt: 'The long dining hall at Paakuyi Dining, with pendant lamps and a stone wall',
};

// "About the restaurant". icon: cuisine, buffet or bar.
export const about = {
  title: 'A long table in the hills',
  paragraphs: [
    'Our multi-cuisine restaurant is a wide, warm hall under a timber ceiling, with a stone wall draped in greenery and tall windows that look out over the ridges.',
    'The kitchen cooks the way the hills eat: hearty and generous, from tandoor tikkas and rich curries to Indo-Chinese, pizzas and a steaming bowl of Maggi.',
  ],
  image: '/gallery/8.webp',
  imageAlt: 'Stone wall with hanging greenery above the dining tables',
  features: [
    { icon: 'cuisine', label: 'Multi-cuisine', text: 'North Indian, tandoor, Chinese and Continental' },
    { icon: 'buffet', label: 'Buffet & table service', text: 'Help yourself, or order from the menu' },
    { icon: 'bar', label: 'Beside the bar', text: 'Paakuyi Bar is just next door' },
  ],
};

// "Our Kitchens": one card per cuisine. icon: pahadi, tandoor, wok or plate.
export const cuisines = [
  { icon: 'pahadi', name: 'North Indian', tag: 'Curries & breads', dishes: ['Dal makhani', 'Paneer tikka masala', 'Butter chicken', 'Butter naan'] },
  { icon: 'tandoor', name: 'Tandoor', tag: 'Tikkas & kababs', dishes: ['Paneer tikka', 'Tandoori chicken', 'Murg seekh kabab', 'Afghani chicken'] },
  { icon: 'wok', name: 'Chinese', tag: 'Wok-tossed', dishes: ['Hakka noodles', 'Chilly paneer', 'Manchurian', 'Chicken lollipop'] },
  { icon: 'plate', name: 'Continental', tag: 'Comfort plates', dishes: ['Pizza', 'Penne arrabbiata', 'Club sandwich', 'Burgers'] },
];

export const menuTeaser = {
  title: ['The Paakuyi', 'Dining Menu'],
  text: 'Browse every dish from our kitchens, page by page, in our menu book.',
};

// "Through the day": photos with a moment and a line of text.
export const moments = [
  { label: 'Morning', title: 'Breakfast with a view', text: 'Stuffed parathas, eggs your way, poha and fresh fruit.', src: '/gallery/7.webp', alt: 'Dining tables by tall windows in the morning light' },
  { label: 'Midday', title: 'Unhurried lunches', text: 'A buffet of dals, sabzis, rice and breads, or something from the menu.', src: '/images/restaurant.jpg', alt: 'Restaurant hall with the buffet counter along the wall' },
  { label: 'Evening', title: 'Dinner under the timber', text: 'Warm lights, slow plates and a glass from the bar next door.', src: '/gallery/1.webp', alt: 'Dining room with glowing pendant lamps' },
  { label: 'Celebrations', title: 'Gatherings & parties', text: 'Birthdays, family dinners and group meals, planned around your guests.', src: '/gallery/3.webp', alt: 'Lounge with green sofas beside the bar' },
];
