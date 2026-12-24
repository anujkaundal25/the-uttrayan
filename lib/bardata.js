// EDIT THIS FILE: the Paakuyi Bar menu shown in the menu book on the Bar page (/bar).
//
// The menu is split into chapters (the ribbons on the book), each with categories of items.
// Category fields:
//   title   - the heading on the page
//   tagline - the line under each item's name, when the item has no desc of its own
//   kind    - the drawing used for its items: coffee, tea, iced, mocktail, shake, cocktail, shot,
//             whisky, bottle, wine, beer or can (see app/bar/DrinkArt.js)
// Item fields:
//   name    - the item's name
//   price   - one price in rupees
//   shot    - price for 30 ml, and bottle - price for the bottle (spirits and wine)
//   desc    - optional: a short description, shown instead of the category tagline
//   kind    - optional: a different drawing for this item
//   image   - optional: a photo in /public to show instead of the drawing (e.g. '/images/old-fashioned.webp')

export const barMenu = {
  name: 'Paakuyi Bar',
  tagline: 'Crafted in Culture, Served with Soul',
  hours: 'Open 11 AM till 11 PM',
  note: 'Closed on dry days',
  cover: { title: 'Paakuyi', subtitle: 'Bar' }, // the two lines of the book's title
  welcome: 'Pull up a seat, take your time, and let the mountains pour you something good.', // inside the cover
  // The back cover: a title and a few words about the menu
  backCover: {
    title: 'About This Menu',
    text: 'Every drink in this book is poured at Paakuyi Bar, the warm corner of The Uttrayan. Coffees, teas and shakes are made to order, cocktails are mixed by hand, from the classics to our own signatures, and the shelf of whiskies, spirits, wines and beers is chosen for long mountain evenings.',
  },
  farewell: { word: 'Cheers!', text: 'Thank you for raising a glass with us at Paakuyi Bar.', sign: 'Please drink responsibly.' }, // last page

  chapters: [
    {
      title: 'Coffee & Tea',
      categories: [
        {
          title: 'Freshly Brewed Coffee', tagline: 'Freshly brewed coffee', kind: 'coffee', image: '/bar-menu-images/coffee.webp',
          items: [
            { name: 'Espresso', price: 175 },
            { name: 'Americano', price: 195 },
            { name: 'Cortado', price: 245 },
            { name: 'Macchiato', price: 245 },
            { name: 'Cappuccino', price: 245 },
            { name: 'Cafe Latte', price: 245 },
            { name: 'Flat White', price: 245 },
            { name: 'Cafe Mocha', price: 295 },
            { name: 'Affogato', price: 295 },
            { name: 'Spanish Latte', price: 295 },
            { name: 'Coconut Latte', price: 295 },
          ],
        },
        {
          title: 'Cold Brews & Iced Coffee', tagline: 'Chilled coffee over ice', kind: 'iced', image: '/bar-menu-images/coffee.webp',
          items: [
            { name: 'Iced Americano', price: 195 },
            { name: 'Iced Latte', price: 245 },
            { name: 'Iced Mocha', price: 245 },
            { name: 'Iced Cappuccino', price: 245 },
            { name: 'Orange Americano', price: 245 },
          ],
        },
        {
          title: 'Coffee Frappes', tagline: 'Blended cold coffee', kind: 'iced', image: '/bar-menu-images/coffee.webp',
          items: [
            { name: 'Classic Cold Coffee', price: 149 },
            { name: 'Vanilla Frappe', price: 149 },
            { name: 'Hazelnut Frappe', price: 149 },
            { name: 'Caramel Frappe', price: 149 },
            { name: 'Java Chip Frappe', price: 169 },
          ],
        },
        {
          title: 'Teas & Infusions', tagline: 'Hot tea, brewed to order', kind: 'tea', image: '/bar-menu-images/tea.webp',
          items: [
            { name: 'Masala Tea', price: 129 },
            { name: 'Organic Green Tea', price: 129 },
            { name: 'Ginger Lemon Honey Tea', price: 145 },
            { name: 'Kashmiri Kahwa', price: 165, desc: 'Green tea leaves, saffron, cinnamon, cardamom and homemade spices' },
            { name: 'Black Tea', price: 129 },
            { name: 'Lemon Tea', price: 129 },
          ],
        },
      ],
    },

    {
      title: 'Mocktails & Shakes',
      categories: [
        {
          title: 'Make It Virgin', tagline: 'Alcohol-free mocktail', kind: 'mocktail', image: '/bar-menu-images/mocktail.webp',
          items: [
            { name: 'Virgin Mojito', price: 275 },
            { name: 'Classic Lemonade', price: 245 },
            { name: 'Peach Mojito', price: 275 },
            { name: 'Litchi Mojito', price: 275 },
            { name: 'Kiwi Splash', price: 275 },
            { name: 'Blue Lagoon', price: 275 },
            { name: 'Watermelon Mist', price: 275 },
            { name: 'Strawberry Blush', price: 275 },
            { name: 'Mango Breeze', price: 275 },
            { name: 'Red Bull Mojito', price: 325 },
            { name: 'Apple Bull', price: 325 },
          ],
        },
        {
          title: 'Ice Tea', tagline: 'Iced tea with fruit', kind: 'iced', image: '/bar-menu-images/mocktail.webp',
          items: [
            { name: 'Peach Ice Tea', price: 245 },
            { name: 'Lemon Ice Tea', price: 245 },
            { name: 'Watermelon Ice Tea', price: 245 },
            { name: 'Litchi Ice Tea', price: 245 },
            { name: 'Red Bull Ice Tea', price: 345 },
          ],
        },
        {
          title: 'Shakes', tagline: 'Thick, creamy milkshake', kind: 'shake', image: '/bar-menu-images/shake.webp',
          items: [
            { name: 'Chocolate Thick Shake', price: 325 },
            { name: 'Choco Banana', price: 325 },
            { name: 'Oreo Shake', price: 325 },
            { name: 'Choco Nutella', price: 325 },
            { name: 'Banana Caramel', price: 325 },
            { name: 'Strawberry Shake', price: 325 },
            { name: 'Butterscotch Shake', price: 325 },
            { name: 'Choco Hazelnut', price: 325 },
            { name: 'Choco Caramel Shake', price: 325 },
            { name: 'Brownie Shake', price: 325 },
          ],
        },
      ],
    },

    {
      title: 'Cocktails',
      categories: [
        {
          title: 'Midnight Paakuyi', tagline: 'House signature cocktail', kind: 'cocktail', image: '/bar-menu-images/mocktail.webp',
          items: [
            { name: 'Saven Youth', price: 849, desc: 'Orange marmalade, lime and elderflower, fizzed up with tonic and gin. Pure glow.' },
            { name: 'Blood Line Bianco', price: 849, desc: 'Blood orange and cranberry collide with citrus-infused tequila. Bold and tangy.' },
            { name: 'Lush and Love Finely', price: 849, desc: 'Vodka, passion fruit, zesty lime and a splash of cranberry. Bright and balanced.' },
            { name: 'Leaf & London', price: 849, desc: 'Gin, kaffir lime and elderflower: 19th-century botanicals with a modern floral twist.' },
            { name: 'Paakuyi Elixir', price: 999, desc: 'Infused gin, green chilli, kaffir lime or lemongrass, passion fruit and orange, lifted with tonic.' },
          ],
        },
        {
          title: "Cocktail O'Clock", tagline: 'Bar classic', kind: 'cocktail', image: '/bar-menu-images/mocktail.webp',
          items: [
            { name: 'L.I.I.T', price: 795, desc: 'All fine spirits mixed with lime juice and a splash of cola' },
            { name: 'Sun Burned Spirit', price: 895, desc: 'All fine spirits mixed with lime juice and a splash of orange juice' },
            { name: 'Hot Lady', price: 895, desc: 'All fine spirits mixed with lime juice and a splash of cranberry juice' },
            { name: 'Angry Bull', price: 895, desc: 'All fine spirits mixed with lime juice and Red Bull' },
            { name: 'Whiskey Sour', price: 649, kind: 'whisky', desc: 'Whiskey shakes hands with lemon and leaves a lasting impression' },
            { name: 'Hazelnut Whiskey Sour', price: 749, kind: 'whisky', desc: 'Tangy citrus meets toasted hazelnut in a smooth sipper' },
          ],
        },
        {
          title: 'Shots & Shooters', tagline: 'Shots and classic cocktails', kind: 'cocktail', image: '/bar-menu-images/mocktail.webp',
          items: [
            { name: 'Jager Bomb', price: 599, kind: 'shot', desc: 'Jägermeister dropped into an energy drink for a bold, invigorating kick' },
            { name: 'Kamikaze', price: 599, kind: 'shot', desc: 'Vodka, triple sec and fresh lime juice: a crisp citrus punch' },
            { name: 'Old Fashioned', price: 649, kind: 'whisky', image: '/images/bar-hero-cut.webp', desc: 'Where whisky tells its story. Simple, strong, unforgettable.' },
            { name: 'Cosmopolitan', price: 649, desc: 'Tart, flirty and fabulously pink' },
            { name: 'Sex on the Beach', price: 649, kind: 'mocktail', desc: 'Where fruity fun meets vodka vibes' },
            { name: 'Singapore Sling', price: 649, kind: 'mocktail', desc: 'Exotic gin cocktail with cherry, citrus and a hint of spice' },
            { name: 'Tom Collins', price: 649, kind: 'mocktail', desc: 'A sparkling citrus highball with gin' },
            { name: 'Mojito', price: 649, kind: 'mocktail', desc: 'Born in Havana: rum, lime, mint and soda' },
            { name: 'Pina Colada', price: 649, kind: 'shake', desc: 'A tropical blend of rum, coconut and pineapple' },
            { name: 'Daiquiri', price: 649, desc: 'The purest form of rum, lime and sugar. Timeless and refined.' },
            { name: 'Strawberry Daiquiri', price: 749, desc: 'Summer in a glass: sweet, tart and ice cold' },
            { name: 'Tequila Sunrise', price: 649, kind: 'mocktail', desc: 'Tequila, orange and a glow of grenadine' },
            { name: 'Margarita', price: 649, desc: "Mexico's most famous mix: citrus with a tequila kick" },
            { name: 'Watermelon Margarita', price: 749, desc: 'Light, juicy and dangerously smooth' },
            { name: 'Red Wine Sangria', price: 649, kind: 'wine' },
            { name: 'White Wine Sangria', price: 649, kind: 'wine' },
          ],
        },
      ],
    },

    {
      title: 'Whiskey',
      categories: [
        {
          title: 'Imported Single Malt', tagline: 'Imported single malt', kind: 'whisky', image: '/bar-menu-images/whiskey.webp',
          items: [
            { name: 'The Glenlivet 15', shot: 625, bottle: 13245 },
            { name: 'The Glenlivet 12', shot: 525, bottle: 11545 },
            { name: 'Indri', shot: 475, bottle: 8899 },
            { name: 'Glenfiddich 12', shot: 525, bottle: 11545 },
          ],
        },
        {
          title: 'Blended Scotch', tagline: 'Blended Scotch whisky', kind: 'whisky', image: '/bar-menu-images/whiskey.webp',
          items: [
            { name: 'Chivas Regal 12 Yrs', shot: 445, bottle: 9455 },
            { name: 'Monkey Shoulder', shot: 525, bottle: 11155 },
            { name: 'JW Black Label', shot: 445, bottle: 8799 },
            { name: 'JW Red Label', shot: 345, bottle: 6745 },
            { name: "Ballantine's", shot: 345, bottle: 6745 },
          ],
        },
        {
          title: 'Japanese', tagline: 'Japanese whisky', kind: 'whisky', image: '/bar-menu-images/whiskey.webp',
          items: [{ name: 'Suntory Toki', shot: 575, bottle: 11995 }],
        },
        {
          title: 'Irish, Bourbon & Tennessee', tagline: 'Irish and American whiskey', kind: 'whisky', image: '/bar-menu-images/whiskey.webp',
          items: [
            { name: 'JD Old No. 7', shot: 470, bottle: 8845 },
            { name: 'Jameson', shot: 395, bottle: 8345 },
            { name: 'Jim Beam', shot: 345, bottle: 6345 },
          ],
        },
        {
          title: 'Whiskey', tagline: 'Whisky', kind: 'whisky', image: '/bar-menu-images/whiskey.webp',
          items: [
            { name: '100 Pipers', shot: 375, bottle: 6495 },
            { name: 'Black Dog Gold Reserve', shot: 375, bottle: 6495 },
            { name: "Teacher's 50", shot: 375, bottle: 6495 },
            { name: "Teacher's Highland Cream", shot: 349, bottle: 5495 },
            { name: 'VAT 69', shot: 249, bottle: 4495 },
            { name: "Blenders Pride", shot: 249, bottle: 4495 },
          ],
        },
      ],
    },

    {
      title: 'Spirits',
      categories: [
        {
          title: 'Vodka', tagline: 'Vodka', kind: 'bottle', image: '/bar-menu-images/spirits.webp',
          items: [
            { name: 'Absolut', shot: 345, bottle: 6345 },
            { name: 'Smirnoff', shot: 345, bottle: 8545 },
            { name: 'Grey Goose', shot: 495, bottle: 10545 },
          ],
        },
        {
          title: 'Gin', tagline: 'Gin', kind: 'bottle', image: '/bar-menu-images/spirits.webp',
          items: [
            { name: 'Jaisalmer', shot: 495, bottle: 10545 },
            { name: 'Bombay Sapphire', shot: 395, bottle: 8345 },
            { name: 'Beefeater', shot: 345, bottle: 8345 },
          ],
        },
        {
          title: 'Rum', tagline: 'Rum', kind: 'bottle', image: '/bar-menu-images/spirits.webp',
          items: [
            { name: 'Bacardi White', shot: 325, bottle: 3645 },
            { name: 'Bacardi Black', shot: 255, bottle: 2645 },
            { name: 'Old Monk', shot: 255, bottle: 2645 },
          ],
        },
        {
          title: 'Tequila', tagline: 'Tequila', kind: 'bottle', image: '/bar-menu-images/spirits.webp',
          items: [{ name: 'Orendain', shot: 375, bottle: 7945 }],
        },
        {
          title: 'Liqueurs', tagline: 'Liqueur', kind: 'bottle', image: '/bar-menu-images/spirits.webp',
          items: [
            { name: 'Jägermeister', shot: 445, bottle: 10495 },
            { name: 'Triple Sec', shot: 345 },
          ],
        },
        {
          title: 'Rum Flavours', tagline: 'Ready-to-drink rum mix', kind: 'can', image: '/bar-menu-images/spirits.webp',
          items: [
            { name: 'Bacardi Orange', price: 225 },
            { name: 'Bacardi Lemonade', price: 225 },
            { name: 'Bacardi Cola', price: 299 },
            { name: 'Breezers', price: 225 },
          ],
        },
      ],
    },

    {
      title: 'Wine & Beer',
      categories: [
        {
          title: 'Red Wines', tagline: 'Red wine', kind: 'wine', image: '/bar-menu-images/wine.webp',
          items: [
            { name: 'Sula Dindori', bottle: 2995 },
            { name: 'Fratelli Classic Merlot', bottle: 2085 },
            { name: 'Fratelli Classic Shiraz', bottle: 2083 },
          ],
        },
        {
          title: 'White Wine', tagline: 'White wine', kind: 'wine', samePage: true, image: '/bar-menu-images/wine.webp',
          items: [{ name: 'Fratelli Chardonnay', bottle: 2765 }],
        },
        {
          title: 'Beers', tagline: 'Chilled beer', kind: 'beer', image: '/bar-menu-images/beer.webp',
          items: [
            { name: 'Kingfisher Ultra Max', price: 375 },
            { name: 'Carlsberg Elephant', price: 375 },
            { name: 'Corona', price: 345 },
            { name: 'Bee Young', price: 375 },
            { name: 'Any Other Beer', price: 375 },
          ],
        },
      ],
    },

    {
      title: 'Quenchers',
      categories: [
        {
          title: 'Quenchers', tagline: 'Soft drinks and mixers', kind: 'can', image: '/bar-menu-images/quenchers.webp',
          items: [
            { name: 'Red Bull', price: 225 },
            { name: 'Ginger Ale', price: 149 },
            { name: 'Tonic Water', price: 149 },
            { name: 'Aerated Drinks', price: 149 },
            { name: 'Canned Juice', price: 145 },
            { name: 'Mineral Water (Vedica)', price: 99, kind: 'bottle' },
            { name: 'Cold Drink Can (Any)', price: 149 },
            { name: 'Soda', price: 70 },
            { name: 'Lassi (Sweet or Salted)', price: 199, kind: 'shake' },
            { name: 'Hot Plain Milk', price: 129, kind: 'tea' },
            { name: 'Mineral Water (Kinley)', price: 70, kind: 'bottle' },
          ],
        },
      ],
    },
  ],
};

// Rupee price as shown on the menu: 13245 -> "₹13,245".
export const rupees = (n) => `₹${n.toLocaleString('en-IN')}`;
