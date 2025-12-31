import { z } from 'zod';

export const metricSchema = z.object({
  metricName: z.string().min(1, 'Metric name is required.'),
  value: z.number().min(0, 'Value must be non-negative.'),
  category: z.string().optional()
});

export const metricEntrySchema = z.object({
  body: z.object({
    name: z.string().min(1, 'Metric name is required.'),
    val: z.number().min(0, 'Value must be non-negative.'),
    cat: z.string().optional(),
  }),
});
