export type Project = {
  title: string;
  category: string;
  description: string;
  href: string;
  tags: string[];
  outcome?: string;
  featured?: boolean;
  brief?: string;
};

export const projects: Project[] = [
  {
    title: 'Marrket Africa',
    category: 'WhatsApp commerce',
    description:
      'As founding engineer, I built a WhatsApp grocery platform with no app to install. An LLM pipeline turns handwritten or typed lists into priced orders, with automatic payment reconciliation and refunds, and picker and rider dispatch.',
    href: 'https://marrket.africa',
    tags: ['WhatsApp Business API', 'Gemini LLM', 'Payments', 'NestJS', 'MongoDB'],
    outcome: '98% zero-touch orders',
    featured: true,
  },
  {
    title: 'Heirmpire Real Estate',
    category: 'Financial services · Real estate',
    description:
      'A real-estate investment platform: KYC onboarding, wallet funding, project subscriptions and payouts, run from an admin console with role-based approvals, compliance checks and live transaction monitoring.',
    href: 'https://heirmpire.app',
    tags: ['Financial services', 'KYC', 'RBAC', 'NestJS', 'MongoDB'],
    featured: true,
  },
  {
    title: 'Billkit',
    category: 'Payments & Back-Office Infrastructure',
    description:
      'Utility payments infrastructure: automated processing, instant confirmations and back-office tracking, with CI/CD and production support built in.',
    href: 'https://usebillkit.com',
    tags: ['Payments', 'CI/CD', 'Production support'],
    outcome: '~40% faster releases',
    brief: 'Co-founder. Utility bill payments, with 95% of user issues resolved within 24 hours',
  },
  {
    title: 'Fuunds',
    category: 'Financial services · Creator funding',
    description:
      'A platform for discovering Nigerian-made products and funding the people behind them. Creators sign in with GitHub, prove they own their domain with a DNS record and receive payouts to their bank account; backers need no account.',
    href: 'https://usefuunds.com',
    tags: ['Payments', 'Creator payouts', 'DNS verification'],
    brief: 'Discover Nigerian-made products and fund the creators behind them, no account needed',
  },
  {
    title: 'CyberEx',
    category: 'Financial services · Contract backend',
    description:
      'Built the CMS backend for a payments company’s website inside an inherited NestJS monolith: XSS-safe content, spam-resistant contact handling, queued emails and 9 new RBAC permissions, verified by ~90 end-to-end checks.',
    href: 'https://cyberextech.com/',
    tags: ['NestJS', 'PostgreSQL', 'Prisma', 'BullMQ'],
    featured: true,
  },
  {
    title: 'Fileway',
    category: 'Open source · Storage',
    description:
      'Store files on local disk, Amazon S3, Cloudflare R2, Google Cloud Storage, Azure Blob, Supabase or Cloudinary through one small TypeScript API, without writing provider-specific code. Fileway is a zero-dependency storage engine built on Web Standards, with streaming operations and integrity checks.',
    href: 'https://usefileway.dev',
    tags: ['TypeScript', 'Web Standards', 'Open source'],
    outcome: 'Zero dependencies',
    brief: 'One API for local, S3/R2, GCS, Azure, Supabase and Cloudinary storage',
  },
  {
    title: 'Mongeesy',
    category: 'Open source · Learning',
    description:
      'A zero-setup, browser-native playground for learning MongoDB. Write queries and aggregation pipelines, see results instantly, and practice document modelling without any database setup.',
    href: 'https://mongeesy.vercel.app',
    tags: ['MongoDB', 'Learning', 'In-browser MongoDB shell'],
    outcome: 'Zero setup',
    brief: 'Browser-native playground for learning MongoDB queries',
  },
  {
    title: 'Amysos Holdings',
    category: 'Corporate web platform',
    description:
      'Led the build for Prena Resources Limited from technical direction through deployment using Next.js and Sanity CMS, with technical SEO baked in.',
    href: 'https://amysosholdings.org',
    tags: ['Lead developer', 'Next.js', 'Sanity CMS', 'Technical SEO'],
    brief: 'Next.js and Sanity CMS platform for Prena Resources',
  },
];
