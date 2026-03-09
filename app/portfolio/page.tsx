// ========================================
// Portfolio Page
// Elite Hair Colorist Website
// ========================================

import { Metadata } from 'next'
import Navigation from '@/components/layout/Navigation'
import Footer from '@/components/layout/Footer'
import { PortfolioGrid } from '@/components/portfolio'
import { client, portfolioQueries } from '@/lib/sanity'

export const metadata: Metadata = {
  title: 'Portfolio | Hair Colour Transformations',
  description: 'Browse our gallery of stunning hair colour transformations featuring balayage, blonde transformations, vivid colours, and colour corrections by our elite colorists.',
}

async function getPortfolioItems() {
  try {
    const items = await client.fetch(
      portfolioQueries.getAll,
      {},
      { next: { revalidate: 60 } }
    )
    return items || []
  } catch (error) {
    console.error('Error fetching portfolio:', error)
    return []
  }
}

// Sample data for development (will be replaced by CMS data)
const samplePortfolioItems = [
  {
    _id: '1',
    title: 'Sun-Kissed Balayage',
    slug: 'sun-kissed-balayage',
    beforeImage: {
      _type: 'image' as const,
      asset: { _ref: 'placeholder', _type: 'reference' as const },
      alt: 'Before - Natural brunette hair',
      url: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=800&h=1000&fit=crop',
    },
    afterImage: {
      _type: 'image' as const,
      asset: { _ref: 'placeholder', _type: 'reference' as const },
      alt: 'After - Sun-kissed balayage with blonde highlights',
      url: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=800&h=1000&fit=crop',
    },
    category: 'balayage' as const,
    colorist: {
      _id: 'c1',
      name: 'Emma Laurent',
      slug: 'emma-laurent',
      title: 'Master Colorist',
      bio: [],
      image: { _type: 'image' as const, asset: { _ref: '', _type: 'reference' as const } },
      specialties: ['Balayage', 'Blonde Transformations'],
      signatureStyles: [],
      pricing: [],
      socialLinks: { instagram: '@emmacolorist' },
      location: { city: 'London', region: 'Mayfair', country: 'UK' },
      featured: true,
    },
    description: 'Natural blonde transformation with seamless blends',
    featured: true,
    tags: ['blonde', 'natural', 'low-maintenance'],
  },
  {
    _id: '2',
    title: 'Brunette to Blonde',
    slug: 'brunette-to-blonde',
    beforeImage: {
      _type: 'image' as const,
      asset: { _ref: 'placeholder', _type: 'reference' as const },
      alt: 'Before - Dark brown hair',
    },
    afterImage: {
      _type: 'image' as const,
      asset: { _ref: 'placeholder', _type: 'reference' as const },
      alt: 'After - Cool platinum blonde',
    },
    category: 'transformation' as const,
    colorist: {
      _id: 'c2',
      name: 'Sophie Chen',
      slug: 'sophie-chen',
      title: 'Senior Colorist',
      bio: [],
      image: { _type: 'image' as const, asset: { _ref: '', _type: 'reference' as const } },
      specialties: ['Colour Correction', 'Blonde Specialists'],
      signatureStyles: [],
      pricing: [],
      socialLinks: { instagram: '@sophiechenhair' },
      location: { city: 'London', region: 'Chelsea', country: 'UK' },
      featured: false,
    },
    description: 'Complete colour correction journey',
    featured: true,
    tags: ['colour-correction', 'platinum', 'blonde'],
  },
  {
    _id: '3',
    title: 'Copper Vivids',
    slug: 'copper-vivids',
    beforeImage: {
      _type: 'image' as const,
      asset: { _ref: 'placeholder', _type: 'reference' as const },
      alt: 'Before - Light blonde hair',
    },
    afterImage: {
      _type: 'image' as const,
      asset: { _ref: 'placeholder', _type: 'reference' as const },
      alt: 'After - Vibrant copper red',
    },
    category: 'vivid-colour' as const,
    colorist: {
      _id: 'c3',
      name: 'Maya Rodriguez',
      slug: 'maya-rodriguez',
      title: 'Creative Director',
      bio: [],
      image: { _type: 'image' as const, asset: { _ref: '', _type: 'reference' as const } },
      specialties: ['Vivid Colours', 'Creative Techniques'],
      signatureStyles: [],
      pricing: [],
      socialLinks: { instagram: '@mayacolors' },
      location: { city: 'London', region: 'Soho', country: 'UK' },
      featured: true,
    },
    description: 'Bold copper transformation',
    featured: true,
    tags: ['copper', 'red', 'vivid'],
  },
  {
    _id: '4',
    title: 'Dimensional Brunette',
    slug: 'dimensional-brunette',
    beforeImage: {
      _type: 'image' as const,
      asset: { _ref: 'placeholder', _type: 'reference' as const },
      alt: 'Before - Flat brown hair',
    },
    afterImage: {
      _type: 'image' as const,
      asset: { _ref: 'placeholder', _type: 'reference' as const },
      alt: 'After - Rich dimensional brunette',
    },
    category: 'brunette' as const,
    colorist: {
      _id: 'c1',
      name: 'Emma Laurent',
      slug: 'emma-laurent',
      title: 'Master Colorist',
      bio: [],
      image: { _type: 'image' as const, asset: { _ref: '', _type: 'reference' as const } },
      specialties: ['Balayage', 'Brunette Specialist'],
      signatureStyles: [],
      pricing: [],
      socialLinks: { instagram: '@emmacolorist' },
      location: { city: 'London', region: 'Mayfair', country: 'UK' },
      featured: true,
    },
    description: 'Rich dimensional brunette with caramel accents',
    featured: false,
    tags: ['brunette', 'dimensional', 'caramel'],
  },
  {
    _id: '5',
    title: 'Platinum Transformation',
    slug: 'platinum-transformation',
    beforeImage: {
      _type: 'image' as const,
      asset: { _ref: 'placeholder', _type: 'reference' as const },
      alt: 'Before - Golden tones',
    },
    afterImage: {
      _type: 'image' as const,
      asset: { _ref: 'placeholder', _type: 'reference' as const },
      alt: 'After - Cool platinum blonde',
    },
    category: 'blonde' as const,
    colorist: {
      _id: 'c2',
      name: 'Sophie Chen',
      slug: 'sophie-chen',
      title: 'Senior Colorist',
      bio: [],
      image: { _type: 'image' as const, asset: { _ref: '', _type: 'reference' as const } },
      specialties: ['Colour Correction', 'Platinum Specialist'],
      signatureStyles: [],
      pricing: [],
      socialLinks: { instagram: '@sophiechenhair' },
      location: { city: 'London', region: 'Chelsea', country: 'UK' },
      featured: false,
    },
    description: 'Cool platinum blonde perfection',
    featured: true,
    tags: ['platinum', 'blonde', 'cool-tones'],
  },
  {
    _id: '6',
    title: 'Rose Gold Romance',
    slug: 'rose-gold-romance',
    beforeImage: {
      _type: 'image' as const,
      asset: { _ref: 'placeholder', _type: 'reference' as const },
      alt: 'Before - Mousy brown',
    },
    afterImage: {
      _type: 'image' as const,
      asset: { _ref: 'placeholder', _type: 'reference' as const },
      alt: 'After - Rose gold pink',
    },
    category: 'vivid-colour' as const,
    colorist: {
      _id: 'c3',
      name: 'Maya Rodriguez',
      slug: 'maya-rodriguez',
      title: 'Creative Director',
      bio: [],
      image: { _type: 'image' as const, asset: { _ref: '', _type: 'reference' as const } },
      specialties: ['Fashion Colours', 'Pastels'],
      signatureStyles: [],
      pricing: [],
      socialLinks: { instagram: '@mayacolors' },
      location: { city: 'London', region: 'Soho', country: 'UK' },
      featured: true,
    },
    description: 'Romantic rose gold tones',
    featured: false,
    tags: ['rose-gold', 'pink', 'pastel'],
  },
  {
    _id: '7',
    title: 'Honey Blonde',
    slug: 'honey-blonde',
    beforeImage: {
      _type: 'image' as const,
      asset: { _ref: 'placeholder', _type: 'reference' as const },
      alt: 'Before - Dark roots',
    },
    afterImage: {
      _type: 'image' as const,
      asset: { _ref: 'placeholder', _type: 'reference' as const },
      alt: 'After - Honey blonde balayage',
    },
    category: 'balayage' as const,
    colorist: {
      _id: 'c1',
      name: 'Emma Laurent',
      slug: 'emma-laurent',
      title: 'Master Colorist',
      bio: [],
      image: { _type: 'image' as const, asset: { _ref: '', _type: 'reference' as const } },
      specialties: ['Balayage', 'Honey Tones'],
      signatureStyles: [],
      pricing: [],
      socialLinks: { instagram: '@emmacolorist' },
      location: { city: 'London', region: 'Mayfair', country: 'UK' },
      featured: true,
    },
    description: 'Warm honey blonde with seamless blends',
    featured: false,
    tags: ['honey-blonde', 'warm-tones', 'balayage'],
  },
  {
    _id: '8',
    title: 'Ice Queen Blonde',
    slug: 'ice-queen-blonde',
    beforeImage: {
      _type: 'image' as const,
      asset: { _ref: 'placeholder', _type: 'reference' as const },
      alt: 'Before - Yellow tones',
    },
    afterImage: {
      _type: 'image' as const,
      asset: { _ref: 'placeholder', _type: 'reference' as const },
      alt: 'After - Icy platinum',
    },
    category: 'blonde' as const,
    colorist: {
      _id: 'c2',
      name: 'Sophie Chen',
      slug: 'sophie-chen',
      title: 'Senior Colorist',
      bio: [],
      image: { _type: 'image' as const, asset: { _ref: '', _type: 'reference' as const } },
      specialties: ['Toner Specialist', 'Platinum'],
      signatureStyles: [],
      pricing: [],
      socialLinks: { instagram: '@sophiechenhair' },
      location: { city: 'London', region: 'Chelsea', country: 'UK' },
      featured: false,
    },
    description: 'Cool icy platinum perfection',
    featured: true,
    tags: ['icy-blonde', 'platinum', 'cool-tones'],
  },
  {
    _id: '9',
    title: 'Cherry Cola',
    slug: 'cherry-cola',
    beforeImage: {
      _type: 'image' as const,
      asset: { _ref: 'placeholder', _type: 'reference' as const },
      alt: 'Before - Faded colour',
    },
    afterImage: {
      _type: 'image' as const,
      asset: { _ref: 'placeholder', _type: 'reference' as const },
      alt: 'After - Rich cherry cola red',
    },
    category: 'red' as const,
    colorist: {
      _id: 'c3',
      name: 'Maya Rodriguez',
      slug: 'maya-rodriguez',
      title: 'Creative Director',
      bio: [],
      image: { _type: 'image' as const, asset: { _ref: '', _type: 'reference' as const } },
      specialties: ['Red Specialist', 'Vibrant Colours'],
      signatureStyles: [],
      pricing: [],
      socialLinks: { instagram: '@mayacolors' },
      location: { city: 'London', region: 'Soho', country: 'UK' },
      featured: true,
    },
    description: 'Rich cherry cola red',
    featured: false,
    tags: ['red', 'cherry-cola', 'vibrant'],
  },
]

export default async function PortfolioPage() {
  // In production, fetch from Sanity:
  // const portfolioItems = await getPortfolioItems()
  const portfolioItems = samplePortfolioItems

  return (
    <>
      <Navigation />
      <main className="min-h-screen">
        {/* Page Header */}
        <section className="pt-32 pb-16 md:pt-40 md:pb-24 bg-cream">
          <div className="max-w-[1600px] mx-auto px-4 md:px-6 lg:px-8">
            <div className="max-w-3xl">
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-charcoal mb-6">
                Transformations
              </h1>
              <p className="text-lg md:text-xl text-graphite leading-relaxed">
                Explore our gallery of hair colour transformations. Each image tells a story of artistry,
                precision, and the transformative power of colour. Hover and drag to see the before and after.
              </p>
            </div>
          </div>
        </section>

        {/* Portfolio Grid */}
        <PortfolioGrid
          items={portfolioItems}
          columns={3}
          showFilters={true}
          aspectRatio="4/5"
          layout="masonry"
        />
      </main>
      <Footer />
    </>
  )
}
