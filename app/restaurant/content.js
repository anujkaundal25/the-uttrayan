// EDIT THIS FILE: the words and photos on the Restaurant page (/restaurant).
// The menu in the menu book is in lib/restaurantdata.js.

export const restaurantName = 'Paakuyi Dining';

// Top of the page. title: three lines, the last one in gold.
export const hero = {
  eyebrow: 'Paakuyi Dining',
  title: ['A Culinary', 'Journey', 'in the Hills'],
  text: 'Taste the essence of the hills with our multi-cuisine dining experience.',
  image: '/gallery/1.webp',
  // The second link beside "Explore Menu"
  tour: { label: 'Take a Tour', href: '/gallery' },
};

// "About Paakuyi Dining". icon: cloche, mountain or people.
export const about = {
  eyebrow: 'About Paakuyi Dining',
  title: 'Where Every Meal Tells a Story',
  text: 'Our restaurant brings together flavours from across India and beyond, served in a warm, elegant setting with views of the hills.',
  image: '/images/restaurant.jpg',
  imageAlt: 'The dining hall at Paakuyi Dining with pendant lamps and timber ceiling',
  features: [
    { icon: 'cloche', label: 'Multi-Cuisine Delights' },
    { icon: 'mountain', label: 'Scenic Ambience' },
    { icon: 'people', label: 'Perfect for Every Occasion' },
  ],
};

// "More Than a Meal". icon: chef, lamp, hands or sparkles. label: two lines.
export const experience = {
  eyebrow: 'The Dining Experience',
  title: 'More Than a Meal',
  text: 'From intimate dinners to grand celebrations, Paakuyi Dining offers an unforgettable experience.',
  image: '/restaurant-menu/appetizers.webp',
  points: [
    { icon: 'chef', label: ['Authentic', 'Flavours'] },
    { icon: 'lamp', label: ['Elegant', 'Ambience'] },
    { icon: 'hands', label: ['Warm', 'Hospitality'] },
    { icon: 'sparkles', label: ['Memorable', 'Moments'] },
  ],
};

// "Four Kitchens, One Table": one card per kitchen. dish: a round photo with a transparent background,
// from public/one-table, shown at the top of the card.
export const cuisines = [
  { dish: '/one-table/north.webp', name: 'North Indian Thali', tag: 'Curries, breads & rice', dishes: ['Dal makhani', 'Paneer makhani', 'Butter naan', 'Jeera rice'] },
  { dish: '/one-table/south.webp', name: 'South Indian Thali', tag: 'Morning favourites', dishes: ['Idli sambar', 'Vada sambar', 'Masala dosa', 'Coconut chutney'] },
  { dish: '/one-table/pizza.webp', name: 'Fast Food', tag: 'Quick & comforting', dishes: ['Pizza', 'Burgers', 'Club sandwich', 'Maggi'] },
  { dish: '/one-table/dessert.webp', name: 'Desserts', tag: 'Something sweet', dishes: ['Gulab jamun', 'Gajar halwa', 'Rice kheer', 'Brownie with ice cream'] },
];

export const menuTeaser = {
  title: ['The Paakuyi', 'Dining Menu'],
  text: 'Browse every dish from our kitchens, page by page, in our menu book.',
};

// "From a Simple Meal to a Special Celebration": four photos with a title and a line.
export const occasions = {
  eyebrow: 'Dine, Relax, Repeat',
  title: 'From a Simple Meal to a Special Celebration',
  items: [
    { title: 'Daily Dining', text: 'Fresh, flavourful and satisfying.', src: '/gallery/7.webp', alt: 'Dining tables by tall windows' },
    { title: 'Family Gatherings', text: 'Good food, great company.', src: '/gallery/2.webp', alt: 'Long dining hall set for a group' },
    { title: 'Special Occasions', text: 'Celebrate in style.', src: '/gallery/8.webp', alt: 'Tables beside a stone wall with hanging greenery' },
    { title: 'Corporate Dinners', text: 'A perfect blend of business and taste.', src: '/gallery/3.webp', alt: 'Lounge with green sofas beside the bar' },
  ],
};
