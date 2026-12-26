'use client';

import { Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';

import { Input } from '@pundit/ui';

import { HIDE_PASSWORD_LABEL, SHOW_PASSWORD_LABEL } from '../../constants';

import type { PasswordInputProps } from './PasswordInput.interface';

export function PasswordInput({ disabled, ...props }: PasswordInputProps) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div className="relative">
      <Input
        {...props}
        type={isVisible ? 'text' : 'password'}
        disabled={disabled}
        className="pr-12 [&::-ms-reveal]:hidden"
      />
      <button
        type="button"
        onClick={() => setIsVisible((visible) => !visible)}
        disabled={disabled}
        className="text-muted-foreground hover:text-foreground focus-visible:ring-primary/30 absolute inset-y-0 right-0 flex w-11 cursor-pointer items-center justify-center rounded-xl outline-none transition-colors focus-visible:ring-2 disabled:pointer-events-none disabled:opacity-60 [&_svg]:size-4"
      >
        {isVisible ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
        <span className="sr-only">{isVisible ? HIDE_PASSWORD_LABEL : SHOW_PASSWORD_LABEL}</span>
      </button>
    </div>
  );
}
