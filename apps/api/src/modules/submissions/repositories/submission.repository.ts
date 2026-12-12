import { prisma } from '@pundit/db';

export async function findProblemForSubmission(problemId: string) {
  return prisma.problem.findFirst({
    where: {
      id: problemId,
      status: 'PUBLISHED',
    },
    select: {
      id: true,
      timeLimitMs: true,
      memoryLimitKB: true,
      testCases: {
        orderBy: { order: 'asc' },
        select: {
          id: true,
          input: true,
          expectedOutput: true,
          isHidden: true,
          points: true,
          order: true,
        },
      },
    },
  });
}

export async function createSubmissionRecord(data: {
  userId: string;
  problemId: string;
  language: string;
  mode: 'TEST' | 'SUBMIT';
  sourceCode: string;
  totalTestCases: number;
  totalPoints: number;
}) {
  return prisma.submission.create({
    data: {
      ...data,
      status: 'PROCESSING',
    },
  });
}

export async function completeSubmissionRecord(
  id: string,
  data: {
    status:
      | 'ACCEPTED'
      | 'WRONG_ANSWER'
      | 'TIME_LIMIT_EXCEEDED'
      | 'MEMORY_LIMIT_EXCEEDED'
      | 'COMPILATION_ERROR'
      | 'RUNTIME_ERROR'
      | 'INTERNAL_ERROR';
    passedTestCases: number;
    pointsEarned: number;
    executionTimeMs: number | null;
    memoryUsedKB: number | null;
  },
  results: {
    testCaseId: string;
    testCaseOrder: number;
    isHidden: boolean;
    points: number;
    status:
      | 'ACCEPTED'
      | 'WRONG_ANSWER'
      | 'TIME_LIMIT_EXCEEDED'
      | 'MEMORY_LIMIT_EXCEEDED'
      | 'COMPILATION_ERROR'
      | 'RUNTIME_ERROR'
      | 'INTERNAL_ERROR';
    stdout: string | null;
    stderr: string | null;
    compileOutput: string | null;
    executionTimeMs: number | null;
    memoryUsedKB: number | null;
  }[],
) {
  return prisma.$transaction(async (tx) => {
    return tx.submission.update({
      where: { id },
      data: {
        ...data,
        results: {
          create: results,
        },
      },
      include: { results: true },
    });
  });
}
