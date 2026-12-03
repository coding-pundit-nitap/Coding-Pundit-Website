import { Quote, Star, MessageCircle } from 'lucide-react';

const testimonials = [
  {
    quote:
      'Being part of a coding community encourages me to practise consistently and learn from other students.',
    name: 'Student Name',
    role: 'CSE Student',
    initials: 'S1',
    color: 'text-blue-500',
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/20',
  },
  {
    quote:
      'Working with others gives me new perspectives and helps me approach technical problems differently.',
    name: 'Student Name',
    role: 'Engineering Student',
    initials: 'S2',
    color: 'text-violet-500',
    bg: 'bg-violet-500/10',
    border: 'border-violet-500/20',
  },
  {
    quote:
      'A supportive environment makes it easier to explore ideas, build projects and improve my skills.',
    name: 'Student Name',
    role: 'Club Member',
    initials: 'S3',
    color: 'text-emerald-500',
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/20',
  },
];

export function TestimonialsSection() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-24">
      <div className="pointer-events-none absolute -left-24 top-16 -z-10 size-72 rounded-full bg-violet-500/10 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="border-primary/20 bg-primary/5 text-primary inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium">
            <MessageCircle size={16} />
            Community Voices
          </span>

          <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
            What Our Members Say
          </h2>

          <p className="text-muted-foreground mt-4 leading-7">
            A strong community is built on shared experiences, mutual support and the willingness to
            learn together.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map((item) => (
            <article
              key={item.initials}
              className={`group relative flex flex-col rounded-2xl border ${item.border} bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl sm:p-7`}
            >
              <div className="mb-6 flex items-start justify-between">
                <div
                  className={`flex size-12 items-center justify-center rounded-xl ${item.bg} ${item.color} transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110`}
                >
                  <Quote size={24} />
                </div>

                <div className="flex gap-1 text-amber-500">
                  {Array.from({ length: 5 }, (_, index) => (
                    <Star key={index} size={14} fill="currentColor" aria-hidden="true" />
                  ))}
                </div>
              </div>

              <p className="text-muted-foreground flex-1 leading-7">“{item.quote}”</p>

              <div className="border-border mt-7 flex items-center gap-3 border-t pt-5">
                <div
                  className={`flex size-11 items-center justify-center rounded-full ${item.bg} text-sm font-bold ${item.color}`}
                >
                  {item.initials}
                </div>

                <div>
                  <h3 className="font-semibold">{item.name}</h3>
                  <p className="text-muted-foreground mt-1 text-sm">{item.role}</p>
                </div>
              </div>

              <div
                className={`absolute bottom-0 left-6 right-6 h-0.5 rounded-full ${item.bg} transition-all duration-300 group-hover:left-0 group-hover:right-0`}
              />
            </article>
          ))}
        </div>

        <p className="text-muted-foreground mt-6 text-center text-xs">
          Replace sample quotes and names with approved feedback from actual members.
        </p>
      </div>
    </section>
  );
}
