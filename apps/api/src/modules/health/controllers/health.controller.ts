import type { FastifyInstance } from 'fastify';

import { ok } from '@/lib/http';

import { getHealthStatus } from '../services/health.service';

export async function healthController(app: FastifyInstance): Promise<void> {
  app.get('/health', async () => ok(getHealthStatus()));
}
