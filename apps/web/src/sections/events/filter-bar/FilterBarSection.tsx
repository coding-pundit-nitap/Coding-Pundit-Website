import { FILTER_BAR_SECTION_EMPTY_MESSAGE } from './FilterBarSection.constants';

export async function FilterBarSection() {
  const items: unknown[] = [];

  return (
    <section className="border-border relative overflow-hidden border-b px-6 py-12">
      {/* Grid Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30 [background-image:linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] [background-size:40px_40px]"
      />

      {/* Soft Glow */}
      <div
        aria-hidden="true"
        className="bg-primary/10 pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full blur-3xl"
      />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl">
        {/* Heading */}
        <div className="mb-8">
          <p className="text-muted-foreground mb-2 text-sm font-medium uppercase tracking-wider">
            Events
          </p>

          <h2 className="text-foreground text-3xl font-bold tracking-tight md:text-4xl">
            Welcome to Coding Pundit
          </h2>

          <p className="text-muted-foreground mt-2 text-sm md:text-base">
            Discover hackathons, workshops, competitions and more.
          </p>
        </div>

        {items.length === 0 ? (
          <p className="text-muted-foreground mb-6">{FILTER_BAR_SECTION_EMPTY_MESSAGE}</p>
        ) : null}

        {/* Filter Bar */}
        <div className="border-border bg-background/90 rounded-2xl border p-4 shadow-sm backdrop-blur-sm">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            {/* Search */}
            <div className="relative w-full lg:flex-1">
              <input
                type="text"
                placeholder="Search events..."
                className="border-border bg-muted/30 text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-primary/20 h-11 w-full rounded-xl border px-4 pr-24 text-sm outline-none transition focus:ring-2"
              />

              <button
                type="button"
                className="bg-primary text-primary-foreground absolute right-1 top-1 h-9 rounded-lg px-4 text-sm font-medium transition hover:opacity-90"
              >
                Search
              </button>
            </div>

            {/* Status */}
            <select
              className="border-border bg-muted/30 text-foreground focus:border-primary focus:ring-primary/20 h-11 w-full cursor-pointer rounded-xl border px-4 text-sm outline-none transition focus:ring-2 lg:w-40"
              defaultValue="all"
            >
              <option value="all">All Events</option>
              <option value="upcoming">Upcoming</option>
              <option value="past">Past</option>
            </select>

            {/* Category */}
            <select
              className="border-border bg-muted/30 text-foreground focus:border-primary focus:ring-primary/20 h-11 w-full cursor-pointer rounded-xl border px-4 text-sm outline-none transition focus:ring-2 lg:w-52"
              defaultValue="all"
            >
              <option value="all">All Categories</option>
              <option value="hackathon">Hackathon</option>
              <option value="workshop">Workshop</option>
              <option value="seminar">Seminar</option>
              <option value="web-development">Web Development</option>
              <option value="dsa">DSA</option>
              <option value="ai-ml">AI / ML</option>
              <option value="competition">Competition</option>
            </select>
          </div>
        </div>
      </div>
    </section>
  );
}
