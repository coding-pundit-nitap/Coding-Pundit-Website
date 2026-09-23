import globals from 'globals';
import nextCoreWebVitals from 'eslint-config-next/core-web-vitals';

import { baseConfig } from './base.js';

const NO_DEEP_FEATURE_IMPORTS = {
  group: ['@/features/*/*'],
  message:
    'Import from the feature root (@/features/events), not its internals. A feature decides what it exposes through its index.ts.',
};

const NO_DB_IN_FRONTEND = {
  group: ['@pundit/db', '@pundit/db/*', '@prisma/client'],
  message:
    'The database is only reachable from apps/api. Frontends talk to the REST API and use @pundit/contracts for types.',
};

const NO_ROUTE_IMPORTS = {
  group: ['@/app/*'],
  message: 'This layer must not know which route renders it. Pass what it needs in as props.',
};

const NO_CROSS_SECTION_IMPORTS = {
  group: ['@/sections/*'],
  message:
    'Sections must not import each other. Inside your own section use relative imports; if two sections need the same thing, it belongs in a feature or in components/.',
};

const NO_DOMAIN_IN_SHARED = {
  group: ['@/features/*', '@/sections/*', '@/app/*'],
  message:
    'This layer is domain-agnostic on purpose. If it needs to know about events or members, it is not shared code — move it into that feature.',
};

export const nextConfig = [
  ...baseConfig,
  ...nextCoreWebVitals,

  {
    files: ['src/**/*.{ts,tsx}'],
    languageOptions: { globals: { ...globals.browser } },
    rules: {
      'jsx-a11y/alt-text': 'error',
      'jsx-a11y/anchor-has-content': 'error',
      'jsx-a11y/heading-has-content': 'error',
      'jsx-a11y/label-has-associated-control': 'error',
      'jsx-a11y/role-has-required-aria-props': 'error',
      'no-restricted-imports': [
        'error',
        { patterns: [NO_DEEP_FEATURE_IMPORTS, NO_DB_IN_FRONTEND] },
      ],
    },
  },

  {
    files: ['src/sections/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            NO_DEEP_FEATURE_IMPORTS,
            NO_DB_IN_FRONTEND,
            NO_ROUTE_IMPORTS,
            NO_CROSS_SECTION_IMPORTS,
          ],
        },
      ],
    },
  },

  {
    files: ['src/features/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            NO_DEEP_FEATURE_IMPORTS,
            NO_DB_IN_FRONTEND,
            {
              group: ['@/app/*', '@/sections/*'],
              message:
                'A feature is domain logic and must not depend on pages or page sections. Dependencies point downward only.',
            },
          ],
        },
      ],
    },
  },

  {
    files: ['src/components/**/*.{ts,tsx}', 'src/lib/**/*.{ts,tsx}', 'src/types/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': ['error', { patterns: [NO_DB_IN_FRONTEND, NO_DOMAIN_IN_SHARED] }],
    },
  },
];

export default nextConfig;
