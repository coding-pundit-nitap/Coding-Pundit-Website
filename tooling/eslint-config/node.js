import globals from 'globals';

import { baseConfig } from './base.js';

const NO_DB_IN_CONTROLLERS = {
  group: ['@pundit/db', '@pundit/db/*', '**/repositories/*', '**/*.repository'],
  message:
    'Controllers must call a service. Database access belongs in the module repositories/ folder.',
};

const NO_TRANSPORT_IN_SERVICES = {
  group: ['@pundit/db', '@pundit/db/*', 'fastify'],
  message:
    'Services hold business rules only. Use a repository for data and throw AppError subclasses instead of touching request/reply.',
};

export const nodeConfig = [
  ...baseConfig,
  {
    files: ['src/**/*.ts'],
    languageOptions: { globals: { ...globals.node } },
  },

  {
    files: ['src/modules/**/controllers/**/*.ts'],
    rules: {
      'no-restricted-imports': ['error', { patterns: [NO_DB_IN_CONTROLLERS] }],
    },
  },

  {
    files: ['src/modules/**/services/**/*.ts'],
    rules: {
      'no-restricted-imports': ['error', { patterns: [NO_TRANSPORT_IN_SERVICES] }],
    },
  },
];

export default nodeConfig;
