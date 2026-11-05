import Link from 'next/link';
import { Code2, ArrowRight, Sparkles, Users, Trophy } from 'lucide-react';
import { siteConfig } from '@/config/site.config';

export function HeroSection() {
  return (
    <section className="border-border from-primary/10 via-background to-background relative isolate overflow-hidden border-b bg-gradient-to-br px-6 py-20 sm:py-28">
      <div className="bg-primary/10 pointer-events-none absolute -right-24 -top-24 -z-10 size-96 rounded-full blur-3xl" />
      <div className="bg-primary/10 pointer-events-none absolute -bottom-32 -left-20 -z-10 size-80 rounded-full blur-3xl" />

      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
        <div>
          <div className="border-primary/20 bg-primary/5 text-primary mb-6 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium">
            <Sparkles size={16} />
            {siteConfig.institute}
          </div>

          <h1 className="text-foreground max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            {siteConfig.name}
            <span className="text-primary mt-2 block">Learn. Build. Innovate.</span>
          </h1>

          <p className="text-muted-foreground mt-6 max-w-xl text-base leading-8 sm:text-lg">
            {siteConfig.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/signup"
              className="bg-primary text-primary-foreground shadow-primary/20 inline-flex items-center gap-2 rounded-xl px-6 py-3 font-semibold shadow-lg transition hover:-translate-y-1 hover:opacity-90"
            >
              Join Coding Pundit <ArrowRight size={18} />
            </Link>
            <Link
              href="/about"
              className="border-border bg-card text-foreground hover:border-primary/40 hover:bg-primary/5 inline-flex items-center gap-2 rounded-xl border px-6 py-3 font-semibold transition hover:-translate-y-1"
            >
              Discover our story
            </Link>
          </div>
        </div>

        <div className="relative">
          <div className="border-border bg-card/80 shadow-primary/5 rounded-3xl border p-7 shadow-2xl backdrop-blur sm:p-9">
            <div className="mb-8 flex items-center justify-between">
              <div className="bg-primary/10 text-primary flex size-14 items-center justify-center rounded-2xl">
                <Code2 size={30} />
              </div>
              <span className="bg-primary/10 text-primary rounded-full px-4 py-2 text-xs font-semibold">
                CODING COMMUNITY
              </span>
            </div>
            <p className="text-muted-foreground text-sm font-medium uppercase tracking-widest">
              Think beyond code
            </p>
            <h2 className="text-foreground mt-3 text-3xl font-bold tracking-tight">
              Turn ideas into impact.
            </h2>
            <p className="text-muted-foreground mt-4 leading-7">
              Connect with curious minds, explore technology, participate in events and build
              projects together.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="border-border bg-background rounded-2xl border p-5">
                <Users className="text-primary mb-3" size={24} />
                <p className="text-foreground font-semibold">Community</p>
                <p className="text-muted-foreground mt-1 text-sm">Grow together</p>
              </div>
              <div className="border-border bg-background rounded-2xl border p-5">
                <Trophy className="text-primary mb-3" size={24} />
                <p className="text-foreground font-semibold">Challenges</p>
                <p className="text-muted-foreground mt-1 text-sm">Achieve together</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
