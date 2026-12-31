CREATE TABLE "event_results" (
    "id" UUID NOT NULL,
    "eventId" UUID NOT NULL,
    "participantName" TEXT NOT NULL,
    "rollNumber" TEXT NOT NULL,
    "score" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "event_results_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "event_results_eventId_rollNumber_key"
ON "event_results"("eventId", "rollNumber");

CREATE INDEX "event_results_rollNumber_idx"
ON "event_results"("rollNumber");

ALTER TABLE "event_results"
ADD CONSTRAINT "event_results_eventId_fkey"
FOREIGN KEY ("eventId") REFERENCES "events"("id")
ON DELETE CASCADE ON UPDATE CASCADE;
