/**
 * Design System Configuration
 * Central source of truth for theme tokens, colors, spacing, and animations
 */

export const theme = {
  colors: {
    dark: {
      base: '#0A0A0B',
      elevated: '#111214',
      surface: '#15161A',
    },
    text: {
      primary: '#EDEFF3',
      secondary: '#9AA0A6',
      muted: '#6B7280',
    },
    accent: {
      cyan: '#22D3EE',
      cyanDark: '#06B6D4',
      violet: '#A78BFA',
      violetDark: '#8B5CF6',
    },
    border: {
      subtle: 'rgba(255, 255, 255, 0.08)',
      elevated: 'rgba(255, 255, 255, 0.12)',
    },
  },

  typography: {
    fonts: {
      sans: 'Inter, system-ui, -apple-system, sans-serif',
      display: '"Plus Jakarta Sans", system-ui, -apple-system, sans-serif',
    },
    sizes: {
      hero: 'clamp(2.5rem, 5vw, 4.5rem)',
      display: 'clamp(2rem, 4vw, 3.5rem)',
      h1: 'clamp(2rem, 3.5vw, 3rem)',
      h2: 'clamp(1.5rem, 2.5vw, 2.25rem)',
      h3: 'clamp(1.25rem, 2vw, 1.875rem)',
      body: '1rem',
      small: '0.875rem',
    },
  },

  spacing: {
    section: {
      sm: 'clamp(4rem, 8vw, 6rem)',
      md: 'clamp(6rem, 10vw, 8rem)',
      lg: 'clamp(8rem, 12vw, 10rem)',
    },
    container: {
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
    },
  },

  animations: {
    durations: {
      micro: '150ms',
      fast: '250ms',
      base: '300ms',
      slow: '500ms',
    },
    easings: {
      standard: 'cubic-bezier(0.4, 0, 0.2, 1)',
      accelerate: 'cubic-bezier(0.4, 0, 1, 1)',
      decelerate: 'cubic-bezier(0, 0, 0.2, 1)',
      bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
    },
  },

  effects: {
    blur: {
      sm: '4px',
      base: '12px',
      lg: '24px',
    },
    glow: {
      cyan: 'rgba(34, 211, 238, 0.3)',
      violet: 'rgba(167, 139, 250, 0.3)',
    },
  },
} as const;

export type Theme = typeof theme;
