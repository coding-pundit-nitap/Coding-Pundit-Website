import { exploreClubItems } from './ExploreClubSection.constants';
import { ExploreClubCard } from './ExploreClubCard';

export function ExploreClubSection() {
  return (
    <section id="explore-club" className="px-6 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 max-w-2xl">
          <p className="text-primary text-sm font-semibold uppercase tracking-widest">
            Explore the club
          </p>
          <h2 className="text-foreground mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Everything you need to grow
          </h2>
          <p className="text-muted-foreground mt-4 leading-7">
            Discover opportunities to learn, collaborate, compete and create with our community.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {exploreClubItems.map((item) => (
            <ExploreClubCard
              key={item.id}
              title={item.title}
              description={item.description}
              icon={item.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
