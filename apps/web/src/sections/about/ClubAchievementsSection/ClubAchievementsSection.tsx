import { Users, CalendarDays, Code2, Trophy, ArrowUpRight, Sparkles } from 'lucide-react';

const achievements = [
  {
    value: '500+',
    label: 'Community Members',
    description: 'Curious minds learning and growing together.',
    icon: Users,
    color: 'text-blue-500',
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/20',
  },
  {
    value: '50+',
    label: 'Events & Workshops',
    description: 'Opportunities to learn, practise and collaborate.',
    icon: CalendarDays,
    color: 'text-violet-500',
    bg: 'bg-violet-500/10',
    border: 'border-violet-500/20',
  },
  {
    value: '1000+',
    label: 'Total Questions',
    description: 'Questions solved through consistent practice and learning.',
    icon: Code2,
    color: 'text-emerald-500',
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/20',
  },
  {
    value: '30+',
    label: 'Projects Built',
    description: 'Ideas explored through practical development.',
    icon: Trophy,
    color: 'text-amber-500',
    bg: 'bg-amber-500/10',
    border: 'border-amber-500/20',
  },
];

export function ClubAchievementsSection() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-24">
      <div className="bg-primary/10 pointer-events-none absolute -right-24 top-10 -z-10 size-80 rounded-full blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-12 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="border-primary/20 bg-primary/5 text-primary inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium">
              <Sparkles size={15} />
              Our Impact
            </span>

            <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
              Small Steps. Meaningful Progress.
            </h2>

            <p className="text-muted-foreground mt-4 leading-7">
              Every learning session, project and collaboration contributes to a stronger technical
              community.
            </p>
          </div>

          <div className="text-muted-foreground hidden items-center gap-2 text-sm sm:flex">
            <span className="size-2 rounded-full bg-emerald-500" />
            Growing Together
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {achievements.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.label}
                className={`group relative overflow-hidden rounded-2xl border ${item.border} bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl`}
              >
                <div
                  className={`absolute -right-8 -top-8 size-28 rounded-full ${item.bg} blur-2xl transition-transform duration-500 group-hover:scale-150`}
                />

                <div className="relative">
                  <div className="flex items-center justify-between">
                    <div
                      className={`flex size-12 items-center justify-center rounded-xl ${item.bg} ${item.color} transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110`}
                    >
                      <Icon size={24} />
                    </div>

                    <ArrowUpRight
                      size={19}
                      className="text-muted-foreground group-hover:text-primary transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  </div>

                  <p className={`mt-7 text-3xl font-bold tracking-tight ${item.color} sm:text-4xl`}>
                    {item.value}
                  </p>

                  <h3 className="mt-3 font-semibold">{item.label}</h3>

                  <p className="text-muted-foreground mt-2 text-sm leading-6">{item.description}</p>

                  <div
                    className={`mt-6 h-1 w-10 rounded-full ${item.bg} transition-all duration-300 group-hover:w-full`}
                  />
                </div>
              </article>
            );
          })}
        </div>

        <p className="text-muted-foreground mt-6 text-xs">
          Sample figures for layout preview. Replace with verified club data before publishing.
        </p>
      </div>
    </section>
  );
}
