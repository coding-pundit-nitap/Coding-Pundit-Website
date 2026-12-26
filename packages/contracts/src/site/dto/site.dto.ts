import type { z } from 'zod';
import type { siteSettingKeySchema, siteSettingsSchema, siteStatsSchema } from '../schemas';

export type SiteSettingKey = z.infer<typeof siteSettingKeySchema>;
export type SiteSettings = z.infer<typeof siteSettingsSchema>;
export type SiteStats = z.infer<typeof siteStatsSchema>;
