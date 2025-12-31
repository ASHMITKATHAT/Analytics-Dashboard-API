import { z } from 'zod';

export const registerSchema = z.object({
  body: z.object({
    username: z.string().min(3, 'Username must be at least 3 characters long.').max(50, 'Username cannot exceed 50 characters.'),
    email: z.string().email('Invalid email address.'),
    pwd: z.string().min(8, 'Password must be at least 8 characters long.').max(100, 'Password cannot exceed 100 characters.'),
    role: z.enum(['Admin', 'User']).optional(),
  }),
});

export const loginSchema = z.object({
  body: z.object({
    email: z.string().email('Invalid email address.'),
    pwd: z.string().min(1, 'Password is required.'),
  }),
});

export const userUpdateSchema = z.object({
  body: z.object({
    username: z.string().min(3, 'Username must be at least 3 characters long.').max(50, 'Username cannot exceed 50 characters.').optional(),
    email: z.string().email('Invalid email address.').optional(),
    role: z.enum(['Admin', 'User']).optional(),
  }),
});

export const passwordUpdateSchema = z.object({
  body: z.object({
    currentPassword: z.string().min(1, 'Current password is required.'),
    newPassword: z.string().min(8, 'New password must be at least 8 characters long.').max(100, 'New password cannot exceed 100 characters.'),
  }),
});
