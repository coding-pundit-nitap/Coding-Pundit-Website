import { MAX_BULK_REQUEST_SIZE_BYTES } from '@pundit/contracts';

import type { ProxyEndpoint } from './api-proxy.interface';

export const DEFAULT_MAX_REQUEST_BYTES = 1_000_000;

export const FORWARDED_REQUEST_HEADERS = ['accept', 'content-type', 'cookie', 'user-agent'];

export const PATH_PARAM_PATTERNS: Record<string, string> = {
  id: '[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}',
  slug: '[^/]+',
};

export const PROXY_ENDPOINTS: readonly ProxyEndpoint[] = [
  { path: 'auth/register', methods: ['POST'] },
  { path: 'auth/login', methods: ['POST'] },
  { path: 'auth/refresh', methods: ['POST'] },
  { path: 'auth/me', methods: ['GET'] },
  { path: 'auth/logout', methods: ['POST'] },
  { path: 'auth/forgot-password', methods: ['POST'] },
  { path: 'auth/reset-password', methods: ['POST'] },
  { path: 'users/me', methods: ['PATCH'] },
  { path: 'users/me/avatar/signature', methods: ['POST'] },
  { path: 'events', methods: ['GET', 'POST'] },
  { path: 'events/:slug', methods: ['GET'] },
  { path: 'events/:id', methods: ['PATCH', 'DELETE'] },
  { path: 'events/:id/register', methods: ['POST'] },
  { path: 'events/:id/registration', methods: ['GET'] },
  { path: 'events/:id/registrations', methods: ['GET'] },
  { path: 'problems', methods: ['GET', 'POST'] },
  { path: 'problems/bulk', methods: ['POST'], maxRequestBytes: MAX_BULK_REQUEST_SIZE_BYTES },
  { path: 'problems/:slug', methods: ['GET'] },
  { path: 'problems/:id', methods: ['PATCH', 'DELETE'] },
  { path: 'submissions', methods: ['GET', 'POST'] },
  { path: 'submissions/progress', methods: ['GET'] },
  { path: 'submissions/stats', methods: ['GET'] },
  { path: 'submissions/:id', methods: ['GET'] },
  { path: 'judge/run', methods: ['POST'] },
  { path: 'bookmarks', methods: ['GET'] },
  { path: 'bookmarks/:id', methods: ['POST', 'DELETE'] },
];
