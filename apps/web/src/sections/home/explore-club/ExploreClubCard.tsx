import type { LucideIcon } from 'lucide-react';

interface Props {
  title: string;
  description: string;
  icon: LucideIcon;
}

export function ExploreClubCard({ title, description, icon: Icon }: Props) {
  return (
    <article className="border-border bg-card hover:border-primary/30 group relative overflow-hidden rounded-2xl border p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
      <div className="bg-primary/5 group-hover:bg-primary/10 absolute -right-8 -top-8 size-24 rounded-full transition-colors" />
      <div className="relative">
        <div className="bg-primary/10 text-primary flex size-12 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110">
          <Icon size={25} />
        </div>
        <h3 className="text-foreground mt-5 text-lg font-bold">{title}</h3>
        <p className="text-muted-foreground mt-2 text-sm leading-6">{description}</p>
      </div>
    </article>
  );
}
