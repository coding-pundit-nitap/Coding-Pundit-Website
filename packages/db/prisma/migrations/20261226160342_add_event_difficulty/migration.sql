-- CreateEnum
CREATE TYPE "EventDifficulty" AS ENUM ('beginner', 'intermediate', 'advanced');

-- AlterTable
ALTER TABLE "events" ADD COLUMN     "difficulty" "EventDifficulty";
