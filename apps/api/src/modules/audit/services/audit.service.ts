import { prisma } from '@pundit/db';
import type { PrismaClient } from '@pundit/db';

type AuditDbClient = PrismaClient | Parameters<Parameters<PrismaClient['$transaction']>[0]>[0];

interface CreateAuditLogInput {
  actorId: string;
  action: string;
  targetType: string;
  targetId?: string;
  metadata?: Record<string, string | number | boolean | null>;
  ipAddress?: string;
}

export async function createAuditLog(input: CreateAuditLogInput, db: AuditDbClient = prisma) {
  return db.auditLog.create({
    data: {
      actorId: input.actorId,
      action: input.action,
      targetType: input.targetType,
      targetId: input.targetId,
      metadata: input.metadata,
      ipAddress: input.ipAddress,
    },
  });
}

interface ListAuditLogsInput {
  page: number;
  limit: number;
  action?: string;
  targetType?: string;
}

export async function listAuditLogs(input: ListAuditLogsInput) {
  const where = {
    ...(input.action ? { action: input.action } : {}),
    ...(input.targetType ? { targetType: input.targetType } : {}),
  };

  const [logs, total] = await prisma.$transaction([
    prisma.auditLog.findMany({
      where,
      skip: (input.page - 1) * input.limit,
      take: input.limit,
      orderBy: { createdAt: 'desc' },
    }),
    prisma.auditLog.count({ where }),
  ]);

  return {
    data: logs,
    pagination: {
      page: input.page,
      limit: input.limit,
      total,
      totalPages: Math.ceil(total / input.limit),
    },
  };
}
