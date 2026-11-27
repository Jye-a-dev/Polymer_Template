import { z } from 'zod';

export const createExampleSchema = z.object({
  title: z.string().trim().min(2, 'Title must be at least 2 characters').max(80),
  description: z.string().trim().min(4, 'Description must be at least 4 characters').max(200),
});

export type CreateExampleSchema = z.infer<typeof createExampleSchema>;
