import type { FastifyInstance } from 'fastify';
import {
  PERMISSIONS,
  scheduleDailyChallengeSchema,
  topSolversResponseSchema,
} from '@pundit/contracts';

import { getAuthenticatedUser, requirePermission } from '@/lib/auth/authorization';
import { ok } from '@/lib/http';

import {
  getDailyChallenge,
  getDailyChallengeTopSolvers,
  scheduleDailyChallenge,
  startDailyChallenge,
} from '../services/daily-challenge.service';

export async function dailyChallengeController(app: FastifyInstance): Promise<void> {
  app.get('/daily-challenge', async () => {
    return ok(await getDailyChallenge());
  });

  app.post('/daily-challenge/start', async (request) => {
    const user = await getAuthenticatedUser(request);
    return ok(await startDailyChallenge(user.id));
  });

  app.get('/daily-challenge/top-solvers', async () => {
    return topSolversResponseSchema.parse({ data: await getDailyChallengeTopSolvers() });
  });

  app.post('/daily-challenge/admin', async (request) => {
    const actor = await requirePermission(request, PERMISSIONS.CONTENT_PUBLISH);
    const input = scheduleDailyChallengeSchema.parse(request.body);

    return ok(await scheduleDailyChallenge(input, actor.id));
  });
}
