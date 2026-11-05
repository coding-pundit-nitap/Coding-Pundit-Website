import Link from 'next/link';
import { ArrowRight, Code2, Sparkles, Users, Rocket } from 'lucide-react';

export function JoinJourneySection() {
  return (
    <section id="join" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="border-primary/20 bg-card hover:shadow-primary/10 group relative overflow-hidden rounded-3xl border shadow-xl transition-all duration-500 hover:shadow-2xl">
          <div className="from-primary/10 absolute inset-0 bg-gradient-to-br via-transparent to-blue-500/10" />
          <div className="bg-primary/10 absolute -right-20 -top-24 size-80 rounded-full blur-3xl transition-transform duration-700 group-hover:scale-125" />
          <div className="absolute -bottom-24 -left-20 size-72 rounded-full bg-blue-500/10 blur-3xl" />

          <div className="relative grid gap-10 p-7 sm:p-10 lg:grid-cols-[1fr_0.7fr] lg:items-center lg:p-14">
            <div>
              <span className="border-primary/20 bg-primary/5 text-primary inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium">
                <Sparkles size={16} />
                Your Next Chapter Starts Here
              </span>

              <h2 className="mt-6 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                Have an Idea?
                <span className="from-primary mt-2 block bg-gradient-to-r via-blue-500 to-cyan-500 bg-clip-text text-transparent">
                  Let&apos;s Build It Together.
                </span>
              </h2>

              <p className="text-muted-foreground mt-5 max-w-xl leading-8">
                Meet curious minds, explore technology, work on meaningful projects and become part
                of a community that grows together. Your journey can start with one small step.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/signup"
                  className="group/button bg-primary text-primary-foreground shadow-primary/20 hover:shadow-primary/30 inline-flex items-center gap-2 rounded-xl px-6 py-3.5 font-semibold shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  Join the Club
                  <ArrowRight
                    size={18}
                    className="transition-transform duration-300 group-hover/button:translate-x-1"
                  />
                </Link>

                <Link
                  href="/events"
                  className="border-border bg-background/70 hover:border-primary/40 hover:bg-primary/5 inline-flex items-center gap-2 rounded-xl border px-6 py-3.5 font-semibold transition-all duration-300 hover:-translate-y-1"
                >
                  Explore Events
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-blue-500/20 bg-blue-500/5 p-5 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-500/10">
                <div className="mb-5 flex size-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-500">
                  <Code2 size={25} />
                </div>
                <h3 className="font-semibold">Learn</h3>
                <p className="text-muted-foreground mt-2 text-sm leading-6">
                  Develop skills through practice and exploration.
                </p>
              </div>

              <div className="rounded-2xl border border-violet-500/20 bg-violet-500/5 p-5 transition-all duration-300 hover:-translate-y-1 hover:bg-violet-500/10">
                <div className="mb-5 flex size-12 items-center justify-center rounded-xl bg-violet-500/10 text-violet-500">
                  <Users size={25} />
                </div>
                <h3 className="font-semibold">Connect</h3>
                <p className="text-muted-foreground mt-2 text-sm leading-6">
                  Meet peers who share your curiosity.
                </p>
              </div>

              <div className="col-span-2 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-5 transition-all duration-300 hover:-translate-y-1 hover:bg-emerald-500/10">
                <div className="flex items-center gap-4">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500">
                    <Rocket size={25} />
                  </div>
                  <div>
                    <h3 className="font-semibold">Create Something Meaningful</h3>
                    <p className="text-muted-foreground mt-1 text-sm leading-6">
                      Turn your ideas into projects with your community.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
