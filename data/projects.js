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
    kicker: 'Real users',
    blurb: 'Products I built or led, used by real customers.',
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
    role: 'Frontend Developer – E-commerce',
    period: 'Jul 2021 – Mar 2024',
    badge: 'Rappi',
    badgeClass: 'bg-orange-500 text-white',
    image: 'assets/img/rappi-mitienda.webp',
    summary:
      'MiTienda is Rappi\'s storefront for merchants in Ecuador. I worked on the Ads & Sponsorships area — the surfaces where partners promote their products inside the app.',
    sections: [
      {
        heading: 'What I worked on',
        bullets: [
          'Designed and built the advertising module, which improved monetization and contributed to an estimated $2M increase in cash flow.',
          'Interfaces for high-traffic product listing and checkout flows, built for usability and conversion.',
          'Front-end performance work — code splitting, lazy loading and caching on high-load screens — plus interactive reporting interfaces.',
          'Refactored legacy code, documented components in Storybook, and led the migration to a micro-frontend architecture.',
        ],
      },
    ],
    tech: ['Angular', 'TypeScript', 'RxJS', 'Micro-frontends', 'Storybook'],
    links: [{ label: 'Visit MiTienda', url: 'https://mitienda.rappi.com.ec/', icon: 'fa-arrow-up-right-from-square' }],
  },
  {
    slug: 'factu',
    category: 'work-cases',
    title: 'Factu',
    tagline: 'CRM automation and front-end work for an e-invoicing company',
    company: 'Factu EC',
    role: 'PM & Front-End Developer',
    period: 'Jun – Jul 2021',
    badge: 'Factu EC',
    badgeClass: 'bg-blue-600 text-white',
    image: 'assets/img/factu-landing.webp',
    summary:
      'Factu is an electronic invoicing platform for Ecuadorian businesses. In a short engagement in mid-2021 I worked as PM and front-end developer: CRM tooling and automation for onboarding and lead follow-up, and upkeep of the Vue front end.',
    sections: [
      {
        heading: 'What I did',
        bullets: [
          'Organized, researched and implemented CRM tools to automate onboarding and customer success.',
          'Built Bitrix24 automations that streamlined customer lead management and cut manual follow-up work.',
          'Maintained the front end in Vue.',
        ],
      },
    ],
    tech: ['Vue', 'Bitrix24', 'CRM automation', 'Project Management'],
    links: [{ label: 'Visit Factu', url: 'https://factu.com.ec/', icon: 'fa-arrow-up-right-from-square' }],
  },
  {
    slug: 'yaesta',
    category: 'work-cases',
    title: 'YaEsta.com',
    tagline: 'E-commerce front end built for usability',
    company: 'YaEsta',
    role: 'Front End Developer',
    period: 'Jan 2015 – Feb 2016',
    badge: 'YaEsta',
    badgeClass: 'bg-emerald-600 text-white',
    image: 'assets/img/yaesta-logo.webp',
    imageFit: 'contain',
    summary:
      'YaEsta is an Ecuadorian e-commerce marketplace. I built its user interfaces with a focus on usability and responsive design, and produced social creatives to bring traffic in.',
    sections: [
      {
        heading: 'What I worked on',
        bullets: [
          'User interfaces for the e-commerce platform, focused on usability and responsive design.',
          'Visual assets for social media and marketing campaigns, supporting brand visibility and engagement.',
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
    role: 'Full-Stack Owner',
    period: '2024',
    badge: 'Freelance',
    image: 'assets/img/mi-encarguito.webp',
    summary:
      'An on-demand delivery platform. I developed and deployed the web application end to end — system architecture, backend, frontend and infrastructure.',
    sections: [
      {
        heading: 'What I built',
        bullets: [
          'System architecture, backend and infrastructure, owned and deployed end to end.',
          'Order management screens for creating, editing and tracking shipments.',
          'Real-time tracking views that stay readable on low-end mobile devices.',
          'Responsive, performance-conscious pages across the whole flow.',
        ],
      },
    ],
    tech: ['React', 'CSS', 'Figma', 'GitHub'],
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
    image: 'assets/img/fz-seguros.webp',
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
  {
    slug: 'llama-corp',
    category: 'work-cases',
    title: 'Llama Corp',
    tagline: 'An online store for hand-knit alpaca sweaters, shipping across the U.S.',
    company: 'Client',
    role: 'Developer & Store Operator',
    period: '2026 – present',
    badge: 'LIVE',
    image: 'assets/img/llama-corp.webp',
    imagePosition: 'top',
    summary:
      'Llama Corp sells alpaca sweaters, hoodies and accessories knit by hand by women artisans in Ecuador and Peru, to customers in the United States. I built the store and keep running it — catalog, payments, shipping and the day-to-day work of a shop in season.',
    sections: [
      {
        heading: 'What I built',
        bullets: [
          'The WordPress and WooCommerce store end to end — catalog, product categories, sizes, cart and checkout.',
          'Card payments through Stripe.',
          'Shipping rules and store policy: free U.S. shipping over $100, 30-day returns, size and care guides.',
        ],
      },
      {
        heading: 'How I run it',
        bullets: [
          'Ongoing operations: products, pages, SEO and orders, kept current through the selling season.',
          'AI tooling over the store — Claude connected through MCP to read and update products, pages and SEO directly.',
        ],
      },
    ],
    tech: ['WordPress', 'WooCommerce', 'Stripe', 'Claude · MCP', 'E-commerce'],
    links: [{ label: 'Visit Llama Corp', url: 'https://llamacorporation.shop/', icon: 'fa-arrow-up-right-from-square' }],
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
    company: 'Side project',
    role: 'Project Manager & Technical Lead',
    period: '2025 – present',
    badge: 'NEW',
    badgeClass: 'bg-yellow-400 text-yellow-900',
    featured: true,
    image: 'assets/img/cajasmart.webp',
    imagePosition: 'top',
    summary:
      'Cash and order management software for coffee shops and restaurants. I led a team of 5 developers on the web app, owned product planning and the end-to-end architecture, and coordinated development directly with active customers.',
    sections: [
      {
        heading: 'What it does',
        bullets: [
          'Order taking and checkout tuned for speed at the counter.',
          'Sales workflows, financial control and customer service in one place.',
          'Interface designed for staff with no technical background and no training budget.',
        ],
      },
      {
        heading: 'How I led it',
        bullets: [
          'Led a team of 5 developers, working in Scrum.',
          'Product planning and end-to-end technical architecture.',
          'Development coordinated directly with active customers.',
        ],
      },
    ],
    tech: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Docker', 'Dokku', 'Tailwind CSS'],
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
    image: 'assets/img/autojobfinder-mcp.webp',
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
    company: 'Capstone project',
    role: 'Creator & Engineer',
    period: 'Sep 2026 – present',
    badge: 'Claude Vision',
    meta: [['Built for', 'PartGram (platform)']],
    image: 'assets/img/video-scoring-review-card.webp',
    video: 'assets/partgram-scale-review.mp4',
    videoCaption: 'Demo, 1:56 — from building the campaign dataset to the AI review card and the recap video, narrated by me.',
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
    company: 'Side project',
    role: 'Team Lead & Project Manager',
    period: 'Sep 2021 – Jan 2022',
    badge: 'Computer Vision',
    badgeClass: 'bg-blue-600 text-white',
    tags: ['AI'],
    featured: true,
    image: 'assets/img/plant-scanner.webp',
    summary:
      'A computer-vision system that detects plants from a photo and retrieves information about them, with a backend supporting a mobile app. I led a team of 3 engineers across research, development and delivery.',
    sections: [
      {
        heading: 'How it is put together',
        bullets: [
          'A reinforcement-learning algorithm for plant detection, reaching 95%+ accuracy, including human validation.',
          'React Native client that captures the photo and shows the match.',
          'Node.js GraphQL API in front of MongoDB for plant data and scan history.',
          'A separate admin front-end for curating the plant catalog.',
        ],
      },
    ],
    tech: ['Reinforcement learning', 'Computer vision', 'React Native', 'GraphQL', 'Node.js'],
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
    image: 'assets/img/what-to-watch.webp',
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
    image: 'assets/img/product-management.webp',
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
    image: 'assets/img/coffee-cashier.webp',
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
    company: 'Side project',
    role: 'Tech Lead & Producer',
    period: 'Nov 2024 – Jan 2025',
    featured: true,
    dark: true,
    image: 'assets/img/infernal-retribution-cover.webp',
    video: 'assets/infernal-retribution-trailer.mp4',
    videoCaption: 'Prototype trailer, 1:04 — work in progress, everything may change.',
    videoVertical: 'assets/infernal-retribution-trailer-vertical.mp4',
    videoVerticalPoster: 'assets/img/infernal-retribution-trailer-vertical.webp',
    videoVerticalCaption: 'Prototype trailer, 0:59 — work in progress, everything may change.',
    ribbon: 'Funded · $10K',
    award: {
      icon: 'fa-award',
      title: 'Awarded a $10,000 government grant for development',
      text: 'The project was selected for funding, which covers development of the game.',
    },
    meta: [['Team', '6'], ['Funding', '$10,000 government grant']],
    summary:
      'A fast-paced roguelike inspired by Dante\'s Divine Comedy, with intense combat, strategic progression and a heritage system. I led a multidisciplinary team of 6 — technical direction and production planning — and the project was awarded a $10,000 government grant for development.',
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
      {
        heading: 'My role',
        bullets: [
          'Tech Lead & Producer for a multidisciplinary team of 6.',
          'Technical direction and production planning, in Unity and C#.',
          'Took the project to a $10,000 government development grant.',
        ],
      },
    ],
    tech: ['Unity', 'C#', 'Blender', 'Adobe Creative Suite'],
    links: [],
  },
];

module.exports = { categories, projects };
