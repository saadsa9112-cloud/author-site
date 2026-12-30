/**
 * =============================================================================
 * CENTRAL AUTHOR WEBSITE CONFIGURATION
 * Everything shown across this website is defined in this single file.
 * You can edit this file directly OR click "Studio Editor" in the website
 * footer to customize text, books, and Amazon links live in your browser.
 * =============================================================================
 */

export const defaultSiteConfig = {
  brand: {
    name: 'KYLE WEST',
    monogram: 'K',
    role: 'Novelist · Essayist · Storyteller',
    imprint: 'Kyle West Literary Editions',
    location: 'London · Bloomsbury',
    email: 'hello@kylewestbooks.com',
    heroBadge: 'COLLECTOR ARCHIVE · MMXXVI',
    heroEyebrow: 'WHERE SILENCE BECOMES STORY',
    heroHeadline: 'Worlds Written in Ink & Gold',
    heroSubheadline:
      'Step inside the literary universe of Kyle West — atmospheric fiction, meditative essays, and finely bound stories crafted to linger long after the final page.',
    primaryCta: 'Explore the Collection',
    secondaryCta: 'Meet the Author',
  },

  author: {
    heading: 'The Voice Behind the Ink',
    eyebrow: 'ABOUT THE AUTHOR',
    portrait: '/images/author-portrait.svg',
    quote:
      'Every book is a lantern lowered into a quiet dark room. You write not to explain the shadows, but to give them shape.',
    bio: [
      'Kyle West is a novelist and essayist whose work lingers at the crossroads of memory, architecture, and quiet human longing. Raised between rain-washed coastal towns and vast inland libraries, every manuscript begins as a handwritten fragment pressed inside linen notebooks.',
      'Across five published titles translated into nine languages, Kyle West crafts slow-burning literary worlds defined by lyrical restraint, atmospheric tension, and unforgettable characters navigating turning points of history and heart.',
    ],
    stats: [
      { value: '05', label: 'Published Titles' },
      { value: '09', label: 'Languages' },
      { value: '180K+', label: 'Readers Worldwide' },
      { value: '12', label: 'Literary Honors' },
    ],
    signature: 'Kyle West',
  },

  craft: {
    eyebrow: 'THE CRAFT & PHILOSOPHY',
    heading: 'How Every World Is Defined',
    subtitle:
      'Four pillars shape every chapter — balancing emotional stillness with architectural storytelling.',
    pillars: [
      {
        index: 'I',
        title: 'Atmospheric Worldbuilding',
        description:
          'From lantern-lit harbors to monolithic glass libraries, settings breathe like living characters shaped by weather, time, and memory.',
        accent: '#d4af6a',
      },
      {
        index: 'II',
        title: 'Lyrical Restraint',
        description:
          'Every sentence earns its silence. Prose is sculpted to feel tactile and unhurried, leaving deliberate space for the reader to inhabit.',
        accent: '#c48f65',
      },
      {
        index: 'III',
        title: 'Enduring Human Truths',
        description:
          'Beneath speculative edges and historical backdrops lie intimate portraits of grief, devotion, ambition, and the courage to begin again.',
        accent: '#b4655c',
      },
      {
        index: 'IV',
        title: 'Collector Aesthetics',
        description:
          'Each edition is conceived as a physical keepsake — thoughtfully paced, chaptered with rhythm, and paired with evocative visual identity.',
        accent: '#6f9b8c',
      },
    ],
  },

  /**
   * BOOKS COLLECTION
   * Replace `amazonUrl` with your real Amazon product URL for each title.
   * When a reader clicks "Want to Buy" / "Buy on Amazon", they are redirected there.
   */
  books: [
    {
      id: 'lanterns-over-nocturne',
      title: 'Lanterns Over Nocturne',
      subtitle: 'A Novel of Tidal Memory',
      author: 'Kyle West',
      genre: 'Literary Fiction',
      year: '2026',
      pages: '368',
      rating: '4.9',
      reviews: '2,418',
      isbn: '978-1-958240-11-4',
      format: 'Hardcover · Kindle · Audio',
      price: '£24.00',
      coverImage: '/images/cover-nocturne.jpg',
      spineColor: '#101828',
      accentColor: '#d4af6a',
      badge: 'New Release',
      shortAbout:
        'When a retired cartographer discovers a row of brass lanterns burning over a vanished harbor, he must trace seven forgotten letters before the tide erases every name.',
      hookLine: '“Some lights do not guide you home; they remind you who waited.”',
      amazonUrl: 'https://www.amazon.co.uk/s?k=Lanterns+Over+Nocturne+book',
    },
    {
      id: 'the-glass-hourglass',
      title: 'The Glass Hourglass',
      subtitle: 'Chronicles of Borrowed Time',
      author: 'Kyle West',
      genre: 'Speculative Fiction',
      year: '2024',
      pages: '412',
      rating: '4.8',
      reviews: '4,892',
      isbn: '978-1-958240-08-4',
      format: 'Hardcover · Paperback · Kindle',
      price: '£26.00',
      coverImage: '/images/cover-glass-empire.svg',
      spineColor: '#171310',
      accentColor: '#e2b974',
      badge: 'Bestseller',
      shortAbout:
        'In a city where memories can be traded like currency inside sealed glass vessels, an apprentice archivist steals a forbidden hour that rewrites her family’s past.',
      hookLine: '“Time never vanishes. It simply changes hands.”',
      amazonUrl: 'https://www.amazon.co.uk/s?k=The+Glass+Hourglass+book',
    },
    {
      id: 'ash-and-crimson-silk',
      title: 'Ash & Crimson Silk',
      subtitle: 'Letters from the Winter Court',
      author: 'Kyle West',
      genre: 'Historical Drama',
      year: '2023',
      pages: '324',
      rating: '4.9',
      reviews: '3,104',
      isbn: '978-1-958240-05-3',
      format: 'Hardcover · Kindle · Audio',
      price: '£22.50',
      coverImage: '/images/cover-ash-and-silk.svg',
      spineColor: '#1e1012',
      accentColor: '#c95c5c',
      badge: 'Award Finalist',
      shortAbout:
        'An intimate tapestry of love and survival told through silk-wrapped dispatches smuggled out of a burning royal conservatory during the last winter of an empire.',
      hookLine: '“What survived the fire was softer than steel, and harder to break.”',
      amazonUrl: 'https://www.amazon.co.uk/s?k=Ash+and+Crimson+Silk+book',
    },
    {
      id: 'atlas-of-lost-stars',
      title: 'Atlas of Lost Stars',
      subtitle: 'Navigating the Unseen Sky',
      author: 'Kyle West',
      genre: 'Poetic Adventure',
      year: '2021',
      pages: '390',
      rating: '4.7',
      reviews: '2,875',
      isbn: '978-1-958240-03-9',
      format: 'Paperback · Kindle · Collector',
      price: '£21.00',
      coverImage: '/images/cover-cartography.svg',
      spineColor: '#0e1d1c',
      accentColor: '#7eb7a6',
      badge: 'Collector Pick',
      shortAbout:
        'Armed with a brass astrolabe inherited from an estranged father, a young astronomer sails beyond charted waters in search of a constellation erased from modern maps.',
      hookLine: '“Look long enough at the dark and it begins to answer in gold.”',
      amazonUrl: 'https://www.amazon.co.uk/s?k=Atlas+of+Lost+Stars+book',
    },
    {
      id: 'the-quiet-hours',
      title: 'The Quiet Hours',
      subtitle: 'Essays on Stillness & Craft',
      author: 'Kyle West',
      genre: 'Essays & Memoir',
      year: '2020',
      pages: '248',
      rating: '4.9',
      reviews: '1,960',
      isbn: '978-1-958240-01-5',
      format: 'Hardcover · Paperback · Kindle',
      price: '£19.50',
      coverImage: '/images/cover-quiet-hours.jpg',
      spineColor: '#131720',
      accentColor: '#d0ba96',
      badge: 'Reader Favorite',
      shortAbout:
        'Twenty-four luminous essays written at dawn — reflections on solitude, creative discipline, grief, and the quiet discipline required to notice beauty in ordinary days.',
      hookLine: '“Before the world wakes to ask what you built, ask what you felt.”',
      amazonUrl: 'https://www.amazon.co.uk/s?k=The+Quiet+Hours+book',
    },
  ],

  timeline: {
    eyebrow: 'LITERARY CHRONICLE',
    heading: 'Milestones Along the Page',
    entries: [
      {
        year: '2026',
        title: 'Lanterns Over Nocturne',
        detail:
          'Released globally in linen-bound collector hardcover and audio edition, debuting at #1 in Literary Fiction.',
      },
      {
        year: '2024',
        title: 'International Translation Deal',
        detail:
          'The Glass Hourglass acquired for translation across nine languages following its shortlisted recognition.',
      },
      {
        year: '2023',
        title: 'Winter Fellowship Residency',
        detail:
          'Awarded a six-month archival residency completing Ash & Crimson Silk amid historic manuscript vaults.',
      },
      {
        year: '2020',
        title: 'Debut: The Quiet Hours',
        detail:
          'Published the first collection of dawn essays, establishing a devoted global readership of artists and thinkers.',
      },
    ],
  },

  acclaim: {
    eyebrow: 'CRITICAL ACCLAIM',
    heading: 'Words from Readers & Critics',
    quotes: [
      {
        text: 'Kyle West writes with a rare painterly patience — every chapter feels less read than stepped inside.',
        source: 'The Literary Review',
        role: 'Lead Critic’s Selection',
      },
      {
        text: 'An astonishing achievement in atmosphere. Lanterns Over Nocturne stayed illuminated in my mind for weeks.',
        source: 'Clara Lindholm',
        role: 'Bestselling Novelist',
      },
      {
        text: 'A master of quiet devastation and luminous hope. Kyle West turns ordinary silence into timeless literature.',
        source: 'Meridian Arts Journal',
        role: 'Book of the Year Shortlist',
      },
    ],
    honors: [
      'Meridian Literary Prize',
      'Folio Reader’s Choice',
      'Nocturne Arts Fellowship',
      'International Book Guild',
    ],
  },

  events: {
    eyebrow: 'APPEARANCES & READINGS',
    heading: 'Upcoming Evenings',
    items: [
      {
        date: '14 FEB',
        city: 'London',
        venue: 'Daunt Books Marylebone',
        title: 'Evening Reading & Signing — Lanterns Over Nocturne',
      },
      {
        date: '28 FEB',
        city: 'London',
        venue: 'London Review Bookshop',
        title: 'In Conversation: Architecture of Memory',
      },
      {
        date: '19 MAR',
        city: 'Edinburgh',
        venue: 'St. Cecilia’s Hall',
        title: 'Chamber Reading & Collector Edition Showcase',
      },
    ],
  },

  socials: [
    { label: 'Amazon Author', url: 'https://www.amazon.co.uk/s?k=Kyle+West+books' },
    { label: 'Goodreads', url: 'https://www.goodreads.com/' },
    { label: 'Instagram', url: 'https://www.instagram.com/' },
    { label: 'X / Twitter', url: 'https://x.com/' },
  ],
};

export const STORAGE_KEY = 'kyle_west_author_site_config_v1';

export function loadSiteConfig() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultSiteConfig;
    const parsed = JSON.parse(raw);
    return {
      ...defaultSiteConfig,
      ...parsed,
      brand: { ...defaultSiteConfig.brand, ...(parsed.brand || {}) },
      author: { ...defaultSiteConfig.author, ...(parsed.author || {}) },
      craft: { ...defaultSiteConfig.craft, ...(parsed.craft || {}) },
      timeline: { ...defaultSiteConfig.timeline, ...(parsed.timeline || {}) },
      acclaim: { ...defaultSiteConfig.acclaim, ...(parsed.acclaim || {}) },
      events: { ...defaultSiteConfig.events, ...(parsed.events || {}) },
      books: Array.isArray(parsed.books) && parsed.books.length > 0 ? parsed.books : defaultSiteConfig.books,
      socials: Array.isArray(parsed.socials) ? parsed.socials : defaultSiteConfig.socials,
    };
  } catch {
    return defaultSiteConfig;
  }
}
