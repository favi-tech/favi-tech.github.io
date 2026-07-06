export interface SubdomainDefinition {
  id: string;
  title: string;
  description: string;
  highlights: string[];
}

export const subdomains: SubdomainDefinition[] = [
  {
    id: 'marketing',
    title: 'marketing.favitech.com',
    description:
      'A dedicated marketing subdomain for company news, campaigns, product positioning, and brand storytelling.',
    highlights: [
      'Campaign landing pages',
      'Featured case studies',
      'Email capture and leads',
    ],
  },
  {
    id: 'blog',
    title: 'blog.favitech.com',
    description:
      'A blog subdomain for thought leadership, product announcements, and technical articles from FaviTech.',
    highlights: [
      'Latest company stories',
      'Engineering deep dives',
      'Product release updates',
    ],
  },
  {
    id: 'portal',
    title: 'portal.favitech.com',
    description:
      'A secure portal subdomain for client access, account management, and support resources.',
    highlights: [
      'Client login',
      'Account dashboard',
      'Support guides and tickets',
    ],
  },
];
