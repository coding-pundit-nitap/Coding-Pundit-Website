import { highlights } from './ClubHighlightsSection.constants';

export function ClubHighlightsSection() {
  return (
    <section className="px-6 py-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <h2 className="text-foreground text-2xl font-bold">Explore Our Club</h2>
          <p className="text-muted-foreground mt-2">
            Discover opportunities and activities in our coding community.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {highlights.map((card) => (
            <article
              key={card.id}
              className="border-border bg-background rounded-xl border p-6 transition-shadow hover:shadow-md"
            >
              <h3 className="text-foreground mb-4 text-lg font-semibold">{card.title}</h3>

              <ul className="space-y-3">
                {card.items.map((item) => (
                  <li key={item} className="text-muted-foreground flex items-start gap-3 text-sm">
                    <span className="bg-primary mt-1.5 h-2 w-2 shrink-0 rounded-full" />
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
