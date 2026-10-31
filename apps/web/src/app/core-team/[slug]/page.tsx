import Link from 'next/link';
import { ArrowLeft, Code2, ShieldCheck } from 'lucide-react';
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

        <section className="border-border bg-card overflow-hidden rounded-3xl border shadow-xl">
          <div className="from-primary/20 via-primary/5 to-background flex h-48 items-center justify-center bg-gradient-to-br">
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

              <span className="border-border inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs">
                <ShieldCheck size={13} />
                {member.systemRole}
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
