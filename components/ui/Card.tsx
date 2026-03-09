// ========================================
// Card Component
// Elite Hair Colorist Website
// Luminous Editorial Design System
// ========================================

'use client'

import { motion, HTMLMotionProps } from 'framer-motion'
import { ReactNode, forwardRef } from 'react'
import Image from 'next/image'
import { cn } from '@/lib/utils'

/* ========================================
   Types & Interfaces
   ======================================== */

export type CardVariant = 'default' | 'featured'

export interface CardProps extends Omit<HTMLMotionProps<'article'>, 'variant' | 'title'> {
  /**
   * Visual style variant of the card
   * @default 'default'
   */
  variant?: CardVariant

  /**
   * Image URL or Next.js Image object
   */
  image?: string | { src: string; alt: string; width?: number; height?: number }

  /**
   * Alt text for the image
   */
  imageAlt?: string

  /**
   * Aspect ratio of the image container
   * @default 'aspect-[4/5]'
   */
  aspectRatio?: string

  /**
   * Card title
   */
  title?: ReactNode

  /**
   * Card description or subtitle
   */
  description?: ReactNode

  /**
   * Additional content to render below the description
   */
  children?: ReactNode

  /**
   * Additional CSS classes
   */
  className?: string

  /**
   * Disable hover effects
   * @default false
   */
  disableHover?: boolean

  /**
   * Click handler for the entire card
   */
  onClick?: () => void
}

/* ========================================
   Variant Configurations
   ======================================== */

const variantStyles: Record<CardVariant, string> = {
  default: `
    bg-paper rounded-lg overflow-hidden
    shadow-sm hover:shadow-xl
  `,
  featured: `
    bg-paper rounded-xl overflow-hidden
    shadow-md hover:shadow-2xl
    ring-1 ring-copper/20 hover:ring-copper/40
  `
}

/* ========================================
   Card Component
   ======================================== */

const Card = forwardRef<HTMLElement, CardProps>(
  (
    {
      variant = 'default',
      image,
      imageAlt = '',
      aspectRatio = 'aspect-[4/5]',
      title,
      description,
      children,
      className,
      disableHover = false,
      onClick,
      ...props
    },
    ref
  ) => {
    const CardMotion = motion.article

    return (
      <CardMotion
        ref={ref}
        onClick={onClick}
        className={cn(
          // Base styles
          'transition-all duration-500 ease-out-expo',
          variantStyles[variant],
          !disableHover && 'group cursor-pointer',
          disableHover && 'cursor-default',
          onClick && 'cursor-pointer',
          className
        )}
        whileHover={disableHover ? undefined : {
          y: -8,
          transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] }
        }}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        {...props}
      >
        {/* Image Section */}
        {image && (
          <div className={cn(
            'relative overflow-hidden',
            aspectRatio,
            variant === 'featured' && 'rounded-t-xl'
          )}>
            <motion.div
              className="w-full h-full"
              whileHover={disableHover ? undefined : {
                scale: 1.05,
                transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
              }}
            >
              {typeof image === 'string' ? (
                <Image
                  src={image}
                  alt={imageAlt}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover"
                />
              ) : (
                <Image
                  src={image.src}
                  alt={imageAlt}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover"
                />
              )}
            </motion.div>

            {/* Gradient Overlay for featured variant */}
            {variant === 'featured' && !disableHover && (
              <motion.div
                className="absolute inset-0 bg-gradient-to-t from-charcoal/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                initial={false}
              />
            )}
          </div>
        )}

        {/* Content Section */}
        {(title || description || children) && (
          <div className={cn(
            'p-4 bg-paper',
            variant === 'featured' && 'p-6'
          )}>
            {/* Title */}
            {title && (
              <motion.h3
                className={cn(
                  'font-display text-charcoal mb-1',
                  variant === 'default' && 'text-lg line-clamp-1',
                  variant === 'featured' && 'text-xl'
                )}
                whileHover={disableHover ? undefined : {
                  color: 'rgb(184, 115, 51)',
                  transition: { duration: 0.2 }
                }}
              >
                {title}
              </motion.h3>
            )}

            {/* Description */}
            {description && (
              <p className={cn(
                'text-graphite',
                variant === 'default' && 'text-sm',
                variant === 'featured' && 'text-base'
              )}>
                {description}
              </p>
            )}

            {/* Additional Content */}
            {children}
          </div>
        )}
      </CardMotion>
    )
  }
)

Card.displayName = 'Card'

export default Card
