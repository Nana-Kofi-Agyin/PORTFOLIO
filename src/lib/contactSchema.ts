import { z } from 'zod';

const noLineBreaks = (val: string) => !/[\r\n]/.test(val);

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'Enter your name.')
    .max(100, 'Use 100 characters or fewer.')
    .refine(noLineBreaks, 'Remove the line break.'),
  email: z
    .string()
    .trim()
    .min(1, 'Enter your email address.')
    .max(254, 'Use 254 characters or fewer.')
    .email('Enter an email address like name@example.com.'),
  message: z
    .string()
    .trim()
    .min(1, 'Write a message.')
    .min(10, 'Write at least 10 characters so I know what you need.')
    .max(5000, 'Use 5000 characters or fewer.'),
  website: z.string().optional(),
  elapsed: z.number().optional(),
});

export type ContactPayload = z.infer<typeof contactSchema>;
export type ContactFieldErrors = Partial<Record<'name' | 'email' | 'message', string>>;

export function extractFieldErrors(error: z.ZodError): ContactFieldErrors {
  const result: ContactFieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path[0];
    if ((key === 'name' || key === 'email' || key === 'message') && !result[key]) {
      result[key] = issue.message;
    }
  }
  return result;
}
