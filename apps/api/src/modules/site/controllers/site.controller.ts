import type { FastifyInstance } from 'fastify';

import { PERMISSIONS, siteSettingParamsSchema, siteSettingUpdateSchema } from '@pundit/contracts';
import { requirePermission } from '@/lib/auth/authorization';
import { ok } from '@/lib/http';

import { getSiteSettings, getSiteStats, updateSiteSetting } from '../services/site.service';

export async function siteController(app: FastifyInstance): Promise<void> {
  app.get('/stats', async () => ok(await getSiteStats()));

  app.get('/site-settings', async () => ok(await getSiteSettings()));

  app.patch('/site-settings/:key', async (request) => {
    const actor = await requirePermission(request, PERMISSIONS.CONTENT_PUBLISH);
    const { key } = siteSettingParamsSchema.parse(request.params);
    const input = siteSettingUpdateSchema.parse(request.body);

    return ok(await updateSiteSetting(key, input.value, actor.id, request.ip));
  });
}
