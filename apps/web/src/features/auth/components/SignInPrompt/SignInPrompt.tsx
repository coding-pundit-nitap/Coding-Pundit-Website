import { LogIn } from 'lucide-react';
import Link from 'next/link';

import { buttonVariants, cn } from '@pundit/ui';

import type { SignInPromptProps } from './SignInPrompt.interface';

export function SignInPrompt({ title, description }: SignInPromptProps) {
  return (
    <div className="border-border bg-card rounded-card border p-8 text-center">
      <LogIn aria-hidden="true" className="text-muted-foreground mx-auto size-9" />
      <h2 className="text-foreground mt-4 text-xl font-semibold">{title}</h2>
      <p className="text-muted-foreground mt-2 text-sm">{description}</p>
      <Link href="/login" className={cn(buttonVariants(), 'mt-6')}>
        Log in
      </Link>
    </div>
  );
}
