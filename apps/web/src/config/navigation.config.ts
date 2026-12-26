import type { NavGroup, NavItem } from '../types/navigation.types';

export const primaryNav: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Learn', href: '/learn' },
  { label: 'Practice', href: '/practice', relatedPaths: ['/submissions'] },
  { label: 'About', href: '/about', relatedPaths: ['/core-team'] },
  { label: 'Events', href: '/events' },
  { label: 'News', href: '/news' },
  { label: 'Contests', href: '/contests' },
  { label: 'Community', href: '/community' },
];

export const accountNav = {
  login: { label: 'Log in', href: '/login' },
  signup: { label: 'Join the club', href: '/signup' },
} satisfies Record<string, NavItem>;

export const footerNav: NavGroup[] = [
  {
    title: 'Explore',
    items: [
      { label: 'Learn', href: '/learn' },
      { label: 'Practice', href: '/practice' },
      { label: 'Contests', href: '/contests' },
      { label: 'Events', href: '/events' },
      { label: 'News', href: '/news' },
    ],
  },
  {
    title: 'Club',
    items: [
      { label: 'About', href: '/about' },
      { label: 'Core team', href: '/core-team' },
      { label: 'Community', href: '/community' },
      { ...accountNav.signup, audience: 'guest' },
      { ...accountNav.login, audience: 'guest' },
      { label: 'My progress', href: '/practice?tab=progress', audience: 'member' },
      { label: 'My profile', href: '/settings/profile', audience: 'member' },
    ],
  },
];
