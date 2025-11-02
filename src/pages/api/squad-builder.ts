import type { APIRoute } from 'astro';
import { squadBuilderSchema, validateForm, checkRateLimit, CORS_HEADERS, CORS_OPTIONS_HEADERS } from '../../utils/validation';

/**
 * Squad Builder API Endpoint
 * Handles squad assembly requests with validation and notifications
 */

export const POST: APIRoute = async ({ request, clientAddress }) => {

  try {
    // Rate limiting
    const rateLimitResult = checkRateLimit(clientAddress, 2, 3600000); // 2 requests per hour
    if (!rateLimitResult.allowed) {
      return new Response(
        JSON.stringify({
          success: false,
          error: 'Too many requests. Please try again later.',
          retryAfter: rateLimitResult.retryAfter,
        }),
        { status: 429, headers: CORS_HEADERS }
      );
    }

    // Parse and validate request body
    const body = await request.json();
    const validation = validateForm(squadBuilderSchema, body);

    if (!validation.success) {
      return new Response(
        JSON.stringify({
          success: false,
          errors: validation.errors,
        }),
        { status: 400, headers: CORS_HEADERS }
      );
    }

    const data = validation.data;

    // Calculate estimated cost
    const dayRates: Record<string, number> = {
      mid: 400,
      senior: 600,
      lead: 800,
      principal: 1000,
    };

    const estimatedMonthlyCost = data.roles.reduce((total, role) => {
      return total + (dayRates[role.level] * 20 * role.quantity); // 20 working days/month
    }, 0);

    // Log submission
    console.log('Squad builder submission:', {
      company: data.company,
      email: data.email,
      roles: data.roles,
      estimatedMonthlyCost,
      timestamp: new Date().toISOString(),
    });

    // In production, send detailed email to sales team
    // await sendEmail({
    //   to: 'squad@neofork.com',
    //   subject: `New Squad Request: ${data.company}`,
    //   html: generateSquadBuilderEmail(data, estimatedMonthlyCost),
    //   replyTo: data.email,
    // });

    return new Response(
      JSON.stringify({
        success: true,
        message: 'Thank you! Our team will review your squad requirements and contact you within 48 hours.',
        estimatedMonthlyCost,
      }),
      { status: 200, headers: CORS_HEADERS }
    );

  } catch (error) {
    console.error('Squad builder error:', error);
    return new Response(
      JSON.stringify({
        success: false,
        error: 'An unexpected error occurred. Please try again later.',
      }),
      { status: 500, headers: CORS_HEADERS }
    );
  }
};

export const OPTIONS: APIRoute = async () => {
  return new Response(null, {
    status: 204,
    headers: CORS_OPTIONS_HEADERS,
  });
};
