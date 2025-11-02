import type { APIRoute } from 'astro';
import { contactFormSchema, validateForm, checkRateLimit, CORS_HEADERS, CORS_OPTIONS_HEADERS } from '../../utils/validation';

/**
 * Contact Form API Endpoint
 * Handles form submissions with validation, rate limiting, and email sending
 */

export const POST: APIRoute = async ({ request, clientAddress }) => {

  try {
    // Rate limiting
    const rateLimitResult = checkRateLimit(clientAddress, 3, 3600000); // 3 requests per hour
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
    const validation = validateForm(contactFormSchema, body);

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

    // In production, send email using service like SendGrid, Resend, or Postmark
    // For now, log the submission
    console.log('Contact form submission:', {
      name: data.name,
      email: data.email,
      company: data.company,
      service: data.service,
      timestamp: new Date().toISOString(),
    });

    // Example: Send to email service
    // await sendEmail({
    //   to: 'hello@neofork.com',
    //   subject: `New Contact Form: ${data.name} from ${data.company}`,
    //   text: data.message,
    //   replyTo: data.email,
    // });

    // Return success response
    return new Response(
      JSON.stringify({
        success: true,
        message: 'Thank you for your message. We\'ll get back to you within 24 hours.',
      }),
      { status: 200, headers: CORS_HEADERS }
    );

  } catch (error) {
    console.error('Contact form error:', error);
    return new Response(
      JSON.stringify({
        success: false,
        error: 'An unexpected error occurred. Please try again later.',
      }),
      { status: 500, headers: CORS_HEADERS }
    );
  }
};

// Handle OPTIONS for CORS
export const OPTIONS: APIRoute = async () => {
  return new Response(null, {
    status: 204,
    headers: CORS_OPTIONS_HEADERS,
  });
};
