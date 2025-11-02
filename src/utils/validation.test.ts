import { describe, it, expect } from 'vitest';
import {
  contactFormSchema,
  squadBuilderSchema,
  newsletterSchema,
  validateForm,
  sanitizeString,
  sanitizeEmail,
  checkRateLimit,
} from './validation';

describe('contactFormSchema', () => {
  it('should validate a valid contact form', () => {
    const validData = {
      name: 'John Doe',
      email: 'john@example.com',
      message: 'This is a valid message with more than 10 characters',
      consent: true,
    };
    const result = contactFormSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('should reject invalid email', () => {
    const invalidData = {
      name: 'John Doe',
      email: 'invalid-email',
      message: 'This is a valid message',
      consent: true,
    };
    const result = contactFormSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  it('should reject short name', () => {
    const invalidData = {
      name: 'J',
      email: 'john@example.com',
      message: 'This is a valid message',
      consent: true,
    };
    const result = contactFormSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  it('should reject short message', () => {
    const invalidData = {
      name: 'John Doe',
      email: 'john@example.com',
      message: 'Short',
      consent: true,
    };
    const result = contactFormSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  it('should reject without consent', () => {
    const invalidData = {
      name: 'John Doe',
      email: 'john@example.com',
      message: 'This is a valid message',
      consent: false,
    };
    const result = contactFormSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
});

describe('squadBuilderSchema', () => {
  it('should validate a valid squad builder form', () => {
    const validData = {
      name: 'Jane Smith',
      email: 'jane@company.com',
      company: 'Tech Corp',
      roles: [
        { type: 'devops', level: 'senior', quantity: 2 },
        { type: 'sre', level: 'lead', quantity: 1 },
      ],
      duration: '6-months',
      startDate: '2024-01-15',
      budget: '100k-250k',
      consent: true,
    };
    const result = squadBuilderSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('should reject empty roles array', () => {
    const invalidData = {
      name: 'Jane Smith',
      email: 'jane@company.com',
      company: 'Tech Corp',
      roles: [],
      duration: '6-months',
      startDate: '2024-01-15',
      budget: '100k-250k',
      consent: true,
    };
    const result = squadBuilderSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  it('should reject invalid date format', () => {
    const invalidData = {
      name: 'Jane Smith',
      email: 'jane@company.com',
      company: 'Tech Corp',
      roles: [{ type: 'devops', level: 'senior', quantity: 1 }],
      duration: '6-months',
      startDate: '01/15/2024',
      budget: '100k-250k',
      consent: true,
    };
    const result = squadBuilderSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
});

describe('newsletterSchema', () => {
  it('should validate a valid newsletter subscription', () => {
    const validData = {
      email: 'subscriber@example.com',
      consent: true,
    };
    const result = newsletterSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('should reject without consent', () => {
    const invalidData = {
      email: 'subscriber@example.com',
      consent: false,
    };
    const result = newsletterSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
});

describe('validateForm', () => {
  it('should return success for valid data', () => {
    const data = {
      email: 'test@example.com',
      consent: true,
    };
    const result = validateForm(newsletterSchema, data);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.email).toBe('test@example.com');
    }
  });

  it('should return errors for invalid data', () => {
    const data = {
      email: 'invalid-email',
      consent: true,
    };
    const result = validateForm(newsletterSchema, data);
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.errors.email).toBeDefined();
    }
  });
});

describe('sanitizeString', () => {
  it('should trim whitespace', () => {
    expect(sanitizeString('  hello  ')).toBe('hello');
  });

  it('should remove HTML tags', () => {
    expect(sanitizeString('hello <script>alert("xss")</script> world')).toBe(
      'hello scriptalert("xss")/script world'
    );
  });

  it('should limit length to 1000 characters', () => {
    const longString = 'a'.repeat(1500);
    const result = sanitizeString(longString);
    expect(result.length).toBe(1000);
  });
});

describe('sanitizeEmail', () => {
  it('should convert to lowercase', () => {
    expect(sanitizeEmail('TEST@EXAMPLE.COM')).toBe('test@example.com');
  });

  it('should trim whitespace', () => {
    expect(sanitizeEmail('  test@example.com  ')).toBe('test@example.com');
  });
});

describe('checkRateLimit', () => {
  it('should allow first request', () => {
    const identifier = 'test-user-1';
    const result = checkRateLimit(identifier, 3, 60000);
    expect(result.allowed).toBe(true);
  });

  it('should block after max requests', () => {
    const identifier = 'test-user-2';
    // Make max requests
    checkRateLimit(identifier, 2, 60000);
    checkRateLimit(identifier, 2, 60000);
    // This should be blocked
    const result = checkRateLimit(identifier, 2, 60000);
    expect(result.allowed).toBe(false);
    expect(result.retryAfter).toBeDefined();
  });

  it('should reset after time window', async () => {
    const identifier = 'test-user-3';
    // Use a very short window for testing
    checkRateLimit(identifier, 1, 100); // 100ms window, 1 request max

    // This should be blocked immediately
    let result = checkRateLimit(identifier, 1, 100);
    expect(result.allowed).toBe(false);

    // Wait for window to expire
    await new Promise(resolve => setTimeout(resolve, 150));

    // Should be allowed again
    result = checkRateLimit(identifier, 1, 100);
    expect(result.allowed).toBe(true);
  });
});
