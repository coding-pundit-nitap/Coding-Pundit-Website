import Image from 'next/image';

import { cn } from '@pundit/ui';

import type { MemberAvatarProps } from './MemberAvatar.interface';

export function MemberAvatar({ member, className }: MemberAvatarProps) {
  return (
    <div
      className={cn(
        'from-primary to-primary/70 bg-card text-primary-foreground ring-card bg-linear-to-br relative flex shrink-0 items-center justify-center overflow-hidden rounded-2xl font-semibold tracking-tight shadow-lg ring-4',
        className,
      )}
    >
      {member.avatarUrl ? (
        <Image
          src={member.avatarUrl}
          alt={member.name}
          fill
          sizes="160px"
          className="object-cover"
        />
      ) : (
        <span aria-hidden="true">{member.initials}</span>
      )}
    </div>
  );
}
