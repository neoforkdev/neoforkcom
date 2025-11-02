import { z, defineCollection } from 'astro:content';

/**
 * Content Collections Configuration
 * Defines schemas for services, blog posts, case studies, and career listings
 */

const servicesCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    icon: z.string().optional(),
    theme: z.enum(['orange', 'cyan', 'green', 'purple']).optional(),
    order: z.number().default(0),
    lang: z.enum(['en', 'fr']).default('en'),
    deliverables: z.array(z.string()),
    engagementModels: z.array(z.object({
      name: z.string(),
      description: z.string(),
      duration: z.string().optional(),
    })),
    outcomes: z.array(z.string()),
    technologies: z.array(z.string()).optional(),
    publishedAt: z.date(),
    updatedAt: z.date().optional(),
  }),
});

const blogCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    author: z.string(),
    publishedAt: z.date(),
    updatedAt: z.date().optional(),
    lang: z.enum(['en', 'fr']).default('en'),
    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    readingTime: z.number().optional(),
  }),
});

const caseStudiesCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    client: z.string(),
    clientLogo: z.string().optional(),
    industry: z.string(),
    lang: z.enum(['en', 'fr']).default('en'),
    problem: z.string(),
    approach: z.string(),
    impact: z.string(),
    metrics: z.array(z.object({
      label: z.string(),
      value: z.string(),
      change: z.string().optional(),
    })),
    technologies: z.array(z.string()),
    services: z.array(z.string()),
    duration: z.string(),
    teamSize: z.string(),
    publishedAt: z.date(),
    featured: z.boolean().default(false),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
  }),
});

const careersCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    department: z.string(),
    location: z.string(),
    type: z.enum(['full-time', 'part-time', 'contract', 'freelance']),
    level: z.enum(['junior', 'mid', 'senior', 'lead', 'principal']),
    lang: z.enum(['en', 'fr']).default('en'),
    description: z.string(),
    responsibilities: z.array(z.string()),
    requirements: z.array(z.string()),
    niceToHave: z.array(z.string()).optional(),
    benefits: z.array(z.string()),
    salary: z.object({
      min: z.number().optional(),
      max: z.number().optional(),
      currency: z.string().default('EUR'),
    }).optional(),
    publishedAt: z.date(),
    closingAt: z.date().optional(),
    remote: z.boolean().default(true),
    active: z.boolean().default(true),
  }),
});

const testimonialsCollection = defineCollection({
  type: 'data',
  schema: z.object({
    name: z.string(),
    role: z.string(),
    company: z.string(),
    companyLogo: z.string().optional(),
    avatar: z.string().optional(),
    lang: z.enum(['en', 'fr']).default('en'),
    quote: z.string(),
    rating: z.number().min(1).max(5).optional(),
    featured: z.boolean().default(false),
    order: z.number().default(0),
  }),
});

export const collections = {
  'services': servicesCollection,
  'blog': blogCollection,
  'case-studies': caseStudiesCollection,
  'careers': careersCollection,
  'testimonials': testimonialsCollection,
};
