import type { Route } from 'next';

import {
  AUTH_PAGE_PATHS,
  DEFAULT_RETURN_PATH,
  RETURN_PATH_STORAGE_KEY,
  SITE_PATH_PATTERN,
} from '../constants';

export function rememberReturnPath(pathname: string, query: string): void {
  if (AUTH_PAGE_PATHS.includes(pathname)) return;

  try {
    sessionStorage.setItem(RETURN_PATH_STORAGE_KEY, query ? `${pathname}?${query}` : pathname);
  } catch {
    return;
  }
}

export function getReturnPath(): Route {
  try {
    const path = sessionStorage.getItem(RETURN_PATH_STORAGE_KEY);

    return (path && SITE_PATH_PATTERN.test(path) ? path : DEFAULT_RETURN_PATH) as Route;
  } catch {
    return DEFAULT_RETURN_PATH;
  }
}
