import { ERROR_CODES } from '@pundit/contracts';
import type { FastifyInstance } from 'fastify';
import { ZodError } from 'zod';

import { AppError, hasStatusCode } from '@/lib/errors';
import { HTTP_STATUS } from '@/lib/http';

export function registerErrorHandler(app: FastifyInstance): void {
  app.setErrorHandler((error, request, reply) => {
    if (error instanceof AppError) {
      return reply.status(error.statusCode).send({
        error: { code: error.code, message: error.message, details: error.details },
        requestId: request.id,
      });
    }

    if (error instanceof ZodError) {
      return reply.status(HTTP_STATUS.UNPROCESSABLE_ENTITY).send({
        error: {
          code: ERROR_CODES.VALIDATION_ERROR,
          message: 'Some fields need attention',
          details: error.issues.map((issue) => ({
            field: issue.path.join('.'),
            message: issue.message,
          })),
        },
        requestId: request.id,
      });
    }

    if (hasStatusCode(error) && error.statusCode === HTTP_STATUS.TOO_MANY_REQUESTS) {
      return reply.status(HTTP_STATUS.TOO_MANY_REQUESTS).send({
        error: { code: ERROR_CODES.RATE_LIMITED, message: 'Too many requests. Please slow down.' },
        requestId: request.id,
      });
    }

    request.log.error({ err: error }, 'Unhandled error');

    return reply.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).send({
      error: {
        code: ERROR_CODES.INTERNAL_ERROR,
        message: 'Something went wrong on our side.',
      },
      requestId: request.id,
    });
  });

  app.setNotFoundHandler((request, reply) =>
    reply.status(HTTP_STATUS.NOT_FOUND).send({
      error: { code: ERROR_CODES.NOT_FOUND, message: 'Route not found' },
      requestId: request.id,
    }),
  );
}
