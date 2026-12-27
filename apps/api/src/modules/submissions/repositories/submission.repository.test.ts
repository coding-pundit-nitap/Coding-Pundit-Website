import { beforeEach, describe, expect, it, vi } from 'vitest';

const { mockPrisma } = vi.hoisted(() => ({
  mockPrisma: {
    submission: {
      count: vi.fn(),
      findMany: vi.fn(),
      groupBy: vi.fn(),
    },
  },
}));

vi.mock('@pundit/db', () => ({
  prisma: mockPrisma,
}));

import { findUserSubmissionStats } from './submission.repository';

describe('submission repository', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('filters solvedProblems to only PUBLISHED problems in findUserSubmissionStats', async () => {
    mockPrisma.submission.count.mockResolvedValueOnce(5).mockResolvedValueOnce(3);
    mockPrisma.submission.findMany.mockResolvedValueOnce([{ problemId: 'pub-1' }]);
    mockPrisma.submission.groupBy.mockResolvedValueOnce([
      { language: 'TypeScript', _count: { _all: 5 } },
    ]);

    const stats = await findUserSubmissionStats('user-1');

    expect(mockPrisma.submission.findMany).toHaveBeenCalledWith(
      expect.objectContaining({
        distinct: ['problemId'],
        where: expect.objectContaining({
          userId: 'user-1',
          mode: 'SUBMIT',
          status: 'ACCEPTED',
          problem: { status: 'PUBLISHED' },
        }),
      }),
    );
    expect(stats.solvedProblems).toBe(1);
  });
});
