// ========================================
// PortfolioGrid Component
// Elite Hair Colorist Website
// Asymmetric masonry grid with lazy loading
// ========================================

'use client'

import { useState, useCallback, useRef, useEffect } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { PortfolioItem, PortfolioCategory } from '@/types'
import { urlFor } from '@/lib/sanity'
import { fadeUp, staggerContainer, staggerItem } from '@/lib/animations'

const categoryLabels: Record<string, string> = {
  balayage: 'Balayage',
  highlights: 'Highlights',
  'colour-correction': 'Colour Correction',
  'vivid-colour': 'Vivid',
  brunette: 'Brunette',
  blonde: 'Blonde',
  red: 'Red',
  transformation: 'Transformation',
}

const categories: { value: PortfolioCategory | 'all'; label: string }[] = [
  { value: 'all', label: 'All Work' },
  { value: 'balayage', label: 'Balayage' },
  { value: 'blonde', label: 'Blonde' },
  { value: 'brunette', label: 'Brunette' },
  { value: 'vivid-colour', label: 'Vivid Colour' },
  { value: 'transformation', label: 'Transformations' },
]

interface PortfolioGridProps {
  items: PortfolioItem[]
  columns?: 2 | 3 | 4
  showFilters?: boolean
  aspectRatio?: '4/5' | '3/4' | 'square'
  layout?: 'grid' | 'masonry'
}

interface LazyImageProps {
  src: string
  alt: string
  width: number
  height: number
  className?: string
  priority?: boolean
}

function LazyImage({ src, alt, width, height, className, priority = false }: LazyImageProps) {
  const [isLoaded, setIsLoaded] = useState(false)
  const [isInView, setIsInView] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.1 })

  useEffect(() => {
    if (inView) {
      setIsInView(true)
    }
  }, [inView])

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div
        initial={{ opacity: 0 }}
        animate={isLoaded ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full h-full"
      >
        {isInView && (
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            className={`transition-transform duration-700 hover:scale-105 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
            onLoad={() => setIsLoaded(true)}
            priority={priority}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
          />
        )}
      </motion.div>

      {/* Loading skeleton */}
      {(!isLoaded || !isInView) && (
        <motion.div
          className="absolute inset-0 bg-paper animate-pulse"
          initial={{ opacity: 0.5 }}
          animate={{ opacity: 0.3 }}
          transition={{ duration: 0.8, repeat: Infinity, repeatType: 'reverse' }}
        />
      )}
    </div>
  )
}

interface PortfolioGridItemProps {
  item: PortfolioItem
  index: number
  aspectRatio: '4/5' | '3/4' | 'square'
  showSlider?: boolean
}

function PortfolioGridItem({ item, index, aspectRatio, showSlider = false }: PortfolioGridItemProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [sliderPosition, setSliderPosition] = useState(50)
  const containerRef = useRef<HTMLDivElement>(null)

  const afterUrl = (item.afterImage && urlFor(item.afterImage).url()) || 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&h=1000&fit=crop'
  const beforeUrl = (item.beforeImage && urlFor(item.beforeImage).url()) || 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&h=1000&fit=crop'

  const handleDrag = useCallback((clientX: number) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const newPosition = ((clientX - rect.left) / rect.width) * 100
    setSliderPosition(Math.max(0, Math.min(100, newPosition)))
  }, [])

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      handleDrag(e.clientX)
    }
  }

  const aspectClass = aspectRatio === 'square' ? 'aspect-square' : aspectRatio === '3/4' ? 'aspect-[3/4]' : 'aspect-[4/5]'

  return (
    <motion.div
      variants={staggerItem}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="group relative"
    >
      <div className="relative bg-paper rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500">
        <div
          ref={containerRef}
          className={`relative overflow-hidden ${aspectClass}`}
          onMouseMove={handleMouseMove}
          onMouseUp={() => setIsDragging(false)}
          onMouseLeave={() => setIsDragging(false)}
        >
          {/* Before Image (Background) */}
          <div className="absolute inset-0">
            <LazyImage
              src={beforeUrl}
              alt={`${item.title} - Before`}
              width={600}
              height={aspectRatio === 'square' ? 600 : aspectRatio === '3/4' ? 800 : 750}
              className="w-full h-full object-cover"
            />
            <span className="absolute bottom-3 left-3 px-3 py-1 bg-charcoal/70 backdrop-blur-sm rounded-full text-xs font-medium tracking-wider text-paper uppercase">
              Before
            </span>
          </div>

          {/* After Image (Clipped Overlay) */}
          <motion.div
            className="absolute inset-0 overflow-hidden"
            animate={{
              clipPath: `inset(0 ${100 - sliderPosition}% 0 0)`,
            }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            <LazyImage
              src={afterUrl}
              alt={`${item.title} - After`}
              width={600}
              height={aspectRatio === 'square' ? 600 : aspectRatio === '3/4' ? 800 : 750}
              className="w-full h-full object-cover"
            />
            <span className="absolute bottom-3 right-3 px-3 py-1 bg-copper/90 backdrop-blur-sm rounded-full text-xs font-medium tracking-wider text-paper uppercase">
              After
            </span>
          </motion.div>

          {/* Slider Handle */}
          <motion.div
            className="absolute top-0 bottom-0 w-0.5 bg-copper cursor-ew-resize z-10 hidden group-hover:block"
            style={{ left: `${sliderPosition}%` }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0}
            dragMomentum={false}
            onDragStart={() => setIsDragging(true)}
            onDrag={(_, info) => {
              if (!containerRef.current) return
              const rect = containerRef.current.getBoundingClientRect()
              const deltaPercent = (info.delta.x / rect.width) * 100
              setSliderPosition(Math.max(0, Math.min(100, sliderPosition + deltaPercent)))
            }}
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-paper rounded-full shadow-md flex items-center justify-center">
              <div className="flex gap-0.5">
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none" className="text-charcoal">
                  <path d="M3 2L0 5L3 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none" className="text-charcoal">
                  <path d="M7 2L10 5L7 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </div>
            </div>
          </motion.div>

          {/* Category Tag */}
          <div className="absolute top-3 left-3 z-20">
            <span className="inline-flex items-center px-3 py-1 bg-cream/90 backdrop-blur-sm rounded-full text-xs font-medium tracking-wider text-charcoal uppercase">
              {categoryLabels[item.category] || item.category}
            </span>
          </div>

          {/* Hover Overlay */}
          <motion.div
            className="absolute inset-0 bg-charcoal/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10"
            initial={false}
          />

          {/* Drag instruction (shown on initial hover) */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center pointer-events-none z-10"
            initial={{ opacity: 0.6 }}
            whileHover={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="bg-cream/90 backdrop-blur-sm px-4 py-2 rounded-full">
              <p className="text-xs font-medium text-charcoal flex items-center gap-2">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="text-copper">
                  <path d="M6 2V10M6 2L4 4M6 2L8 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Drag to compare
              </p>
            </div>
          </motion.div>
        </div>

        {/* Card Footer */}
        <Link href={`/portfolio/${item.slug}`} className="block">
          <div className="p-4 bg-paper group-hover:bg-cream transition-colors duration-300">
            <h3 className="font-display text-base text-charcoal mb-1 line-clamp-1 group-hover:text-copper transition-colors">
              {item.title}
            </h3>
            {item.colorist && (
              <p className="text-sm text-graphite">
                by {item.colorist.name}
              </p>
            )}
          </div>
        </Link>
      </div>
    </motion.div>
  )
}

export default function PortfolioGrid({
  items,
  columns = 3,
  showFilters = true,
  aspectRatio = '4/5',
  layout = 'grid',
}: PortfolioGridProps) {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory | 'all'>('all')
  const [visibleCount, setVisibleCount] = useState(columns * 2)

  const filteredItems =
    activeCategory === 'all'
      ? items
      : items.filter((item) => item.category === activeCategory)

  const displayedItems = filteredItems.slice(0, visibleCount)
  const hasMore = filteredItems.length > visibleCount

  const loadMore = () => {
    setVisibleCount((prev) => Math.min(prev + columns * 2, filteredItems.length))
  }

  // Masonry layout - alternate item sizes
  const getMasonrySpan = (index: number) => {
    if (layout !== 'masonry') return 'col-span-1'
    // Create asymmetric pattern
    const pattern = [1, 1, 2, 1, 2, 1, 1, 2]
    const span = pattern[index % pattern.length]
    return span === 2 ? 'md:col-span-2 row-span-2' : 'col-span-1'
  }

  const gridCols = columns === 2 ? 'md:grid-cols-2' : columns === 3 ? 'md:grid-cols-3' : 'md:grid-cols-4'

  return (
    <section className="py-16 md:py-24 bg-cream">
      <div className="max-w-[1600px] mx-auto px-4 md:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="mb-10 md:mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeUp} className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-8">
            <div>
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-charcoal">
                Portfolio
              </h2>
              <p className="mt-2 text-graphite">
                {filteredItems.length} {filteredItems.length === 1 ? 'transformation' : 'transformations'}
                {activeCategory !== 'all' && ` in ${categoryLabels[activeCategory]}`}
              </p>
            </div>

            {showFilters && (
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category.value}
                    onClick={() => {
                      setActiveCategory(category.value)
                      setVisibleCount(columns * 2)
                    }}
                    className={`px-4 py-2 rounded-full text-xs md:text-sm font-medium tracking-wide transition-all duration-300 ${
                      activeCategory === category.value
                        ? 'bg-charcoal text-paper shadow-md'
                        : 'bg-paper text-charcoal hover:bg-charcoal hover:text-paper'
                    }`}
                  >
                    {category.label}
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          <motion.div
            className="h-px bg-gradient-to-r from-copper to-transparent"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          />
        </motion.div>

        {/* Grid */}
        <motion.div
          className={`grid grid-cols-1 ${gridCols} gap-4 md:gap-6`}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          variants={staggerContainer}
        >
          <AnimatePresence mode="wait">
            {displayedItems.map((item, index) => (
              <motion.div
                key={item._id}
                layout
                className={getMasonrySpan(index)}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: (index % (columns * 2)) * 0.03 }}
              >
                <PortfolioGridItem
                  item={item}
                  index={index}
                  aspectRatio={aspectRatio}
                  showSlider={true}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Load More */}
        {hasMore && (
          <motion.div
            className="mt-12 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <button
              onClick={loadMore}
              className="inline-flex items-center gap-3 px-8 py-4 bg-charcoal text-paper rounded-sm font-medium text-sm tracking-wider hover:bg-copper transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
            >
              Load More
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M4 6L8 10L12 6"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </motion.div>
        )}
      </div>
    </section>
  )
}
