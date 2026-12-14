/**
 * Every text of Wahat, a fictional shop of Algerian fine foods. English only.
 * In titles, the words between asterisks are lit in amber.
 */
export const site = {
  name: 'Wahat',
  meaning: 'Wahat means “oases” in Arabic.',
  tagline: 'Fine foods from Algeria’s oases',
  from: 'Packed by hand in Algiers',
  email: 'hello@wahat-pantry.com',
  demoAction: 'Demo: on a real shop, this button would open the conversation.',
};

export const meta = {
  home: {
    title: 'Wahat · Fine foods from Algeria’s oases',
    description: 'Deglet Nour dates, Kabylie olive oil, wild jujube honey and spices, shipped worldwide from Algiers. Fictional shop, demo website.',
  },
  shop: {
    title: 'The pantry · Wahat',
    description: 'All our dates, figs, olive oils, honeys, spices and teas, with their region and their price.',
  },
  basket: {
    title: 'Your basket · Wahat',
    description: 'The products in your basket, the delivery to your country and the total.',
  },
  checkout: {
    title: 'Checkout · Wahat',
    description: 'Delivery details, shipping and payment in three steps.',
  },
  story: {
    title: 'Our story · Wahat',
    description: 'Six places, one pantry: where our products come from and how they travel to you.',
  },
};

export const nav = {
  main: 'Main navigation',
  home: 'Home',
  shop: 'Shop',
  story: 'Our story',
  menu: 'Menu',
  close: 'Close',
  basket: 'Basket',
  openBasket: 'Open the basket',
};

export const common = {
  addToBasket: 'Add to basket',
  added: 'Added',
  view: 'See the product',
  from: 'From',
  quantity: 'Quantity',
  less: 'One less',
  more: 'One more',
  remove: 'Remove',
  free: 'Free',
  noScript: 'The basket and the checkout need JavaScript. Every product page works without it.',
};

export const home = {
  hero: {
    eyebrow: 'Fine foods from Algeria’s oases',
    title: 'Where the desert keeps its *sweetness.*',
    text: 'Deglet Nour dates, mountain olive oil, wild jujube honey and spices, gathered across Algeria and shipped to your door.',
    shop: 'Explore the shop',
    story: 'Our story',
    pick: 'Tonight’s pick',
    ring: 'TONIGHT’S PICK · WILD JUJUBE HONEY · DJELFA ·',
  },
  market: {
    title: 'Tonight’s *market*',
    text: 'Every product comes from one place, named on its label.',
    hint: 'Move your light over the stalls.',
    all: 'See the whole pantry',
  },
  pantry: {
    title: 'Browse the *pantry*',
    text: 'Five shelves, one for each part of the meal.',
    products: ['product', 'products'] as const,
  },
  box: {
    eyebrow: 'A gift that travels',
    title: 'The *evening* box',
    text: 'Dates, honey and tea: everything for a long evening, in one box with a handwritten card. We send it anywhere you need.',
    contents: ['Deglet Nour on the branch, 500 g', 'Wild jujube honey, 250 g', 'Sahara green tea with mint, 150 g'],
    instead: 'instead of',
    see: 'See the box',
  },
  map: {
    eyebrow: 'Our map',
    title: 'Six places, *one sky.*',
    text: 'Each product is linked to one region, from the olive groves of Kabylie to the Hoggar. Point at a star to see what comes from there.',
    label: 'Map of Algeria with the six regions of our products',
    story: 'Read our story',
  },
  shipping: {
    eyebrow: 'Worldwide delivery',
    title: 'From Algiers to *your door.*',
    text: 'Choose your country to see the price and the arrival dates.',
    promises: [
      { title: 'Packed by hand', text: 'Every order is prepared in Algiers, in recycled paper and cotton.' },
      { title: 'Duties paid', text: 'Customs fees are included: nothing to pay at the door.' },
      { title: 'Free from $120', text: 'Standard delivery is free on every basket from $120.' },
    ],
  },
};

export const shippingTexts = {
  country: 'Deliver to',
  standard: 'Standard',
  express: 'Express',
  arrives: 'Arrives',
  between: 'to',
  days: 'days',
  freeFrom: 'Free from $120',
  freeLeft: 'more for free standard delivery',
  freeReached: 'Standard delivery is free',
  zone: 'Zone',
};

export const shopPage = {
  eyebrow: 'The pantry',
  title: 'Twelve things we *love.*',
  text: 'Each product comes from one region of Algeria and travels straight from Algiers to you.',
  filters: 'Filter by category',
  all: 'Everything',
  sort: 'Sort by',
  sorts: { featured: 'Our order', low: 'Price, low to high', high: 'Price, high to low' },
  count: ['product', 'products'] as const,
};

export const productPage = {
  back: 'Back to the pantry',
  size: 'Size',
  taste: 'Taste',
  use: 'How to enjoy it',
  keeps: 'How long it keeps',
  region: 'Where it comes from',
  delivery: 'Delivery',
  pairs: 'Goes well with',
  photo: 'Photo',
};

export const basketTexts = {
  title: 'Your basket',
  heroTitle: 'Your *basket.*',
  empty: 'Your basket is empty.',
  emptyText: 'The pantry is open: dates, oils, honeys and spices are waiting.',
  goShop: 'Go to the shop',
  subtotal: 'Subtotal',
  shipping: 'Standard delivery',
  total: 'Total',
  checkout: 'Checkout',
  viewBasket: 'See the full basket',
  continue: 'Continue shopping',
  close: 'Close the basket',
  items: ['item', 'items'] as const,
  addedTo: 'is in your basket.',
};

export const checkoutTexts = {
  title: 'Checkout',
  heroTitle: 'Almost *there.*',
  steps: ['Details', 'Delivery', 'Payment'] as const,
  step: 'Step',
  of: 'of',
  next: 'Continue',
  back: 'Back',
  edit: 'Edit',
  details: {
    title: 'Where should we send it?',
    email: 'Email',
    emailHelp: 'For the order confirmation and the tracking link.',
    name: 'Full name',
    address: 'Address',
    city: 'City',
    postcode: 'Postcode',
    country: 'Country',
    phone: 'Phone (optional)',
    phoneHelp: 'Only for the courier, if they cannot find you.',
    gift: 'This is a gift',
    message: 'Message for the card',
    messageHelp: 'We write it by hand. No prices in the parcel.',
  },
  delivery: {
    title: 'How fast?',
    leaves: 'Your parcel leaves Algiers on',
  },
  payment: {
    title: 'Payment',
    demoTitle: 'Demo payment',
    demoText: 'This is a demonstration: no card is needed and nothing is charged. Press the button to see the confirmation.',
    card: 'Card',
    cardName: 'Demo card',
    secure: 'On a real shop, payment goes through a secure provider: the card number never touches the site.',
    pay: 'Pay',
  },
  summary: {
    title: 'Order summary',
    shipping: 'Delivery',
    total: 'Total',
    duties: 'Duties and taxes included',
  },
  errors: {
    email: 'Please enter a valid email, like name@example.com.',
    name: 'Please enter your full name.',
    address: 'Please enter the street and number.',
    city: 'Please enter the city.',
    postcode: 'Please enter the postcode.',
    empty: 'Your basket is empty: add a product before checking out.',
  },
  done: {
    eyebrow: 'Order confirmed',
    title: 'Thank you, *{name}.*',
    text: 'Your order is being prepared in Algiers. A confirmation is on its way to {email}.',
    number: 'Order number',
    arrives: 'Arrives between',
    to: 'Delivered to',
    timeline: ['Order placed', 'Packed in Algiers', 'On its way', 'At your door'] as const,
    note: 'Demo: no order was sent and nothing was charged.',
    again: 'Back to the shop',
  },
};

export const storyPage = {
  hero: {
    eyebrow: 'Our story',
    title: 'Wahat means *oases.*',
    text: 'In the desert, an oasis is where things grow. In Algeria, there are many kinds: palm groves, mountain terraces, steppes in flower. We go to six of them.',
  },
  places: {
    title: 'Six places, *six flavours.*',
    text: 'We only sell what grows well where it grows. Every label names its region.',
  },
  journey: {
    title: 'From the tree to *your table.*',
    steps: [
      { title: 'Harvest', text: 'Each product is picked or gathered in its season, not before.' },
      { title: 'Algiers', text: 'Everything comes to our small workshop, where we pack each order by hand.' },
      { title: 'The road', text: 'Tracked delivery to more than forty countries, with duties paid.' },
      { title: 'Your table', text: 'Open the box, put the kettle on. The rest is yours.' },
    ],
  },
  faq: {
    title: 'Good to *know.*',
    items: [
      {
        question: 'How long does delivery take?',
        answer: 'Two to four days in Algeria, four to seven in Europe, and up to two weeks for the farthest countries. Express is about twice as fast.',
      },
      {
        question: 'Will I pay anything at delivery?',
        answer: 'No. Customs duties and taxes are included in the price you see at checkout.',
      },
      {
        question: 'Can food travel that far?',
        answer: 'Dates, honey, oil, spices and tea keep for months. We pack them in sealed jars and tins, wrapped in paper and cotton.',
      },
      {
        question: 'Can I send a present?',
        answer: 'Yes: tick “This is a gift” at checkout, write your message, and we leave the prices out of the parcel.',
      },
    ],
  },
  cta: { title: 'The pantry is *open.*', button: 'Visit the shop' },
};

export const footer = {
  text: 'Fictional shop, created for a demonstration.',
  shop: 'Shop',
  help: 'Help',
  helpLinks: ['Delivery and duties', 'Returns'] as const,
  write: 'Write to us',
  rights: 'Demo designed and built by Klaa Raéd.',
};
