import type { SelectHTMLAttributes } from 'react';

import { cn } from '../../lib/cn/cn';
import { FIELD_CLASSES } from '../Input/Input.constants';

import { SELECT_ARROW_CLASSES } from './Select.constants';

export function Select({ className, ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  return <select className={cn(FIELD_CLASSES, SELECT_ARROW_CLASSES, className)} {...props} />;
}
