import { slugify } from './data';

// EDIT THIS FILE: every blog post on the site. Add a post here and its page (/blog/its-title) is created for you.
// The first post is the featured one. tag: Views, Dining or Travel (each has its own icon).
// img / photo.src: paths inside /public. text: the short line on the cards.
// seoTitle and seoDescription: what Google shows (about 60 and 155 characters).
// In intro, p, list and faqs you can add a link like this: [the words](/page).
// Changing a title changes the page's address, so avoid renaming a post once it is live.
export const posts = [
  {
    title: 'An evening on the balcony',
    tag: 'Views',
    img: '/images/about-secondary.jpg',
    alt: 'Balcony table at The Uttrayan looking out over the Chakrata valley',
    text: 'Watch the ridges turn blue as the light fades, and find out which rooms have the best seat for it.',
    seoTitle: 'Mountain View Balcony Stay in Chakrata: An Evening Guide',
    seoDescription: 'How to spend a slow evening at a mountain view hotel in Chakrata: which rooms have balconies, the best time for sunset, what to wear and where to go after dark.',
    intro: [
      'There is an hour in Chakrata when the hills stop looking green. The far ridges go first, turning a soft grey-blue, then the nearer ones follow, until the whole valley is a set of layers with a line of light along the top. You do not need to walk anywhere to see it. You need a chair, something hot to drink and a balcony that faces the right way.',
      'This is our guide to spending that hour well at The Uttrayan: which rooms to ask for, when to be outside in each season, and what to do once the light has gone.',
    ],
    sections: [
      {
        h: 'Why evenings in Chakrata feel different',
        p: [
          'Chakrata is a small hill town in the Dehradun district of Uttarakhand, at roughly 7,000 feet. It is quieter than the better-known hill stations nearby. There is no long mall road and very little evening traffic, so when the day winds down, it really does wind down.',
          'The height helps the view too. From up here you look across the ridges and not up at them, which is why you see so many layers of hills at once. On a clear evening the sky holds its colour well after the sun has dropped, and as the towns below are far away, the stars come out strongly afterwards.',
        ],
      },
      {
        h: 'Which rooms have a balcony or a hill view',
        p: ['Not every room looks out the same way, so it is worth choosing with the view in mind. These are the ones to look at first:'],
        list: [
          '[Premium Room](/rooms/premium-room): a king-size bed and a private mountain-view balcony, looking out to the valley and forest. The simplest choice for couples.',
          '[Royal Villa](/rooms/royal-villa): three levels with a sitting area and a balcony with Himalayan views, for families and groups of up to six.',
          '[Queen Villa](/rooms/queen-villa): a two-level villa with mountain views and a king-size bed on each floor.',
          '[Deluxe Room](/rooms/deluxe-room): mountain views and a king-size bed for two, at our lowest starting rate.',
        ],
        after: ['If the balcony is the reason you are coming, tell us when you book. We cannot promise a particular room every time, but we can only try if we know. You can compare all of them on the [rooms page](/rooms).'],
      },
      {
        h: 'The best time to be outside',
        p: [
          'Be in your chair about 45 minutes before sunset. The light is warmest before the sun goes down, and the blue layers appear in the half hour after it, so leaving as soon as the sun drops means missing the better half.',
          'In May and June the sun sets a little after 7 PM and the evenings are comfortable. From November to January it can be gone by about 5:30 PM, so plan your day trip around being back in time. Winter air is often the clearest, which makes for sharp, long views. During the monsoon, from July to mid-September, clouds may hide the hills completely and then open for ten minutes. Those ten minutes can be the best of the whole trip.',
        ],
      },
      {
        h: 'What to bring out with you',
        p: ['The temperature falls quickly once the sun is behind the ridge, even in summer. A few small things make the difference between ten minutes outside and an unhurried hour:'],
        list: [
          'A warm layer, and a shawl or light blanket from October to March.',
          'Socks. Balcony floors get cold before the air does.',
          'Something hot to drink. Coffees and teas are made to order.',
          'Your phone on night mode, resting on the railing or table for a steady photo.',
          'A book you do not mind ignoring.',
        ],
      },
      {
        h: 'Taking a good photo of the hills',
        p: [
          'Hills look flat in the middle of the day and full of depth in the evening, because low light and haze separate one ridge from the next. Zoom in slightly instead of using the widest setting, so the layers fill the frame. Tap on the sky to set the brightness and let the hills go dark.',
          'Put something close in the picture as well: the railing, a cup, the edge of a chair. It gives the view a sense of scale and it will remind you of where you were sitting. There are more views from around the property in our [photo gallery](/gallery).',
        ],
      },
      {
        h: 'When the light has gone',
        p: [
          'You have a few good options within a short walk of your room. The [open-air terrace](/facilities#open-air-terrace) has tables set out in front of the ridgelines, and on cold evenings there is a bonfire. The [Paakuyi Bar](/bar) is the warm corner of the hotel, with timber, soft light and velvet seating. If you are travelling with children or friends, the [games lounge](/facilities#games-lounge) has a pool table.',
          'For dinner, [Paakuyi Dining](/restaurant) serves North Indian curries, breads and tandoor dishes under a timber ceiling. Then, before bed, go back out to the balcony for one more minute. The valley will be dark and very quiet, and that is worth seeing too.',
        ],
      },
    ],
    photo: { src: '/gallery/9.webp', alt: 'Sunset over the Himalayan ridges seen from The Uttrayan, Chakrata', caption: 'The ridges at sunset.' },
    faqs: [
      { q: 'Which room at The Uttrayan has a private balcony?', a: 'The [Premium Room](/rooms/premium-room) has a private mountain-view balcony, and the [Royal Villa](/rooms/royal-villa) has a balcony with Himalayan views.' },
      { q: 'What is the best month for clear mountain views in Chakrata?', a: 'October and November are usually the clearest months, after the monsoon has washed the air. Winter days are often clear as well, but much colder.' },
      { q: 'Is it cold in Chakrata in the evening?', a: 'Yes, for most of the year. Even in May and June you will want a light jacket after sunset, and in winter you will need proper warm clothes.' },
    ],
  },
  {
    title: 'A slow mountain breakfast',
    tag: 'Dining',
    img: '/images/restaurant.jpg',
    alt: 'Paakuyi Dining restaurant at The Uttrayan with a timber ceiling and pendant lamps',
    text: 'Stuffed parathas, hot idlis and a second cup of tea: how to start a day in the hills without rushing it.',
    seoTitle: 'Breakfast in Chakrata: A Slow Morning at Paakuyi Dining',
    seoDescription: 'What to eat for breakfast in Chakrata: stuffed parathas, poori bhaji, idli sambar and omelettes at Paakuyi Dining, with timings and tips for day trips.',
    intro: [
      'Most holiday mornings go wrong in the same way. Someone sets an alarm, someone else cannot find a shoe, and breakfast becomes a slice of toast eaten standing up. The hills are a good place to stop doing that.',
      'At Paakuyi Dining, our restaurant at The Uttrayan, breakfast is served from 8 AM to 10:30 AM. That is long enough to wake without an alarm, take a walk first or stay for a second cup. Here is what to order, when to come down and how to plan the rest of the day around it.',
    ],
    sections: [
      {
        h: 'Why breakfast matters more up here',
        p: [
          'Mornings in Chakrata are cold for much of the year, and most of the things worth doing involve some walking. A proper hot meal keeps you warm and going for hours, and that matters because cafes and shops are few and far apart once you leave the town.',
          'There is also the simple pleasure of it. The dining room has a timber ceiling, pendant lamps and a stone feature wall with hanging greenery. It is a comfortable place to sit while the day outside warms up.',
        ],
      },
      {
        h: 'What to order: North Indian favourites',
        p: ['If you want one dish that suits the weather, make it a stuffed paratha with curd. It comes with aloo, gobhi or a mix of both, and it is what we would choose before a long walk. The other hot plates are just as filling:'],
        list: [
          'Stuffed paratha with aloo, gobhi or mixed filling.',
          'Poori with bhaji, best shared if you plan to move afterwards.',
          'Chole bhature, for a late breakfast that will also be your lunch.',
          'Veg poha, for something lighter that is still warm.',
        ],
      },
      {
        h: 'Idli and vada, only in the morning',
        p: [
          'Our South Indian dishes are made in the morning only, so breakfast is your chance to try them. Idli sambar is the gentle option: soft, steamed and easy on the stomach after a day on winding hill roads. Vada sambar is the crisp one. Besan ka chilla, a savoury gram-flour pancake, is on the same page of the menu.',
        ],
      },
      {
        h: 'Eggs, toast and lighter plates',
        p: [
          'For eggs there is a full page to pick from, including masala, cheese, mushroom and chicken omelettes, sunny side up and poached. The spinach omelette is marked as the chef’s special. If you would like to keep it simple, there is butter toast, grilled sandwiches, porridge, cornflakes with milk and fresh fruit, which also tend to suit younger children.',
          'You can look through every dish and its price in the [Paakuyi Dining menu](/restaurant#menu) before you come down.',
        ],
      },
      {
        h: 'Where to sit',
        p: [
          'On cold or cloudy days, choose a table inside by the tall windows. When the sun is out, ask about breakfast on the [open-air terrace](/facilities#open-air-terrace), where the tables are set in front of the ridgelines. Bring a jacket at first. You will probably take it off by the second cup of tea.',
        ],
      },
      {
        h: 'Planning the day over a second cup',
        p: ['Breakfast is the best time to decide what comes next, as you can see the weather for yourself. Three easy plans, depending on how you feel:'],
        list: [
          'An early start: come down at 8 AM and set off for Tiger Falls, one of the best-known waterfalls near Chakrata. The path down is steep in places, so wear shoes with grip.',
          'A half day: eat at 9 AM, then walk among the deodar trees. Deoban, a forested ridge above Chakrata, is known for its long views of the Himalaya on clear mornings.',
          'No plan at all: come down at 10 AM, take a book to the terrace and see what happens.',
        ],
        after: ['Our front desk can tell you about road conditions and timings before you leave. Hill roads change with the weather, so it is always worth asking.'],
      },
      {
        h: 'Small tips for a better morning',
        list: [
          'Tell the team about any allergies or food preferences when you order, or the evening before.',
          'Leaving before 8 AM? Speak to the front desk the night before to see what can be arranged.',
          'On your last day, remember that check-out is by 11 AM. Pack first and you can enjoy breakfast without watching the clock.',
          'Drink more water than usual. It is easy to forget at this height, especially when it is cold.',
        ],
      },
    ],
    photo: { src: '/gallery/7.webp', alt: 'Breakfast tables by the windows at Paakuyi Dining, Chakrata', caption: 'Tables by the windows at Paakuyi Dining.' },
    faqs: [
      { q: 'What time is breakfast served at The Uttrayan?', a: 'Breakfast is served from 8 AM to 10:30 AM at Paakuyi Dining.' },
      { q: 'Are there vegetarian breakfast options?', a: 'Yes, plenty. Stuffed parathas, poori bhaji, chole bhature, poha, idli sambar, vada sambar, sandwiches, porridge and fruit are all vegetarian.' },
      { q: 'Is breakfast included in the room rate?', a: 'This can depend on your booking, so please check when you reserve. [Send us your dates](/contact#book) and we will confirm what is included.' },
    ],
  },
  {
    title: 'Packing for the hills',
    tag: 'Travel',
    img: '/images/terrace.jpg',
    alt: 'Open-air terrace at The Uttrayan facing the mountain ridges near Chakrata',
    text: 'What to pack for Chakrata in every season, from summer layers to winter boots, with a checklist to copy.',
    seoTitle: 'What to Pack for Chakrata: A Season-by-Season Checklist',
    seoDescription: 'A practical Chakrata packing list for summer, monsoon and winter: clothes, shoes, medicines, documents and road-trip essentials for a trip to the hills.',
    intro: [
      'Packing for the hills is mostly about one fact: the weather at lunch and the weather at dinner are two different things. A sunny Chakrata afternoon can feel like spring, and three hours later you will want a jacket, a hot drink and a place by the fire.',
      'You do not need special gear or a huge suitcase. You need the right few things for the season you are travelling in. This list covers what we would pack ourselves, and what you can happily leave at home.',
    ],
    sections: [
      {
        h: 'Start with layers, whatever the month',
        p: ['Three thin layers are more useful than one thick one, because you can add and remove them as the day changes. The basic set works all year:'],
        list: [
          'A breathable T-shirt or thermal next to your skin.',
          'A fleece, sweater or light down jacket for warmth.',
          'A wind- and rain-proof jacket on top.',
        ],
        after: ['Wear or carry the warm layer in the car. You climb a long way from the plains, and it can be noticeably colder when you step out than when you got in.'],
      },
      {
        h: 'Summer: March to June',
        p: ['This is the most popular time to visit, when the plains are hot and Chakrata is pleasant. Days are mild and evenings are cool. Pack:'],
        list: [
          'Cotton T-shirts, light trousers and one full-sleeved shirt for the sun.',
          'A light jacket or sweater for every evening.',
          'Sunglasses, a cap and sunscreen. The sun is stronger at this height than it feels.',
          'Comfortable walking shoes, already worn in.',
        ],
      },
      {
        h: 'Monsoon: July to mid-September',
        p: ['The hills are at their greenest and the clouds come right up to the windows. It is a lovely time for a quiet stay, but rain can cause landslides and road closures, so check conditions before you travel and keep your plans flexible. Pack:'],
        list: [
          'A proper rain jacket, which is easier than an umbrella in the wind.',
          'Quick-drying clothes and more socks than you think you need.',
          'Shoes with good grip, plus a dry pair for indoors.',
          'Insect repellent, and zip bags to keep phones and papers dry.',
        ],
      },
      {
        h: 'Autumn and winter: late September to February',
        p: ['October and November bring clear skies and crisp mornings. From December to February it is properly cold, nights can drop to around freezing, and snow is possible. Pack:'],
        list: [
          'Thermals, a heavy jacket, and a woollen cap, gloves and scarf.',
          'Warm socks and waterproof shoes or boots with a good tread.',
          'Moisturiser and lip balm, because the air is dry.',
          'A little extra time in your plans, in case snow slows the roads.',
        ],
      },
      {
        h: 'Shoes: the one thing not to get wrong',
        p: [
          'If you only plan one item carefully, make it your shoes. The path to Tiger Falls is steep in places, and forest trails around Deoban can be loose or slippery with pine needles. You do not need heavy trekking boots for a normal trip. Sports shoes with a good grip are enough, as long as they are not brand new. Bring slippers or sandals for the room.',
        ],
      },
      {
        h: 'Documents, medicines and money',
        list: [
          'A valid government photo ID for every adult. We need it at check-in.',
          'Your regular medicines, with a few days to spare. Pharmacies are limited in small hill towns.',
          'Motion-sickness tablets if winding roads trouble you.',
          'A small first-aid kit with plasters, pain relief and antiseptic.',
          'Some cash, as small shops and roadside stalls may not take cards and mobile signal can be patchy.',
        ],
        after: ['Chakrata is a cantonment town and entry rules can differ for foreign nationals. If you hold a non-Indian passport, please check the current permit rules before you book.'],
      },
      {
        h: 'For the drive up',
        p: [
          'Chakrata is about 90 km from Dehradun, and the drive usually takes three to four hours. Fill the tank before the climb, download an offline map and start early so you arrive in daylight. Keep water, a few snacks, a phone charger and a warm layer within reach, not at the bottom of the boot.',
          'Check-in at The Uttrayan is from 12 noon, so a morning start from Dehradun works well. The address and a map link are on our [contact page](/contact).',
        ],
      },
      {
        h: 'What you can leave at home',
        p: [
          'Skip the formal shoes, the hairdresser’s worth of styling tools and the third pair of jeans. You will not need much entertainment either. There is a pool table in the [games lounge](/facilities#games-lounge), a smart TV in many of our [rooms](/rooms), and on cold evenings a bonfire on the terrace. If you are joining us for a [wedding](/weddings) or a celebration, do bring something warm that goes with your outfit. Outdoor evenings are beautiful, and cold.',
        ],
      },
    ],
    photo: { src: '/images/hero-banner.jpg', alt: 'The Uttrayan hotel building and entrance in Chakrata, Uttarakhand', caption: 'Arriving at The Uttrayan.' },
    faqs: [
      { q: 'Do I need warm clothes in Chakrata in summer?', a: 'Yes, a light jacket or sweater. Days in May and June are mild, but evenings are cool at around 7,000 feet.' },
      { q: 'Does it snow in Chakrata?', a: 'Snow is possible in winter, most often between late December and February. It varies from year to year, so ask us about conditions before you travel.' },
      { q: 'How far is Chakrata from Dehradun?', a: 'About 90 km by road, which usually takes three to four hours depending on traffic and weather.' },
    ],
  },
];

// Each post's page address: "Packing for the hills" -> /blog/packing-for-the-hills.
export const postSlug = (post) => slugify(post.title);
export const postHref = (post) => `/blog/${postSlug(post)}`;

// Minutes to read a post, at about 200 words a minute.
export const readingTime = (post) => {
  const text = [
    ...post.intro,
    ...post.sections.flatMap((s) => [s.h, ...(s.p ?? []), ...(s.list ?? []), ...(s.after ?? [])]),
    ...post.faqs.flatMap((f) => [f.q, f.a]),
  ].join(' ');
  return Math.max(1, Math.round(text.split(/\s+/).length / 200));
};
