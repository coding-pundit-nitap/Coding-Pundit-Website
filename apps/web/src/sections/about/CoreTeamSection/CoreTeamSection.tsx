import Link from 'next/link';
import { ArrowUpRight, Code2, ShieldCheck, Users } from 'lucide-react';

import { coreTeamMembers } from '@/features/core-team/data/core-team.data';

export function CoreTeamSection() {
  const superAdmins = coreTeamMembers.filter((member) => member.systemRole === 'Super Admin');

  const admins = coreTeamMembers.filter((member) => member.systemRole === 'Admin');

  const groups = [
    { title: 'Super Admins', members: superAdmins },
    { title: 'Admins & Developers', members: admins },
  ];

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-12">
          <span className="border-primary/20 bg-primary/5 text-primary inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium">
            <Users size={16} />
            The People Behind the Community
          </span>

          <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">Meet Our Core Team</h2>

          <p className="text-muted-foreground mt-4 max-w-2xl leading-7">
            Meet the people building, managing and growing the Coding Pundit community at NIT
            Arunachal Pradesh.
          </p>
        </div>

        {groups.map((group) => (
          <div key={group.title} className="mb-14">
            <div className="mb-6 flex items-center gap-3">
              <h3 className="text-xl font-bold">{group.title}</h3>
              <span className="border-border text-muted-foreground rounded-full border px-3 py-1 text-xs">
                {group.members.length} Members
              </span>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-2">
              {group.members.map((member) => (
                <article
                  key={member.slug}
                  className="border-border bg-card hover:border-primary/40 group overflow-hidden rounded-2xl border shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
                >
                  <div className="from-primary/15 via-primary/5 to-background relative flex h-44 items-center justify-center overflow-hidden bg-gradient-to-br">
                    <div className="bg-primary/10 absolute -right-8 -top-8 size-36 rounded-full blur-3xl transition-transform group-hover:scale-150" />

                    {member.avatarUrl ? (
                      <img
                        src={member.avatarUrl}
                        alt={member.name}
                        className="border-border relative size-24 rounded-3xl border object-cover shadow-lg"
                      />
                    ) : (
                      <div className="border-border bg-background/80 text-primary relative flex size-24 items-center justify-center rounded-3xl border text-3xl font-bold shadow-lg backdrop-blur">
                        {member.initials}
                      </div>
                    )}

                    <span className="border-border bg-background/80 absolute bottom-4 left-4 rounded-full border px-3 py-1 text-xs font-medium backdrop-blur">
                      {member.systemRole}
                    </span>
                  </div>

                  <div className="p-6">
                    <h4 className="group-hover:text-primary text-lg font-semibold transition-colors">
                      {member.name}
                    </h4>

                    <p className="text-primary mt-1 text-sm font-medium">{member.designation}</p>

                    <p className="text-muted-foreground mt-4 min-h-12 text-sm leading-6">
                      {member.bio}
                    </p>

                    <div className="border-border mt-5 flex items-center justify-between border-t pt-4">
                      <span className="text-muted-foreground flex items-center gap-2 text-xs">
                        <Code2 size={15} />
                        NIT Arunachal Pradesh
                      </span>

                      <Link
                        href={`/core-team/${member.slug}`}
                        className="text-primary inline-flex items-center gap-1 text-sm font-semibold transition-all hover:gap-2"
                      >
                        Profile
                        <ArrowUpRight size={16} />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ))}

        <div className="border-primary/20 bg-primary/5 rounded-2xl border p-6 text-center sm:p-8">
          <ShieldCheck className="text-primary mx-auto mb-3" size={28} />
          <h3 className="text-xl font-bold">One Team. One Community.</h3>
          <p className="text-muted-foreground mx-auto mt-2 max-w-xl text-sm leading-6">
            Together we build a stronger culture of coding, collaboration and continuous learning.
          </p>
        </div>
      </div>
    </section>
  );
}
