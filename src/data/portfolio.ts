export interface SocialProfile {
  id:
    | 'instagram'
    | 'github'
    | 'linkedin'
    | 'x'
    | 'youtube'
    | 'facebook'
    | 'linktree'
    | 'email';
  label: string;
  handle: string;
  href: string;
  ariaLabel: string;
  external: boolean;
}

export interface ProjectCaseStudy {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  image?: string;
  imageAlt?: string;
  stack: string[];
  problem: string;
  architecture: string;
  outcome: string;
  liveUrl?: string;
  repoUrl?: string;
  featured?: boolean;
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  company: string;
  location: string;
  summary: string;
  highlights: string[];
}

export const IDENTITY = {
  fullName: 'Hammad Mannan',
  shortName: 'Hammad',
  role: 'Front-End Web Developer & SaaS UI Engineer',
  location: 'Karachi, Pakistan',
  canonicalUrl: 'https://hammadmannan.netlify.app',
  email: 'thehammadmannan@gmail.com',
  bio: 'I design and engineer clean, minimalist SaaS interfaces and high-contrast web applications with React, Next.js, TypeScript, and Tailwind CSS — focused on clarity, speed, and scalable UI architecture.',
  availability: 'Available for SaaS & Front-End Engineering Roles',
  stats: [
    { value: '20+', label: 'Shipped Interfaces' },
    { value: '4', label: 'Multi-Tenant Portals' },
    { value: '1.5+', label: 'Years Experience' },
  ],
} as const;

export const SOCIAL_LINKS: SocialProfile[] = [
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@hammadmannan7',
    href: 'https://www.instagram.com/hammadmannan7',
    ariaLabel: 'Follow Hammad Mannan on Instagram',
    external: true,
  },
  {
    id: 'github',
    label: 'GitHub',
    handle: '@hammadmannan',
    href: 'https://github.com/hammadmannan',
    ariaLabel: 'Visit Hammad Mannan on GitHub',
    external: true,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'in/hammad-mannan',
    href: 'https://www.linkedin.com/in/hammad-mannan-777951275',
    ariaLabel: 'Connect with Hammad Mannan on LinkedIn',
    external: true,
  },
  {
    id: 'x',
    label: 'X',
    handle: '@thehammadmannan',
    href: 'https://x.com/thehammadmannan',
    ariaLabel: 'Follow Hammad Mannan on X',
    external: true,
  },
  {
    id: 'youtube',
    label: 'YouTube',
    handle: 'YouTube Channel',
    href: 'https://www.youtube.com/channel/UCju0a4NLzv5Dg4_wp4GRRNg',
    ariaLabel: 'Subscribe to Hammad Mannan on YouTube',
    external: true,
  },
  {
    id: 'facebook',
    label: 'Facebook',
    handle: 'Facebook Profile',
    href: 'https://www.facebook.com/share/175e7yNabv/',
    ariaLabel: 'Connect with Hammad Mannan on Facebook',
    external: true,
  },
  {
    id: 'linktree',
    label: 'Linktree',
    handle: 'linktr.ee/hammadmannan',
    href: 'https://linktr.ee/hammadmannan',
    ariaLabel: 'View all links for Hammad Mannan on Linktree',
    external: true,
  },
  {
    id: 'email',
    label: 'Email',
    handle: 'thehammadmannan@gmail.com',
    href: 'mailto:thehammadmannan@gmail.com',
    ariaLabel: 'Send an email to Hammad Mannan',
    external: false,
  },
];

export const TECH_STACK = [
  { name: 'React', category: 'UI Library' },
  { name: 'Next.js', category: 'Full-Stack Framework' },
  { name: 'TypeScript', category: 'Type Safety' },
  { name: 'Tailwind CSS', category: 'Design Systems' },
  { name: 'Framer Motion', category: 'Micro-Interactions' },
  { name: 'Laravel', category: 'Backend & Inertia.js' },
  { name: 'GrapesJS', category: 'Visual Builders' },
] as const;

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'multi-tenant-food-delivery-saas',
    badge: 'Flagship SaaS',
    title: 'Multi-Tenant Food Delivery SaaS Platform',
    subtitle: 'Customer, Restaurant Owner, Partner & Rider Web Portals',
    image: '/images/restaurant-management-system-work.png',
    imageAlt: 'Multi-Tenant Food Delivery SaaS Platform dashboard interface built by Hammad Mannan',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Laravel', 'Inertia.js'],
    problem:
      'Multi-branch food delivery operators struggled with disconnected ordering apps, kitchen dashboards, partner tools, and rider dispatch views that lacked shared UI consistency.',
    architecture:
      'Architected four role-based web portals—Customer storefront, Restaurant Owner dashboard, Partner portal, and Rider/Delivery workspace—using reusable React + TypeScript primitives and Tailwind design tokens.',
    outcome:
      'Unified multi-tenant operations under one fast, responsive UI system with clear role permissions, predictable state flows, and mobile-ready order management.',
    repoUrl: 'https://github.com/hammadmannan',
    featured: true,
  },
  {
    id: 'automailer',
    badge: 'Automation Software',
    title: 'AutoMailer',
    subtitle: 'Email Automation, Outreach & Visual Template Builder',
    image: '/images/automailer-work.png',
    imageAlt: 'AutoMailer Smart Email Automation Suite interface built by Hammad Mannan',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Laravel', 'GrapesJS'],
    problem:
      'Outreach and operations teams needed an intuitive web platform to design responsive email templates and run automated sequences without wrestling with fragile HTML editors.',
    architecture:
      'Integrated a custom GrapesJS visual drag-and-drop template studio into a React, TypeScript, and Laravel workflow with reusable blocks, campaign scheduling, and recipient list views.',
    outcome:
      'Cut campaign setup time dramatically while giving non-technical teams clean, predictable email layouts and real-time outreach tracking.',
    repoUrl: 'https://github.com/hammadmannan',
    featured: true,
  },
  {
    id: 'dotgix-digital-and-saas',
    badge: 'Agency & Product UI',
    title: 'Dotgix Digital & Client SaaS Systems',
    subtitle: 'High-Contrast Web Platforms & Career Map Engineering',
    image: '/images/dotgix-work.png',
    imageAlt: 'Dotgix Technologies digital agency website engineered by Hammad Mannan',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    problem:
      'Global agency clients and Career Map product initiatives needed fast, conversion-focused web platforms that balanced refined typography with smooth interactive motion.',
    architecture:
      'Built modular Next.js and React frontends with semantic HTML, accessible navigation, adaptive light/dark styling, and GPU-accelerated Framer Motion micro-interactions.',
    outcome:
      'Delivered pixel-accurate production websites and SaaS interfaces with strong Core Web Vitals and maintainable component libraries.',
    repoUrl: 'https://github.com/hammadmannan',
  },
  {
    id: 'cyber-commerce',
    badge: 'E-Commerce',
    title: 'Cyber Commerce Storefront',
    subtitle: 'Responsive Product Discovery & Checkout Experience',
    image: '/images/e-commerce-wrok.png',
    imageAlt: 'Cyber Commerce responsive e-commerce storefront UI built by Hammad Mannan',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    problem:
      'Modern e-commerce storefronts often suffer from cluttered navigation, sluggish filtering, and inconsistent mobile checkout flows.',
    architecture:
      'Engineered a clean, responsive catalog and cart architecture in React and TypeScript with instant filtering, accessible product cards, and fluid layout transitions.',
    outcome:
      'Improved browsing clarity across 375px mobile, 768px tablet, and 1440px desktop breakpoints with zero layout shift.',
    repoUrl: 'https://github.com/hammadmannan',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'dotgix-frontend',
    period: '2024 — Present',
    role: 'Front-End Web Developer & SaaS UI Engineer',
    company: 'Dotgix Technologies',
    location: 'Karachi, Pakistan',
    summary:
      'Leading frontend UI architecture for multi-tenant SaaS products, client dashboards, and agency web platforms.',
    highlights: [
      'Built Customer, Restaurant Owner, Partner, and Rider web portals for a multi-tenant food delivery SaaS platform.',
      'Engineered AutoMailer outreach workflows and custom GrapesJS visual template editing modules.',
      'Established reusable React, TypeScript, and Tailwind CSS component systems focused on accessibility and speed.',
    ],
  },
  {
    id: 'dotgix-intern-careermap',
    period: '2024',
    role: 'Junior Front-End Developer (Intern) & Career Map',
    company: 'Dotgix Technologies / Career Map',
    location: 'Karachi, Pakistan',
    summary:
      'Progressed through intensive Career Map and frontend engineering work into full production SaaS delivery.',
    highlights: [
      'Developed modular React component libraries, responsive grids, and modern Tailwind CSS architecture.',
      'Collaborated with designers and Laravel backend engineers to ship 20+ responsive client interfaces.',
    ],
  },
];

export const AI_STARTER_PROMPTS = [
  "What is Hammad's tech stack?",
  'Tell me about his SaaS projects',
  'What did he build at Dotgix Technologies?',
  'How can I contact Hammad?',
] as const;
