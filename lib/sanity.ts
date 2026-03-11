// ========================================
// Sanity Client & Utilities
// Elite Hair Colorist Website
// ========================================

import { createClient } from '@sanity/client'
import imageUrlBuilder from '@sanity/image-url'
import { SanityImage } from '@/types'

/**
 * Sanity client configuration
 */
export const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'your-project-id',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2024-03-09',
  useCdn: true,
  stega: {
    studioUrl: process.env.NEXT_PUBLIC_SANITY_STUDIO_URL || '/studio',
    logger: console,
    filter: (props) => {
      // Only enable stega in development
      return process.env.NODE_ENV === 'development'
    },
  },
})

const builder = imageUrlBuilder(client)

/**
 * Placeholder image fallbacks for development
 */
export const PLACEHOLDER_BEFORE_IMAGE = '/Before.png'
export const PLACEHOLDER_AFTER_IMAGE = '/After.png'
const PLACEHOLDER_IMAGE = PLACEHOLDER_AFTER_IMAGE

/**
 * Check if an image source is a valid Sanity image reference
 */
export function isValidSanityImage(source: any): boolean {
  if (!source?.asset?._ref) return false
  if (source.asset._ref === 'placeholder') return false
  // Valid Sanity refs start with 'image-' followed by a hash
  return source.asset._ref.startsWith('image-')
}

/**
 * Build an optimized image URL from Sanity image asset
 * Returns a Sanity image builder with .url() method
 */
export function urlFor(source: any): { url(): string } {
  // Handle placeholder or invalid refs - return placeholder image
  if (!isValidSanityImage(source)) {
    return {
      url: () => PLACEHOLDER_IMAGE
    }
  }
  return builder.image(source)
}

/**
 * Converts a Sanity image reference to a usable URL
 */
export function getSanityImageUrl(image: SanityImage | null | undefined): string | null {
  if (!image?.asset?._ref) return null

  const ref = image.asset._ref
  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
  const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET

  if (!projectId || !dataset) return null

  // Extract the image ID from the ref
  // Format: image-<id>-<format>-<dimensions>
  const imageId = ref.replace('image-', '').split('-')[0]

  // Determine format from ref
  const formatMatch = ref.match(/-(webp|jpg|jpeg|png)$/)
  const format = formatMatch ? formatMatch[1] : 'jpg'

  return `https://cdn.sanity.io/images/${projectId}/${dataset}/${imageId}.${format}`
}

/**
 * Generates a Sanity image URL with custom parameters
 */
export function getSanityImageBuilder(image: SanityImage | null | undefined) {
  const baseUrl = getSanityImageUrl(image)
  if (!baseUrl) return null

  // For now, return the base URL
  // In production, you might use @sanity/image-url for more control
  return baseUrl
}

/**
 * Generic fetch helper with caching
 */
export async function fetchSanity<T>(
  query: string,
  params: Record<string, any> = {},
  revalidate: number = 60
): Promise<T> {
  try {
    return await client.fetch<T>(query, params, {
      next: { revalidate },
    })
  } catch (error) {
    console.error('Sanity fetch error:', error)
    throw error
  }
}

/**
 * Colorist queries
 */
export const coloristQueries = {
  getAll: `
    *[_type == "colorist"] | order(featured desc, name asc) {
      _id,
      name,
      slug,
      title,
      bio,
      profileImage,
      specialties,
      signatureStyles,
      pricing,
      socialLinks,
      location,
      featured
    }
  `,

  getBySlug: `
    *[_type == "colorist" && slug.current == $slug][0] {
      _id,
      name,
      slug,
      title,
      bio,
      profileImage,
      specialties,
      signatureStyles,
      pricing,
      socialLinks,
      location,
      featured
    }
  `,

  getFeatured: `
    *[_type == "colorist" && featured == true] | order(name asc) {
      _id,
      name,
      slug,
      title,
      profileImage,
      specialties,
      location
    }
  `,
}

/**
 * Portfolio queries
 */
export const portfolioQueries = {
  getAll: `
    *[_type == "portfolio"] | order(featured desc, publishedAt desc) {
      _id,
      title,
      slug,
      beforeImage,
      afterImage,
      category,
      colorist->{_id, name, slug},
      description,
      featured,
      tags,
      publishedAt
    }
  `,

  getBySlug: `
    *[_type == "portfolio" && slug.current == $slug][0] {
      _id,
      title,
      slug,
      beforeImage,
      afterImage,
      category,
      colorist->{_id, name, slug, title, profileImage},
      description,
      featured,
      tags,
      publishedAt
    }
  `,

  getFeatured: `
    *[_type == "portfolio" && featured == true] | order(publishedAt desc) {
      _id,
      title,
      slug,
      beforeImage,
      afterImage,
      category,
      colorist->{_id, name, slug}
    }
  `,

  getByColorist: `
    *[_type == "portfolio" && colorist._ref == $coloristId] | order(publishedAt desc) {
      _id,
      title,
      slug,
      beforeImage,
      afterImage,
      category,
      description,
      featured,
      tags,
      publishedAt
    }
  `,

  getByCategory: `
    *[_type == "portfolio" && category == $category] | order(publishedAt desc) {
      _id,
      title,
      slug,
      beforeImage,
      afterImage,
      category,
      colorist->{_id, name, slug},
      description,
      featured,
      tags,
      publishedAt
    }
  `,
}

/**
 * Testimonial queries
 */
export const testimonialQueries = {
  getAll: `
    *[_type == "testimonial"] | order(featured desc, date desc) {
      _id,
      clientName,
      clientImage,
      quote,
      rating,
      colorist->{_id, name, slug},
      service,
      featured,
      date
    }
  `,

  getFeatured: `
    *[_type == "testimonial" && featured == true] | order(date desc) {
      _id,
      clientName,
      clientImage,
      quote,
      rating,
      colorist->{_id, name, slug},
      service
    }
  `,

  getByColorist: `
    *[_type == "testimonial" && colorist._ref == $coloristId] | order(date desc) {
      _id,
      clientName,
      clientImage,
      quote,
      rating,
      service,
      date
    }
  `,
}

/**
 * Service queries
 */
export const serviceQueries = {
  getAll: `
    *[_type == "service"] | order(featured desc, name asc) {
      _id,
      name,
      slug,
      description,
      priceRange,
      duration,
      image,
      featured
    }
  `,

  getBySlug: `
    *[_type == "service" && slug.current == $slug][0] {
      _id,
      name,
      slug,
      description,
      priceRange,
      duration,
      image,
      featured
    }
  `,

  getFeatured: `
    *[_type == "service" && featured == true] | order(name asc) {
      _id,
      name,
      slug,
      description,
      priceRange,
      duration,
      image
    }
  `,
}

/**
 * Press queries
 */
export const pressQueries = {
  getAll: `
    *[_type == "press"] | order(featured desc, order asc, publishDate desc) {
      _id,
      publication,
      publicationLogo,
      headline,
      excerpt,
      articleUrl,
      featuredImage,
      author,
      publishDate,
      colorists->{_id, name, slug},
      category,
      featured,
      order
    }
  `,

  getFeatured: `
    *[_type == "press" && featured == true] | order(order asc, publishDate desc) {
      _id,
      publication,
      publicationLogo,
      headline,
      excerpt,
      articleUrl,
      author,
      publishDate,
      category
    }
  `,

  getByCategory: `
    *[_type == "press" && category == $category] | order(order asc, publishDate desc) {
      _id,
      publication,
      publicationLogo,
      headline,
      excerpt,
      articleUrl,
      featuredImage,
      author,
      publishDate,
      colorists->{_id, name, slug}
    }
  `,

  getByColorist: `
    *[_type == "press" && $coloristId in colorists[]._ref] | order(order asc, publishDate desc) {
      _id,
      publication,
      publicationLogo,
      headline,
      excerpt,
      articleUrl,
      author,
      publishDate,
      category
    }
  `,
}

/**
 * Combined queries for homepage
 */
export const homepageQueries = {
  getAll: `
    {
      "featuredColorists": *[_type == "colorist" && featured == true] | order(name asc) {
        _id,
        name,
        slug,
        title,
        profileImage,
        specialties,
        location
      },
      "featuredPortfolio": *[_type == "portfolio" && featured == true] | order(publishedAt desc) {
        _id,
        title,
        slug,
        beforeImage,
        afterImage,
        category,
        colorist->{_id, name, slug}
      },
      "featuredTestimonials": *[_type == "testimonial" && featured == true] | order(date desc)[0..2] {
        _id,
        clientName,
        clientImage,
        quote,
        rating,
        colorist->{_id, name, slug}
      },
      "services": *[_type == "service" && featured == true] | order(name asc) {
        _id,
        name,
        slug,
        description,
        priceRange,
        duration,
        image
      },
      "featuredPress": *[_type == "press" && featured == true] | order(order asc, publishDate desc)[0..3] {
        _id,
        publication,
        publicationLogo,
        headline,
        excerpt,
        articleUrl
      }
    }
  `
}

// TypeScript types
export interface SanitySlug {
  _type: 'slug'
  current: string
}

export interface PortableTextBlock {
  _type: 'block'
  children: Array<{
    _type: 'span'
    text: string
    marks?: string[]
  }>
  markDefs?: Array<{
    _key: string
    _type: any
    [key: string]: any
  }>
}

export interface Colorist {
  _id: string
  name: string
  slug: SanitySlug
  title: string
  bio: PortableTextBlock[]
  profileImage: SanityImage
  specialties: string[]
  signatureStyles?: Array<{
    name: string
    description: string
  }>
  pricing?: Array<{
    service: string
    price: string
    duration: string
    description: string
  }>
  socialLinks?: {
    instagram?: string
    website?: string
    email?: string
  }
  location?: {
    city?: string
    region?: string
    country?: string
  }
  featured: boolean
}

export interface Portfolio {
  _id: string
  title: string
  slug: SanitySlug
  beforeImage: SanityImage
  afterImage: SanityImage
  category: string
  colorist: {
    _id: string
    name: string
    slug: SanitySlug
  }
  description?: string
  featured: boolean
  tags?: string[]
  publishedAt: string
}

export interface Testimonial {
  _id: string
  clientName: string
  clientImage?: SanityImage
  quote: PortableTextBlock[]
  rating: number
  colorist: {
    _id: string
    name: string
    slug: SanitySlug
  }
  service?: string
  featured: boolean
  date: string
}

export interface Service {
  _id: string
  name: string
  slug: SanitySlug
  description: string
  priceRange: string
  duration: string
  image?: SanityImage
  featured: boolean
}

export interface Press {
  _id: string
  publication: string
  publicationLogo?: SanityImage
  headline: string
  excerpt?: string
  articleUrl: string
  featuredImage?: SanityImage
  author?: string
  publishDate?: string
  colorists?: Array<{
    _id: string
    name: string
    slug: SanitySlug
  }>
  category: string
  featured: boolean
  order: number
}
