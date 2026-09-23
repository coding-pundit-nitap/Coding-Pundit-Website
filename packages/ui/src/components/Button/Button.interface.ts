import type { ButtonHTMLAttributes, ReactNode } from 'react';

import type { Size, Variant } from '../../types/component.types';

export type ButtonVariant = Variant;

export type ButtonSize = Size;

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}
