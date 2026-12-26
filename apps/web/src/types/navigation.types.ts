import type { Route } from 'next';

export interface NavItem {
  label: string;
  href: Route;
  relatedPaths?: string[];
}

export interface FooterNavItem extends NavItem {
  audience?: 'guest' | 'member';
}

export interface NavGroup {
  title: string;
  items: FooterNavItem[];
}
