import 'dotenv/config';

import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/client/client';

const photos = [
  {
    title: 'Coding Pundit introductory session',
    kind: 'PHOTO' as const,
    takenOn: new Date('2026-09-08'),
    imageUrl:
      'https://api.nitap.ac.in/nitap/images/0BbS3ef3AkCMWtyufXuerYUiii48GSsQ/1789036601490-coding_pundit_1.jpeg',
    description: 'Students and faculty standing together in a classroom after the session',
  },
  {
    title: 'HACKDAYS Arunachal 2026',
    kind: 'POSTER' as const,
    takenOn: new Date('2026-10-03'),
    imageUrl:
      'https://api.nitap.ac.in/nitap/images/0BbS3ef3AkCMWtyufXuerYUiii48GSsQ/1791192860297-hackdays.jpeg',
    description:
      'Poster for HACKDAYS Arunachal 2026, a 6 hour mini hackathon in the library on 3 October 2026',
  },
];

async function main() {
  if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL is required');
  }

  const prisma = new PrismaClient({
    adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
  });

  try {
    let created = 0;

    for (const photo of photos) {
      const existing = await prisma.galleryPhoto.findFirst({
        where: { imageUrl: photo.imageUrl },
        select: { id: true },
      });

      if (existing) continue;

      await prisma.galleryPhoto.create({ data: photo });
      created += 1;
    }

    process.stdout.write(
      `Gallery seed complete. Created: ${created}, skipped: ${photos.length - created}\n`,
    );
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error: unknown) => {
  console.error('Gallery seed failed:', error);
  process.exitCode = 1;
});
