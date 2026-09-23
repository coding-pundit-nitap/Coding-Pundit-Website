import { siteConfig } from '@/config/site.config';

export function SiteFooter() {
  return (
    <footer className="border-border bg-surface-muted mt-auto border-t px-6 py-10">
      <div className="text-muted mx-auto flex max-w-5xl flex-col gap-2 text-sm">
        <p className="text-foreground font-medium">{siteConfig.name}</p>
        <p>{siteConfig.institute}</p>
        <p>
          <a href={`mailto:${siteConfig.contactEmail}`} className="hover:text-foreground">
            {siteConfig.contactEmail}
          </a>
        </p>
        <p className="mt-4 text-xs">
          &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
