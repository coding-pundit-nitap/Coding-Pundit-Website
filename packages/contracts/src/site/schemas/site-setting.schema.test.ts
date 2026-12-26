import { describe, expect, it } from 'vitest';

import { siteSettingSchemas } from './site-setting.schema';

describe('site setting schemas', () => {
  it('accepts the supported setting values', () => {
    expect(siteSettingSchemas.projects.safeParse(12).success).toBe(true);
    expect(
      siteSettingSchemas.film.safeParse({
        title: 'Club film',
        duration: '0:54',
        videoUrl: '/film.mp4',
        loopUrl: '/loop.mp4',
        posterUrl: '/poster.jpg',
        posterAlt: 'A mountain',
        credits: [],
      }).success,
    ).toBe(true);
    expect(
      siteSettingSchemas.social.safeParse({
        github: 'https://github.com/example',
        discord: null,
        whatsapp: null,
      }).success,
    ).toBe(true);
    expect(siteSettingSchemas.contactEmail.safeParse('codingclub@nitap.ac.in').success).toBe(true);
    expect(siteSettingSchemas.contributorOfMonth.safeParse(null).success).toBe(true);
  });

  it('rejects invalid values for each setting', () => {
    expect(siteSettingSchemas.projects.safeParse(-1).success).toBe(false);
    expect(
      siteSettingSchemas.film.safeParse({
        title: '',
        duration: '',
        videoUrl: 'javascript:bad',
        loopUrl: '/',
        posterUrl: '/',
        posterAlt: '',
        credits: [],
      }).success,
    ).toBe(false);
    expect(
      siteSettingSchemas.social.safeParse({
        github: 'javascript:bad',
        discord: null,
        whatsapp: null,
      }).success,
    ).toBe(false);
    expect(
      siteSettingSchemas.social.safeParse({
        github: '/\\evil.example',
        discord: null,
        whatsapp: null,
      }).success,
    ).toBe(false);
    expect(siteSettingSchemas.contactEmail.safeParse('not-an-email').success).toBe(false);
    expect(siteSettingSchemas.contactEmail.safeParse('person@gmail.com').success).toBe(false);
    expect(
      siteSettingSchemas.contributorOfMonth.safeParse({ fullName: '', title: '', avatarUrl: null })
        .success,
    ).toBe(false);
  });
});
