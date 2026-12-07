/* ════════════════════════════════════════════════════════════════
   Single source of truth for every project on the site.
   Edit here, then run:  node build.js
   ════════════════════════════════════════════════════════════════ */

const categories = [
  {
    slug: 'work-cases',
    title: 'Work Cases',
    kicker: 'Inside the company',
    blurb: 'Products I built as part of an engineering team — Rappi, Factu, YaEsta and freelance clients.',
    icon: 'fa-briefcase',
    accent: 'indigo',
    gradient: 'from-indigo-600 to-blue-700',
  },
  {
    slug: 'products',
    title: 'Products',
    kicker: 'Real users, in production',
    blurb: 'Things I built and launched myself that people actually use day to day.',
    icon: 'fa-rocket',
    accent: 'emerald',
    gradient: 'from-emerald-500 to-teal-700',
  },
  {
    slug: 'lab',
    title: 'Lab',
    kicker: 'Built for the fun of it',
    blurb: 'Experiments, prototypes and weekend builds. No roadmap, no client — just curiosity.',
    icon: 'fa-flask',
    accent: 'cyan',
    gradient: 'from-cyan-500 to-sky-700',
  },
  {
    slug: 'games',
    title: 'Games',
    kicker: 'Side quest',
    blurb: 'Game design and development — mechanics, procedural systems, interactive storytelling.',
    icon: 'fa-gamepad',
    accent: 'violet',
    gradient: 'from-violet-600 to-fuchsia-700',
  },
];

const projects = [
  /* ─────────────── WORK CASES ─────────────── */
  {
    slug: 'mitienda',
    category: 'work-cases',
    title: 'MiTienda',
    tagline: 'Ads & Sponsorships surfaces for Rappi\'s merchant storefront',
    company: 'Rappi',
    role: 'Front-End Engineer',
    period: '2021 – 2023',
    badge: 'Rappi',
    badgeClass: 'bg-orange-500 text-white',
    image: 'MiTienda.png',
    summary:
      'MiTienda is Rappi\'s storefront for merchants in Ecuador. I worked on the Ads & Sponsorships area — the surfaces where partners promote their products inside the app.',
    sections: [
      {
        heading: 'What I worked on',
        bullets: [
          'Front-end feature development across the Ads & Sponsorships product area.',
          'Performance tuning on views that render large, frequently-updated product catalogs.',
          'Refactors to reduce duplicated UI logic and make new ad surfaces cheaper to add.',
          'Close collaboration with product and design on flows aimed at engagement and sales.',
        ],
      },
    ],
    tech: ['Angular', 'TypeScript', 'RxJS', 'SCSS', 'Micro-frontends'],
    links: [{ label: 'Visit MiTienda', url: 'https://mitienda.rappi.com.ec/', icon: 'fa-arrow-up-right-from-square' }],
  },
  {
    slug: 'factu',
    category: 'work-cases',
    title: 'Factu',
    tagline: 'Electronic invoicing for small businesses in Ecuador',
    company: 'Factu EC',
    role: 'Project Manager & Developer',
    period: '2020 – 2022',
    badge: 'Factu EC',
    badgeClass: 'bg-blue-600 text-white',
    image: 'factulanding.png',
    summary:
      'Factu is an electronic invoicing platform for Ecuadorian businesses. I wore two hats: I owned the roadmap and delivery, and I built the product alongside the team.',
    sections: [
      {
        heading: 'What I owned',
        bullets: [
          'The end-to-end billing flow, from issuing a document to delivering it to the customer.',
          'UI/UX decisions for a product used daily by non-technical business owners.',
          'Roadmap and delivery planning aligned to business outcomes rather than feature counts.',
          'Coordination between development, design and stakeholders.',
        ],
      },
    ],
    tech: ['Angular', 'Node.js', 'Express', 'MongoDB', 'Product Management'],
    links: [{ label: 'Visit Factu', url: 'https://factu.com.ec/', icon: 'fa-arrow-up-right-from-square' }],
  },
  {
    slug: 'yaesta',
    category: 'work-cases',
    title: 'YaEsta.com',
    tagline: 'E-commerce front-end built for conversion',
    company: 'YaEsta',
    role: 'Front-End Developer',
    period: '2019 – 2020',
    badge: 'YaEsta',
    badgeClass: 'bg-emerald-600 text-white',
    image: 'logo_yaesta.png',
    imageFit: 'contain',
    summary:
      'YaEsta is an Ecuadorian e-commerce marketplace. I built storefront UI with conversion as the target metric, and produced social creatives to bring traffic in.',
    sections: [
      {
        heading: 'What I worked on',
        bullets: [
          'Responsive storefront experiences across catalog, product and checkout surfaces.',
          'UI work aimed specifically at improving conversion rate, not just visual polish.',
          'Social media creatives to drive traffic into the store.',
        ],
      },
    ],
    tech: ['JavaScript', 'HTML/CSS', 'Responsive UI', 'E-commerce'],
    links: [{ label: 'Visit YaEsta', url: 'https://www.yaesta.com/', icon: 'fa-arrow-up-right-from-square' }],
  },
  {
    slug: 'mi-encarguito',
    category: 'work-cases',
    title: 'Mi Encarguito – Encomiendas',
    tagline: 'Courier platform with real-time order tracking',
    company: 'Freelance',
    role: 'Front-End Developer',
    period: 'Freelance',
    badge: 'Freelance',
    badgeClass: 'bg-purple-600 text-white',
    image: 'miEncarguito.png',
    summary:
      'A courier and parcel platform. I built the interface operators and customers use to manage orders and follow deliveries as they happen.',
    sections: [
      {
        heading: 'What I built',
        bullets: [
          'Order management screens for creating, editing and tracking shipments.',
          'Real-time tracking views that stay readable on low-end mobile devices.',
          'Responsive, performance-conscious pages across the whole flow.',
        ],
      },
    ],
    tech: ['React', 'JavaScript', 'Responsive UI', 'Real-time'],
    links: [{ label: 'Visit Mi Encarguito', url: 'https://encomiendas.miencarguito.com/', icon: 'fa-arrow-up-right-from-square' }],
  },
  {
    slug: 'fz-seguros',
    category: 'work-cases',
    title: 'FZ Seguros',
    tagline: 'Insurance brokerage site built to inform and capture leads',
    company: 'Freelance',
    role: 'Developer & Designer',
    period: 'Freelance',
    badge: 'Freelance',
    badgeClass: 'bg-indigo-600 text-white',
    image: 'fzSeguros.png',
    summary:
      'A marketing site for an insurance brokerage. Two jobs: explain the products clearly, and collect qualified leads without friction.',
    sections: [
      {
        heading: 'What I built',
        bullets: [
          'Clean, accessible pages that explain insurance products in plain language.',
          'Lead capture forms designed for completion, not for form length.',
          'Mobile-first layout — most of the traffic arrives from a phone.',
        ],
      },
    ],
    tech: ['HTML/CSS', 'JavaScript', 'Accessibility', 'Mobile-first'],
    links: [{ label: 'Visit FZ Seguros', url: 'https://fzseguros-aps.com/', icon: 'fa-arrow-up-right-from-square' }],
  },

  /* ─────────────── PRODUCTS ─────────────── */
  {
    slug: 'partgram',
    category: 'products',
    title: 'PartGram',
    tagline: 'A marketplace where creators get paid for the views they bring',
    company: 'PartGram',
    role: 'Founding Engineer',
    period: 'Launched June 2025',
    badge: 'LIVE',
    badgeClass: 'bg-green-500 text-white',
    featured: true,
    hero: { icon: 'fa-handshake', gradient: 'from-green-500 to-emerald-700' },
    summary:
      'PartGram connects Instagram and TikTok creators with brands. Creators earn based on the views their content actually generates; brands get authentic reach instead of guesswork. Launched June 2025.',
    sections: [
      {
        heading: 'What I built',
        bullets: [
          'The mobile app end to end — React Native and Expo, shipped to both stores.',
          'The Node.js backend: campaigns, creator matching, payouts and view accounting.',
          'The view-based earnings model that decides what a creator is owed for a post.',
          'Founding-engineer work beyond code: architecture, release process, and product calls.',
        ],
      },
    ],
    tech: ['React Native', 'Expo', 'Node.js', 'MongoDB', 'Founding Engineer'],
    links: [{ label: 'Visit PartGram', url: 'https://partgram.app/', icon: 'fa-arrow-up-right-from-square' }],
  },
  {
    slug: 'cajasmart',
    category: 'products',
    title: 'CajaSmart',
    tagline: 'Point of sale built for the speed of a real service counter',
    company: 'Independent',
    role: 'Creator & Engineer',
    period: '2025 – present',
    badge: 'NEW',
    badgeClass: 'bg-yellow-400 text-yellow-900',
    featured: true,
    image: 'screencapture-cajasmart-app-2026-08-02-14_54_12.png',
    imagePosition: 'top',
    summary:
      'Point-of-sale software for restaurants and cafés. The whole design constraint is that the person using it is busy, under pressure, and not technical — so every common action has to be fast and hard to get wrong.',
    sections: [
      {
        heading: 'What it does',
        bullets: [
          'Order taking and checkout tuned for speed at the counter.',
          'Built to keep working reliably through a full service shift.',
          'Interface designed for staff with no technical background and no training budget.',
        ],
      },
    ],
    tech: ['React Native', 'Node.js', 'MongoDB', 'Offline-first'],
    links: [],
  },
  {
    slug: 'autojobfinder-mcp',
    category: 'products',
    title: 'AutoJobFinder MCP',
    tagline: 'An MCP server that runs your job search from inside Claude',
    company: 'Open source',
    role: 'Creator',
    period: '2025',
    badge: 'OPEN SOURCE',
    badgeClass: 'bg-green-500 text-white',
    tags: ['AI'],
    featured: true,
    image: 'autojobfinder-mcp.png',
    imagePosition: 'top',
    hero: { icon: 'fa-robot', gradient: 'from-indigo-600 to-violet-700' },
    summary:
      'A local MCP server that organizes job applications. You connect it to Claude, and the model handles searching, resume tailoring and moving roles through the pipeline — while a UI keeps every application visible from saved to offer.',
    sections: [
      {
        heading: 'How it works',
        bullets: [
          'Exposes the job pipeline to Claude as MCP tools, so the AI can search, save and update roles.',
          'Resume tailoring per application, driven by the model against the job description.',
          'A tracking UI over the same data — saved, applied, interviewing, offer.',
          'Local-first: your applications and resume stay on your machine.',
        ],
      },
    ],
    tech: ['MCP', 'Claude', 'Node.js', 'Local-first'],
    links: [{ label: 'View repo', url: 'https://github.com/juanzjck/autojobfinder-mcp', icon: 'fa-brands fa-github' }],
  },

  /* ─────────────── LAB ─────────────── */
  {
    slug: 'partgram-video-scoring',
    category: 'lab',
    title: 'PartGram Video Scoring',
    tagline: 'Deciding which creator videos deserve ad budget — before any is spent',
    company: 'PartGram · Capstone',
    role: 'Creator & Engineer',
    period: '2026',
    badge: 'Claude Vision',
    meta: [['Part of', 'PartGram']],
    summary:
      'On PartGram, brands pay creators to post Instagram Reels, and the best organic performers then get paid ad budget. This project uses Claude to make that scale / don\'t-scale call before any budget goes out — and measures whether the call would have hit the brand\'s target customer-acquisition cost.',
    sections: [
      {
        heading: 'How the pipeline works',
        bullets: [
          'A FastAPI service takes a video to keyframes and a Whisper transcript, then has Claude vision score it against the brand brief.',
          'A review card puts the recommendation in front of a person: the model recommends, a reviewer decides, and every decision is logged.',
          'A collector pulls real Instagram reels, metrics and comments into the same dataset shape the pipeline reads.',
          'It started as a prompt-engineering study — five prompts scored against a rubric — and the winning prompt carried into the service.',
        ],
      },
      {
        heading: 'Calls built into the code',
        bullets: [
          'Blank is not zero: a metric Instagram doesn\'t return renders as "not available", never as 0.',
          'A rule guard overrides the model — under 48 hours old, under 1,000 reach, or a missing core metric goes to a human.',
          'Transcripts, on-screen text and comments are delimited, scanned and redacted for prompt injection before scoring.',
          'Real outcomes are locked with a hash before any score is viewed, so the evaluation can\'t be tuned to the answer.',
        ],
      },
    ],
    tech: ['Claude', 'Python', 'FastAPI', 'Whisper', 'Instagram Graph API'],
    links: [{ label: 'View repo', url: 'https://github.com/juanzjck/instagram-video-scoring-to-scale-with-ads', icon: 'fa-brands fa-github' }],
  },
  {
    slug: 'plantscanner',
    category: 'lab',
    title: 'PlantScanner',
    tagline: 'Point your camera at a plant, find out what it is',
    company: 'Personal',
    role: 'Full-Stack Developer',
    period: '2021',
    badge: 'Computer Vision',
    badgeClass: 'bg-blue-600 text-white',
    tags: ['AI'],
    featured: true,
    image: 'PlanScanner.png',
    summary:
      'Plant identification from a single photo. Built to learn how a computer-vision service behaves once it sits behind a real app with a real API and a real database.',
    sections: [
      {
        heading: 'How it is put together',
        bullets: [
          'React Native client that captures the photo and shows the match.',
          'Azure Cognitive Services for image recognition.',
          'Node.js GraphQL API in front of MongoDB for plant data and scan history.',
          'A separate admin front-end for curating the plant catalog.',
        ],
      },
    ],
    tech: ['Azure AI', 'React Native', 'GraphQL', 'Node.js', 'MongoDB'],
    links: [
      { label: 'Front-end', url: 'https://github.com/juanzjck/PlantScanner-admin', icon: 'fa-brands fa-github' },
      { label: 'Back-end', url: 'https://github.com/juanzjck/PlantScanner-back', icon: 'fa-brands fa-github' },
    ],
  },
  {
    slug: 'what-to-watch',
    category: 'lab',
    title: 'What To Watch',
    tagline: 'Movie discovery without the twenty-minute scroll',
    company: 'Personal',
    role: 'Developer',
    period: '2024',
    image: 'WhatTowatch.png',
    summary:
      'A small React app for finding a movie by preference instead of by endless scrolling. Built to keep the UI clean and the search instant.',
    sections: [
      {
        heading: 'What it does',
        bullets: [
          'Discover movies filtered by your preferences.',
          'Search across titles with immediate feedback.',
          'Deliberately minimal UI — no autoplay, no carousels, no noise.',
        ],
      },
    ],
    tech: ['React', 'Tailwind CSS', 'Vite'],
    links: [{ label: 'View project', url: 'https://what-to-watch-apxnnvxec-juanzjcks-projects.vercel.app/', icon: 'fa-arrow-up-right-from-square' }],
  },
  {
    slug: 'product-management',
    category: 'lab',
    title: 'Products Management',
    tagline: 'A CRUD interface for financial products, done properly',
    company: 'Personal',
    role: 'Developer',
    period: '2023',
    image: 'product-manager.png',
    summary:
      'A React interface for managing financial products — loans, cards, investments — with real-time updates. A small surface area used as an excuse to get the typing and state handling right.',
    sections: [
      {
        heading: 'What it does',
        bullets: [
          'Add, edit and list financial products (loans, cards, investments).',
          'Real-time updates across the list as records change.',
          'Fully typed with TypeScript end to end.',
        ],
      },
    ],
    tech: ['React', 'TypeScript'],
    links: [{ label: 'View repo', url: 'https://github.com/juanzjck/product-management', icon: 'fa-brands fa-github' }],
  },
  {
    slug: 'coffee-cashier',
    category: 'lab',
    title: 'Coffee Cashier',
    tagline: 'The small cashier app that became CajaSmart',
    company: 'Personal',
    role: 'Developer',
    period: '2024',
    image: 'CoffeCashier.png',
    summary:
      'A cashier app for a coffee shop: take an order, ring it up, close the sale. It started as a weekend build and turned into the idea that became CajaSmart.',
    sections: [
      {
        heading: 'What it does',
        bullets: [
          'Order entry and checkout for a single-counter coffee shop.',
          'Product catalog kept small and fast to navigate by touch.',
          'The prototype the CajaSmart product grew out of.',
        ],
      },
    ],
    tech: ['React Native', 'Node.js'],
    links: [],
  },

  /* ─────────────── GAMES ─────────────── */
  {
    slug: 'infernal-retribution',
    category: 'games',
    title: 'Infernal Retribution',
    tagline: 'A roguelike descent through Dante\'s nine circles',
    company: 'Personal',
    role: 'Design & Development',
    period: 'In development',
    badge: 'IN DEV',
    badgeClass: 'bg-orange-400 text-orange-900',
    featured: true,
    dark: true,
    image: 'portada-infernal-retriburion-5-1920x1080.png',
    ribbon: 'Funded · $10K',
    award: {
      icon: 'fa-award',
      title: 'Awarded a $10,000 development grant in Ecuador',
      text: 'The project was selected for funding, which covers development of the game.',
    },
    meta: [['Funding', '$10,000 grant · Ecuador']],
    summary:
      'A roguelike inspired by Dante\'s Divine Comedy. You descend the nine circles of Hell through procedurally generated runs, each circle carrying its own sin, its own enemies, and its own rewards. The project was awarded a $10,000 development grant in Ecuador.',
    sections: [
      {
        heading: 'Design pillars',
        bullets: [
          'Nine circles, each with a distinct sin theme driving its enemies and hazards.',
          'Procedural generation per run, so no two descents are laid out the same.',
          'Risk and reward tied to the sin of the circle you are currently in.',
          'Systems designed first, content built on top of them.',
        ],
      },
    ],
    tech: ['Roguelike', 'Procedural Generation', 'Game Design'],
    links: [],
  },
];

module.exports = { categories, projects };
