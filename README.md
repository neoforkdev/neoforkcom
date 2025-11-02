# Neofork - Premium DevOps Agency Website

A modern, performant, and bilingual (English/French) landing page for Neofork, a DevOps and Cloud Infrastructure consulting agency. Built with **Astro 5.x**, **TypeScript**, **Tailwind CSS**, and **Three.js**.

## 🚀 Features

### Core Functionality
- ✨ **Modern Premium Design**: Black-themed with cyan/violet accents, glass-morphic cards, and gradient text
- 🌐 **Full Bilingual Support**: Complete i18n with separate EN/FR routing
- 🎨 **Three.js 3D Hero**: Lazy-loaded isometric server grid with pulse/glow effects and additive blending
- 📱 **Fully Responsive**: Mobile-first design with optimized breakpoints
- ♿ **Accessibility First**: ARIA labels, keyboard navigation, semantic HTML, and focus management
- 🎭 **Motion-Safe**: Respects `prefers-reduced-motion` for all animations
- 🔍 **SEO Optimized**: Meta tags, OpenGraph, Twitter cards, structured data, and sitemap

### Technical Highlights
- **Performance Optimized**: Code-splitting, lazy-loading, prefetching, <100KB initial JS
- **Content Collections**: Type-safe content management with Zod schemas
- **Form Validation**: Server-side validation with rate limiting
- **Design System**: Centralized theme tokens and reusable components
- **Progressive Enhancement**: Works without JavaScript for core functionality

## 📦 Project Structure

```
neofork/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── CTAButton.astro
│   │   ├── ServiceCard.astro
│   │   ├── Metric.astro
│   │   ├── Testimonial.astro
│   │   ├── LogoRail.astro
│   │   ├── FAQAccordion.astro
│   │   ├── Hero3DCanvas.astro
│   │   ├── SEO.astro
│   │   ├── Header.astro
│   │   └── Footer.astro
│   ├── layouts/             # Page layouts
│   │   └── Layout.astro
│   ├── pages/               # File-based routing
│   │   ├── index.astro
│   │   ├── services.astro
│   │   ├── case-studies/
│   │   ├── about.astro
│   │   ├── careers.astro
│   │   ├── blog/
│   │   ├── contact.astro
│   │   ├── fr/              # French translations
│   │   └── api/             # API endpoints
│   │       ├── contact.ts
│   │       └── squad-builder.ts
│   ├── content/             # Content Collections
│   │   ├── config.ts
│   │   ├── services/
│   │   ├── blog/
│   │   ├── case-studies/
│   │   ├── careers/
│   │   └── testimonials/
│   ├── i18n/                # Internationalization
│   │   ├── ui.ts
│   │   └── utils.ts
│   ├── utils/               # Utility functions
│   │   └── validation.ts
│   ├── config/              # Configuration files
│   │   └── theme.ts
│   └── styles/              # Global styles
│       └── global.css
├── public/                  # Static assets
├── astro.config.mjs
├── tailwind.config.mjs
├── tsconfig.json
└── package.json
```

## 🛠️ Tech Stack

- **Framework**: [Astro 5.x](https://astro.build) - Static Site Generation
- **Language**: TypeScript
- **Styling**: Tailwind CSS (custom design system)
- **3D Graphics**: Three.js (lazy-loaded, code-split)
- **Validation**: Zod
- **Content**: Astro Content Collections
- **SEO**: Built-in sitemap, meta tags, structured data

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ or 20+
- npm or pnpm

### Installation

```bash
# Clone the repository
git clone git@github.com:neoforkdev/neoforkcom.git
cd neoforkcom

# Install dependencies
npm install

# Run development server
npm run dev
```

The site will be available at `http://localhost:4321`

### Available Commands

| Command                | Action                                           |
|:-----------------------|:-------------------------------------------------|
| `npm install`          | Install dependencies                             |
| `npm run dev`          | Start dev server at `localhost:4321`             |
| `npm run build`        | Build production site to `./dist/`               |
| `npm run preview`      | Preview build locally before deploying           |
| `npm run astro ...`    | Run Astro CLI commands (`astro add`, `astro check`) |

## 🎨 Design System

### Colors

- **Backgrounds**: `#0A0A0B` (dark-base), `#111214` (dark-elevated), `#15161A` (dark-surface)
- **Text**: `#EDEFF3` (primary), `#9AA0A6` (secondary), `#6B7280` (muted)
- **Accents**: `#22D3EE` (cyan), `#A78BFA` (violet)

### Typography

- **Body**: Inter (Google Fonts)
- **Display/Headings**: Plus Jakarta Sans (Google Fonts)

### Spacing

- Sections: `clamp(4rem, 8vw, 6rem)` (responsive)
- Container: Max-width `1536px` with padding

## 📝 Content Management

### Adding Services

Create a new MDX file in `src/content/services/`:

```mdx
---
title: Your Service Name
slug: your-service
description: Brief description
icon: rocket
order: 1
lang: en
deliverables:
  - Item 1
  - Item 2
engagementModels:
  - name: Model Name
    description: Description
    duration: 3-6 months
outcomes:
  - Outcome 1
technologies:
  - Tech 1
publishedAt: 2024-01-15
---

Your service content here...
```

### Adding Blog Posts

Create a new MDX file in `src/content/blog/`:

```mdx
---
title: Post Title
slug: post-slug
description: Post description
author: Author Name
publishedAt: 2024-01-15
lang: en
tags:
  - DevOps
  - Kubernetes
featured: false
---

Your blog content here...
```

## 🌍 Internationalization (i18n)

The site supports English (default) and French:

- **English**: `/` (root)
- **French**: `/fr/*`

To add new translations, edit `src/i18n/ui.ts`:

```typescript
export const ui = {
  en: {
    'key': 'English text',
  },
  fr: {
    'key': 'Texte français',
  },
};
```

## 🚢 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Or connect your Git repository to Vercel for automatic deployments.

### Netlify

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy --prod
```

### Build Settings

- **Build Command**: `npm run build`
- **Publish Directory**: `dist`
- **Node Version**: 18+

## 🔧 Configuration

### Analytics

Uncomment the Plausible script in `src/layouts/Layout.astro`:

```astro
<script defer data-domain="neofork.com" src="https://plausible.io/js/script.js"></script>
```

Or replace with your preferred analytics provider (Vercel Analytics, Google Analytics, etc.).

### Environment Variables

Create a `.env` file for sensitive data:

```env
# Email service (optional)
EMAIL_API_KEY=your_key_here
EMAIL_FROM=hello@neofork.com

# Analytics (optional)
PLAUSIBLE_DOMAIN=neofork.com
```

### Forms

The contact and squad-builder forms use API endpoints (`/api/contact` and `/api/squad-builder`). To send emails:

1. Choose an email service (SendGrid, Resend, Postmark)
2. Update `src/pages/api/contact.ts` with your service integration
3. Add API keys to environment variables

## 📊 Performance

- **Initial JS Bundle**: <100KB (Home page)
- **Lighthouse Score**: 95+ (all categories)
- **Core Web Vitals**: Excellent
- **Three.js Bundle**: Lazy-loaded (only when hero is visible)

### Performance Optimizations

- Code-splitting for Three.js
- Lazy-loading images
- Prefetching routes
- Responsive images
- GPU-friendly shaders
- Animation pausing on tab blur
- FPS clamping when offscreen

## ♿ Accessibility

- Semantic HTML5 landmarks
- ARIA labels for interactive elements
- Keyboard navigation support
- Focus management
- High contrast colors (WCAG AA compliant)
- Reduced motion support
- Screen reader friendly

## 🧪 Testing

```bash
# Type checking
npm run astro check

# Build test
npm run build

# Preview production build
npm run preview
```

## 📄 License

Copyright © 2024 Neofork. All rights reserved.

## 🤝 Contributing

This is a private project. For questions or support, contact **hello@neofork.com**.

---

Built with ❤️ by the Neofork team using Astro, TypeScript, Tailwind, and Three.js.
