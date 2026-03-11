// ========================================
// PortfolioCard Component
// Elite Hair Colorist Website
// ========================================

'use client'

import { motion, useMotionValue, useTransform } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { PortfolioItem } from '@/types'
import { urlFor, isValidSanityImage, PLACEHOLDER_AFTER_IMAGE } from '@/lib/sanity'

interface PortfolioCardProps {
  item: PortfolioItem
  index?: number
}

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

export default function PortfolioCard({ item, index = 0 }: PortfolioCardProps) {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const rotateX = useTransform(mouseY, [-0.5, 0.5], [5, -5])
  const rotateY = useTransform(mouseX, [-0.5, 0.5], [-5, 5])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const width = rect.width
    const height = rect.height
    const centerX = rect.left + width / 2
    const centerY = rect.top + height / 2

    mouseX.set((e.clientX - centerX) / width)
    mouseY.set((e.clientY - centerY) / height)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  const imageUrl = (item.afterImage && isValidSanityImage(item.afterImage) && urlFor(item.afterImage).url()) || PLACEHOLDER_AFTER_IMAGE

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="group"
    >
      <motion.div
        style={{ rotateX, rotateY }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative bg-paper rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer"
      >
        {/* Image Container - 4:5 aspect ratio */}
        <div className="relative aspect-[4/5] overflow-hidden">
          <Link href={`/portfolio/${item.slug}`}>
            <motion.div
              whileHover={{ scale: 1.08 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="w-full h-full"
            >
              <Image
                src={imageUrl}
                alt={item.afterImage?.alt || item.title}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="object-cover"
              />
            </motion.div>
          </Link>

          {/* Category Tag Overlay */}
          <div className="absolute top-4 left-4">
            <span className="inline-flex items-center px-3 py-1.5 bg-cream/90 backdrop-blur-sm rounded-full text-xs font-medium tracking-wider text-charcoal uppercase">
              {categoryLabels[item.category] || item.category}
            </span>
          </div>

          {/* Quick View Overlay on Hover */}
          <motion.div
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-charcoal/20 flex items-center justify-center pointer-events-none"
          >
            <span className="text-paper text-sm font-medium tracking-wider uppercase">
              View Transformation
            </span>
          </motion.div>
        </div>

        {/* Card Footer */}
        <div className="p-4 bg-paper">
          <h3 className="font-display text-lg text-charcoal mb-1 line-clamp-1">
            {item.title}
          </h3>
          {item.colorist && (
            <p className="text-sm text-graphite">
              by {item.colorist.name}
            </p>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}
