// EDIT THIS FILE: replace every sample value with real hotel details before going live.
// phone: shown on the site. tel: the same number in international form, used by "Call" links.
export const contact = {
  email: 'reservations@example.com',
  phone: '+91 98978 12014',
  tel: '+919897812014',
  address: 'The Uttrayan, Purodi New, Chakrata, Birmau, Uttarakhand 248123',
};
// Social profile links (YouTube is still a placeholder: replace it with the hotel's channel).
export const social = { facebook: 'https://www.facebook.com/theuttrayan', instagram: 'https://www.instagram.com/theuttrayan/', youtube: 'https://www.youtube.com' };
export const links = [['Home','home'],['Rooms','rooms'],['About','about'],['Services','services'],['Facilities','facilities'],['Blog','blog'],['Contact','contact']];
export const stats = [[5,'Years of experience'],[3,'Room types'],[25,'Staff members'],[10,'Facilities'],[1000,'Happy guests']];
// rating: star rating shown on each room card (sample values; use your real guest ratings).
export const rooms = [
  { name:'VIP Deluxe Room', img:'room-deluxe', type:'Balcony view', rating:5, text:'A king bed, warm pine panelling and a private balcony facing the hills.' },
  { name:'VIP Family Room', img:'room-family', type:'Attic room', rating:5, text:'A roomy loft under a timber roof, with a seating corner and soft window light.' },
  { name:'VIP Suite Room', img:'room-suite', type:'Dormer view', rating:4.5, text:'A tall gabled window, two lounge chairs and the mountainside beyond.' },
];
export const reviews = [
  // img: photo shown beside the review (file name in public/images, without .jpg)
  { name:'Vanshika Singh', img:'room-deluxe', alt:'Deluxe room with a private balcony', text:'An impressive property with aesthetically pleasing architecture, well maintained rooms, and excellent amenities. F&B deserves a special mention — fresh and flavourful, with every meal being super satisfying! The staff is courteous and attentive, ensuring a pleasant stay throughout. Overall, an exceptional experience that reflects quality, comfort, and genuine hospitality. Highly recommended!' },
  { name:'Prince Rastogi', img:'restaurant', alt:'The Uttrayan restaurant', text:'Had a wonderful stay at The Uttrayan! The hotel has a great location, clean and comfortable rooms, and a peaceful atmosphere. The staff was courteous, friendly, and always helpful whenever we needed anything. The overall hospitality was excellent, and the property was well-maintained. We really enjoyed our stay and would definitely recommend The Uttrayan to anyone looking for a comfortable and pleasant stay. Would love to visit again!' },
  { name:'Gaurav Bajaj', img:'lounge', alt:'The Uttrayan lounge', text:'Amazing experience. Best property in town. Great staff. You must reach out to SARA in their Sales team — she is excellent at making great deals. Thank you, The Uttrayan Team.' },
];
export const facilities = [
  ['Restaurant','restaurant.jpg','Utensils','Buffet and table dining under a timber ceiling.'],
  ['Bar and lounge','bar.jpg','Wine','Velvet seating beside an arched, softly lit bar.'],
  ['Games lounge','sports.webp','CircleDot','Play a round at the pool table.'],
  ['Open-air terrace','terrace.jpg','Mountain','Tables set out in front of the ridgelines.'],
];
export const posts = [
  { img:'about-secondary', tag:'Views', title:'An evening on the balcony', text:'Watch the ridges turn blue as the light fades.', more:'Carry a warm layer, order something hot and give yourself an unhurried hour outside.' },
  { img:'restaurant', tag:'Dining', title:'A slow mountain breakfast', text:'Start the day at an easy pace.', more:'Choose a table, take your time and plan the day over a second cup.' },
  { img:'terrace', tag:'Travel', title:'Packing for the hills', text:'A short list for changing weather.', more:'Layers, comfortable shoes, sun protection and a light rain jacket cover most days.' },
];
export const mail = (subject, body = '') => `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
