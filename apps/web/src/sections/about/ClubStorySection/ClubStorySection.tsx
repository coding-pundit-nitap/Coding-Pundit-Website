import { Code2, Users, Lightbulb, Rocket, ArrowUpRight, Sparkles } from 'lucide-react';

const highlights = [
  {
    icon: Code2,
    title: 'Learn by Doing',
    description: 'Practice programming concepts and turn your knowledge into real projects.',
    color: 'text-blue-500',
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/20',
  },
  {
    icon: Users,
    title: 'Grow Together',
    description: 'Connect with peers, exchange ideas and learn from different perspectives.',
    color: 'text-violet-500',
    bg: 'bg-violet-500/10',
    border: 'border-violet-500/20',
  },
  {
    icon: Rocket,
    title: 'Build the Future',
    description: 'Explore new technologies and work on solutions to meaningful problems.',
    color: 'text-emerald-500',
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/20',
  },
];

export function ClubStorySection() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative">
            <div className="from-primary/20 absolute -inset-3 rounded-3xl bg-gradient-to-br via-blue-500/10 to-violet-500/20 blur-2xl" />

            <div className="border-border bg-card relative overflow-hidden rounded-3xl border p-7 shadow-xl transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl sm:p-10">
              <div className="bg-primary/10 absolute right-0 top-0 size-40 rounded-full blur-3xl" />

              <div className="relative">
                <div className="border-primary/20 bg-primary/5 text-primary mb-8 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium">
                  <Sparkles size={16} />
                  Our Story
                </div>

                <div className="from-primary/20 text-primary mb-6 flex size-16 items-center justify-center rounded-2xl bg-gradient-to-br to-blue-500/10">
                  <Code2 size={32} />
                </div>

                <h3 className="text-3xl font-bold leading-tight sm:text-4xl">
                  More Than Code.
                  <span className="text-primary mt-2 block">A Community of Creators.</span>
                </h3>

                <p className="text-muted-foreground mt-5 leading-8">
                  Every great idea begins with curiosity. Our Coding Club brings students together
                  to explore technology, share knowledge and transform what they learn into
                  practical experiences.
                </p>

                <p className="text-muted-foreground mt-4 leading-8">
                  From solving programming challenges to collaborating on projects, we aim to create
                  a space where students can experiment, learn from mistakes and grow with
                  confidence.
                </p>

                <div className="border-border mt-8 flex items-center gap-3 border-t pt-6">
                  <div className="bg-primary/10 text-primary flex size-11 items-center justify-center rounded-xl">
                    <Lightbulb size={22} />
                  </div>
                  <div>
                    <p className="font-semibold">Ideas into Action</p>
                    <p className="text-muted-foreground text-sm">
                      Learn, collaborate, build and improve.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <p className="text-primary text-sm font-semibold uppercase tracking-[0.2em]">
              Who We Are
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Building Skills.
              <span className="text-muted-foreground block">Creating Opportunities.</span>
            </h2>

            <p className="text-muted-foreground mt-5 leading-8">
              We believe that technology becomes more powerful when people learn and build together.
              Our community encourages students to step beyond theory, explore their interests and
              discover what they can create.
            </p>

            <div className="mt-8 space-y-4">
              {highlights.map((item) => {
                const Icon = item.icon;

                return (
                  <article
                    key={item.title}
                    className={`group flex gap-4 rounded-2xl border ${item.border} bg-card p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg`}
                  >
                    <div
                      className={`flex size-12 shrink-0 items-center justify-center rounded-xl ${item.bg} ${item.color} transition-transform duration-300 group-hover:scale-110`}
                    >
                      <Icon size={23} />
                    </div>

                    <div className="flex-1">
                      <h3 className="font-semibold">{item.title}</h3>
                      <p className="text-muted-foreground mt-2 text-sm leading-6">
                        {item.description}
                      </p>
                    </div>

                    <ArrowUpRight
                      size={19}
                      className="text-muted-foreground group-hover:text-primary shrink-0 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
