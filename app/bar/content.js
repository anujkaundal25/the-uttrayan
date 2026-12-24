// EDIT THIS FILE: the words, drinks and photos on the Bar page (/bar).
// The menu itself (drinks and prices) is in lib/bardata.js.

export const barName = 'Paakuyi Bar';

// "About the bar": paragraphs and the short points listed beside them.
export const about = {
  title: 'A warm corner for the evening',
  paragraphs: [
    'Paakuyi Bar sits beside our multi-cuisine restaurant, under the same timber ceiling and soft glowing rings of light. Arched shelves behind the counter hold the bottles, and deep green sofas wait for long conversations.',
    'Come in after a day on the trails, settle by the window as the hills turn gold, then carry on to dinner next door. A pool table keeps the evening easy.',
  ],
  points: ['Cocktails, mocktails and classics', 'Next to the restaurant', 'Pool table and lounge seating', 'Sunset views from the terrace'],
};

// "Bar ambience gallery": wide: spans two columns on larger screens.
export const ambience = [
  { src: '/images/bar.webp', alt: 'Bar counter lit from below, with arched bottle shelves', caption: 'The counter', wide: true },
  { src: '/images/bar.jpg', alt: 'Lounge with green sofas and a pool table', caption: 'The lounge' },
  { src: '/images/lounge.jpg', alt: 'Timber-framed lounge with tables by the windows', caption: 'Window tables' },
  { src: '/images/terrace.jpg', alt: 'Open-air terrace overlooking the mountains', caption: 'The terrace', wide: true },
  { src: '/gallery/9.webp', alt: 'Sunset over the Himalayan ridges', caption: 'Sundown', wide: true },
  { src: '/gallery/8.webp', alt: 'Stone wall with hanging greenery beside the dining tables', caption: 'Next door at dinner' },
];
