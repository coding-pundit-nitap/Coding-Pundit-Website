import { prisma } from '@pundit/db';
import type { PrismaClient } from '@pundit/db';
import type { SiteSettingKey } from '@pundit/contracts';

type SiteTransaction = Parameters<Parameters<PrismaClient['$transaction']>[0]>[0];
type SiteDbClient = PrismaClient | SiteTransaction;

export async function findSiteSettings() {
  return prisma.siteSetting.findMany({ select: { key: true, value: true } });
}

export async function upsertSiteSetting(
  key: SiteSettingKey,
  value: unknown,
  db: SiteDbClient = prisma,
) {
  return db.siteSetting.upsert({
    where: { key },
    create: { key, value: JSON.parse(JSON.stringify(value)) },
    update: { value: JSON.parse(JSON.stringify(value)) },
  });
}

export async function countSiteStats() {
  const [members, problemsSolved, events] = await Promise.all([
    prisma.user.count({ where: { status: 'ACTIVE' } }),
    prisma.problemProgress.count({ where: { status: 'SOLVED' } }),
    prisma.event.count({ where: { status: 'PUBLISHED' } }),
  ]);

  return { members, problemsSolved, events };
}

export async function withSiteTransaction<T>(callback: (tx: SiteTransaction) => Promise<T>) {
  return prisma.$transaction((tx) => callback(tx));
}
