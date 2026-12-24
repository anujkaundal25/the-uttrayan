// EDIT THIS FILE: the Paakuyi Dining menu shown in the menu book on the Restaurant page (/restaurant).
// It uses the same fields as the bar menu (see lib/bardata.js), plus:
//   coverImage - a picture used as the whole front cover of the book
//   icon       - the line drawing on the title page: 'utensils', 'chef' or 'soup'
//   photo      - true on a category whose image is a photo (it fills the left page) rather than a cut-out
//   veg        - true: a green veg mark beside the heading; false: a red non-veg mark
//   group      - the name on the picture page when two categories share a page (e.g. Veg and Non-Veg Appetizers)
//   prices     - several prices for one dish, e.g. Half/Full: prices: [499, 999]
// Food photos in /public/restaurant-menu are free stock photos from Pexels.

const img = (name) => `/restaurant-menu/${name}.webp`;

export const restaurantMenu = {
  name: 'Paakuyi Dining',
  tagline: 'Cooked the Way the Hills Eat',
  hours: 'Open 8:00 AM to 10:00 PM',
  note: 'Prices in INR · GST extra · 7% in-room dining charge',
  icon: 'utensils',
  coverImage: '/restaurant-menu/cover.webp',
  cover: { title: 'Paakuyi', subtitle: 'Dining' },
  welcome: 'Pull up a chair, take your time, and let the hills feed you well.',
  // The back cover: a title and a few words about the menu
  backCover: {
    title: 'About This Menu',
    text: 'This book brings together the kitchens of The Uttrayan: a hearty breakfast from 8 AM, tikkas and kababs from the tandoor, North Indian curries and breads, Indo-Chinese from the wok, and comfort plates from pizza to Maggi, with something sweet to finish. Please tell us about any allergies or dietary needs.',
  },
  farewell: { word: 'Thank you!', text: 'We hope you enjoyed your meal at The Uttrayan. Come back hungry.', sign: 'Prices in INR · GST extra · 7% in-room dining charge applicable' },

  chapters: [
    {
      title: 'Breakfast',
      categories: [
        {
          title: 'Breakfast Menu', tagline: 'Served 8 AM to 10.30 AM', image: img('breakfast'), photo: true,
          items: [
            { name: 'Butter Toast (4 Slice)', price: 149 },
            { name: 'Boiled Egg (2 Pcs)', price: 129 },
            { name: 'Masala Omelette', price: 229 },
            { name: 'Stuffed Paratha (Aloo / Gobhi / Mix)', price: 320 },
            { name: 'Curd', price: 199 },
            { name: 'Plain Toast', price: 99 },
            { name: 'Grilled Sandwich', price: 299 },
            { name: 'Veg Sandwich', price: 229 },
            { name: 'Poori with Bhaji', price: 399 },
            { name: 'Chole Bhature', price: 399 },
            { name: 'Veg Poha', price: 299 },
            { name: 'Milk with Cornflakes', price: 199 },
            { name: 'Fresh Fruits', price: 299 },
            { name: 'Porridge', price: 199 },
            { name: 'Boiled Vegetables', price: 299 },
          ],
        },
        {
          title: 'South Indian', tagline: 'Only available in the morning', image: img('south-indian'), photo: true,
          items: [
            { name: 'Idli Sambar', price: 299 },
            { name: 'Vada Sambar', price: 299 },
            { name: 'Besan ka Chilla', price: 329 },
          ],
        },
        {
          title: 'Omelette', tagline: 'Eggs, your way', image: img('omelette'), photo: true,
          items: [
            { name: 'Mushroom Omelette', price: 229 },
            { name: 'Cheese Omelette', price: 249 },
            { name: 'Mix Omelette', price: 229 },
            { name: 'Sunny Side Up', price: 199 },
            { name: 'Bread Omelette', price: 259 },
            { name: 'Chicken Omelette', price: 279 },
            { name: 'Spinach Omelette (Chef Special)', price: 249 },
            { name: 'Poached Egg', price: 219 },
            { name: 'Boiled Egg (2 Pcs)', price: 129 },
            { name: 'Cheese Corn Omelette', price: 259 },
          ],
        },
      ],
    },
    {
      title: 'Starters',
      categories: [
        {
          title: 'Veg Appetizers', group: 'Appetizers', veg: true, image: img('appetizers'), photo: true,
          items: [
            { name: 'Paneer Tikka', price: 499 },
            { name: 'Paneer Achari Tikka', price: 499 },
            { name: 'Paneer Hariyali Tikka', price: 499 },
            { name: 'Paneer Malai Tikka', price: 549 },
            { name: 'Mushroom Tikka', price: 399 },
            { name: 'Tandoori Aloo', price: 399 },
            { name: 'Hariyali Chaap', price: 399 },
            { name: 'Achari Chaap', price: 449 },
            { name: 'Malai Chaap', price: 499 },
            { name: 'Veg Platter', price: 799 },
            { name: 'Pineapple Tikka', price: 399 },
          ],
        },
        {
          title: 'Non-Veg Appetizers', group: 'Appetizers', veg: false, image: img('appetizers'), photo: true,
          items: [
            { name: 'Tandoori Chicken (Half / Full)', prices: [499, 999] },
            { name: 'Afghani Chicken (Half / Full)', prices: [549, 1111] },
            { name: 'Murg Kali Mirch', price: 599 },
            { name: 'Chicken Tikka', price: 599 },
            { name: 'Murg Hariyali Tikka', price: 599 },
            { name: 'Lehsuni Murg Tikka', price: 599 },
            { name: 'Murg Seekh Kabab', price: 699 },
            { name: 'Mutton Seekh Kabab', price: 699 },
            { name: 'Non-Veg Platter', price: 1111 },
            { name: 'Chicken Malai Tikka', price: 599 },
          ],
        },
        {
          title: 'Veg Starters', group: 'Starters', veg: true, image: img('starters'), photo: true,
          items: [
            { name: 'Veg Cutlet', price: 349 },
            { name: 'Cheese Cutlet', price: 399 },
            { name: 'French Fries', price: 299 },
            { name: 'Potato Wedges', price: 299 },
            { name: 'Peri Peri Fries', price: 299 },
            { name: 'Crispy Vegetables', price: 499 },
            { name: 'Cheese Chilli', price: 499 },
            { name: 'Crispy Corn', price: 399 },
            { name: 'Mix Veg Salt & Pepper', price: 499 },
            { name: 'Honey Chilli Potato', price: 399 },
            { name: 'Mix Pakora', price: 349 },
          ],
        },
        {
          title: 'Non-Veg Starters', group: 'Starters', veg: false, image: img('starters'), photo: true,
          items: [
            { name: 'Chicken Nuggets (4 Pcs)', price: 399 },
            { name: 'Chicken Cutlet', price: 399 },
            { name: 'Chicken Pakora', price: 499 },
            { name: 'Chicken Salt & Pepper', price: 499 },
            { name: 'Chicken 65', price: 549 },
            { name: 'Murg ke Sholay', price: 549 },
            { name: 'Fish Tikka', price: 799 },
          ],
        },
      ],
    },
    {
      title: 'Soups & Salads',
      categories: [
        {
          title: 'Soups', tagline: 'Hot from the pot', image: img('soups'), photo: true,
          items: [
            { name: 'Cream of Tomato', price: 249 },
            { name: 'Seasonal Hot Vegetable Soup', price: 279 },
            { name: 'Sweet Corn Soup (Veg / Chicken)', prices: [249, 339] },
            { name: 'Hot n Sour Soup', prices: [249, 339] },
            { name: 'Manchow Soup (Veg / Non-Veg)', prices: [249, 339] },
            { name: 'Chicken Soup', price: 339 },
            { name: 'Tomato Coriander Shorba', price: 249 },
            { name: 'Lung Fung Soup (Veg / Chicken)', prices: [249, 339] },
          ],
        },
        {
          title: 'Salad & Raita', tagline: 'Fresh and cool', image: img('salad'), photo: true,
          items: [
            { name: 'Pineapple Tandoori Salad', price: 450 },
            { name: 'Green Salad', price: 299 },
            { name: 'Chana Chaat', price: 299 },
            { name: 'Peanut Chaat', price: 299 },
            { name: 'Chicken Salad', price: 450 },
            { name: 'Mix Veg Raita', price: 299 },
            { name: 'Boondi Raita', price: 299 },
            { name: 'Pineapple Raita', price: 299 },
            { name: 'Masala Papad (2 Piece)', price: 199 },
            { name: 'Fried Papad (2 Piece)', price: 149 },
            { name: 'Roasted Papad (2 Piece)', price: 139 },
          ],
        },
      ],
    },
    {
      title: 'Chinese',
      categories: [
        {
          title: 'Chinese Main Course', tagline: 'Hot from the wok', image: img('noodles'), photo: true,
          items: [
            { name: 'Hakka Noodles (Veg / Egg / Chicken)', prices: [399, 429, 459] },
            { name: 'Rice & Noodles Combo (Veg / Chicken)', prices: [399, 499] },
            { name: 'Chilly Garlic Noodles (Veg / Egg / Non-Veg)', prices: [399, 499] },
            { name: 'Singapore Noodles (Veg / Egg / Non-Veg)', prices: [399, 499] },
            { name: 'Schezwan (Veg / Egg / Non-Veg)', prices: [399, 499] },
            { name: 'Fried Rice (Veg / Egg / Chicken)', prices: [399, 499] },
            { name: 'Schezwan Fried Rice (Veg / Egg / Chicken)', prices: [399, 499] },
          ],
        },
        {
          title: 'Veg Gravy', group: 'Chinese Gravy', veg: true, image: img('chinese-gravy'), photo: true,
          items: [
            { name: 'Chilly Paneer (Gravy / Dry)', prices: [499, 549] },
            { name: 'Mushroom (Gravy / Dry)', prices: [429, 499] },
            { name: 'Manchurian (Gravy / Dry)', prices: [399, 449] },
            { name: 'Crunchy Corn', price: 429 },
            { name: 'Crispy Veg', price: 429 },
            { name: 'Veg Spring Roll', price: 399 },
            { name: 'Chilly Broccoli', price: 499 },
            { name: 'Veg Salt & Pepper', price: 449 },
          ],
        },
        {
          title: 'Non-Veg Gravy', group: 'Chinese Gravy', veg: false, image: img('chinese-gravy'), photo: true,
          items: [
            { name: 'Chilly Chicken (Gravy / Dry)', prices: [499, 549] },
            { name: 'Ginger Chicken', price: 549 },
            { name: 'Garlic Chicken', price: 569 },
            { name: 'Drums of Heaven', price: 579 },
            { name: 'Chicken Lollipop', price: 599 },
            { name: 'Chicken Manchurian (Gravy / Dry)', prices: [499, 579] },
            { name: 'Fish Chilly', price: 799 },
            { name: 'Lemon Fish', price: 799 },
          ],
        },
      ],
    },
    {
      title: 'Main Course',
      categories: [
        {
          title: 'Veg Main Course', veg: true, tagline: 'Curries and dals', image: img('veg-main'), photo: true,
          items: [
            { name: 'Paneer Tikka Masala', price: 549 },
            { name: 'Shahi Paneer', price: 559 },
            { name: 'Paneer Makhani', price: 549 },
            { name: 'Paneer Lababdar', price: 519 },
            { name: 'Paneer Kadhai', price: 499 },
            { name: 'Dal Makhani', price: 449 },
            { name: 'Aloo Gobhi / Jeera Aloo / Gobhi Adraki', price: 439 },
            { name: 'Mushroom Masala', price: 499 },
            { name: 'Mushroom Do Pyaza', price: 449 },
            { name: 'Dal Tadka', price: 399 },
            { name: 'Malai Kofta', price: 479 },
            { name: 'Mix Veg', price: 429 },
            { name: 'Veg Kofta', price: 449 },
            { name: 'Hing Dhaniya ke Chatpate Aloo', price: 439 },
            { name: 'Veg Kolhapuri', price: 449 },
            { name: 'Pindi Chana', price: 399 },
            { name: 'Soya Chaap Masala', price: 399 },
          ],
        },
        {
          title: 'Non-Veg Main Course', veg: false, tagline: 'Chicken, mutton, egg and fish', image: img('nonveg-main'), photo: true,
          items: [
            { name: 'Butter Chicken (Half / Full)', prices: [599, 1199] },
            { name: 'Kadhai Chicken', price: 559 },
            { name: 'Lemon Chicken', price: 569 },
            { name: 'Chicken Curry', price: 569 },
            { name: 'Chicken Rara', price: 659 },
            { name: 'Mutton Rogan Josh', price: 699 },
            { name: 'Mutton Curry', price: 649 },
            { name: 'Egg Curry', price: 399 },
            { name: 'Egg Bhujia', price: 399 },
            { name: 'Fish Tikka Masala', price: 599 },
            { name: 'Fish Curry', price: 559 },
          ],
        },
      ],
    },
    {
      title: 'Breads & Rice',
      categories: [
        {
          title: 'Breads', tagline: 'From the tawa and the tandoor', image: img('breads'), photo: true,
          items: [
            { name: 'Plain Chapati', price: 60 },
            { name: 'Butter Chapati', price: 70 },
            { name: 'Tandoori Plain Roti', price: 60 },
            { name: 'Tandoori Butter Roti', price: 70 },
            { name: 'Butter Naan', price: 99 },
            { name: 'Missi Roti', price: 60 },
            { name: 'Stuffed Naan', price: 149 },
            { name: 'Paratha (Laccha / Pudina)', price: 99 },
            { name: 'Garlic Naan', price: 99 },
            { name: 'Aloo Paratha', price: 149 },
            { name: 'Paneer Paratha', price: 149 },
            { name: 'Stuffed Kulcha', price: 179 },
          ],
        },
        {
          title: 'Rice & Biryani', tagline: 'Fragrant and slow-cooked', image: img('biryani'), photo: true,
          items: [
            { name: 'Plain Rice', price: 299 },
            { name: 'Jeera Rice', price: 329 },
            { name: 'Veg Pulao', price: 399 },
            { name: 'Veg Biryani', price: 449 },
            { name: 'Egg Biryani', price: 449 },
            { name: 'Chicken Biryani', price: 599 },
            { name: 'Chicken Hyderabadi Biryani', price: 650 },
            { name: 'Chicken Muradabadi Biryani', price: 650 },
          ],
        },
      ],
    },
    {
      title: 'Quick Bites',
      categories: [
        {
          title: 'Pasta', tagline: 'Penne or fusilli', image: img('pasta'), photo: true,
          items: [
            { name: 'Penne / Fusilli Arrabbiata (Veg / Non-Veg)', prices: [599, 669] },
            { name: 'Penne / Fusilli Alfredo (Veg / Non-Veg)', prices: [599, 669] },
          ],
        },
        {
          title: 'Maggi', tagline: 'The hill-station classic', image: img('maggi'), photo: true,
          items: [
            { name: 'Plain Maggi', price: 249 },
            { name: 'Tomato Maggi', price: 249 },
            { name: 'Cheese Maggi', price: 289 },
            { name: 'Chicken Maggi', price: 289 },
            { name: 'Veggie Maggi', price: 249 },
            { name: 'Chicken Cheese Maggi', price: 349 },
            { name: 'Mushroom Maggi', price: 249 },
          ],
        },
        {
          title: 'Sandwich', tagline: 'Hot, grilled or cold', image: img('sandwich'), photo: true,
          items: [
            { name: 'Veg Sandwich (Hot / Grilled / Cold)', prices: [219, 299, 229] },
            { name: 'Veg Cheese Sandwich Grilled', price: 319 },
            { name: 'Veg Club Sandwich', price: 399 },
            { name: 'Chicken Club Sandwich', price: 499 },
            { name: 'Egg Chicken Sandwich', price: 499 },
            { name: 'Chicken Sandwich', price: 349 },
          ],
        },
        {
          title: 'Burger', tagline: 'Stacked and toasted', image: img('burger'), photo: true,
          items: [
            { name: 'Veggie Burger', price: 229 },
            { name: 'Cheese Veggie Burger', price: 319 },
            { name: 'Regular Chicken Burger', price: 349 },
            { name: 'Chicken Cheese Burger', price: 399 },
            { name: 'Loco Moco Burger', price: 419 },
            { name: 'Chicken Zinger Burger', price: 449 },
          ],
        },
        {
          title: 'Pizza', tagline: 'Baked to order', image: img('pizza'), photo: true,
          items: [
            { name: 'Simple Margherita', price: 545, desc: 'Italian tomato sauce, mozzarella and Florence olive oil' },
            { name: 'Rocket Sundried Tomato', price: 545, desc: 'Topped over mozzarella and Italian tomato sauce' },
            { name: 'Spicy Mexicana', price: 695, desc: 'Mushroom, bell peppers, corn' },
            { name: 'Peri Peri Chicken', price: 695 },
            { name: 'Chicken Tikka', price: 695 },
            { name: 'Grilled Vegetable', price: 545, desc: 'Bell peppers, mushroom, olives, dried tomatoes' },
          ],
        },
      ],
    },
    {
      title: 'Desserts',
      categories: [
        {
          title: 'Desserts', tagline: 'Something sweet to finish', image: img('desserts'), photo: true,
          items: [
            { name: 'Gulab Jamun', price: 245 },
            { name: 'Choice of Ice Cream', price: 245 },
            { name: 'Rice Kheer', price: 245 },
            { name: 'Meethi Seviyan', price: 195 },
            { name: 'Moong Dal Halwa', price: 245 },
            { name: 'Gajar Halwa', price: 245 },
            { name: 'Shahi Tukda', price: 325 },
            { name: 'Brownie', price: 245 },
            { name: 'Brownie with Ice Cream', price: 350 },
            { name: 'Plum Cake', price: 399 },
            { name: 'Cheese Cake (Blueberry / Lotus Biscoff)', price: 299 },
            { name: 'Pastry (Chocolate / Pineapple / Strawberry)', price: 245 },
            { name: 'Truffle Pastry', price: 265 },
            { name: 'Choco Lava Cake', price: 245 },
          ],
        },
      ],
    },
  ],
};
