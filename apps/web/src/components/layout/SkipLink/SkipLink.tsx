import { buttonVariants, cn } from '@pundit/ui';

import { MAIN_CONTENT_ID, SKIP_LINK_LABEL } from './SkipLink.constants';

export function SkipLink() {
  return (
    <a
      href={`#${MAIN_CONTENT_ID}`}
      className={cn(
        buttonVariants({ size: 'sm' }),
        'fixed left-4 top-4 z-[60] -translate-y-24 focus:translate-y-0',
      )}
    >
      {SKIP_LINK_LABEL}
    </a>
  );
}
