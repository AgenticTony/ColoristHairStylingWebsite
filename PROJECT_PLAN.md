# Elite Hair Colorist Website - Project Plan

## Project Overview
A visually stunning, high-end website for elite hair colorists featuring editorial aesthetics, smooth animations, and an AI-powered colour consultation feature.

---

## Tech Stack

| Layer | Technology | Purpose |
|-------|------------|---------|
| Framework | Next.js 14 (App Router) | SSR/SSG, React Server Components |
| Language | TypeScript | Type safety |
| Styling | Tailwind CSS + Framer Motion | Utility-first + animations |
| CMS | Sanity.io | Content management |
| Hosting | Vercel | Deployment |
| Images | Cloudinary | Optimization & delivery |
| AI | Anthropic Vision API | Colour consultation |

---

## Design System: "Luminous Editorial"

### Visual Identity
- **Tone**: Refined luxury meets editorial elegance
- **Influence**: Vogue meets Apple design language
- **Key Differentiator**: Magazine-like scrolling experience with cinematic reveals

### Typography
- **Display**: Cormorant Garamond (editorial elegance)
- **Body**: Neue Haas Grotesk / Inter alternative
- **Accent**: Crimson Pro for special moments

### Color Palette
- **Backgrounds**: Cream (#F9F7F4), Paper (#FFFEF9)
- **Text**: Charcoal (#1A1A1A), Graphite (#2D2D2D)
- **Accents**: Copper (#B87333), Champagne (#C9A962), Rose (#E8D4D0)

---

## Project Structure

```
ColoristWebsite/
├── app/
│   ├── layout.tsx              # Root layout with fonts
│   ├── page.tsx                # Homepage
│   ├── globals.css             # Global styles + CSS variables
│   ├── colorists/
│   │   ├── page.tsx           # Colorists listing
│   │   └── [slug]/
│   │       └── page.tsx       # Individual colorist profile
│   ├── portfolio/
│   │   └── page.tsx           # Portfolio gallery
│   ├── consult/
│   │   └── page.tsx           # AI Colour Match wizard
│   ├── booking/
│   │   └── page.tsx           # Booking enquiry
│   └── api/
│       ├── consult/
│       │   └── route.ts       # AI consultation endpoint
│       └── contact/
│           └── route.ts       # Contact form endpoint
├── components/
│   ├── ui/                     # Base UI components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Input.tsx
│   │   └── ...
│   ├── layout/
│   │   ├── Navigation.tsx
│   │   ├── Footer.tsx
│   │   └── PageTransition.tsx
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── PortfolioGrid.tsx
│   │   ├── ColoristCard.tsx
│   │   ├── Testimonials.tsx
│   │   ├── Press.tsx
│   │   └── CTA.tsx
│   ├── portfolio/
│   │   ├── BeforeAfterSlider.tsx
│   │   └── PortfolioFilters.tsx
│   └── consult/
│       ├── Wizard.tsx
│       ├── Step.tsx
│       ├── ImageUpload.tsx
│       └── Results.tsx
├── lib/
│   ├── sanity.ts              # Sanity client
│   ├── cloudinary.ts          # Cloudinary config
│   └── animations.ts          # Framer Motion variants
├── sanity/
│   ├── schemas/
│   │   ├── colorist.ts
│   │   ├── portfolio.ts
│   │   ├── testimonial.ts
│   │   └── ...
│   └── sanity.config.ts
├── types/
│   └── index.ts               # TypeScript interfaces
├── public/
│   ├── fonts/                 # Self-hosted fonts
│   └── images/
└── tailwind.config.ts
```

---

## Task Breakdown & Dependencies

### Phase 1: Foundation (Parallel)
| Task | Dependencies | Agent |
|------|--------------|-------|
| #1 Next.js project setup | None | Setup Agent |
| #3 Global styles & Tailwind | #1 | Style Agent |

### Phase 2: Core Components (Parallel)
| Task | Dependencies | Agent |
|------|--------------|-------|
| #5 Navigation component | #1, #3 | UI Agent |
| #6 Footer component | #1, #3 | UI Agent |
| #4 Hero section | #1, #3 | Section Agent |

### Phase 3: Main Features (Sequential/Parallel)
| Task | Dependencies | Agent |
|------|--------------|-------|
| #9 Portfolio grid | #1, #3 | Feature Agent |
| #2 Colorist profiles | #1, #3, #9 | Feature Agent |
| #8 Sanity CMS setup | #1 | CMS Agent |
| #10 AI Consultation | #1, #3 | AI Agent |
| #7 Booking system | #1, #3 | Feature Agent |

### Phase 4: Polish (Sequential)
| Task | Dependencies | Agent |
|------|--------------|-------|
| #11/#12 SEO optimization | All previous | SEO Agent |
| #13 Page transitions & polish | All previous | Polish Agent |

---

## Feature Specifications

### 1. Hero Section
- Full viewport height (100vh)
- Dramatic oversized typography
- Parallax scrolling background
- Grain texture overlay
- Dual CTA buttons (Book / Consult)

### 2. Portfolio Grid
- Asymmetric masonry layout
- Before/after slider on hover
- Category filter pills
- Lazy loading with fade animations
- Click to expand lightbox

### 3. Colorist Profiles
- Editorial magazine layout
- Large hero image section
- Signature style tags
- Services & pricing table
- Portfolio preview
- Booking CTA

### 4. AI Colour Match Wizard
- Full-screen immersive experience
- 4-step wizard:
  1. Current hair photo upload
  2. Desired style selection
  3. Skin tone reference
  4. Results reveal
- Cloudinary image processing
- Anthropic Vision API integration
- "Magazine cover" results reveal

### 5. Booking System
- Multi-step enquiry form
- Service selection
- Preferred colorist
- Date/time preference
- Contact details
- Success confirmation

---

## API Endpoints

### POST /api/consult
```typescript
// AI Colour Consultation
Request: { image: string, preferences: ConsultPreferences }
Response: { recommendations: ColoristMatch[], suggestedStyles: Style[] }
```

### POST /api/contact
```typescript
// Booking Enquiry
Request: { name, email, phone, service, colorist, message }
Response: { success: boolean, referenceId: string }
```

---

## Sanity Schemas

### Colorist
```typescript
{
  name: string,
  slug: string,
  title: string,
  bio: array(portableText),
  image: image,
  specialties: array(string),
  signatureStyles: array(string),
  pricing: array(object),
  socialLinks: object,
  portfolio: array(reference -> portfolio)
}
```

### Portfolio Item
```typescript
{
  title: string,
  beforeImage: image,
  afterImage: image,
  category: string,
  colorist: reference -> colorist,
  description: string,
  featured: boolean
}
```

---

## Performance Targets

| Metric | Target |
|--------|--------|
| Lighthouse Performance | > 95 |
| First Contentful Paint | < 1s |
| Largest Contentful Paint | < 2s |
| Cumulative Layout Shift | < 0.1 |
| Time to Interactive | < 2.5s |

---

## SEO Strategy

1. **Technical SEO**
   - Server-side rendering for all pages
   - Dynamic sitemap generation
   - Structured data (LocalBusiness, Person)
   - Optimized meta tags per page

2. **Content SEO**
   - Location-based keywords ("balayage specialist London")
   - Service-specific landing pages
   - Colorist profile optimization
   - Portfolio image alt tags

3. **Local SEO**
   - Google Business Profile integration
   - Local business schema
   - Location-specific content

---

## Deployment Checklist

- [ ] Environment variables configured
- [ ] Sanity dataset populated
- [ ] Cloudinary setup complete
- [ ] Custom domain connected
- [ ] SSL certificate active
- [ ] Analytics installed
- [ ] Performance monitoring active

---

## Timeline Estimate

| Phase | Tasks | Parallel Agents |
|-------|-------|-----------------|
| Phase 1 | Foundation | 2 |
| Phase 2 | Core UI | 3 |
| Phase 3 | Features | 4 |
| Phase 4 | Polish | 2 |

---

## Getting Started

1. Clone and install dependencies
2. Set up Sanity.io project
3. Configure environment variables
4. Run development server
5. Begin content population

```bash
# Setup commands
npx create-next-app@latest . --typescript --tailwind --app
npm install framer-motion @sanity/client cloudinary anthropic
```
