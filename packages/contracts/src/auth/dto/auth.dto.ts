import type { z } from 'zod';

import type { loginResponseSchema, loginSchema, registerSchema } from '../schemas/auth.schema';

export type RegisterDto = z.infer<typeof registerSchema>;
export type LoginDto = z.infer<typeof loginSchema>;
export type LoginResponse = z.infer<typeof loginResponseSchema>;
