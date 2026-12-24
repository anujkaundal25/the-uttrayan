// EDIT THIS FILE: the words and photos on the Weddings, Corporate Events and Birthday Parties pages.
// Each page has the same five parts: hero, about, cards, photos and an enquiry band.
// icon: a name from the icon list in components/venue/EventPage.js
// (heart, sparkles, food, bed, music, briefcase, meeting, coffee, mountain, cake, party, family, games, terrace, gift, camera).

export const events = {
  weddings: {
    path: '/weddings',
    meta: {
      title: 'Weddings | The Uttrayan, Chakrata',
      description: 'Destination weddings at The Uttrayan, Chakrata: decor, catering and rooms for your guests in one place, in the hills of Uttarakhand.',
    },
    hero: {
      crumb: 'Weddings', eyebrow: 'Celebrations at The Uttrayan', title: 'Mountain', accent: 'Weddings',
      tagline: 'Say "I do" above the clouds.',
      text: 'Destination weddings and family celebrations in Chakrata, with decor, catering and rooms for your guests, all in one place.',
      image: '/images/weddings.webp', imageAlt: 'Wedding stage lit with lanterns and flowers at night',
      badge: { icon: 'heart', label: 'Destination Weddings' },
    },
    about: {
      eyebrow: 'Weddings at The Uttrayan', title: 'Your whole celebration, in one place',
      paragraphs: [
        'From the first ritual to the last dance, your family stays, eats and celebrates under one roof, with the Himalayan ridges as the backdrop.',
        'Tell us how you picture the day. Our team plans the decor, the menu and the rooms around your guests, so you can enjoy every moment.',
      ],
      image: '/gallery/10.webp', imageAlt: 'Floral wedding gate and mandap lit up at the hotel',
      badge: { icon: 'sparkles', label: 'Decor & Catering' },
      features: [
        { icon: 'sparkles', label: 'Every ritual', text: 'Haldi, mehendi, sangeet, pheras and reception' },
        { icon: 'bed', label: 'Rooms for your guests', text: 'Family and friends stay right where you celebrate' },
        { icon: 'food', label: 'A menu for the day', text: 'Planned with our kitchen around your guests' },
      ],
    },
    cards: {
      eyebrow: 'What We Arrange', title: 'Planned Around You',
      items: [
        { icon: 'sparkles', title: 'Decor & Lighting', text: 'Flowers, drapes and lights for each ceremony.' },
        { icon: 'food', title: 'Food & Catering', text: 'Pahadi, North Indian and more, from our kitchen.' },
        { icon: 'bed', title: 'Stay for Guests', text: 'Rooms and suites for the whole wedding party.' },
        { icon: 'music', title: 'Music & Evenings', text: 'Sangeet nights and celebrations under the stars.' },
      ],
    },
    photos: {
      eyebrow: 'The Setting', title: 'Lanterns, Flowers and Mountains',
      text: 'Every wedding is different: ask us to show you the spaces for yours.',
      items: [
        { src: '/images/weddings.webp', alt: 'Wedding stage with hanging lanterns' },
        { src: '/gallery/10.webp', alt: 'Floral gate and mandap lit at night' },
        { src: '/images/hero-hotel.webp', alt: 'The Uttrayan building and its forecourt' },
        { src: '/gallery/9.webp', alt: 'Sunset over the mountain ridges' },
      ],
    },
    enquiry: {
      eyebrow: 'Plan Your Wedding', title: 'Let us help you plan the day',
      text: 'Share your dates, the number of guests and the ceremonies you have in mind, and our team will get back to you.',
      subject: 'Wedding enquiry', image: '/images/weddings.webp',
    },
  },

  'corporate-events': {
    path: '/corporate-events',
    meta: {
      title: 'Corporate Events | The Uttrayan, Chakrata',
      description: 'Corporate offsites, team retreats and meetings at The Uttrayan, Chakrata, with rooms, meals and quiet spaces in the hills.',
    },
    hero: {
      crumb: 'Corporate Events', eyebrow: 'Business at The Uttrayan', title: 'Corporate', accent: 'Events',
      tagline: 'Meet, plan and recharge in the hills.',
      text: 'Offsites, team retreats and business meetings in Chakrata, with rooms, meals and quiet spaces to think, far from the city.',
      image: '/images/lounge.jpg', imageAlt: 'Timber-framed lounge with tables by the windows',
      badge: { icon: 'briefcase', label: 'Offsites & Retreats' },
    },
    about: {
      eyebrow: 'Corporate Events', title: 'Work that clears the head',
      paragraphs: [
        'Bring your team somewhere the air is clean and the view is long. Meet in the day, eat well, and spend the evening on the terrace.',
        'We plan the rooms, the meals and the breaks around your agenda, so your team can focus on the work and on each other.',
      ],
      image: '/images/about-main.jpg', imageAlt: 'Balcony seating looking out over the hills',
      badge: { icon: 'briefcase', label: 'Team Offsites' },
      features: [
        { icon: 'meeting', label: 'Space to meet', text: 'Quiet rooms for sessions and planning' },
        { icon: 'bed', label: 'Stay for the team', text: 'Rooms for everyone, under one roof' },
        { icon: 'coffee', label: 'Meals around your day', text: 'Breakfast, working lunches, tea and dinner' },
      ],
    },
    cards: {
      eyebrow: 'What We Host', title: 'Built for Teams',
      items: [
        { icon: 'briefcase', title: 'Team Offsites', text: 'A few days away to plan, think and reset.' },
        { icon: 'meeting', title: 'Meetings & Workshops', text: 'Sessions with the hills outside the window.' },
        { icon: 'food', title: 'Team Dinners', text: 'Long tables at Paakuyi Dining and the bar.' },
        { icon: 'mountain', title: 'Outdoor Time', text: 'Walks, sunrise points and bonfire evenings.' },
      ],
    },
    photos: {
      eyebrow: 'The Spaces', title: 'Room to Think',
      text: 'Tell us about your team and we will suggest the right spaces.',
      items: [
        { src: '/images/lounge.jpg', alt: 'Lounge with tables by tall windows' },
        { src: '/gallery/2.webp', alt: 'Long dining hall set for a group' },
        { src: '/images/about-secondary.jpg', alt: 'Balcony table looking out at the mountains' },
        { src: '/images/hero-banner.jpg', alt: 'The Uttrayan hotel building' },
      ],
    },
    enquiry: {
      eyebrow: 'Plan Your Event', title: 'Bring your team to the hills',
      text: 'Share your dates, the size of your team and what you need, and we will send you a plan.',
      subject: 'Corporate event enquiry', image: '/images/lounge.jpg',
    },
  },

  'birthday-parties': {
    path: '/birthday-parties',
    meta: {
      title: 'Birthday Parties | The Uttrayan, Chakrata',
      description: 'Birthday dinners, surprise parties and family get-togethers at The Uttrayan, Chakrata, with decor and food planned around your guests.',
    },
    hero: {
      crumb: 'Birthday Parties', eyebrow: 'Parties at The Uttrayan', title: 'Birthday', accent: 'Parties',
      tagline: 'Another year, a view to remember.',
      text: 'Birthday dinners, surprise parties and family get-togethers, with decor, food and a table planned around your guests.',
      image: '/images/terrace.jpg', imageAlt: 'Open-air terrace overlooking the mountains',
      badge: { icon: 'cake', label: 'Parties for All Ages' },
    },
    about: {
      eyebrow: 'Birthday Parties', title: 'A party with the hills for company',
      paragraphs: [
        'Whether it is a quiet family dinner or a surprise for someone special, we set the table, the decor and the menu for the day.',
        'Celebrate indoors under the timber ceiling, or out on the terrace as the ridges turn gold.',
      ],
      image: '/gallery/3.webp', imageAlt: 'Lounge with green sofas beside the bar',
      badge: { icon: 'party', label: 'Decor & Surprises' },
      features: [
        { icon: 'terrace', label: 'Indoors or on the terrace', text: 'Choose the setting for your party' },
        { icon: 'sparkles', label: 'Decor for the day', text: 'Balloons, flowers and lights' },
        { icon: 'food', label: 'Food from our kitchen', text: 'A menu planned around your guests' },
      ],
    },
    cards: {
      eyebrow: 'Ways to Celebrate', title: 'Make It Their Day',
      items: [
        { icon: 'family', title: 'Family Dinners', text: 'A long table for everyone you love.' },
        { icon: 'gift', title: 'Surprise Parties', text: 'We help you keep the secret.' },
        { icon: 'cake', title: "Kids' Birthdays", text: 'Fun, food and games for the little ones.' },
        { icon: 'games', title: 'Games & Evenings', text: 'The games lounge and the bar next door.' },
      ],
    },
    photos: {
      eyebrow: 'The Spaces', title: 'Where the Party Happens',
      text: 'Tell us the guest list and we will set the scene.',
      items: [
        { src: '/images/terrace.jpg', alt: 'Terrace tables in front of the mountains' },
        { src: '/gallery/3.webp', alt: 'Lounge with sofas and a pool table' },
        { src: '/gallery/8.webp', alt: 'Dining tables beside a stone wall with greenery' },
        { src: '/images/sports.webp', alt: 'Pool table in the games lounge' },
      ],
    },
    enquiry: {
      eyebrow: 'Plan the Party', title: 'Tell us who we are celebrating',
      text: 'Share the date, the number of guests and any surprises, and we will plan the rest with you.',
      subject: 'Birthday party enquiry', image: '/images/terrace.jpg',
    },
  },
};
