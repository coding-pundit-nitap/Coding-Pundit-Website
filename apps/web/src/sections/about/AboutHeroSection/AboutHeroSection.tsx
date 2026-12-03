import Link from 'next/link';
import { Code2, ArrowUpRight, Users, Sparkles } from 'lucide-react';

export function AboutHeroSection() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      <div className="from-primary/10 via-background to-background absolute inset-0 -z-10 bg-gradient-to-br" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
        <div>
          <div className="border-primary/20 bg-primary/5 text-primary mb-6 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium">
            <Sparkles size={16} />
            Welcome to Coding Pundit
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            Building Skills.
            <span className="text-primary block">Creating Impact.</span>
          </h1>

          <p className="text-muted-foreground mt-6 max-w-xl text-base leading-8 sm:text-lg">
            Coding Pundit is a student-driven community at NIT Arunachal Pradesh where passionate
            learners come together to code, collaborate, build projects and grow as developers.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/signup"
              className="bg-primary text-primary-foreground inline-flex items-center gap-2 rounded-xl px-6 py-3 font-semibold transition hover:opacity-90"
            >
              Join Our Community
              <ArrowUpRight size={18} />
            </Link>

            <Link
              href="#our-story"
              className="border-border hover:bg-muted inline-flex items-center gap-2 rounded-xl border px-6 py-3 font-semibold transition"
            >
              Explore Our Story
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>

        <div className="relative">
          <div className="border-border bg-card rounded-3xl border p-8 shadow-xl">
            <div className="mb-8 flex items-center justify-between">
              <div className="bg-primary/10 text-primary flex size-14 items-center justify-center rounded-2xl">
                <Code2 size={30} />
              </div>
              <span className="bg-primary/10 text-primary rounded-full px-4 py-2 text-sm font-medium">
                Learn · Build · Grow
              </span>
            </div>

            <h2 className="text-2xl font-bold">More than just coding</h2>
            <p className="text-muted-foreground mt-3 leading-7">
              A place to exchange ideas, explore technology, participate in events and turn
              curiosity into real-world projects.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="bg-muted/60 rounded-2xl p-5">
                <Users size={22} className="text-primary mb-3" />
                <p className="font-semibold">Community</p>
                <p className="text-muted-foreground mt-1 text-sm">Learn together</p>
              </div>
              <div className="bg-muted/60 rounded-2xl p-5">
                <Code2 size={22} className="text-primary mb-3" />
                <p className="font-semibold">Innovation</p>
                <p className="text-muted-foreground mt-1 text-sm">Build together</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
