-- CreateEnum
CREATE TYPE "GalleryKind" AS ENUM ('PHOTO', 'POSTER');

-- CreateTable
CREATE TABLE "gallery_photos" (
    "id" UUID NOT NULL,
    "title" TEXT NOT NULL,
    "kind" "GalleryKind" NOT NULL,
    "takenOn" DATE NOT NULL,
    "imageUrl" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "eventId" UUID,
    "createdById" UUID,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "gallery_photos_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "gallery_photos_takenOn_idx" ON "gallery_photos"("takenOn");

-- CreateIndex
CREATE INDEX "gallery_photos_eventId_takenOn_idx" ON "gallery_photos"("eventId", "takenOn");

-- AddForeignKey
ALTER TABLE "gallery_photos" ADD CONSTRAINT "gallery_photos_eventId_fkey" FOREIGN KEY ("eventId") REFERENCES "events"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "gallery_photos" ADD CONSTRAINT "gallery_photos_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

