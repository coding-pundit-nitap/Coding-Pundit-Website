import { cn } from '../../lib/cn/cn';

import {
  BUTTON_BASE_CLASSES,
  BUTTON_DEFAULT_SIZE,
  BUTTON_DEFAULT_VARIANT,
  BUTTON_SIZE_CLASSES,
  BUTTON_VARIANT_CLASSES,
} from './Button.constants';
import type { ButtonProps } from './Button.interface';

export function Button({
  variant = BUTTON_DEFAULT_VARIANT,
  size = BUTTON_DEFAULT_SIZE,
  className,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        BUTTON_BASE_CLASSES,
        BUTTON_VARIANT_CLASSES[variant],
        BUTTON_SIZE_CLASSES[size],
        className,
      )}
      {...props}
    />
  );
}
