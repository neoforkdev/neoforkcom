import { z } from 'zod';

/**
 * Form Validation Schemas
 * Using Zod for type-safe validation with clear error messages
 */

// Contact Form Schema
export const contactFormSchema = z.object({
  name: z.string()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name must be less than 100 characters'),
  email: z.string()
    .email('Please enter a valid email address')
    .toLowerCase(),
  company: z.string()
    .min(2, 'Company name must be at least 2 characters')
    .max(100, 'Company name must be less than 100 characters')
    .optional(),
  phone: z.string()
    .regex(/^\+?[\d\s\-()]+$/, 'Please enter a valid phone number')
    .optional(),
  message: z.string()
    .min(10, 'Message must be at least 10 characters')
    .max(1000, 'Message must be less than 1000 characters'),
  service: z.enum(['devops', 'architecture', 'sre', 'backend', 'other']).optional(),
  budget: z.enum(['under-50k', '50k-100k', '100k-250k', '250k-plus', 'not-sure']).optional(),
  timeline: z.enum(['immediate', '1-3-months', '3-6-months', '6-plus-months']).optional(),
  consent: z.boolean()
    .refine((val) => val === true, 'You must agree to the privacy policy'),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;

// Squad Builder Form Schema
export const squadBuilderSchema = z.object({
  name: z.string()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name must be less than 100 characters'),
  email: z.string()
    .email('Please enter a valid email address')
    .toLowerCase(),
  company: z.string()
    .min(2, 'Company name must be at least 2 characters')
    .max(100, 'Company name must be less than 100 characters'),
  roles: z.array(z.object({
    type: z.enum(['devops', 'cloud-architect', 'sre', 'backend', 'platform']),
    level: z.enum(['mid', 'senior', 'lead', 'principal']),
    quantity: z.number().min(1).max(10),
  }))
    .min(1, 'Please select at least one role')
    .max(10, 'Maximum 10 different role types'),
  duration: z.enum(['3-months', '6-months', '12-months', 'ongoing']),
  startDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Please enter a valid date'),
  budget: z.enum(['50k-100k', '100k-250k', '250k-500k', '500k-plus', 'flexible']),
  requirements: z.string()
    .min(20, 'Please provide more details about your requirements')
    .max(2000, 'Requirements must be less than 2000 characters')
    .optional(),
  consent: z.boolean()
    .refine((val) => val === true, 'You must agree to the privacy policy'),
});

export type SquadBuilderData = z.infer<typeof squadBuilderSchema>;

// Newsletter Subscription Schema
export const newsletterSchema = z.object({
  email: z.string()
    .email('Please enter a valid email address')
    .toLowerCase(),
  consent: z.boolean()
    .refine((val) => val === true, 'You must agree to receive emails'),
});

export type NewsletterData = z.infer<typeof newsletterSchema>;

/**
 * Validation Helper Functions
 */

export function validateForm<T>(
  schema: z.ZodSchema<T>,
  data: unknown
): { success: true; data: T } | { success: false; errors: Record<string, string> } {
  try {
    const validated = schema.parse(data);
    return { success: true, data: validated };
  } catch (error) {
    if (error instanceof z.ZodError) {
      const errors: Record<string, string> = {};
      error.errors.forEach((err) => {
        const path = err.path.join('.');
        errors[path] = err.message;
      });
      return { success: false, errors };
    }
    return { success: false, errors: { _form: 'Validation failed' } };
  }
}

/**
 * Sanitization Helpers
 */

export function sanitizeString(input: string): string {
  return input
    .trim()
    .replace(/[<>]/g, '') // Remove potential HTML tags
    .slice(0, 1000); // Limit length
}

export function sanitizeEmail(email: string): string {
  return email.toLowerCase().trim();
}

/**
 * Rate Limiting Helper (simple in-memory implementation)
 */

const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

export function checkRateLimit(
  identifier: string,
  maxRequests: number = 5,
  windowMs: number = 60000
): { allowed: boolean; retryAfter?: number } {
  const now = Date.now();
  const record = rateLimitStore.get(identifier);

  if (!record || now > record.resetAt) {
    rateLimitStore.set(identifier, { count: 1, resetAt: now + windowMs });
    return { allowed: true };
  }

  if (record.count >= maxRequests) {
    return { allowed: false, retryAfter: Math.ceil((record.resetAt - now) / 1000) };
  }

  record.count++;
  return { allowed: true };
}

/**
 * API Response Helpers
 */

export const CORS_HEADERS = {
  'Content-Type': 'application/json',
  'Access-Control-Allow-Origin': '*',
};

export const CORS_OPTIONS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};
