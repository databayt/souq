import { z } from 'zod';

const phoneRegex = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;

export const addressSchema = z.object({
  name: z.string().min(1, 'Name is required').max(100),
  email: z.string().email('Invalid email format'),
  street: z.string().min(1, 'Street is required').max(200),
  city: z.string().min(1, 'City is required').max(100),
  state: z.string().min(1, 'State is required').max(100),
  zip: z.string().min(1, 'Zip is required').max(20),
  country: z.string().min(1, 'Country is required').max(100),
  phone: z
    .string()
    .min(1, 'Phone is required')
    .refine((val) => phoneRegex.test(val.replace(/\s/g, '')), {
      message: 'Invalid phone number format',
    }),
  setAsDefault: z.boolean().optional().default(false),
});

export const updateAddressSchema = addressSchema.partial().extend({
  id: z.string().min(1, 'Address id is required'),
  isDefault: z.boolean().optional(),
});
