# Luminous Editorial - Design System

## Brand Philosophy
*"Where artistry meets colour"*

An elite hair colorist's digital presence should feel as refined and transformative as their craft. This design system captures the essence of luxury beauty: editorial elegance, sophisticated restraint, and moments of unexpected delight.

---

## Color Palette

### Primary Colors
```css
--color-cream: #F9F7F4;          /* Background - luxury paper feel */
--color-paper: #FFFEF9;          /* Cards/elevated surfaces */
--color-charcoal: #1A1A1A;       /* Primary text - never pure black */
--color-graphite: #2D2D2D;       /* Secondary text */
```

### Accent Colors
```css
--color-copper: #B87333;         /* Primary accent - warmth */
--color-champagne: #C9A962;      /* Highlight accent */
--color-rose: #E8D4D0;           /* Subtle warmth */
--color-blush: #F5E6E0;          /* Soft backgrounds */
```

### Semantic Colors
```css
--color-success: #7C9A6E;        /* Muted green */
--color-error: #C45C5C;          /* Softened red */
```

---

## Typography

### Font Families
```css
/* Display/Headlines - Editorial Elegance */
--font-display: 'Cormorant Garamond', Georgia, serif;

/* Body/Interface - Refined Modern */
--font-body: 'Neue Haas Grotesk', 'Helvetica Neue', sans-serif;

/* Accent - For special moments */
--font-accent: 'Crimson Pro', Georgia, serif;
```

### Type Scale
```css
--text-xs: clamp(0.75rem, 0.7rem + 0.25vw, 0.875rem);
--text-sm: clamp(0.875rem, 0.8rem + 0.375vw, 1rem);
--text-base: clamp(1rem, 0.9rem + 0.5vw, 1.125rem);
--text-lg: clamp(1.125rem, 1rem + 0.625vw, 1.25rem);
--text-xl: clamp(1.25rem, 1rem + 1.25vw, 1.75rem);
--text-2xl: clamp(1.75rem, 1.25rem + 2.5vw, 3rem);
--text-3xl: clamp(2.5rem, 1.5rem + 5vw, 5rem);
--text-hero: clamp(3.5rem, 2rem + 7.5vw, 8rem);
```

### Font Weights
```css
--font-light: 300;
--font-regular: 400;
--font-medium: 500;
--font-semibold: 600;
```

### Letter Spacing
```css
--tracking-tight: -0.02em;
--tracking-normal: 0;
--tracking-wide: 0.05em;
--tracking-wider: 0.1em;
--tracking-widest: 0.2em;
```

---

## Spacing System

```css
--space-1: 0.25rem;   /* 4px */
--space-2: 0.5rem;    /* 8px */
--space-3: 0.75rem;   /* 12px */
--space-4: 1rem;      /* 16px */
--space-5: 1.5rem;    /* 24px */
--space-6: 2rem;      /* 32px */
--space-8: 3rem;      /* 48px */
--space-10: 4rem;     /* 64px */
--space-12: 5rem;     /* 80px */
--space-16: 8rem;     /* 128px */
--space-20: 10rem;    /* 160px */
--space-24: 12rem;    /* 192px */
```

---

## Layout

### Container Widths
```css
--container-sm: 640px;
--container-md: 768px;
--container-lg: 1024px;
--container-xl: 1280px;
--container-prose: 720px;  /* Optimal reading width */
```

### Grid
```css
--grid-gap: var(--space-6);
--grid-columns: 12;
```

### Border Radius
```css
--radius-sm: 2px;
--radius-md: 4px;
--radius-lg: 8px;
--radius-xl: 16px;
--radius-2xl: 24px;
--radius-full: 9999px;
```

---

## Shadows

```css
--shadow-subtle: 0 1px 2px rgba(0, 0, 0, 0.04);
--shadow-sm: 0 2px 4px rgba(0, 0, 0, 0.06);
--shadow-md: 0 4px 12px rgba(0, 0, 0, 0.08);
--shadow-lg: 0 8px 24px rgba(0, 0, 0, 0.1);
--shadow-xl: 0 16px 48px rgba(0, 0, 0, 0.12);
--shadow-glow: 0 0 40px rgba(184, 115, 51, 0.15);
```

---

## Motion

### Timing Functions
```css
--ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);
--ease-out-quart: cubic-bezier(0.25, 1, 0.5, 1);
--ease-in-out-quart: cubic-bezier(0.76, 0, 0.24, 1);
```

### Durations
```css
--duration-fast: 150ms;
--duration-normal: 300ms;
--duration-slow: 500ms;
--duration-slower: 800ms;
--duration-slowest: 1200ms;
```

### Animation Presets
```css
/* Fade up on scroll */
@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Scale in */
@keyframes scaleIn {
  from {
    opacity: 0;
    transform: scale(0.95);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

/* Reveal line */
@keyframes revealLine {
  from { transform: scaleX(0); }
  to { transform: scaleX(1); }
}
```

---

## Components

### Buttons
```css
/* Primary Button */
.btn-primary {
  background: var(--color-charcoal);
  color: var(--color-cream);
  padding: var(--space-4) var(--space-8);
  font-family: var(--font-body);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  letter-spacing: var(--tracking-wider);
  text-transform: uppercase;
  border-radius: var(--radius-sm);
  transition: all var(--duration-normal) var(--ease-out-quart);
}

.btn-primary:hover {
  background: var(--color-copper);
  transform: translateY(-2px);
}

/* Secondary Button */
.btn-secondary {
  background: transparent;
  color: var(--color-charcoal);
  border: 1px solid var(--color-charcoal);
  /* ... similar styles */
}

/* Ghost Button */
.btn-ghost {
  background: transparent;
  color: var(--color-charcoal);
  /* underline animation on hover */
}
```

### Cards
```css
.card {
  background: var(--color-paper);
  border-radius: var(--radius-lg);
  overflow: hidden;
  transition: all var(--duration-slow) var(--ease-out-expo);
}

.card:hover {
  transform: translateY(-8px);
  box-shadow: var(--shadow-xl);
}

.card-image {
  aspect-ratio: 4/5;
  object-fit: cover;
}
```

### Navigation
```css
.nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  padding: var(--space-6) var(--space-8);
  backdrop-filter: blur(20px);
  background: rgba(249, 247, 244, 0.8);
}
```

---

## Page Structure

### Hero Section
- Full viewport height
- Dramatic typography (hero scale)
- Single powerful image or subtle video
- Minimal copy - let the visuals breathe

### Portfolio Grid
- Asymmetric masonry layout
- Hover reveals before/after slider
- Category filters with smooth transitions

### Colorist Profiles
- Editorial layout with large imagery
- Signature style tags
- Booking CTA prominent

### AI Colour Match
- Immersive full-screen experience
- Step-by-step wizard with animations
- Results reveal as a "magazine cover" moment

---

## Responsive Breakpoints

```css
--breakpoint-sm: 640px;
--breakpoint-md: 768px;
--breakpoint-lg: 1024px;
--breakpoint-xl: 1280px;
--breakpoint-2xl: 1536px;
```

---

## Accessibility

- Minimum contrast ratio: 4.5:1 for body text
- Focus states: visible ring with brand color
- Motion preferences respected via `prefers-reduced-motion`
- All interactive elements keyboard accessible

---

## Image Treatment

- Subtle grain overlay for texture
- Soft vignette on full-bleed images
- Parallax scrolling on hero images
- Before/after comparison slider for portfolios
- Lazy loading with elegant fade-in

---

## Micro-interactions

1. **Cursor**: Custom cursor on desktop with hover states
2. **Scroll Progress**: Subtle progress indicator
3. **Image Hover**: Slight zoom + shadow lift
4. **Button Hover**: Color shift + lift
5. **Link Underline**: Animated underline reveal
6. **Form Focus**: Elegant focus ring animation
7. **Page Transitions**: Fade between routes

---

## Signature Moments

1. **Hero**: Oversized typography with scroll-triggered parallax
2. **Portfolio**: Before/after slider reveal on hover
3. **AI Consultation**: Cinematic step-by-step wizard
4. **Colorist Profile**: Magazine-style editorial spread
5. **Testimonials**: Horizontal scroll carousel
