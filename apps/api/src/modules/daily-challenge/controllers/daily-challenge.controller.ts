import type { FastifyInstance } from 'fastify';
import { PERMISSIONS, scheduleDailyChallengeSchema } from '@pundit/contracts';

import { requirePermission } from '@/lib/auth/authorization';
import { ok } from '@/lib/http';

import { getDailyChallenge, scheduleDailyChallenge } from '../services/daily-challenge.service';

export async function dailyChallengeController(app: FastifyInstance): Promise<void> {
  app.get('/daily-challenge', async () => {
    return ok(await getDailyChallenge());
  });

  app.post('/daily-challenge/admin', async (request) => {
    const actor = await requirePermission(request, PERMISSIONS.CONTENT_PUBLISH);
    const input = scheduleDailyChallengeSchema.parse(request.body);

    return ok(await scheduleDailyChallenge(input, actor.id));
  });
}
