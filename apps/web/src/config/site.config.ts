export const siteConfig = {
  name: 'Coding Pundit',
  shortName: 'Coding Pundit',
  description:
    'The official coding club of NIT Arunachal Pradesh — events, projects, and a community of student developers.',
  institute: 'National Institute of Technology, Arunachal Pradesh',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
  contactEmail: 'codingclub@nitap.ac.in',
  social: {
    github: 'https://github.com/',
    instagram: 'https://instagram.com/',
    linkedin: 'https://linkedin.com/',
  },
} as const;
