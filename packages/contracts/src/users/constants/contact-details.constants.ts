export const LINKEDIN_PROFILE_BASE_URL = 'https://www.linkedin.com/in/';

export const LINKEDIN_PROFILE_PATTERN =
  /^(?:https?:\/\/)?(?:[a-z-]+\.)?linkedin\.com\/(?:mwlite\/)?in\/([\p{L}\p{M}\p{N}%_-]{3,300})(?:[/?#].*)?$/iu;

export const LINKEDIN_PROFILE_MESSAGE =
  'Paste your LinkedIn profile link, like linkedin.com/in/your-name';

export const GITHUB_PROFILE_BASE_URL = 'https://github.com/';

export const GITHUB_PROFILE_PATTERN =
  /^(?:(?:https?:\/\/)?(?:www\.)?github\.com\/|@)?(?!(?:dashboard|login|orgs|settings)(?![\w-]))([a-z\d][\w-]{0,38})(?:[/?#].*)?$/i;

export const GITHUB_PROFILE_MESSAGE = 'Enter your GitHub username or profile link';

export const PERSONAL_EMAIL_MESSAGE = 'Enter a full email address, like name@gmail.com';

export const MAX_EMAIL_LENGTH = 254;

export const INDIA_COUNTRY_CODE = '+91';

export const INDIAN_MOBILE_PREFIX_PATTERN = /^(?:\+?91)?0?(?=[6-9]\d{9}$)/;

export const PHONE_NUMBER_PATTERN = /^\+(?:91[6-9]\d{9}|(?!91)[1-9]\d{6,14})$/;

export const PHONE_NUMBER_MESSAGE =
  'Enter a 10-digit mobile number, or start with + and the country code';
