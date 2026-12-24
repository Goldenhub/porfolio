export type BackgroundEntry = {
  role: string;
  company: string;
  companyHref?: string;
  period: string;
  focus: string;
};

export const background: BackgroundEntry[] = [
  {
    role: 'Founding Engineer',
    company: 'Marrket Africa',
    companyHref: 'https://marrket.africa',
    period: '2026 - now',
    focus: 'WhatsApp commerce with LLM order parsing. 98% of orders need no human touch, and AI spend per order fell 75%',
  },
  {
    role: 'Fullstack Engineer',
    company: 'Celebut',
    companyHref: 'https://celebut.com/',
    period: '2025 - 2026',
    focus: 'Social celebration and digital gifting. Admin platform for 1,500+ users that made daily operations ~85% more efficient, and batched email jobs that cut peak server load ~25%',
  },
  {
    role: 'Co-founder',
    company: 'Billkit Solutions',
    companyHref: 'https://usebillkit.com',
    period: '2024 - now',
    focus: 'Utility payments. CI/CD that shortened release cycles ~40%, and production support resolving 95% of issues within 24 hours',
  },
  {
    role: 'Fullstack Developer',
    company: 'Cinfores Limited',
    companyHref: 'https://www.cinfores.com',
    period: '2020 - 2025',
    focus: 'Grew into leading the HealthTech team. Built a health management system that cut manual data errors ~40%, designed the engineering training curriculum and mentored 80+ developers',
  },
];
