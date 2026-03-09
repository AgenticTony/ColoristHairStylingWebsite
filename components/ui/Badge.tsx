// ========================================
// Badge Component
// Elite Hair Colorist Website
// Luminous Editorial Design System
// ========================================

'use client'

import { motion, HTMLMotionProps } from 'framer-motion'
import { ReactNode, forwardRef } from 'react'
import { cn } from '@/lib/utils'

/* ========================================
   Types & Interfaces
   ======================================== */

export type BadgeVariant =
  | 'default'
  | 'primary'
  | 'secondary'
  | 'copper'
  | 'champagne'
  | 'rose'
  | 'success'
  | 'error'

export type BadgeSize = 'sm' | 'md'

export interface BadgeProps extends Omit<HTMLMotionProps<'span'>, 'size'> {
  /**
   * Visual style variant of the badge
   * @default 'default'
   */
  variant?: BadgeVariant

  /**
   * Size of the badge
   * @default 'md'
   */
  size?: BadgeSize

  /**
   * Icon to display before the text
   */
  icon?: ReactNode

  /**
   * Removes the pill shape and makes it rectangular
   * @default false
   */
  square?: boolean

  /**
   * Badge content
   */
  children: ReactNode
}

/* ========================================
   Variant Configurations
   ======================================== */

const variantStyles: Record<BadgeVariant, { bg: string; text: string; border?: string }> = {
  default: {
    bg: 'bg-cream',
    text: 'text-charcoal',
    border: 'border-charcoal/20'
  },
  primary: {
    bg: 'bg-charcoal',
    text: 'text-cream'
  },
  secondary: {
    bg: 'bg-graphite',
    text: 'text-cream'
  },
  copper: {
    bg: 'bg-copper/10',
    text: 'text-copper',
    border: 'border-copper/30'
  },
  champagne: {
    bg: 'bg-champagne/10',
    text: 'text-champagne',
    border: 'border-champagne/30'
  },
  rose: {
    bg: 'bg-rose/30',
    text: 'text-charcoal',
    border: 'border-rose/50'
  },
  success: {
    bg: 'bg-success/10',
    text: 'text-success',
    border: 'border-success/30'
  },
  error: {
    bg: 'bg-error/10',
    text: 'text-error',
    border: 'border-error/30'
  }
}

const sizeStyles: Record<BadgeSize, { padding: string; text: string; gap: string; iconSize: string }> = {
  sm: {
    padding: 'px-2.5 py-1',
    text: 'text-xs',
    gap: 'gap-1',
    iconSize: 'w-3 h-3'
  },
  md: {
    padding: 'px-3 py-1.5',
    text: 'text-sm',
    gap: 'gap-1.5',
    iconSize: 'w-3.5 h-3.5'
  }
}

/* ========================================
   Badge Component
   ======================================== */

const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  (
    {
      variant = 'default',
      size = 'md',
      icon,
      square = false,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const styles = variantStyles[variant]
    const sizes = sizeStyles[size]

    return (
      <motion.span
        ref={ref}
        className={cn(
          // Base styles
          'inline-flex items-center justify-center',
          'font-medium tracking-wider uppercase',
          // Variant styles
          styles.bg,
          styles.text,
          styles.border && 'border',
          styles.border,
          // Size styles
          sizes.padding,
          sizes.text,
          sizes.gap,
          // Shape
          square ? 'rounded-sm' : 'rounded-full',
          // Transitions
          'transition-all duration-200 ease-out-quart',
          // Custom classes
          className
        )}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        whileHover={{
          scale: 1.05,
          transition: { duration: 0.15 }
        }}
        {...props}
      >
        {/* Icon */}
        {icon && (
          <motion.span
            className={sizes.iconSize}
            initial={{ rotate: -15, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            transition={{
              delay: 0.1,
              type: 'spring',
              stiffness: 200,
              damping: 10
            }}
          >
            {icon}
          </motion.span>
        )}

        {/* Content */}
        <span className="truncate">{children}</span>
      </motion.span>
    )
  }
)

Badge.displayName = 'Badge'

export default Badge
