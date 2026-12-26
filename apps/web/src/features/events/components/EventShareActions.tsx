'use client';

import { Check, Link2, MessageCircle, Share2 } from 'lucide-react';
import { useState } from 'react';

import { Button, buttonVariants } from '@pundit/ui';

import { env } from '@/lib/env';

interface EventShareActionsProps {
  title: string;
  slug: string;
}

export function EventShareActions({ title, slug }: EventShareActionsProps) {
  const [copied, setCopied] = useState(false);

  const eventUrl = `${env.siteUrl}/events/${encodeURIComponent(slug)}`;

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(eventUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  async function shareEvent() {
    if (navigator.share) {
      try {
        await navigator.share({ title, text: `Check out this event: ${title}`, url: eventUrl });
      } catch {
        return;
      }
    } else {
      await copyLink();
    }
  }

  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(`${title} - ${eventUrl}`)}`;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button variant="outline" size="sm" onClick={copyLink}>
        {copied ? <Check /> : <Link2 />}
        {copied ? 'Copied' : 'Copy link'}
      </Button>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={buttonVariants({ variant: 'outline', size: 'sm' })}
      >
        <MessageCircle />
        WhatsApp
      </a>
      <Button variant="outline" size="sm" onClick={() => void shareEvent()}>
        <Share2 />
        Share
      </Button>
    </div>
  );
}
