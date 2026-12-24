// EDIT THIS FILE: the words and photos on the Weddings, Corporate Events and Birthday Parties pages.
// Each page has its own layout (components/venue/WeddingPage.js, CorporatePage.js, BirthdayPage.js),
// so each one has its own set of sections here.
// icon: a name from the list in components/venue/icons.js
// (heart, sparkles, food, bed, music, briefcase, meeting, coffee, mountain, cake, party, family, games, terrace, gift, camera, wifi, fire, check).

export const weddings = {
  meta: {
    title: 'Weddings | The Uttrayan, Chakrata',
    description: 'Destination weddings at The Uttrayan, Chakrata: decor, catering and rooms for your guests in one place, in the hills of Uttarakhand.',
  },
  hero: {
    crumb: 'Weddings', eyebrow: 'Destination weddings in Chakrata', title: 'Mountain', accent: 'Weddings',
    text: 'Say "I do" above the clouds, with decor, catering and rooms for your guests, all in one place.',
    image: '/images/weddings.webp', imageAlt: 'Wedding stage lit with lanterns and flowers at night',
    subject: 'Wedding enquiry',
  },
  intro: {
    eyebrow: 'Weddings at The Uttrayan', title: 'Your whole celebration, under one roof',
    text: 'From the first ritual to the last dance, your family stays, eats and celebrates in one place, with the Himalayan ridges as the backdrop. Tell us how you picture the day, and we plan the decor, the menu and the rooms around your guests.',
    features: [
      { icon: 'sparkles', label: 'Decor & Lighting', text: 'Flowers, drapes and lights for every ceremony' },
      { icon: 'food', label: 'Food from our kitchen', text: 'A wedding menu planned around your guests' },
      { icon: 'bed', label: 'Rooms for your guests', text: 'Family and friends stay where you celebrate' },
    ],
  },
  ceremonies: {
    eyebrow: 'Every Ritual', title: 'From Haldi to the Reception',
    items: [
      { name: 'Haldi', text: 'A bright morning ceremony in the open air, with marigolds and the mountains around you.' },
      { name: 'Mehendi', text: 'An afternoon of henna, music and snacks for the family, set up in the lounge or on the terrace.' },
      { name: 'Sangeet', text: 'An evening of songs and dancing under the lights, with dinner from our kitchen.' },
      { name: 'Pheras', text: 'The wedding itself, at a decorated mandap with the ridges as your witness.' },
      { name: 'Reception', text: 'A grand dinner to welcome everyone, followed by the last dance of the night.' },
    ],
  },
  services: {
    eyebrow: 'What We Arrange', title: 'Planned Around You',
    rows: [
      {
        image: '/gallery/10.webp', imageAlt: 'Floral wedding gate and mandap lit up at night',
        title: 'Decor that suits each ceremony',
        text: 'Flower gates, drapes, lanterns and lights, set up for each ritual and changed between them.',
        points: ['Mandap and stage decor', 'Entrance gates and pathways', 'Evening lighting'],
      },
      {
        image: '/gallery/7.webp', imageAlt: 'Dining hall laid out for a large group',
        title: 'A menu for the whole family',
        text: 'North Indian, Chinese, Continental and more, served as a buffet or at the table, from breakfast to the reception dinner.',
        points: ['Buffets for large gatherings', 'Vegetarian and non-vegetarian menus', 'Tea and snacks between ceremonies'],
      },
      {
        image: '/images/room-suite.jpg', imageAlt: 'A suite at The Uttrayan',
        title: 'Rooms for every guest',
        text: 'Deluxe rooms, suites and villas for the wedding party, so nobody has to drive down the hill at night.',
        points: ['Rooms for the bride and groom’s families', 'Villas for larger groups', 'Help with arrivals and check-in'],
      },
    ],
  },
  gallery: {
    eyebrow: 'The Setting', title: 'Lanterns, Flowers and Mountains',
    items: [
      { src: '/images/weddings.webp', alt: 'Wedding stage with hanging lanterns' },
      { src: '/gallery/9.webp', alt: 'Sunset over the mountain ridges' },
      { src: '/images/hero-hotel.webp', alt: 'The Uttrayan building and its forecourt' },
      { src: '/gallery/10.webp', alt: 'Floral gate and mandap lit at night' },
      { src: '/images/about-secondary.jpg', alt: 'Balcony with a view of the hills' },
    ],
  },
  enquiry: {
    eyebrow: 'Plan Your Wedding', title: 'Let us help you plan the day',
    text: 'Share your dates, the number of guests and the ceremonies you have in mind, and our team will get back to you.',
    subject: 'Wedding enquiry', image: '/gallery/9.webp',
  },
};

export const corporate = {
  meta: {
    title: 'Corporate Events | The Uttrayan, Chakrata',
    description: 'Corporate offsites, team retreats and meetings at The Uttrayan, Chakrata, with rooms, meals and quiet spaces in the hills.',
  },
  hero: {
    crumb: 'Corporate Events', eyebrow: 'Business at The Uttrayan', title: 'Corporate Events', accent: 'in the hills',
    text: 'Offsites, team retreats and business meetings in Chakrata, with rooms, meals and quiet spaces to think, far from the city.',
    tags: ['Team Offsites', 'Meetings', 'Retreats', 'Team Dinners'],
    image: '/images/lounge.jpg', imageAlt: 'Timber-framed lounge with tables by the windows',
    subject: 'Corporate event enquiry',
  },
  facts: [
    { icon: 'meeting', label: 'Space to meet', text: 'Quiet rooms for sessions' },
    { icon: 'bed', label: 'Stay for the team', text: 'Everyone under one roof' },
    { icon: 'coffee', label: 'Meals around your day', text: 'Breakfast to dinner' },
    { icon: 'mountain', label: 'Time outdoors', text: 'Walks and bonfires' },
  ],
  why: {
    eyebrow: 'Why the Hills', title: 'Work that clears the head',
    text: 'Bring your team somewhere the air is clean and the view is long. We plan the rooms, the meals and the breaks around your agenda, so your team can focus on the work and on each other.',
    image: '/images/about-main.jpg', imageAlt: 'Balcony seating looking out over the hills',
    reasons: [
      { title: 'Fewer distractions', text: 'Hours from the city, with the hills outside the window instead of the office.' },
      { title: 'Everything in one place', text: 'Meeting space, rooms, meals and evenings, without moving the group around.' },
      { title: 'Time to connect', text: 'Long dinners, terrace evenings and walks that bring the team closer.' },
    ],
  },
  agenda: {
    eyebrow: 'An Example Day', title: 'A Day at Your Offsite',
    note: 'This is only an example: we plan your day around your agenda.',
    items: [
      { time: '8:00 AM', title: 'Breakfast', text: 'With a view of the ridges.', icon: 'coffee' },
      { time: '9:30 AM', title: 'Morning session', text: 'Planning, talks or workshops.', icon: 'meeting' },
      { time: '1:00 PM', title: 'Working lunch', text: 'At Paakuyi Dining.', icon: 'food' },
      { time: '3:00 PM', title: 'Team time', text: 'A walk or games in the lounge.', icon: 'mountain' },
      { time: '7:30 PM', title: 'Bonfire & dinner', text: 'The evening on the terrace.', icon: 'fire' },
    ],
  },
  spaces: {
    eyebrow: 'The Spaces', title: 'Room to Think',
    items: [
      { src: '/images/lounge.jpg', alt: 'Lounge with tables by tall windows', title: 'The Lounge', text: 'For small sessions and breakouts' },
      { src: '/gallery/2.webp', alt: 'Long dining hall set for a group', title: 'Paakuyi Dining', text: 'For team lunches and dinners' },
      { src: '/images/terrace.jpg', alt: 'Terrace in front of the mountains', title: 'The Terrace', text: 'For evenings and bonfires' },
    ],
  },
  enquiry: {
    eyebrow: 'Plan Your Event', title: 'Bring your team to the hills',
    text: 'Send us a few details and we will put a plan together for you.',
    checklist: ['Your dates', 'The size of your team', 'The rooms you need', 'Meeting space and equipment', 'Meals and evening plans'],
    subject: 'Corporate event enquiry',
  },
};

export const birthdays = {
  meta: {
    title: 'Birthday Parties | The Uttrayan, Chakrata',
    description: 'Birthday dinners, surprise parties and family get-togethers at The Uttrayan, Chakrata, with decor and food planned around your guests.',
  },
  hero: {
    crumb: 'Birthday Parties', eyebrow: 'Parties at The Uttrayan', title: 'Birthday', accent: 'Parties',
    text: 'Birthday dinners, surprise parties and family get-togethers, with decor, food and a table planned around your guests.',
    photos: [
      { src: '/images/terrace.jpg', alt: 'Terrace tables in front of the mountains', caption: 'On the terrace' },
      { src: '/gallery/3.webp', alt: 'Lounge with sofas and a pool table', caption: 'In the lounge' },
      { src: '/gallery/8.webp', alt: 'Dining tables beside a stone wall', caption: 'At dinner' },
    ],
    subject: 'Birthday party enquiry',
  },
  ways: {
    eyebrow: 'Ways to Celebrate', title: 'Make It Their Day',
    items: [
      { icon: 'family', title: 'Family Dinners', text: 'A long table for everyone you love, with a menu from our kitchen.', image: '/gallery/8.webp', imageAlt: 'Dining tables beside a stone wall' },
      { icon: 'gift', title: 'Surprise Parties', text: 'Tell us the plan and we help you keep the secret.' },
      { icon: 'cake', title: "Kids' Birthdays", text: 'Fun, food and games for the little ones.' },
      { icon: 'games', title: 'Games & Evenings', text: 'The games lounge, the pool table and the bar next door.', image: '/images/sports.webp', imageAlt: 'Pool table in the games lounge' },
    ],
  },
  steps: {
    eyebrow: 'How It Works', title: 'Three Easy Steps',
    items: [
      { title: 'Tell us the plan', text: 'The date, the number of guests and who you are celebrating.' },
      { title: 'We set the scene', text: 'Decor, the cake, the menu and the table, arranged for the day.' },
      { title: 'You celebrate', text: 'Enjoy the party while we look after everything else.' },
    ],
  },
  settings: {
    eyebrow: 'Choose the Setting', title: 'Indoors or Under the Sky',
    items: [
      { src: '/gallery/3.webp', alt: 'Lounge with green sofas beside the bar', title: 'Indoors', text: 'The lounge and dining hall, under the timber ceiling.' },
      { src: '/images/terrace.jpg', alt: 'Open-air terrace overlooking the mountains', title: 'On the Terrace', text: 'Out in the open as the ridges turn gold.' },
    ],
  },
  enquiry: {
    title: 'Tell us who we are celebrating',
    text: 'Share the date, the number of guests and any surprises, and we will plan the rest with you.',
    subject: 'Birthday party enquiry',
  },
};
