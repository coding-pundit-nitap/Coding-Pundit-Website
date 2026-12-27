import type { FastifyInstance } from 'fastify';

import { authController } from '@/modules/auth';
import { auditController } from '@/modules/audit';
import { healthController } from '@/modules/health';
import { roleController } from '@/modules/roles';
import { userController } from '@/modules/users';
import { problemController } from '@/modules/problems';
import { submissionController } from '@/modules/submissions';
import { dashboardController } from '@/modules/dashboard';
import { bookmarkController } from '@/modules/bookmarks';
import { eventController } from '@/modules/events';
import { dailyChallengeController } from '@/modules/daily-challenge';
import { siteController } from '@/modules/site';
import { galleryController } from '@/modules/gallery';

export async function v1Routes(app: FastifyInstance): Promise<void> {
  await app.register(healthController);
  await app.register(authController);
  await app.register(roleController);
  await app.register(userController);
  await app.register(auditController);
  await app.register(problemController);
  await app.register(submissionController);
  await app.register(dashboardController);
  await app.register(bookmarkController);
  await app.register(eventController);
  await app.register(dailyChallengeController);
  await app.register(siteController);
  await app.register(galleryController);
}
