import { siteConfig } from "@/config/site.config";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-border bg-background px-6 py-10 text-foreground">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">

        {/* Club Information */}
        <div className="flex flex-col gap-2">
          <h2 className="text-base font-semibold">
            {siteConfig.name}
          </h2>

          <p className="max-w-xs text-sm text-muted-foreground">
            A student community that learns, solves, and builds together.
          </p>

          <p className="text-sm text-muted-foreground">
            {siteConfig.institute}
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-semibold">QUICK LINKS</h3>

          <nav className="flex flex-col gap-2 text-sm text-muted-foreground">
            <a href="/" className="transition-colors hover:text-foreground">
              Home
            </a>

            <a href="/practice" className="transition-colors hover:text-foreground">
              Practice
            </a>

            <a href="/contests" className="transition-colors hover:text-foreground">
              Contests
            </a>

            <a href="/learn" className="transition-colors hover:text-foreground">
              Learn
            </a>

            <a href="/events" className="transition-colors hover:text-foreground">
              Events
            </a>

            <a href="/about" className="transition-colors hover:text-foreground">
              About
            </a>
          </nav>
        </div>

        {/* Community */}
        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-semibold">COMMUNITY</h3>

          <nav className="flex flex-col gap-2 text-sm text-muted-foreground">
            <a href="/community" className="transition-colors hover:text-foreground">
              Discussion Forum
            </a>

            <a href="/projects" className="transition-colors hover:text-foreground">
              Projects
            </a>

            <a href="/team" className="transition-colors hover:text-foreground">
              Find a Team
            </a>

            <a href="/announcements" className="transition-colors hover:text-foreground">
              Announcements
            </a>
          </nav>
        </div>

        {/* Contact */}
        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-semibold">CONTACT</h3>

          <div className="flex flex-col gap-2 text-sm text-muted-foreground">
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="transition-colors hover:text-foreground"
            >
              Email Us
            </a>

            <a
              href="https://github.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-foreground"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-foreground"
            >
              LinkedIn
            </a>

            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-foreground"
            >
              Instagram
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mx-auto mt-8 flex max-w-6xl flex-col gap-3 border-t border-border pt-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
        </p>

        <nav aria-label="Legal links" className="flex gap-5">
          <a href="/privacy" className="hover:text-foreground">
            Privacy Policy
          </a>

          <a href="/terms" className="hover:text-foreground">
            Terms
          </a>

          <a href="/contact" className="hover:text-foreground">
            Contact
          </a>
        </nav>
      </div>
    </footer>
  );
}