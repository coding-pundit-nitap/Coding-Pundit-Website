export const HERO_BADGE = 'Official coding club · NIT Arunachal Pradesh';

export const HERO_PRIMARY_CTA = 'Join the club';

export const HERO_SECONDARY_CTA = 'Explore events';

export const HERO_CODE_INDENT_REM = 1.5;

export const HERO_CODE_LINES = [
  {
    id: 'declaration',
    indent: 0,
    tokens: [
      { text: 'const ', tone: 'keyword' },
      { text: 'pundit', tone: 'name' },
      { text: ' = {', tone: 'plain' },
    ],
  },
  {
    id: 'learn',
    indent: 1,
    tokens: [
      { text: 'learn: ', tone: 'plain' },
      { text: "'together'", tone: 'string' },
      { text: ',', tone: 'plain' },
    ],
  },
  {
    id: 'build',
    indent: 1,
    tokens: [
      { text: 'build: ', tone: 'plain' },
      { text: "'real projects'", tone: 'string' },
      { text: ',', tone: 'plain' },
    ],
  },
  {
    id: 'compete',
    indent: 1,
    tokens: [
      { text: 'compete: ', tone: 'plain' },
      { text: "'every month'", tone: 'string' },
      { text: ',', tone: 'plain' },
    ],
  },
  {
    id: 'open-to',
    indent: 1,
    tokens: [
      { text: 'openTo: ', tone: 'plain' },
      { text: "'every student'", tone: 'string' },
      { text: ',', tone: 'plain' },
    ],
  },
  { id: 'close', indent: 0, tokens: [{ text: '};', tone: 'plain' }] },
] as const;

export const HERO_CODE_TONE_CLASSES = {
  keyword: 'text-gold',
  name: 'text-emerald-300',
  string: 'text-emerald-200/80',
  plain: 'text-ink-foreground/80',
} as const;
