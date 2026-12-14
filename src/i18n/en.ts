import type { Dictionary } from './fr';

export const en: Dictionary = {
  a11y: {
    skip: 'Skip to content',
    mainNav: 'Main navigation',
    langSwitch: 'Lire cette page en français',
    newTab: '(opens in a new tab)',
  },

  nav: {
    home: 'Home',
    work: 'Work',
    services: 'Services',
    about: 'About',
    contact: 'Contact',
    whatsapp: 'WhatsApp',
    menu: 'Menu',
    close: 'Close',
    langShort: 'FR',
    langName: 'Français',
  },

  pages: {
    home: {
      title: 'Klaa Raéd · Freelance web developer in Algiers',
      description:
        'Freelance web developer in Algiers. Websites, web apps and online shops for clients and companies all over the world. Free project study.',
    },
    work: {
      title: 'Work · Klaa Raéd',
      description: 'Client projects and demos by Klaa Raéd, freelance web developer in Algiers.',
    },
    pianoPiano: {
      title: 'Piano Piano · Work · Klaa Raéd',
      description: 'The website of Piano Piano, a resto-bar in Algiers: bilingual, online booking, menu managed by the owner.',
    },
    services: {
      title: 'Services · Klaa Raéd',
      description: 'Websites, custom web apps, online shops, automation, launch, audits and design. One point of contact, from idea to support.',
    },
    about: {
      title: 'About · Klaa Raéd',
      description: 'Who I am, how I work, and answers to your questions.',
    },
    contact: {
      title: 'Contact · Klaa Raéd',
      description: 'Let’s talk about your project on WhatsApp, by email or with the project study form.',
    },
    thanks: {
      title: 'Request sent · Klaa Raéd',
      description: 'Your project study request has arrived.',
    },
    notFound: {
      title: 'Page not found · Klaa Raéd',
      description: 'This page does not exist or has moved.',
    },
  },

  intro: {
    role: 'Freelance web developer',
  },

  home: {
    eyebrow: 'Freelance web developer · Algiers',
    title: 'I build websites that keep their promises.',
    lead: 'An idea, a business or a company to launch? I design the website, web app or online shop you need, wherever you are.',
    ctaPrimary: 'Talk about my project',
    ctaSecondary: 'See my work',
    languages: 'I reply in English, French and Arabic.',
    featured: {
      label: 'Featured project',
      status: 'Live',
      name: 'Piano Piano',
      kind: 'Resto-bar and cultural venue · Algiers',
      text: 'A bilingual website to discover the venue, browse the menu and book a table. The team approves every booking from its own admin area.',
      caseLink: 'Read the case study',
      imageAlt: 'Home page of the Piano Piano website',
    },
    statement:
      'I take every project seriously, from the first message to the follow-up after launch. You always know where your website stands, and who to write to.',
    servicesLabel: 'Services',
    servicesTitle: 'What I do for you.',
    servicesLink: 'See all services',
    methodLabel: 'Process',
    methodTitle: 'How it works.',
  },

  services: [
    {
      title: 'Websites',
      short: 'Polished, bilingual sites that load fast on phones.',
      text: 'A website that presents what you do, builds trust and helps people find you. For a company, a shop, a freelancer or a personal project.',
      includes: [
        'A custom design, made for phones first',
        'One or more languages: French, English, Arabic',
        'Direct contact: form, WhatsApp, map',
        'The basics of ranking on Google',
      ],
    },
    {
      title: 'Custom web apps',
      short: 'Bookings, appointments, management tools, client areas.',
      text: 'When an off-the-shelf tool is not enough, I build the one that fits exactly the way you work.',
      includes: [
        'Online bookings and appointments',
        'Client areas and admin areas',
        'Management tools: files, orders, team',
        'PDF documents and QR codes created automatically',
      ],
    },
    {
      title: 'Online shops',
      short: 'Card payments, local payment methods or cash on delivery.',
      text: 'A shop you run yourself, from the catalogue to the order.',
      includes: [
        'Catalogue, cart and order tracking',
        'Card payments, local payment methods or cash on delivery',
        'Products, prices and stock you can edit yourself',
        'An email for every new order',
      ],
    },
    {
      title: 'Automation and AI',
      short: 'Repetitive tasks that run on their own.',
      text: 'Less copy and paste, fewer things forgotten: what repeats every day can run on its own.',
      includes: [
        'A form that fills a spreadsheet and alerts your team',
        'Automatic replies on WhatsApp Business',
        'An assistant that answers your customers’ questions',
        'Reminders and emails sent at the right time',
      ],
    },
    {
      title: 'Launch and support',
      short: 'Hosting, domain name, professional email, maintenance.',
      text: 'Your website online, in your name, and someone to look after it afterwards.',
      includes: [
        'Hosting and domain name (.com, .dz and more)',
        'Professional email addresses',
        'Updates, backups and fixes',
        'Changes as your business grows',
      ],
    },
    {
      title: 'Audit, security, speed',
      short: 'A clear diagnosis of your current site, then the fixes.',
      text: 'Your website already exists but it is slow, hard to find on Google or worrying you? I look into it and tell you what is wrong.',
      includes: [
        'Loading speed, on phones and computers',
        'Security weaknesses',
        'Search ranking and accessibility',
        'A report in plain words, then the fixes',
      ],
    },
    {
      title: 'Design and mockups',
      short: 'See your website before it is built.',
      text: 'Before a single line of code, you see what your website will look like, and we adjust it together.',
      includes: [
        'Mockups of your pages, on computers and phones',
        'Colours, fonts and visual style',
        'Redesign of an existing website',
        'Your feedback taken into account before development',
      ],
    },
  ],

  method: [
    { title: 'Free study', text: 'We talk about your project, your customers and your goals.' },
    { title: 'Fixed price', text: 'A clear quote, agreed before any work starts.' },
    { title: 'Mockup', text: 'You see your website before it is built.' },
    { title: 'Development', text: 'I build it, and you follow the progress.' },
    { title: 'Launch and support', text: 'Your site goes live, and I stay around for what comes next.' },
  ],

  servicesPage: {
    title: 'One point of contact, from idea to launch.',
    lead: 'I design, I build, I launch, and I stay around afterwards. You always know who to talk to.',
    pricingLabel: 'Pricing',
    pricingTitle: 'A fixed price, agreed before we start.',
    pricingText: [
      'Every project is different, which is why no prices are shown here. We start with a free study of your project, then you receive a clear quote.',
      'If a service has a monthly cost, such as hosting or an assistant, you know it before we start too.',
    ],
  },

  about: {
    title: 'My name is Klaa Raéd.',
    lead: 'I am a freelance web developer based in Algiers, and I work with clients and companies all over the world.',
    statement: 'My job: turning an idea into a website, an app or an online shop that works, and that feels like you.',
    commitmentsLabel: 'My commitments',
    commitmentsTitle: 'What you can count on.',
    commitments: [
      {
        title: 'I understand your business before writing a single line of code.',
        text: 'We talk about your customers, your goals and the way you work. The website starts from there.',
      },
      {
        title: 'A fixed price, agreed before we start.',
        text: 'You know what you pay before the work begins. No surprises along the way.',
      },
      {
        title: 'The complete job: design, code, launch, email.',
        text: 'No need to coordinate several providers. I take care of everything, from start to finish.',
      },
      {
        title: 'I explain everything and teach you to run your website.',
        text: 'In plain words, without jargon. You stay in control of your website.',
      },
      {
        title: 'I am still here after delivery.',
        text: 'A question, a change, a problem: you know who to write to.',
      },
    ],
    toolsLabel: 'My tools',
    toolsTitle: 'I choose the technology that fits your project.',
    toolGroups: {
      design: 'Design and interfaces',
      development: 'Development',
      launch: 'Launch',
      automation: 'Automation',
    },
    faqLabel: 'Frequent questions',
    faqTitle: 'Your questions, my answers.',
    faq: [
      {
        question: 'How much does a website cost?',
        answer: 'It depends on what you need: a website with a few pages and a complete web app are not the same work. After a free study of your project, you receive a fixed price, agreed before we start.',
      },
      {
        question: 'How long does it take?',
        answer: 'It depends on the size of the project. The timeline is set with you in the quote, along with the launch date, and you follow the progress at every step.',
      },
      {
        question: 'Will I be able to update my website myself?',
        answer: 'Yes, if you want to. I can add a space where you change your texts, photos or prices yourself, like the Piano Piano menu. And I show you how.',
      },
      {
        question: 'Do you work with clients abroad?',
        answer: 'Yes. I work remotely with clients in Algeria and all over the world, in French, English or Arabic. Everything happens over WhatsApp, email or video call.',
      },
    ],
  },

  work: {
    title: 'Real projects, built from start to finish.',
    lead: 'Design, development, launch and support. Every project is handled from beginning to end.',
    featuredTag: 'Client project · Live',
    featuredCta: 'Read the case study',
    othersTitle: 'Other projects',
    sino: {
      name: 'Sino-Algéria',
      kind: 'Official invitations between Algeria and China',
      status: 'Development complete',
      text: 'An agency issues official invitation letters to business travellers between Algeria and China. Its biggest risk: forged documents. I built a platform in three parts: a public website in English and Chinese, a space where the team manages its files, and a page the embassy uses to check every invitation.',
      features: [
        'For every approved file, two print-ready documents: the official invitation, with a unique QR code, and the travel programme.',
        'Scanning the QR code shows the file and its status, in English and Chinese. A forged document is immediately reported as not found.',
        'The team manages travellers’ files and the appointment requests sent from the website, with search by name, passport or reference.',
        'Every team member has their own account, and the manager controls access.',
        'Login locked after repeated failed attempts, spam-protected forms, and every scan recorded.',
      ],
      note: 'The project was completed and tested. The client stopped responding before launch, so the platform was never published.',
      images: {
        vitrine: { label: 'Public website', alt: 'Home page of the Sino-Algéria public website, in English' },
        verification: { label: 'Verification', alt: 'Verification page: the invitation is recognised as valid' },
        admin: { label: 'Team area', alt: 'Login page of the admin area' },
      },
    },
    demosTitle: 'Demos',
    demosText: 'Complete websites imagined for other industries, to show you what is possible for yours.',
    demoStatus: 'Coming soon',
    demoReady: 'Live demo',
    demoLink: 'See the demo',
    demoLanguages: { fr: 'Site in French', en: 'Site in English', both: 'Site in French and English' },
    demos: {
      voyage: { name: 'Travel and Umrah', text: 'A travel agency: destinations around the world, Umrah and online booking.' },
      sante: { name: 'Health and appointments', text: 'A dental practice: treatments and prices, live opening hours and online booking.' },
      boutique: { name: 'Online shop', text: 'A fine-food shop: catalogue and filters, basket, worldwide delivery and online payment.' },
    },
  },

  pianoPiano: {
    label: 'Case study',
    lead: 'The website of a Portuguese resto-bar and cultural venue in the Bois des Arcades, Algiers. Visitors discover the place, read the menu and book a table.',
    facts: [
      { term: 'Client', value: 'Piano Piano, Algiers' },
      { term: 'My role', value: 'Design, development, launch' },
      { term: 'Stack', value: 'PHP 8, MariaDB, no framework' },
      { term: 'Languages', value: 'French, English' },
      { term: 'Year', value: '2026' },
    ],
    visit: 'Visit pianopiano.dz',
    briefLabel: 'The brief',
    briefTitle: 'A place people want to visit, bookings without stress.',
    brief: [
      'Piano Piano welcomes guests across three spaces: the terrace, the first floor and the second floor. It needed a website that makes people want to come, a menu that is always up to date, and bookings that stay simple for guests and staff alike, even in the middle of service.',
    ],
    builtLabel: 'What I built',
    builtTitle: 'A complete website, run by the team.',
    features: [
      { title: 'Online booking', text: 'Guests choose the space, the date and the time. Every request gets its own reference.' },
      { title: 'One-click approval', text: 'Staff confirm or decline straight from the email they receive. Guests are notified in their language and can cancel on their own.' },
      { title: 'Admin area', text: 'Today’s, upcoming and pending bookings, a search by name, phone or reference, and a record of no-shows.' },
      { title: 'Editable menu', text: 'Staff update dishes and prices themselves. The menu also opens from a QR code on every table.' },
      { title: 'Two languages', text: 'The whole site exists in French and English, with its own address for each language.' },
      { title: 'Security and launch', text: 'Logins protected against password guessing, hosting, .dz and .pt domains, and the site’s emails.' },
    ],
    detailsLabel: 'Attention to detail',
    detailsTitle: 'What you do not see, but what matters.',
    details: [
      {
        title: 'Links that never decide on their own',
        text: 'Email providers open links by themselves to check them. A “Confirm” link that acted on opening would approve a table nobody decided on. So every link opens a page that asks for one last confirmation.',
      },
      {
        title: 'A night ends at 6 a.m.',
        text: 'A table booked for 1 a.m. belongs to the previous evening. The site works this out on its own, so the team always sees the right night.',
      },
    ],
    resultLabel: 'The result',
    result: 'The website is live at pianopiano.dz. The team runs its bookings and its menu on its own, without needing a developer.',
    images: {
      booking: 'Booking page of the Piano Piano website',
      mobile: 'Home page of the Piano Piano website on a phone',
      bookingMobile: 'Choosing a space on the booking page, on a phone',
      venue: 'The bar set up in a Volkswagen van on the Piano Piano terrace, at night',
    },
    back: 'All projects',
  },

  cta: {
    title: 'Got a project in mind?',
    text: 'Send me a couple of lines about what you want to build. I will reply with first ideas and a date for the study.',
    whatsapp: 'Message me on WhatsApp',
    email: 'Send an email',
    form: 'Request a study',
  },

  footer: {
    tagline: 'Freelance web developer based in Algiers, working with clients all over the world.',
    navTitle: 'Pages',
    contactTitle: 'Contact',
    elsewhereTitle: 'Elsewhere',
    rights: 'All rights reserved.',
  },

  contactPage: {
    title: 'Let’s talk about your project.',
    lead: 'Message me on WhatsApp or by email, or describe your project in the form. The study is free.',
    whatsappText: 'A message, a voice note or a call.',
    emailText: 'A detailed message, with your documents if needed.',
    formLabel: 'Form',
    formTitle: 'Request a project study.',
    formIntro: 'A few lines are enough. Then:',
    steps: [
      'I read your request carefully.',
      'I reply with first ideas and a date for the study.',
      'After the study, you receive a fixed price, agreed before we start.',
    ],
    fields: {
      name: 'Your name',
      email: 'Your email',
      whatsapp: 'Your WhatsApp number',
      optional: 'optional',
      needs: 'What you need',
      other: 'Something else',
      message: 'Your project',
      messageHint: 'Your business, what you want, and your deadline if you have one.',
      trap: 'Leave this field empty',
    },
    submit: 'Send my request',
    privacy: 'Your details stay between us and are only used to reply to you.',
  },

  thanks: {
    label: 'Request sent',
    title: 'Thank you, your request has arrived.',
    text: 'I will read it and reply with first ideas and a date for the study.',
    home: 'Back to home',
    work: 'See my work',
  },

  demoBanner: {
    label: 'Demo',
    text: 'Fictional business. Website designed by Klaa Raéd, no data is sent.',
    back: 'Back to portfolio',
  },

  notFound: {
    title: 'This page does not exist.',
    text: 'The link may be outdated, or the address may contain a typo.',
    back: 'Back to home',
  },
};
