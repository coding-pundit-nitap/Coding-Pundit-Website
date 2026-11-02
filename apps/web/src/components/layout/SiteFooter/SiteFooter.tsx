import Link from 'next/link';

import { siteConfig } from '@/config/site.config';

export function SiteFooter() {
  return (
    <footer className="border-border bg-background text-foreground mt-auto border-t px-6 py-10">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
        {/* Club Information */}
        <div className="flex flex-col gap-2">
          <h2 className="text-base font-semibold">{siteConfig.name}</h2>

          <p className="text-muted-foreground max-w-xs text-sm">
            A student community that learns, solves, and builds together.
          </p>

          <p className="text-muted-foreground text-sm">{siteConfig.institute}</p>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-semibold">QUICK LINKS</h3>

          <nav className="text-muted-foreground flex flex-col gap-2 text-sm">
            <Link href="/" className="hover:text-foreground transition-colors">
              Home
            </Link>

            <a href="/practice" className="hover:text-foreground transition-colors">
              Practice
            </a>

            <a href="/contests" className="hover:text-foreground transition-colors">
              Contests
            </a>

            <a href="/learn" className="hover:text-foreground transition-colors">
              Learn
            </a>

            <a href="/events" className="hover:text-foreground transition-colors">
              Events
            </a>

            <a href="/about" className="hover:text-foreground transition-colors">
              About
            </a>
          </nav>
        </div>

        {/* Community */}
        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-semibold">COMMUNITY</h3>

          <nav className="text-muted-foreground flex flex-col gap-2 text-sm">
            <a href="/community" className="hover:text-foreground transition-colors">
              Discussion Forum
            </a>

            <a href="/projects" className="hover:text-foreground transition-colors">
              Projects
            </a>

            <a href="/team" className="hover:text-foreground transition-colors">
              Find a Team
            </a>

            <a href="/announcements" className="hover:text-foreground transition-colors">
              Announcements
            </a>
          </nav>
        </div>

        {/* Contact */}
        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-semibold">CONTACT</h3>

          <div className="text-muted-foreground flex flex-col gap-2 text-sm">
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="hover:text-foreground transition-colors"
            >
              Email Us
            </a>

            <a
              href="https://github.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors"
            >
              LinkedIn
            </a>

            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors"
            >
              Instagram
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-border text-muted-foreground mx-auto mt-8 flex max-w-6xl flex-col gap-3 border-t pt-5 text-xs sm:flex-row sm:items-center sm:justify-between">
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
