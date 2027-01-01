CREATE TABLE "daily_challenge_solves" (
    "id" UUID NOT NULL,
    "dailyChallengeId" UUID NOT NULL,
    "userId" UUID NOT NULL,
    "startedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "solvedAt" TIMESTAMP(3),

    CONSTRAINT "daily_challenge_solves_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "daily_challenge_solves_dailyChallengeId_userId_key" ON "daily_challenge_solves"("dailyChallengeId", "userId");
CREATE INDEX "daily_challenge_solves_dailyChallengeId_solvedAt_startedAt_idx" ON "daily_challenge_solves"("dailyChallengeId", "solvedAt", "startedAt");

ALTER TABLE "daily_challenge_solves" ADD CONSTRAINT "daily_challenge_solves_dailyChallengeId_fkey" FOREIGN KEY ("dailyChallengeId") REFERENCES "daily_challenges"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "daily_challenge_solves" ADD CONSTRAINT "daily_challenge_solves_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
