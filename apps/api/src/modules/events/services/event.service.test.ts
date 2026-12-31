import { PERMISSIONS } from '@pundit/contracts';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { ForbiddenError } from '@/lib/errors';

const mocks = vi.hoisted(() => ({
  lockEvent: vi.fn(),
  replaceEventResults: vi.fn(),
  withEventTransaction: vi.fn(),
  createAuditLog: vi.fn(),
}));

vi.mock('../repositories/event.repository', () => ({
  findEvents: vi.fn(),
  findEventBySlug: vi.fn(),
  findEventById: vi.fn(),
  lockEvent: mocks.lockEvent,
  createEventRecord: vi.fn(),
  updateEventRecord: vi.fn(),
  deleteEventRecord: vi.fn(),
  withEventTransaction: mocks.withEventTransaction,
  upsertEventRegistration: vi.fn(),
  findEventRegistration: vi.fn(),
  findEventAttendees: vi.fn(),
  replaceEventResults: mocks.replaceEventResults,
}));

vi.mock('@/modules/audit/services/audit.service', () => ({
  createAuditLog: mocks.createAuditLog,
}));

import { submitEventResults } from './event.service';

describe('submitEventResults', () => {
  const eventId = '11111111-1111-4111-8111-111111111111';
  const resultId = '22222222-2222-4222-8222-222222222222';
  const now = new Date('2026-12-20T12:00:00.000Z');
  const input = {
    results: [{ participantName: 'Alice', rollNumber: 'CS24B001', score: 100 }],
  };

  beforeEach(() => {
    vi.clearAllMocks();
    mocks.withEventTransaction.mockImplementation(
      async (callback: (tx: unknown) => Promise<unknown>) => callback({}),
    );
    mocks.replaceEventResults.mockResolvedValue([
      {
        id: resultId,
        eventId,
        participantName: 'Alice',
        rollNumber: 'CS24B001',
        score: 100,
        createdAt: now,
        updatedAt: now,
      },
    ]);
    mocks.createAuditLog.mockResolvedValue(undefined);
  });

  it('allows submitting results for an unpublished event without content:publish', async () => {
    mocks.lockEvent.mockResolvedValue({ id: eventId, status: 'DRAFT' });

    const saved = await submitEventResults(eventId, input, {
      id: 'writer-1',
      isSuperAdmin: false,
      permissions: [PERMISSIONS.CONTENT_WRITE],
    });

    expect(saved).toHaveLength(1);
    expect(mocks.replaceEventResults).toHaveBeenCalledTimes(1);
    expect(mocks.createAuditLog).toHaveBeenCalledTimes(1);
  });

  it('rejects submitting results for a published event without content:publish', async () => {
    mocks.lockEvent.mockResolvedValue({ id: eventId, status: 'PUBLISHED' });

    await expect(
      submitEventResults(eventId, input, {
        id: 'writer-1',
        isSuperAdmin: false,
        permissions: [PERMISSIONS.CONTENT_WRITE],
      }),
    ).rejects.toBeInstanceOf(ForbiddenError);

    expect(mocks.replaceEventResults).not.toHaveBeenCalled();
    expect(mocks.createAuditLog).not.toHaveBeenCalled();
  });

  it('allows submitting results for a published event with content:publish', async () => {
    mocks.lockEvent.mockResolvedValue({ id: eventId, status: 'PUBLISHED' });

    const saved = await submitEventResults(eventId, input, {
      id: 'publisher-1',
      isSuperAdmin: false,
      permissions: [PERMISSIONS.CONTENT_WRITE, PERMISSIONS.CONTENT_PUBLISH],
    });

    expect(saved).toHaveLength(1);
    expect(mocks.replaceEventResults).toHaveBeenCalledTimes(1);
    expect(mocks.createAuditLog).toHaveBeenCalledWith(
      expect.objectContaining({
        actorId: 'publisher-1',
        action: 'EVENT_RESULTS_SUBMITTED',
        targetId: eventId,
      }),
      {},
    );
  });
});
