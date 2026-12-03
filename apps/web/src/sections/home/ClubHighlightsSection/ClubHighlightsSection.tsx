import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { highlights } from './ClubHighlightsSection.constants';

export function ClubHighlightsSection() {
  return (
    <section className="border-border bg-muted/20 border-y px-6 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 max-w-2xl">
          <p className="text-primary text-sm font-semibold uppercase tracking-widest">
            What happens here
          </p>
          <h2 className="text-foreground mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Explore our club
          </h2>
          <p className="text-muted-foreground mt-4 leading-7">
            From learning resources to project showcases, find ways to take your next step.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {highlights.map((card) => (
            <article
              key={card.id}
              className="border-border bg-card hover:border-primary/30 group rounded-2xl border p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-foreground text-lg font-bold">{card.title}</h3>
                <ArrowUpRight
                  size={19}
                  className="text-muted-foreground group-hover:text-primary shrink-0 transition-colors"
                />
              </div>
              <ul className="mt-6 space-y-4">
                {card.items.map((item) => (
                  <li
                    key={item}
                    className="text-muted-foreground flex items-start gap-3 text-sm leading-6"
                  >
                    <CheckCircle2 size={17} className="text-primary mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
