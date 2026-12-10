// All copy comes from suarapura.com (see docs/source-audit/03-content-inventory.md).
// Long passages are shortened; no fact is invented.

export const CONTACT = {
  phone: '+62 812-4616-8902',
  phoneHref: 'tel:+6281246168902',
  wa: '6281246168902',
  address: 'Sebatu Village, Jalan Pesiraman Pura Dalem Pingit No. 888, Sebatu, Ubud, Bali',
  hours: 'Every day, 9.00 am to 9.00 pm',
  mapSrc:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4727.863066352705!2d115.29495732505715!3d-8.39760440323986!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd21f4db10db9dd%3A0x30d6f43264eca63f!2sSuarapura%20Resort%20and%20SPA!5e0!3m2!1sen!2sua!4v1571118190027!5m2!1sen!2sua',
  socials: [
    { label: 'Facebook', href: 'https://www.facebook.com/suarapura', icon: 'fb' },
    { label: 'Instagram', href: 'https://www.instagram.com/suarapura/', icon: 'ig' },
    { label: 'TikTok', href: 'https://www.tiktok.com/@suarapura', icon: 'tt' },
    {
      label: 'Tripadvisor',
      href: 'https://www.tripadvisor.co.id/Hotel_Review-g15573114-d11766750-Reviews-Suarapura_Resort_Spa-Sebatu_Tegalalang_Gianyar_Regency_Bali.html',
      icon: 'ta',
    },
  ],
};

export const NAV = [
  { id: 'resort', label: 'The Resort' },
  { id: 'rooms', label: 'Rooms' },
  { id: 'experiences', label: 'Experiences' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'offers', label: 'Offers' },
  { id: 'stay', label: 'Contact' },
];

export const HERO = {
  title: 'The hidden gem nestled in the hills of central Bali',
  lead: 'A boutique resort built upon a dramatic cliff above the rice terraces of Sebatu, just 15 km from the hustle and bustle of Ubud.',
  frames: [
    { key: 'hero-pool', alt: 'Guests in the infinity pool with a floating breakfast above the jungle valley' },
    { key: 'hero-terraces', alt: 'Aerial view of the stepped rice terraces below the resort' },
    { key: 'hero-cliff', alt: 'Suarapura buildings with vermilion railings stacked on the cliff' },
    { key: 'hero-suite', alt: 'Exclusive Suite with shoji screens open onto the jungle' },
  ],
};

export const RESORT = {
  title: 'A boutique resort built upon a dramatic cliff',
  body: [
    'Suarapura Resort & Spa is set in a unique, enchanting blend of nature’s tropical bounty at Desa Sebatu, a small village well known for the mystical Holy Waterfall Sebatu.',
    'Thirteen rooms in a Japanese modern style, an infinity pool over the rice fields, a spa, a yoga shala and a restaurant, all facing the valley.',
  ],
  route: [
    { place: 'Holy Waterfall Sebatu', time: 'In the village' },
    { place: 'Tegallalang rice terraces and swings', time: '10 min by car' },
    { place: 'Ubud', time: '15 km' },
    { place: 'Mount Batur sunrise trek', time: '20 min by car' },
  ],
  policies: ['Adults and children over 12', 'Pets are not allowed', 'Special requests subject to availability'],
};

export const AMENITIES =
  'Air conditioning, Wi-Fi, minibar, safe, slippers, complimentary water, tea and coffee. Hairdryer and iron on request. Non-smoking rooms, smoking welcome on the veranda.';

export const ROOMS = [
  {
    id: 'exclusive',
    name: 'Exclusive Suite',
    view: 'Rice Terrace View',
    text: 'Truly a jewel of a room, facing the rising sun and moon with a magnificent view onto the valley of lush rice fields and tropical jungle.',
    facts: ['King-size bed or twin beds', 'Japanese style niche with a large sofa', 'Glass wall onto a private veranda'],
    named: ['Teratai'],
    images: [
      { key: 'ex-1', alt: 'Exclusive Suite bed facing the open shoji screens' },
      { key: 'ex-2', alt: 'Exclusive Suite king bed with teak frame' },
      { key: 'ex-3', alt: 'Exclusive Suite interior' },
      { key: 'ex-4', alt: 'Rice terrace view from the Exclusive Suite' },
    ],
  },
  {
    id: 'executive',
    name: 'Executive Suite',
    view: 'Valley View',
    text: 'A King-size bed and a Japanese style niche with a comfortable large sofa which converts into a third bed. A glass wall opens onto an inviting veranda with a stunning view.',
    facts: ['King-size bed', 'Sofa converts into a third bed', 'Spacious bathroom and shower'],
    named: ['Damai'],
    images: [
      { key: 'exe-1', alt: 'Damai Executive Suite bedroom' },
      { key: 'exe-2', alt: 'Executive Suite sofa niche' },
      { key: 'exe-3', alt: 'Executive Suite beds with painted flower wall' },
      { key: 'exe-4', alt: 'Veranda table looking over the jungle' },
    ],
  },
  {
    id: 'deluxe',
    name: 'Deluxe Room',
    view: 'Jungle View',
    text: 'A cozy room with a view on the tropical jungle, with a King-size bed, or twin beds for those who do not want to share a bed.',
    facts: ['King-size bed or twin beds', 'Japanese style niche with a large sofa', 'Veranda with table and chairs'],
    named: ['Ajisai', 'Sayuri'],
    images: [
      { key: 'dx-1', alt: 'Deluxe Room with jungle view' },
      { key: 'dx-2', alt: 'Frangipani flowers on the Deluxe Room bed' },
      { key: 'dx-3', alt: 'Guest relaxing in the Sayuri Deluxe Room' },
      { key: 'dx-4', alt: 'Deluxe Room twin beds' },
    ],
  },
  {
    id: 'junior',
    name: 'Junior Suite',
    view: 'Jungle View',
    text: 'A Queen-size bed in a Japanese modern style room. A glass sliding window running the breadth of the room opens onto a veranda with a stunning view.',
    facts: ['Queen-size bed', 'Glass sliding window onto the veranda', 'Spacious bathroom and shower'],
    named: ['Mawar'],
    images: [
      { key: 'jr-1', alt: 'Mawar Junior Suite bedroom' },
      { key: 'jr-2', alt: 'Junior Suite with Japanese modern interior' },
      { key: 'jr-3', alt: 'Junior Suite bed and window' },
      { key: 'jr-4', alt: 'Junior Suite bathroom' },
    ],
  },
];

export const RATE = 'From USD 97 / night';

export const SPA_MENU = [
  { name: 'Balinese Massage', price: '400K / 1 hour, 550K / 1.5 hours' },
  { name: 'Back and Shoulder Massage', price: '400K / 1 hour' },
  { name: 'Foot Reflexology', price: '400K / 1 hour' },
  { name: 'Balinese Boreh', price: '850K / 2 hours' },
  { name: 'Hot Stone Massage', price: '550K / 1.5 hours' },
  { name: 'Flowers Bath', price: '550K / 30 min' },
  { name: 'Couple Retreat', price: '1,500K / 2 hours' },
];

export const EXPERIENCES = [
  {
    id: 'pool',
    name: 'The Infinity Pool',
    text: 'Our infinity pool appears to flow over onto the valley of lush rice fields below, suspended in time and space. Relax on the sunbeds, or inside the pool, poised on the wall ledges, book and drink in hand.',
    images: [{ key: 'pool-1', alt: 'Infinity pool flowing over the jungle valley' }, { key: 'pool-2', alt: 'Floating breakfast in the pool' }],
    cta: { label: 'Book your stay', topic: 'Stay' },
  },
  {
    id: 'yoga',
    name: 'The Yoga Shala',
    text: 'An inspiring space: a beautiful teak floor, a high ceiling and walls of windows that open onto the intricately terraced rice field, for guests who want to deepen their practice.',
    images: [{ key: 'yoga-1', alt: 'Yoga shala with mats on the teak floor' }, { key: 'yoga-2', alt: 'Guests meditating in the shala' }],
    cta: { label: 'Ask about yoga class', topic: 'Yoga class' },
  },
  {
    id: 'spa',
    name: 'The Spa',
    text: 'Intimate, luxurious and spacious, with treatments for one or for couples, and a cozy hot tub to bathe in warm scented water, graced by flower petals.',
    images: [{ key: 'spa-1', alt: 'Guest in a flower petal bath' }, { key: 'spa-2', alt: 'Spa oils' }],
    cta: { label: 'View spa menu', menu: true },
  },
  {
    id: 'dining',
    name: 'Dining',
    text: 'Authentic Italian and Indonesian cuisine, vegetarian and vegan dishes and renowned international plates. Our chefs shop every morning at the local market for the freshest organic produce.',
    images: [{ key: 'dine-1', alt: 'Restaurant terrace over the jungle' }, { key: 'dine-2', alt: 'Breakfast plate at Suarapura' }],
    cta: { label: 'Plan a private dinner', topic: 'Private dining' },
  },
];

export const ACTIVITIES = [
  'Cooking class in the resort',
  'Private dining experience',
  'Picnic breakfast',
  'Picnic lunch',
  'Body treatment',
  'Yoga class',
  'Cycling tour',
  'Trekking with the locals',
  'Floating breakfast',
  'Floating lunch',
  'In-villa dining',
  'Room service',
  'Romantic in-villa dinner',
  'Horse riding in the village',
  'Mount Batur sunrise trek',
  'Excursions around Bali',
  'Wedding',
];

export const GALLERY = {
  all: ['g-terraces', 'g-cempaka', 'g-dinner', 'g-flowerbath', 'g-night', 'g-yogaclass', 'reel-3', 'reel-5'],
  views: ['g-terraces', 'g-aerial', 'g-palms', 'g-ricefield', 'g-night', 'resort-sunset', 'ex-4', 'hero-terraces'],
  rooms: ['g-cempaka', 'g-sakura', 'g-no4', 'g-teratai', 'g-veranda', 'ex-2', 'exe-3', 'jr-1'],
  dining: ['g-dinner', 'g-bowl', 'g-plate', 'g-mokpot', 'g-juice', 'dine-1', 'dine-2', 'pool-2'],
  wellness: ['g-flowerbath', 'g-spa', 'g-yoga1', 'g-yoga4', 'g-yogaclass', 'spa-1', 'spa-2', 'yoga-2'],
  reels: ['reel-1', 'reel-2', 'reel-3', 'reel-4', 'reel-5', 'reel-6', 'reel-7'],
};

export const GALLERY_TABS = [
  { id: 'all', label: 'All' },
  { id: 'views', label: 'Views' },
  { id: 'rooms', label: 'Rooms' },
  { id: 'dining', label: 'Dining' },
  { id: 'wellness', label: 'Spa & Yoga' },
  { id: 'reels', label: 'Reels' },
];

export const ALT = {
  'g-terraces': 'Rice terraces from above',
  'g-aerial': 'Aerial view of the valley and rice fields',
  'g-palms': 'Palms over green rice terraces',
  'g-ricefield': 'Morning light over the rice fields',
  'g-night': 'Suarapura lit up at night',
  'resort-sunset': 'Sunset over the terraces from a veranda',
  'ex-4': 'Rice terrace view from the Exclusive Suite',
  'hero-terraces': 'Drone view of stepped rice terraces',
  'g-cempaka': 'Suite with king bed and jungle view',
  'g-sakura': 'Bedroom with shoji screens',
  'g-no4': 'Twin room with painted flowers',
  'g-teratai': 'Teratai Suite',
  'g-veranda': 'Guest on the veranda over the jungle',
  'ex-2': 'Exclusive Suite king bed',
  'exe-3': 'Executive Suite beds',
  'jr-1': 'Junior Suite bedroom',
  'g-dinner': 'Dinner table on the balcony',
  'g-bowl': 'Smoothie bowl breakfast',
  'g-plate': 'Plated main course',
  'g-mokpot': 'Coffee from the moka pot',
  'g-juice': 'Fresh juice over the pool',
  'dine-1': 'Restaurant terrace',
  'dine-2': 'Breakfast with eggs and coffee',
  'pool-2': 'Floating breakfast in the infinity pool',
  'g-flowerbath': 'Flower petal bath at the spa',
  'g-spa': 'Spa treatment room',
  'g-yoga1': 'Yoga shala with mats',
  'g-yoga4': 'Guest practising yoga in the shala',
  'g-yogaclass': 'Yoga class in the shala',
  'spa-1': 'Guest in a flower petal bath',
  'spa-2': 'Spa oils',
  'yoga-2': 'Meditation in the shala',
  'reel-1': 'Reel: morning in the suite',
  'reel-2': 'Reel: inside a suite',
  'reel-3': 'Reel: the pool deck',
  'reel-4': 'Reel: terraces below the resort',
  'reel-5': 'Reel: restaurant terrace',
  'reel-6': 'Reel: sunrise on the cliff buildings',
  'reel-7': 'Reel: the valley at dawn',
};

const INCL = (n, dinners) => [
  `${n} nights stay`,
  'Daily breakfast',
  `${dinners} two-course dinner${dinners > 1 ? 's' : ''} (no drinks)`,
  'One massage for 2 people',
  'Free-flow drinking water',
  'Free floating breakfast',
];

export const PROMOS = [
  { id: 'oct', name: 'October Winter Still Away', dates: '1 to 31 October 2026', ends: '2026-10-31', image: 'offer-nov' },
  { id: 'nov', name: 'November Quiet Season Vibe', dates: '1 November to 20 December 2026', ends: '2026-12-20', image: 'offer-nov' },
  { id: 'dec', name: 'December Christmas and New Year Eve', dates: '21 December 2026 to 10 January 2027', ends: '2027-01-10', image: 'offer-dec' },
];
export const PROMO_PLANS = {
  2: { price: 'Rp 3.200.000', priceNum: 3200000, incl: INCL(2, 1) },
  3: { price: 'Rp 4.500.000', priceNum: 4500000, incl: INCL(3, 2) },
};

export const SCORES = [
  { score: '8.9', label: 'Agoda', count: '377 reviews' },
  { score: '8.8', label: 'Booking.com', count: '150 reviews' },
  { score: '315', label: 'Google', count: 'reviews' },
];

export const REVIEWS = [
  { name: 'Carmen', from: 'Romania', src: 'Booking.com', date: 'Jan 2023', score: '10', title: 'Excellent view, people and food make you feel sorry when you leave the place.', text: 'Excellent view and atmosphere, very calm and confortable, good food and very tasty, excellent infinity pool, wonderfull people.' },
  { name: 'David', from: 'Hong Kong', src: 'Traveloka', date: 'Jun 2022', score: '10', title: 'Amazing staff and spectacular rooms', text: 'The staff and owner are really sweet. The rooms are super clean and relaxing. Once you walk in you feel at peace. There’s a waterfall really close by and the rice paddy farms are directly across.' },
  { name: 'Gabriella', from: 'Hungary', src: 'Booking.com', date: 'Sep 2023', score: '10', title: 'Beautiful view next to the nature', text: 'The hotel is located next to rice fields with beautiful view peaceful place. Mornings are fantastic. We enjoyed the terrace for dinner and the pool. The host is friendly.' },
  { name: 'Praveen', from: 'Australia', src: 'Booking.com', date: 'Feb 2024', score: '10', title: 'Throughly enjoyed the stay, Will visit again', text: 'View is phenomenal, wasn’t expecting that view while booking. Food is fantastic in the restaurant.' },
  { name: 'Simon', from: 'Germany', src: 'Booking.com', date: 'Aug 2023', score: '10', title: 'Exceptional', text: 'Fantastic location, great view on the rice fields. Staff is very caring and attentive to your needs. Massages are excellent.' },
  { name: 'Rutmaria', from: 'Indonesia', src: 'Traveloka', date: 'Apr 2023', score: '10', title: 'Best self-recharge hotel ever!!', text: 'This hotel so comfort, cozy and peacefull. Service is very good. Feels like we’re accepted and welcome. This is the best place ever, if you search for quiteness.' },
  { name: 'Igor', from: 'Russia', src: 'Booking.com', date: 'Jun 2022', score: '10', title: 'Exceptional', text: 'Amazing place, outstanding view and owner Sebastian. Highly recommended for couples.' },
  { name: 'Anish', from: 'India', src: 'Traveloka', date: 'Apr 2023', score: '10', title: 'Peaceful, serene resort with the best views', text: 'Really peaceful resort with the best views. Food in the area is wonderful, and the staff is always at hand to help with anything.' },
  { name: 'Alexandra', from: 'Portugal', src: 'Booking.com', date: 'Apr 2023', score: '10', title: 'Balinese rice fields at its best', text: 'Loved the quiet rice paddy view, the restaurant on the balcony very amazing.' },
  { name: 'Jimmy', from: 'Malaysia', src: 'Booking.com', date: 'Feb 2024', score: '9.0', title: 'Such an amazing tranquil place', text: 'The small boutique hotel (13 rooms) on the hill slopes with natural surroundings, serene, peaceful with the forest and rice fields surrounding.' },
  { name: 'Niv', from: 'Israel', src: 'Booking.com', date: 'Oct 2022', score: '10', title: 'Exceptional', text: 'Amazing location, really far from everything but it’s make it special, the view is outstanding.' },
  { name: 'Margarita', from: 'Russia', src: 'Booking.com', date: 'Sep 2023', score: '10', title: 'Exceptional', text: 'Loved every part of our stay in this hotel and would definitely come back.' },
];

export const STAY = {
  title: 'Plan your stay',
  text: 'Whether it is a simple question or a valuable suggestion, we are here every day from 9.00 am to 9.00 pm. Send your dates and we will reply with current rates and offers.',
  privacy: 'All the information you share with us is totally private and confidential. We never share, rent or sell your personal information.',
  topics: ['Stay', 'Seasonal offer', 'Spa treatment', 'Yoga class', 'Private dining', 'Activity', 'Retreat group package', 'Other question'],
};
