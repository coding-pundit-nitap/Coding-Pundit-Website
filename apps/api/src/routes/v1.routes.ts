import type { FastifyInstance } from 'fastify';

import { healthController } from '@/modules/health';

export async function v1Routes(app: FastifyInstance): Promise<void> {
  await app.register(healthController);
}
