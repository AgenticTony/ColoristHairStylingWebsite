# UI Components

A collection of reusable, production-ready UI components built for the Elite Hair Colorist Website. All components follow the Luminous Editorial design system.

## Design Tokens

All components use design tokens from `globals.css`:
- Colors: `cream`, `paper`, `charcoal`, `graphite`, `copper`, `champagne`, `rose`, `blush`
- Border Radius: `sm` (2px), `md` (4px), `lg` (8px), `xl` (16px)
- Shadows: `subtle`, `sm`, `md`, `lg`, `xl`, `glow`
- Timing Functions: `out-expo`, `out-quart`, `in-out-quart`

## Components

### Button

A versatile button component with multiple variants, sizes, and loading states.

**Variants:**
- `primary` - Solid charcoal background with hover lift effect
- `secondary` - Outlined button with inverted hover
- `ghost` - Minimal button with animated underline

**Sizes:**
- `sm` - Small (px-5 py-2.5)
- `md` - Medium (px-8 py-4)
- `lg` - Large (px-10 py-5)

```tsx
import { Button } from '@/components/ui'

// Basic usage
<Button>Click me</Button>

// With variants
<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="ghost">Ghost</Button>

// With sizes
<Button size="sm">Small</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>

// With loading state
<Button loading={isLoading}>Submit</Button>

// With icons
<Button iconLeft={<Icon />}>With Icon</Button>
```

### Card

An elegant card component with hover lift effect and image support.

**Variants:**
- `default` - Standard card with subtle shadow
- `featured` - Enhanced card with copper accent ring

```tsx
import { Card } from '@/components/ui'

// With image
<Card
  image="https://example.com/image.jpg"
  imageAlt="Description"
  title="Card Title"
  description="Card description"
/>

// Featured variant
<Card
  variant="featured"
  title="Featured Card"
  description="This card has special styling"
/>

// With custom aspect ratio
<Card
  image="https://example.com/image.jpg"
  aspectRatio="aspect-video"
  title="Wide Card"
/>

// With click handler
<Card
  title="Clickable Card"
  onClick={() => console.log('clicked')}
/>
```

### Input

A text input component with label, error states, and focus animations.

```tsx
import { Input } from '@/components/ui'

// Basic usage
<Input label="Name" placeholder="Enter name" />

// With error state
<Input
  label="Email"
  type="email"
  error="Please enter a valid email"
/>

// With helper text
<Input
  label="Password"
  type="password"
  helperText="Must be at least 8 characters"
/>

// Optional field
<Input
  label="Phone"
  optional
/>

// With icons
<Input
  label="Search"
  iconLeft={<SearchIcon />}
/>
```

### Badge

Small, pill-shaped tags for categories and status indicators.

**Variants:**
- `default` - Cream background
- `primary` - Charcoal background
- `secondary` - Graphite background
- `copper` - Copper tint
- `champagne` - Champagne tint
- `rose` - Rose tint
- `success` - Green tint
- `error` - Red tint

**Sizes:**
- `sm` - Extra small
- `md` - Default

```tsx
import { Badge } from '@/components/ui'

// Basic usage
<Badge>Tag</Badge>

// With variants
<Badge variant="copper">Balayage</Badge>
<Badge variant="champagne">Highlights</Badge>
<Badge variant="success">Available</Badge>
<Badge variant="error">Fully Booked</Badge>

// With icon
<Badge variant="copper" icon={<StarIcon />}>Featured</Badge>

// Square variant
<Badge square>Label</Badge>
```

## Utility Functions

### `cn()`

Merges Tailwind CSS classes with proper precedence using `clsx` and `tailwind-merge`.

```tsx
import { cn } from '@/lib/utils'

// Basic usage
cn('px-4 py-2', 'bg-white')

// With conditional classes
cn('base-class', isActive && 'active-class', error && 'error-class')

// In component props
<Component className={cn('default-classes', props.className)} />
```

## TypeScript Support

All components are fully typed with comprehensive TypeScript interfaces:

- `ButtonProps`, `ButtonVariant`, `ButtonSize`
- `CardProps`, `CardVariant`
- `InputProps`
- `BadgeProps`, `BadgeVariant`, `BadgeSize`

## Animation

All components use Framer Motion for smooth animations with the design system's easing curves:
- `ease: [0.16, 1, 0.3, 1]` (out-expo)
- `ease: [0.25, 1, 0.5, 1]` (out-quart)
- `ease: [0.76, 0, 0.24, 1]` (in-out-quart)

## Accessibility

- All components support `focus-visible` states
- Proper ARIA attributes for interactive elements
- Keyboard navigation support
- Respects `prefers-reduced-motion`
