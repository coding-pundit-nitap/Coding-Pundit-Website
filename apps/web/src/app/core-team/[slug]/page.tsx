import Link from 'next/link';
import { ArrowLeft, Code2 } from 'lucide-react';
import { notFound } from 'next/navigation';

import { coreTeamMembers } from '@/features/core-team/data/core-team.data';

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return coreTeamMembers.map((member) => ({
    slug: member.slug,
  }));
}

export default async function CoreTeamProfilePage({ params }: Props) {
  const { slug } = await params;

  const member = coreTeamMembers.find((item) => item.slug === slug);

  if (!member) notFound();

  return (
    <main className="min-h-screen py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <Link
          href="/about"
          className="text-muted-foreground hover:text-primary mb-10 inline-flex items-center gap-2 text-sm transition-colors"
        >
          <ArrowLeft size={17} />
          Back to About
        </Link>

        <section className="overflow-hidden rounded-3xl border border-emerald-300/60 bg-emerald-50 shadow-xl dark:border-emerald-700/50 dark:bg-emerald-950/40">
          <div className="flex h-48 items-center justify-center bg-gradient-to-br from-emerald-200/70 via-emerald-100/50 to-emerald-50 dark:from-emerald-900/70 dark:via-emerald-950/60 dark:to-emerald-950">
            {member.avatarUrl ? (
              <img
                src={member.avatarUrl}
                alt={member.name}
                className="border-border size-28 rounded-3xl border object-cover shadow-xl"
              />
            ) : (
              <div className="border-border bg-background text-primary flex size-28 items-center justify-center rounded-3xl border text-4xl font-bold shadow-xl">
                {member.initials}
              </div>
            )}
          </div>

          <div className="p-6 sm:p-10">
            <div className="flex flex-wrap items-center gap-2">
              <span className="border-primary/20 bg-primary/5 text-primary rounded-full border px-3 py-1 text-xs font-semibold">
                {member.designation}
              </span>
            </div>

            <h1 className="mt-5 text-3xl font-bold sm:text-4xl">{member.name}</h1>

            <p className="text-muted-foreground mt-3 flex items-center gap-2 text-sm">
              <Code2 size={17} />
              Coding Pundit · NIT Arunachal Pradesh
            </p>

            <div className="border-border mt-8 border-t pt-7">
              <h2 className="text-lg font-semibold">About</h2>
              <p className="text-muted-foreground mt-3 leading-7">{member.bio}</p>

              {member.branch && (
                <p className="text-muted-foreground mt-4 text-sm">Branch: {member.branch}</p>
              )}
            </div>

            {(member.github || member.linkedin) && (
              <div className="border-border mt-8 flex flex-wrap gap-3 border-t pt-6">
                {member.github && (
                  <a
                    href={member.github}
                    target="_blank"
                    rel="noreferrer"
                    className="border-border hover:border-primary/40 hover:text-primary inline-flex items-center gap-2 rounded-xl border px-4 py-3 text-sm transition-colors"
                  >
                    <Code2 size={17} /> GitHub
                  </a>
                )}

                {member.linkedin && (
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="border-border hover:border-primary/40 hover:text-primary inline-flex items-center gap-2 rounded-xl border px-4 py-3 text-sm transition-colors"
                  >
                    <Code2 size={17} /> LinkedIn
                  </a>
                )}
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
