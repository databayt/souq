import { z } from 'zod';

export const createCouponSchema = z.object({
  code: z.string().min(1, 'Code is required').max(50),
  description: z.string().min(1, 'Description is required').max(500),
  discount: z.coerce.number().positive('Discount must be positive').max(100, 'Discount cannot exceed 100%'),
  forNewUser: z.boolean().optional().default(false),
  isPublic: z.boolean().optional().default(true),
  expiresAt: z.coerce.date().refine((d) => d > new Date(), {
    message: 'expiresAt must be in the future',
  }),
  // minOrderAmount accepted by callers but not yet persisted in the schema; allowed for forward-compat.
  minOrderAmount: z.coerce.number().nonnegative().optional(),
});
