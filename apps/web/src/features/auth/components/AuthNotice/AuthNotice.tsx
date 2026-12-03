import { Info } from 'lucide-react';

import { ACCOUNTS_NOT_OPEN_MESSAGE } from '../../constants/auth-form.constants';

export function AuthNotice() {
  return (
    <p
      role="status"
      className="border-primary/20 bg-secondary text-secondary-foreground motion-safe:animate-fade-up flex gap-3 rounded-xl border p-4 text-sm leading-6"
    >
      <Info className="text-primary mt-0.5 size-4 shrink-0" />
      {ACCOUNTS_NOT_OPEN_MESSAGE}
    </p>
  );
}
