import { Flag, Code2, Trophy, Rocket, ArrowUpRight } from 'lucide-react';

const milestones = [
  {
    year: '01',
    title: 'The Beginning',
    description:
      'A shared interest in technology brings curious minds together to learn and explore programming.',
    icon: Flag,
    color: 'text-blue-500',
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/20',
  },
  {
    year: '02',
    title: 'Learning Together',
    description:
      'Students exchange knowledge, practise problem solving and collaborate on technical activities.',
    icon: Code2,
    color: 'text-violet-500',
    bg: 'bg-violet-500/10',
    border: 'border-violet-500/20',
  },
  {
    year: '03',
    title: 'Achievements',
    description:
      'Members take on challenges, showcase their skills and learn through practical experiences.',
    icon: Trophy,
    color: 'text-amber-500',
    bg: 'bg-amber-500/10',
    border: 'border-amber-500/20',
  },
  {
    year: '04',
    title: "What's Next",
    description:
      'We continue exploring new ideas, building projects and creating opportunities for students.',
    icon: Rocket,
    color: 'text-emerald-500',
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/20',
  },
];

export function ClubJourneySection() {
  return (
    <section id="journey" className="relative overflow-hidden py-16 sm:py-24">
      <div className="bg-primary/5 pointer-events-none absolute left-1/2 top-1/3 -z-10 size-96 -translate-x-1/2 rounded-full blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="border-primary/20 bg-primary/5 text-primary inline-flex rounded-full border px-4 py-2 text-sm font-medium">
            Our Evolution
          </span>

          <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
            Every Step Shapes Our Journey
          </h2>

          <p className="text-muted-foreground mt-4 leading-7">
            From the first spark of curiosity to building new possibilities, every step is an
            opportunity to learn and grow.
          </p>
        </div>

        <div className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="absolute left-[12%] right-[12%] top-10 hidden h-px bg-gradient-to-r from-blue-500/30 via-violet-500/30 to-emerald-500/30 lg:block" />

          {milestones.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.year}
                className={`group relative rounded-2xl border ${item.border} bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl`}
              >
                <div className="mb-7 flex items-center justify-between">
                  <div
                    className={`flex size-14 items-center justify-center rounded-2xl ${item.bg} ${item.color} ring-background ring-4 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110`}
                  >
                    <Icon size={25} />
                  </div>

                  <span className="text-muted-foreground/20 group-hover:text-primary/40 text-3xl font-bold transition-colors duration-300">
                    {item.year}
                  </span>
                </div>

                <h3 className="text-lg font-semibold">{item.title}</h3>

                <p className="text-muted-foreground mt-3 text-sm leading-7">{item.description}</p>

                <div className="border-border mt-6 flex items-center justify-between border-t pt-4">
                  <span className={`text-xs font-semibold uppercase tracking-wider ${item.color}`}>
                    Milestone
                  </span>

                  <ArrowUpRight
                    size={18}
                    className="text-muted-foreground group-hover:text-primary transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </div>
              </article>
            );
          })}
        </div>

        <p className="text-muted-foreground mt-8 text-center text-xs">
          Illustrative journey stages. Add verified club milestones and dates when available.
        </p>
      </div>
    </section>
  );
}
