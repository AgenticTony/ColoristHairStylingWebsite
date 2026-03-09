// ========================================
// PortfolioPreview Section Component
// Elite Hair Colorist Website
// ========================================

'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import PortfolioCard from '@/components/portfolio/PortfolioCard'
import BeforeAfterSlider from '@/components/portfolio/BeforeAfterSlider'
import { PortfolioItem, PortfolioCategory } from '@/types'
import { fadeUp, staggerContainer, staggerItem, lineReveal } from '@/lib/animations'

// Sample portfolio data with placeholder images
const samplePortfolioItems: PortfolioItem[] = [
  {
    _id: '1',
    title: 'Sun-Kissed Balayage',
    slug: 'sun-kissed-balayage',
    beforeImage: {
      _type: 'image',
      asset: { _ref: 'placeholder', _type: 'reference' },
    },
    afterImage: {
      _type: 'image',
      asset: { _ref: 'placeholder', _type: 'reference' },
    },
    category: 'balayage',
    colorist: {
      _id: 'c1',
      name: 'Emma Laurent',
      slug: 'emma-laurent',
      title: 'Master Colorist',
      bio: [],
      image: { _type: 'image', asset: { _ref: '', _type: 'reference' } },
      specialties: [],
      signatureStyles: [],
      pricing: [],
      socialLinks: {},
      location: { city: 'London', region: 'Mayfair', country: 'UK' },
      featured: true,
    },
    description: 'Natural blonde transformation with seamless blends',
    featured: true,
  },
  {
    _id: '2',
    title: 'Brunette to Blonde',
    slug: 'brunette-to-blonde',
    beforeImage: {
      _type: 'image',
      asset: { _ref: 'placeholder', _type: 'reference' },
    },
    afterImage: {
      _type: 'image',
      asset: { _ref: 'placeholder', _type: 'reference' },
    },
    category: 'transformation',
    colorist: {
      _id: 'c2',
      name: 'Sophie Chen',
      slug: 'sophie-chen',
      title: 'Senior Colorist',
      bio: [],
      image: { _type: 'image', asset: { _ref: '', _type: 'reference' } },
      specialties: [],
      signatureStyles: [],
      pricing: [],
      socialLinks: {},
      location: { city: 'London', region: 'Chelsea', country: 'UK' },
      featured: false,
    },
    description: 'Complete colour correction journey',
    featured: true,
  },
  {
    _id: '3',
    title: 'Copper Vivids',
    slug: 'copper-vivids',
    beforeImage: {
      _type: 'image',
      asset: { _ref: 'placeholder', _type: 'reference' },
    },
    afterImage: {
      _type: 'image',
      asset: { _ref: 'placeholder', _type: 'reference' },
    },
    category: 'vivid-colour',
    colorist: {
      _id: 'c3',
      name: 'Maya Rodriguez',
      slug: 'maya-rodriguez',
      title: 'Creative Director',
      bio: [],
      image: { _type: 'image', asset: { _ref: '', _type: 'reference' } },
      specialties: [],
      signatureStyles: [],
      pricing: [],
      socialLinks: {},
      location: { city: 'London', region: 'Soho', country: 'UK' },
      featured: true,
    },
    description: 'Bold copper transformation',
    featured: true,
  },
  {
    _id: '4',
    title: 'Dimensional Brunette',
    slug: 'dimensional-brunette',
    beforeImage: {
      _type: 'image',
      asset: { _ref: 'placeholder', _type: 'reference' },
    },
    afterImage: {
      _type: 'image',
      asset: { _ref: 'placeholder', _type: 'reference' },
    },
    category: 'brunette',
    colorist: {
      _id: 'c1',
      name: 'Emma Laurent',
      slug: 'emma-laurent',
      title: 'Master Colorist',
      bio: [],
      image: { _type: 'image', asset: { _ref: '', _type: 'reference' } },
      specialties: [],
      signatureStyles: [],
      pricing: [],
      socialLinks: {},
      location: { city: 'London', region: 'Mayfair', country: 'UK' },
      featured: true,
    },
    description: 'Rich dimensional brunette with caramel accents',
    featured: false,
  },
  {
    _id: '5',
    title: 'Platinum Transformation',
    slug: 'platinum-transformation',
    beforeImage: {
      _type: 'image',
      asset: { _ref: 'placeholder', _type: 'reference' },
    },
    afterImage: {
      _type: 'image',
      asset: { _ref: 'placeholder', _type: 'reference' },
    },
    category: 'blonde',
    colorist: {
      _id: 'c2',
      name: 'Sophie Chen',
      slug: 'sophie-chen',
      title: 'Senior Colorist',
      bio: [],
      image: { _type: 'image', asset: { _ref: '', _type: 'reference' } },
      specialties: [],
      signatureStyles: [],
      pricing: [],
      socialLinks: {},
      location: { city: 'London', region: 'Chelsea', country: 'UK' },
      featured: false,
    },
    description: 'Cool platinum blonde perfection',
    featured: true,
  },
  {
    _id: '6',
    title: 'Rose Gold Romance',
    slug: 'rose-gold-romance',
    beforeImage: {
      _type: 'image',
      asset: { _ref: 'placeholder', _type: 'reference' },
    },
    afterImage: {
      _type: 'image',
      asset: { _ref: 'placeholder', _type: 'reference' },
    },
    category: 'vivid-colour',
    colorist: {
      _id: 'c3',
      name: 'Maya Rodriguez',
      slug: 'maya-rodriguez',
      title: 'Creative Director',
      bio: [],
      image: { _type: 'image', asset: { _ref: '', _type: 'reference' } },
      specialties: [],
      signatureStyles: [],
      pricing: [],
      socialLinks: {},
      location: { city: 'London', region: 'Soho', country: 'UK' },
      featured: true,
    },
    description: 'Romantic rose gold tones',
    featured: false,
  },
]

const categories: { value: PortfolioCategory | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'balayage', label: 'Balayage' },
  { value: 'blonde', label: 'Blonde' },
  { value: 'brunette', label: 'Brunette' },
  { value: 'vivid-colour', label: 'Vivid' },
  { value: 'transformation', label: 'Transformations' },
]

interface PortfolioPreviewProps {
  items?: PortfolioItem[]
  showFilters?: boolean
  itemCount?: number
}

export default function PortfolioPreview({
  items = samplePortfolioItems,
  showFilters = true,
  itemCount = 6,
}: PortfolioPreviewProps) {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory | 'all'>('all')
  const [hoveredItem, setHoveredItem] = useState<string | null>(null)

  const filteredItems =
    activeCategory === 'all'
      ? items.slice(0, itemCount)
      : items.filter((item) => item.category === activeCategory).slice(0, itemCount)

  return (
    <section className="py-20 md:py-32 bg-cream">
      <div className="max-w-[1400px] mx-auto px-6 md:px-8">
        {/* Section Header */}
        <motion.div
          className="mb-12 md:mb-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeUp} className="flex items-center justify-between mb-8">
            <div>
              <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-charcoal mb-4">
                Transformations
              </h2>
              <motion.div
                className="h-px bg-copper w-24"
                variants={lineReveal}
              />
            </div>
            <Link
              href="/portfolio"
              className="hidden md:inline-flex items-center gap-3 px-6 py-3 bg-charcoal text-paper rounded-sm font-medium text-sm tracking-wider hover:bg-copper transition-colors duration-300"
            >
              View All
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
              >
                <path
                  d="M6 3L11 8L6 13"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </motion.div>

          {showFilters && (
            <motion.div
              className="flex flex-wrap gap-3"
              variants={staggerContainer}
            >
              {categories.map((category) => (
                <motion.button
                  key={category.value}
                  variants={staggerItem}
                  onClick={() => setActiveCategory(category.value)}
                  className={`px-5 py-2.5 rounded-full text-sm font-medium tracking-wide transition-all duration-300 ${
                    activeCategory === category.value
                      ? 'bg-charcoal text-paper shadow-lg'
                      : 'bg-paper text-charcoal hover:bg-charcoal hover:text-paper'
                  }`}
                >
                  {category.label}
                </motion.button>
              ))}
            </motion.div>
          )}
        </motion.div>

        {/* Portfolio Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          variants={staggerContainer}
        >
          <AnimatePresence mode="wait">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item._id}
                variants={staggerItem}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                onMouseEnter={() => setHoveredItem(item._id)}
                onMouseLeave={() => setHoveredItem(null)}
                className="relative"
              >
                {hoveredItem === item._id ? (
                  <BeforeAfterSlider
                    beforeImage={item.beforeImage}
                    afterImage={item.afterImage}
                  />
                ) : (
                  <PortfolioCard item={item} index={index} />
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Mobile View All Button */}
        <motion.div
          className="mt-12 md:hidden text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-3 px-6 py-3 bg-charcoal text-paper rounded-sm font-medium text-sm tracking-wider hover:bg-copper transition-colors duration-300"
          >
            View All Transformations
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
            >
              <path
                d="M6 3L11 8L6 13"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
