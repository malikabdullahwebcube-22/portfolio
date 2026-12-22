export const PROFILE = {
  name: 'Malik Abdullah',
  initials: 'MA',
  role: 'Full Stack Developer',
  specialty: 'MERN | Shopify Apps',
  location: 'Karachi, Sindh, Pakistan',
  availability: 'Available for Remote & Full-Time',
  phone: '+92 316 1611692',
  email: 'malikabdullahkhan233@gmail.com',
  linkedin: 'https://www.linkedin.com/in/malik-muhammad-abdullah-khan-69b281455/',
  headline: 'Building Scalable Multi-Tenant SaaS & Shopify Apps.',
  summary:
    'Full Stack Developer with 1+ year of professional experience shipping production SaaS applications end-to-end. Skilled in JavaScript, React.js, Next.js, Node.js, Express.js, Prisma ORM and PostgreSQL, with hands-on expertise in Shopify app development, REST API design, webhooks and AI integrations.',
};

export const STATS = [
  { label: 'Production SaaS', value: '1+ Year', detail: 'End-to-end shipping' },
  { label: 'Live Shopify Apps', value: '2 Apps', detail: 'Multi-tenant architecture' },
  { label: 'Core Stack', value: 'MERN + SQL', detail: 'React, Next, Node, Prisma' },
  { label: 'Current Role', value: 'US Remote', detail: 'Web Cube Technologies' },
];

export const EXPERIENCE = [
  {
    role: 'Shopify Developer (Full-time)',
    company: 'Web Cube Technologies',
    location: 'United States (Remote)',
    period: 'Oct 2025 – Present',
    highlights: [
      {
        product: 'Paydrop Digital Downloads',
        stack: ['React.js', 'Node.js', 'Express.js', 'Shopify API', 'Polaris', 'Prisma', 'PostgreSQL', 'Google Cloud Storage'],
        description:
          'Production Shopify app for automated digital product delivery featuring time-limited signed URLs, slot-based file version history with buyer email alerts, and real-time order and refund webhook handling.',
      },
      {
        product: 'Paydrop Licenses',
        stack: ['JavaScript', 'React.js', 'Node.js', 'Express.js', 'Polaris', 'Prisma', 'PostgreSQL', 'UI Extensions'],
        description:
          'Multi-tenant Shopify software licensing SaaS app enabling merchants to generate and manage product license keys, enforce per-device activation limits via a public REST API, and display keys through Checkout, Customer Account and Theme App Extensions.',
      },
    ],
  },
];

export const PROJECTS = [
  {
    id: 'paydrop-licenses',
    title: 'Paydrop Licenses',
    subtitle: 'Multi-Tenant Shopify Software Licensing SaaS',
    role: 'Shopify App Developer',
    badge: 'Production SaaS',
    accent: 'emerald',
    stack: ['React.js', 'Node.js', 'Express.js', 'Prisma', 'PostgreSQL', 'Liquid', 'UI Extensions'],
    summary:
      'A multi-tenant licensing engine for Shopify merchants to generate, distribute, validate, and revoke software license keys across Checkout, Customer Accounts, and Storefronts.',
    bullets: [
      'Built a public licensing REST API (/activate, /validate, /deactivate, /status, /renew) with SHA-256 device fingerprint tracking to enforce per-device activation limits, expiry rules and renewals using Prisma.',
      'Developed Checkout UI, Customer Account UI and Theme App Extensions (Liquid, JavaScript, CSS) so buyers can preview and manage license keys across checkout and storefront portals.',
      'Implemented order and refund webhook handlers for automated key generation, renewal tracking and instant revocation, plus internal APIs to sync licensing rules with the sister Digital Downloads and Subscriptions apps.',
    ],
    architecture: {
      endpoints: ['/activate', '/validate', '/deactivate', '/status', '/renew'],
      security: 'SHA-256 Device Fingerprinting + Instant Refund Revocation',
      extensions: ['Checkout UI Extension', 'Customer Account UI', 'Theme App Extension'],
    },
  },
  {
    id: 'paydrop-downloads',
    title: 'Paydrop Digital Downloads',
    subtitle: 'Automated Digital Product Delivery for Shopify',
    role: 'Shopify App Developer',
    badge: 'Production SaaS',
    accent: 'cyan',
    stack: ['React.js', 'Node.js', 'Express.js', 'Prisma', 'PostgreSQL', 'Google Cloud Storage', 'Liquid'],
    summary:
      'High-reliability digital asset delivery platform with Google Cloud Storage signed URLs, transactional file versioning, and instant refund protection.',
    bullets: [
      'Built slot-based file version history with one-click version restore using Prisma transactions, automatically emailing all previous buyers when a version is updated.',
      'Implemented refunds/create webhook handlers for full and partial line-item refunds that instantly revoke download links, expire active signed URLs and send deactivation emails.',
      'Developed a Shopify Theme App Extension (Liquid, JavaScript, CSS) that embeds a customer downloads portal directly into merchant storefronts.',
    ],
    architecture: {
      endpoints: ['webhooks/orders/create', 'webhooks/refunds/create', 'GCS Signed URLs'],
      security: 'Time-Limited Signed URLs + Atomic Prisma Transactions',
      extensions: ['Storefront Downloads Portal (Liquid)', 'Automated Buyer Email Alerts'],
    },
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'frontend',
    label: 'Frontend & UI',
    items: ['React.js', 'Next.js', 'Tailwind CSS', 'Shopify Polaris', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Liquid'],
  },
  {
    id: 'backend',
    label: 'Backend & Architecture',
    items: ['Node.js', 'Express.js', 'REST APIs', 'Webhooks', 'Prisma ORM', 'Multi-tenant Architecture', 'AI Integration', 'SQL'],
  },
  {
    id: 'shopify',
    label: 'Shopify Ecosystem',
    items: ['Shopify App Development', 'Shopify API', 'Checkout UI Extensions', 'Account UI Extensions', 'Theme App Extensions'],
  },
  {
    id: 'databases',
    label: 'Databases & Cloud',
    items: ['PostgreSQL', 'MongoDB', 'Google Cloud Storage', 'Git', 'GitHub'],
  },
];

export const EDUCATION = [
  {
    degree: 'Bachelor of Computer Science',
    institution: 'Virtual University, Karachi, Pakistan',
    period: 'In Progress',
    status: 'Ongoing',
  },
  {
    degree: 'Higher Diploma in Software Engineering (Information Technology)',
    institution: 'Aptech, Shahrah-e-Faisal, Karachi, Pakistan',
    period: 'Apr 2024',
    status: 'Completed',
  },
  {
    degree: 'Matriculation, Science',
    institution: 'St John High School, Karachi, Pakistan',
    period: '2017 – 2019',
    status: 'Completed',
  },
];
