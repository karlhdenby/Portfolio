// All site copy lives here. Edit this file to update the portfolio.
// Links marked TODO were not on the resume text — fill in the real URLs.

export const profile = {
  name: 'Karl Denby',
  role: 'Full-Stack Software Engineer',
  location: 'Seattle, WA',
  email: 'karlhdenby@gmail.com',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://karldenby.com', // TODO: set real domain
  tagline:
    'I build web apps for retail teams and small businesses with React, TypeScript, Next.js and PostgreSQL.',
  summary: [
    'I’m a full-stack software engineer. I’ve shipped internal web apps for an 8,000-employee retailer and co-founded a web studio that builds sites and storefronts for small businesses.',
    'At Zumiez, I rebuilt a legacy enterprise IT portal and a 15-year-old store dashboard as modern React apps, and helped the development team build an alternate OMS frontend. I know retail and POS from both sides: writing the code, and supporting the people who use it.',
  ],
  stats: [
    { value: '8,000+', label: 'employees supported' },
    { value: '700', label: 'stores served' },
    { value: '15-yr', label: 'legacy app rebuilt' },
  ],
  links: {
    github: 'https://github.com/karlhdenby',
    linkedin: 'https://www.linkedin.com/in/karldenby', // TODO: confirm LinkedIn URL
    studio: 'https://evergreendigitalco.com',
  },
};

export type Job = {
  title: string;
  company: string;
  location: string;
  dates: string;
  href?: string;
  points: string[];
};

export const experience: Job[] = [
  {
    title: 'Co-Founder / Software Engineer',
    company: 'Evergreen Digital',
    location: 'Seattle, WA (Hybrid)',
    dates: 'May 2026 – Present',
    href: 'https://evergreendigitalco.com',
    points: [
      'Co-founded a web studio that designs, builds and maintains websites and storefronts for local small businesses.',
      'Build and deploy full-stack client sites with Next.js, TypeScript, Mantine UI, Prisma and PostgreSQL, hosted on Vercel.',
      'Delivered online storefronts and POS solutions that connect clients’ in-store and online sales.',
      'Gather requirements directly from business owners, turn them into designs, and iterate on feedback through launch.',
    ],
  },
  {
    title: 'Solutions Desk Analyst / IT Technician',
    company: 'Zumiez Home Office',
    location: 'Lynnwood, WA',
    dates: 'Apr 2025 – May 2026',
    points: [
      'Replaced a legacy Enterprise IT Portal (ASPX, IIS, VB) with a SharePoint + React + TypeScript app built within SharePoint’s security constraints.',
      'Rebuilt a 15-year-old store dashboard as a React + Redux single-page app, improving usability, performance and security.',
      'Helped design and build a custom web frontend used as an alternative OMS interface, giving internal teams faster workflows.',
      'Worked with the development team for 6+ months on OMS service integration, writing QA test cases for backend algorithms.',
      'Used AWS (EC2, S3, IAM, CloudWatch) for internal tooling, deployments and application support.',
      'Supported 8,000+ employees across 700 stores, 2 distribution centers and the home office, including POS, network and macOS/Windows issues.',
    ],
  },
  {
    title: 'IT Specialist',
    company: 'ATUS Help Desk, Western Washington University',
    location: 'Bellingham, WA',
    dates: 'Sep 2023 – Oct 2024',
    points: [
      'Resolved hardware, software and account issues for students, faculty and staff, including Jira and OneDrive access problems.',
    ],
  },
];

export type Project = {
  name: string;
  kind: string;
  description: string;
  highlights: string[];
  tags: string[];
  live?: string;
  code?: string;
};

export const projects: Project[] = [
  {
    name: 'ReLoved Gaming',
    kind: 'Client site · Retail',
    description:
      'Next.js site for a Seattle used-game and repair shop, with a product catalog and cart, repair services and pricing, and a contact form.',
    highlights: [
      'Internal inventory tool (/inventory/scan) for item intake',
      'Barcode scanning and barcode label printing',
    ],
    tags: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL'],
    live: undefined, // TODO: add live URL
    code: 'https://github.com/karlhdenby/Reloved-Website',
  },
  {
    name: 'Sarah Denby, Artist',
    kind: 'Client site · Portfolio',
    description:
      'Portfolio for a painter and sculptor: a filterable gallery of 50+ works with enlarged views, plus artist statement, CV and contact pages.',
    highlights: ['Filterable gallery of 50+ works', 'Enlarged image views'],
    tags: ['Next.js', 'TypeScript', 'Mantine UI'],
    live: undefined, // TODO: add live URL
    code: 'https://github.com/karlhdenby/Sarah-Denby-Website',
  },
  {
    name: 'Lenbaro',
    kind: 'Client site · Local services',
    description:
      'Site for a Camano Island detailing and pressure-washing business, with service pages, reviews and a detailed quote-request form.',
    highlights: ['Detailed quote-request form', 'Local SEO and structured data'],
    tags: ['Next.js', 'TypeScript', 'Mantine UI'],
    live: 'https://www.lenbaro.net',
    code: 'https://github.com/karlhdenby/Lenbaro',
  },
  {
    name: 'Tata’s Mexican Restaurant',
    kind: 'Concept · Restaurant',
    description:
      'Demo restaurant site with a menu, pickup ordering with add-to-order, specials and email signup.',
    highlights: ['Pickup ordering with add-to-order', 'Specials and email signup'],
    tags: ['Next.js', 'TypeScript'],
    live: undefined, // TODO: add live URL
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['JavaScript', 'TypeScript', 'Python', 'SQL'] },
  { group: 'Frontend', items: ['React', 'Next.js', 'Redux', 'Mantine UI'] },
  {
    group: 'Backend & data',
    items: ['Node.js', 'Express', 'Flask', 'Prisma', 'PostgreSQL', 'GraphQL'],
  },
  {
    group: 'Cloud & tools',
    items: ['AWS (EC2, S3, IAM, CloudWatch)', 'Vercel', 'Playwright', 'SharePoint'],
  },
];

export const education = [
  {
    school: 'App Academy',
    detail: 'Full-Stack Software Engineering',
    dates: 'Apr 2024 – Dec 2024',
  },
  {
    school: 'Western Washington University',
    detail: 'Computer Science coursework',
    dates: '2023 – 2024',
  },
];
