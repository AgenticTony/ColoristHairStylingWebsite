# Luminous Editorial - Elite Hair Colorist Website

A visually stunning, high-end website for elite hair colorists featuring editorial aesthetics, smooth animations, and an AI-powered colour consultation feature.

**Live Demo:** [https://colorist-hair-styling-website.vercel.app/](https://colorist-hair-styling-website.vercel.app/)

---

## Features

- **Editorial Design System** - Luxury beauty aesthetic with sophisticated typography and refined color palette
- **AI Colour Match Wizard** - Intelligent consultation that matches clients with the perfect colorist based on their preferences
- **Portfolio Gallery** - Asymmetric masonry layout with before/after comparison sliders
- **Colorist Profiles** - Magazine-style editorial spreads showcasing each specialist
- **Smooth Animations** - Framer Motion powered transitions and micro-interactions
- **Responsive Design** - Beautifully crafted for all screen sizes
- **SEO Optimized** - Server-side rendering with optimized meta tags

---

## Tech Stack

| Layer | Technology | Purpose |
|-------|------------|---------|
| Framework | Next.js 14 (App Router) | SSR/SSG, React Server Components |
| Language | TypeScript | Type safety |
| Styling | Tailwind CSS + Framer Motion | Utility-first CSS + animations |
| CMS | Sanity.io | Content management |
| Hosting | Vercel | Deployment & CDN |
| Images | Cloudinary | Optimization & delivery |
| AI | Anthropic Vision API | Colour consultation (planned) |

---

## Project Structure

```
ColoristWebsite/
├── app/                      # Next.js App Router pages
│   ├── layout.tsx           # Root layout with fonts
│   ├── page.tsx             # Homepage
│   ├── globals.css          # Global styles + CSS variables
│   ├── colorists/           # Colorist listing & profiles
│   ├── portfolio/           # Portfolio gallery
│   ├── consult/             # AI Colour Match wizard
│   ├── booking/             # Booking enquiry form
│   └── api/                 # API routes
│       ├── consult/         # AI consultation endpoint
│       ├── contact/         # Contact form endpoint
│       └── analyze/         # Image analysis endpoint
├── components/
│   ├── ui/                  # Base UI components (Button, Card, Input, Badge)
│   ├── layout/              # Navigation, Footer
│   ├── sections/            # Hero, PortfolioPreview, Testimonials, CTA
│   ├── portfolio/           # PortfolioGrid, BeforeAfterSlider, PortfolioCard
│   └── consult/             # Wizard, Step, ImageUpload, Results
├── lib/                     # Utilities (Sanity client, Cloudinary, animations)
├── types/                   # TypeScript interfaces
└── public/                  # Static assets
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/AgenticTony/ColoristHairStylingWebsite.git
cd ColoristHairStylingWebsite
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env.local` file with the following variables:
```env
# Sanity.io
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_TOKEN=your_api_token

# Cloudinary
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Anthropic (optional, for AI consultation)
ANTHROPIC_API_KEY=your_api_key
```

4. Start the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Design System

### Typography
- **Display Font:** Cormorant Garamond - Editorial elegance for headlines
- **Body Font:** Inter/Neue Haas Grotesk - Refined modern for body text

### Color Palette
| Color | Hex | Usage |
|-------|-----|-------|
| Cream | `#F9F7F4` | Background |
| Paper | `#FFFEF9` | Cards/elevated surfaces |
| Charcoal | `#1A1A1A` | Primary text |
| Copper | `#B87333` | Primary accent |
| Champagne | `#C9A962` | Highlight accent |
| Rose | `#E8D4D0` | Subtle warmth |

See [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) for complete specifications.

---

## API Endpoints

### POST /api/consult
AI-powered colour consultation that matches clients with colorists.

**Request:**
```typescript
{
  image: string,           // Base64 encoded image
  currentHairColor: string,
  desiredStyle: string,
  skinTone: string,
  maintenance: 'low' | 'medium' | 'high',
  additionalNotes?: string
}
```

**Response:**
```typescript
{
  recommendations: {
    colorist: { id, name, title, specialties, matchScore },
    matchReason: string
  }[],
  suggestedStyles: {
    name, description, maintenance, estimatedCost
  }[],
  colorAnalysis: {
    currentTone, recommendedTones, undertones
  }
}
```

### POST /api/contact
Booking enquiry form submission.

---

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

---

## Performance Targets

| Metric | Target |
|--------|--------|
| Lighthouse Performance | > 95 |
| First Contentful Paint | < 1s |
| Largest Contentful Paint | < 2s |
| Cumulative Layout Shift | < 0.1 |

---

## Deployment

This project is deployed on Vercel. Any push to the `main` branch triggers automatic deployment.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/AgenticTony/ColoristHairStylingWebsite)

---

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## License

This project is private and proprietary. All rights reserved.

---

## Acknowledgments

- Design inspired by Vogue and Apple design language
- Built with Next.js, Tailwind CSS, and Framer Motion
- Deployed on Vercel
