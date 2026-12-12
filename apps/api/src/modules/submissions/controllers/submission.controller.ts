import type { FastifyInstance } from 'fastify';

import { executionRequestSchema } from '@pundit/contracts/judge';

import { getAuthenticatedUser } from '@/lib/auth/authorization';
import { ok } from '@/lib/http';

import { createAndExecuteSubmission } from '../services/submission.service';

export async function submissionController(app: FastifyInstance): Promise<void> {
  app.post('/submissions', async (request) => {
    const user = await getAuthenticatedUser(request);
    const input = executionRequestSchema.parse(request.body);

    if (input.mode === 'run') {
      throw new Error('Run mode is not supported by this endpoint.');
    }

    return ok(await createAndExecuteSubmission(input, user.id, app.executionProvider));
  });
}
