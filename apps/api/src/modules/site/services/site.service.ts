import {
  siteSettingKeySchema,
  siteSettingSchemas,
  siteSettingsSchema,
  type SiteSettingKey,
} from '@pundit/contracts';

import { createAuditLog } from '@/modules/audit/services/audit.service';

import { DEFAULT_SITE_SETTINGS } from '../constants/site-settings.constants';
import {
  countSiteStats,
  findSiteSettings,
  upsertSiteSetting,
  withSiteTransaction,
} from '../repositories/site.repository';

export async function getSiteSettings() {
  const values: Record<string, unknown> = { ...DEFAULT_SITE_SETTINGS };

  for (const setting of await findSiteSettings()) {
    const keyResult = siteSettingKeySchema.safeParse(setting.key);
    if (!keyResult.success) continue;
    const key = keyResult.data;
    const valueResult = siteSettingSchemas[key].safeParse(setting.value);
    if (valueResult.success) values[key] = valueResult.data;
  }

  return siteSettingsSchema.parse(values);
}

export async function updateSiteSetting(
  key: SiteSettingKey,
  value: unknown,
  actorId: string,
  ipAddress?: string,
) {
  const parsedValue = siteSettingSchemas[key].parse(value);

  return withSiteTransaction(async (tx) => {
    const updated = await upsertSiteSetting(key, parsedValue, tx);

    await createAuditLog(
      {
        actorId,
        action: 'site_setting.updated',
        targetType: 'site_setting',
        targetId: key,
        metadata: { key },
        ipAddress,
      },
      tx,
    );

    return { key, value: updated.value };
  });
}

export async function getSiteStats() {
  const [counts, settings] = await Promise.all([countSiteStats(), getSiteSettings()]);

  return { ...counts, projects: settings.projects };
}
