import { Compass, Eye, Heart, Lightbulb, Users, Rocket } from 'lucide-react';

const values = [
  {
    title: 'Continuous Learning',
    description:
      'Keep exploring new technologies, sharpening skills and learning through hands-on practice.',
    icon: Lightbulb,
    color: 'text-amber-500',
    bg: 'bg-amber-500/10',
    border: 'border-amber-500/20',
  },
  {
    title: 'Collaboration',
    description: 'Share knowledge, support fellow developers and create better solutions together.',
    icon: Users,
    color: 'text-blue-500',
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/20',
  },
  {
    title: 'Innovation',
    description:
      'Experiment with fresh ideas, challenge assumptions and build meaningful projects.',
    icon: Rocket,
    color: 'text-violet-500',
    bg: 'bg-violet-500/10',
    border: 'border-violet-500/20',
  },
];

export function MissionVisionSection() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="border-primary/20 bg-primary/5 text-primary inline-flex rounded-full border px-4 py-2 text-sm font-medium">
            What Drives Us
          </span>
          <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
            Purpose Behind Every Line of Code
          </h2>
          <p className="text-muted-foreground mt-4 leading-7">
            Our mission, vision and values guide how we learn, build and grow as a community.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <article className="via-card to-card group relative overflow-hidden rounded-3xl border border-blue-500/20 bg-gradient-to-br from-blue-500/10 p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:shadow-xl hover:shadow-blue-500/10 sm:p-9">
            <div className="mb-6 flex size-14 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-500 transition-transform duration-300 group-hover:scale-110">
              <Compass size={28} />
            </div>
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-500">
              Our Mission
            </p>
            <h3 className="mt-3 text-2xl font-bold">Learn Together, Build Together</h3>
            <p className="text-muted-foreground mt-4 max-w-xl leading-7">
              To create an inclusive environment where students develop technical skills, exchange
              ideas, solve problems and turn their knowledge into practical projects.
            </p>
            <div className="mt-7 h-1 w-16 rounded-full bg-blue-500 transition-all duration-300 group-hover:w-28" />
          </article>

          <article className="via-card to-card group relative overflow-hidden rounded-3xl border border-violet-500/20 bg-gradient-to-br from-violet-500/10 p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-violet-500/40 hover:shadow-xl hover:shadow-violet-500/10 sm:p-9">
            <div className="mb-6 flex size-14 items-center justify-center rounded-2xl bg-violet-500/10 text-violet-500 transition-transform duration-300 group-hover:scale-110">
              <Eye size={28} />
            </div>
            <p className="text-sm font-semibold uppercase tracking-widest text-violet-500">
              Our Vision
            </p>
            <h3 className="mt-3 text-2xl font-bold">Empowering Future Innovators</h3>
            <p className="text-muted-foreground mt-4 max-w-xl leading-7">
              To nurture a generation of confident developers and technology leaders who
              collaborate, innovate and create solutions that make a positive impact.
            </p>
            <div className="mt-7 h-1 w-16 rounded-full bg-violet-500 transition-all duration-300 group-hover:w-28" />
          </article>
        </div>

        <div className="mt-12">
          <div className="mb-6">
            <h3 className="text-2xl font-bold">Values We Code By</h3>
            <p className="text-muted-foreground mt-2">The principles that shape our community.</p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {values.map((value) => {
              const Icon = value.icon;

              return (
                <article
                  key={value.title}
                  className={`group rounded-2xl border ${value.border} bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl`}
                >
                  <div
                    className={`mb-5 flex size-12 items-center justify-center rounded-xl ${value.bg} ${value.color} transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110`}
                  >
                    <Icon size={24} />
                  </div>
                  <h4 className="text-lg font-semibold">{value.title}</h4>
                  <p className="text-muted-foreground mt-3 text-sm leading-6">
                    {value.description}
                  </p>
                  <div
                    className={`mt-5 h-1 w-10 rounded-full ${value.bg} transition-all duration-300 group-hover:w-full`}
                  />
                </article>
              );
            })}
          </div>
        </div>

        <div className="mt-8 flex items-start gap-4 rounded-2xl border border-rose-500/20 bg-rose-500/5 p-5 sm:p-6">
          <div className="rounded-xl bg-rose-500/10 p-3 text-rose-500">
            <Heart size={23} />
          </div>
          <div>
            <h4 className="font-semibold">A Community First</h4>
            <p className="text-muted-foreground mt-1 text-sm leading-6">
              Everyone has something to teach and something to learn. We grow stronger when we help
              each other succeed.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
