// EDIT THIS FILE: the words and photos on the Bar page (/bar).
// The menu itself (drinks and prices) is in lib/bardata.js.

export const barName = 'Paakuyi Bar';

export const hero = {
  tagline: 'Sip. Unwind. Socialize.',
  text: 'An elegant space to relax, connect and indulge in handcrafted cocktails, premium spirits and delightful conversations.',
};

// The drinks that slide across the top of the page. Use photos with a transparent background, from /public.
// name: only a label for this list, not shown. smoke: smoke rises from the glass. softEdges: fades the photo's edges, for photos cut off at the side.
export const heroDrinks = [
  { name: 'Old Fashioned', image: '/images/bar-hero-cut.webp', alt: 'An Old Fashioned at Paakuyi Bar, garnished with orange', smoke: true },
  { name: 'Mocktails', image: '/bar-menu-images/mocktail.webp', alt: 'A red mocktail in a stemmed glass with a slice of orange' },
  { name: 'Fresh Coffee', image: '/bar-menu-images/coffee.webp', alt: 'A cup of coffee with latte art, coffee beans and chocolate' },
  { name: 'Gin & Martinis', image: '/bar-menu-images/spirits.webp', alt: 'A martini with olives beside a bottle of gin' },
  { name: 'Quenchers', image: '/bar-menu-images/quenchers.webp', alt: 'A tall green apple and mint cooler over ice', softEdges: true },
];

// "About Paakuyi Bar". icon: cocktail, spirits, music or lounge.
export const about = {
  title: 'A warm corner for the evening',
  text: 'Paakuyi Bar invites you to unwind in a cozy and sophisticated setting, where every sip tells a story. From classic favorites to innovative creations, our bar is the perfect place to relax and enjoy.',
  features: [
    { icon: 'cocktail', label: 'Signature Cocktails' },
    { icon: 'spirits', label: 'Premium Spirits' },
    { icon: 'music', label: 'Live Music' },
    { icon: 'lounge', label: 'Chill Vibes' },
  ],
};

// "Our Signature Drinks". name must match a drink in lib/bardata.js: its price comes from the menu.
export const signatures = [
  { name: 'Saven Youth', blurb: 'A refreshing blend of citrus and herbs.', image: '/bar-menu-images/quenchers.webp' },
  { name: 'Blood Line Bianco', blurb: 'A bold mix of berry and citrus.', image: '/bar-menu-images/mocktail.webp' },
  { name: 'Leaf & London', blurb: 'A smooth fusion of herbs and gin.', image: '/bar-menu-images/spirits.webp' },
  { name: 'Paakuyi Elixir', blurb: 'An exclusive blend for the connoisseurs.', image: '/images/bar-hero-cut.webp' },
];

export const menuTeaser = {
  title: ['The Paakuyi', 'Menu Book'],
  text: 'Explore our curated selection of beverages, crafted with passion and served with elegance.',
};

// "The Experience" photos
export const experience = {
  title: 'Glow, Timber and Open Sky',
  text: 'Whether indoors or under the stars, Paakuyi Bar promises a memorable experience.',
  photos: [
    { src: '/images/bar.webp', alt: 'The bar counter, lit from below, with arched bottle shelves' },
    { src: '/images/bar.jpg', alt: 'Lounge with green sofas and a pool table' },
    { src: '/images/terrace.jpg', alt: 'Open-air terrace overlooking the mountains' },
    { src: '/images/lounge.jpg', alt: 'Timber-framed lounge with tables by the windows' },
  ],
};
