export const SESSION_CHANGED_EVENT = 'pundit:session-changed';

export const SIGNED_IN_STORAGE_KEY = 'pundit:signed-in';

export const SIGNED_IN_SCRIPT = `try{if(localStorage.getItem('${SIGNED_IN_STORAGE_KEY}'))document.documentElement.dataset.signedIn=''}catch(e){}`;

export const RETURN_PATH_STORAGE_KEY = 'pundit:return-path';

export const DEFAULT_RETURN_PATH = '/';

export const SITE_PATH_PATTERN = /^\/(?![/\\])/;

export const AUTH_PAGE_PATHS = ['/login', '/signup', '/forgot-password', '/reset-password'];
