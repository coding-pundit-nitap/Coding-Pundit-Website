import type { ButtonSize, ButtonVariant } from './Button.interface';

export const BUTTON_BASE_CLASSES =
  'inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:ring-brand-500 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50';

export const BUTTON_VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: 'bg-brand-600 text-white hover:bg-brand-500',
  secondary: 'bg-surface-muted text-foreground border border-border hover:bg-border/40',
  ghost: 'text-foreground hover:bg-surface-muted',
};

export const BUTTON_SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'h-8 px-3 text-sm',
  md: 'h-10 px-4 text-sm',
  lg: 'h-12 px-4 text-base',
};

export const BUTTON_DEFAULT_VARIANT: ButtonVariant = 'primary';

export const BUTTON_DEFAULT_SIZE: ButtonSize = 'md';
