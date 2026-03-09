// ========================================
// Type Definitions
// Elite Hair Colorist Website
// ========================================

// Colorist Types
export interface Colorist {
  _id: string
  name: string
  slug: string
  title: string
  bio: PortableTextBlock[]
  image: SanityImage
  specialties: string[]
  signatureStyles: string[]
  pricing: ServicePricing[]
  socialLinks: SocialLinks
  location: Location
  featured: boolean
}

export interface ServicePricing {
  service: string
  price: string
  duration?: string
  description?: string
}

export interface SocialLinks {
  instagram?: string
  tiktok?: string
  facebook?: string
  website?: string
}

export interface Location {
  city: string
  region: string
  country: string
  coordinates?: {
    lat: number
    lng: number
  }
}

// Portfolio Types
export interface PortfolioItem {
  _id: string
  title: string
  slug: string
  beforeImage: SanityImage
  afterImage: SanityImage
  category: PortfolioCategory
  colorist: Colorist
  description?: string
  featured: boolean
  tags?: string[]
}

export type PortfolioCategory =
  | 'balayage'
  | 'highlights'
  | 'colour-correction'
  | 'vivid-colour'
  | 'brunette'
  | 'blonde'
  | 'red'
  | 'transformation'

// Testimonial Types
export interface Testimonial {
  _id: string
  clientName: string
  clientImage?: SanityImage
  quote: string
  rating: number
  colorist?: Colorist
  service?: string
  featured: boolean
}

// Press Types
export interface PressFeature {
  _id: string
  publication: string
  publicationLogo: SanityImage
  title: string
  excerpt?: string
  url: string
  date: string
}

// Sanity Types
export interface SanityImage {
  _type: 'image'
  asset: {
    _ref: string
    _type: 'reference'
  }
  alt?: string
  hotspot?: {
    x: number
    y: number
    height: number
    width: number
  }
}

export interface PortableTextBlock {
  _type: 'block'
  _key: string
  children: PortableTextSpan[]
  markDefs?: MarkDef[]
  style?: 'normal' | 'h1' | 'h2' | 'h3' | 'h4' | 'blockquote'
}

export interface PortableTextSpan {
  _type: 'span'
  _key: string
  text: string
  marks?: string[]
}

export interface MarkDef {
  _type: string
  _key: string
  href?: string
}

// AI Consultation Types
export interface ConsultationRequest {
  image: string // Base64 or URL
  currentHairColor: string
  desiredStyle: string
  skinTone: string
  maintenance: 'low' | 'medium' | 'high'
  additionalNotes?: string
}

export interface ConsultationResponse {
  recommendations: ColoristMatch[]
  suggestedStyles: StyleSuggestion[]
  colorAnalysis: ColorAnalysis
}

export interface ColoristMatch {
  colorist: Colorist
  matchScore: number
  matchReason: string
}

export interface StyleSuggestion {
  name: string
  description: string
  imageUrl?: string
  maintenance: 'low' | 'medium' | 'high'
  estimatedCost: string
}

export interface ColorAnalysis {
  currentTone: string
  recommendedTones: string[]
  undertones: string[]
}

// Booking Types
export interface BookingEnquiry {
  name: string
  email: string
  phone: string
  preferredDate?: string
  service: string
  coloristId?: string
  message: string
}

// Navigation Types
export interface NavItem {
  label: string
  href: string
  children?: NavItem[]
}

// Component Props Types
export interface HeroProps {
  title?: string
  subtitle?: string
  ctaPrimary?: {
    label: string
    href: string
  }
  ctaSecondary?: {
    label: string
    href: string
  }
  backgroundImage?: SanityImage
}

export interface PortfolioGridProps {
  items: PortfolioItem[]
  categories?: PortfolioCategory[]
  showFilters?: boolean
  columns?: 2 | 3 | 4
}

export interface BeforeAfterSliderProps {
  beforeImage: SanityImage
  afterImage: SanityImage
  label?: {
    before?: string
    after?: string
  }
}
