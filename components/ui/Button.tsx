// ========================================
// Button Component
// Elite Hair Colorist Website
// Luminous Editorial Design System
// ========================================

'use client'

import { motion, HTMLMotionProps } from 'framer-motion'
import { ReactNode, ButtonHTMLAttributes, forwardRef } from 'react'
import Link from 'next/link'
import { cn } from '@/lib/utils'

/* ========================================
   Types & Interfaces
   ======================================== */

export type ButtonVariant = 'primary' | 'secondary' | 'ghost'
export type ButtonSize = 'sm' | 'md' | 'lg'

export interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'size'> {
  /**
   * Visual style variant of the button
   * @default 'primary'
   */
  variant?: ButtonVariant

  /**
   * Size of the button
   * @default 'md'
   */
  size?: ButtonSize

  /**
   * Shows a loading state with spinner
   * @default false
   */
  loading?: boolean

  /**
   * Icon to display on the left side of text
   */
  iconLeft?: ReactNode

  /**
   * Icon to display on the right side of text
   */
  iconRight?: ReactNode

  /**
   * Disables the button and shows loading state
   */
  isLoading?: boolean

  /**
   * Additional CSS classes
   */
  className?: string

  /**
   * Button content
   */
  children: ReactNode

  /**
   * Optional href to make button act as a link
   */
  href?: string
}

/* ========================================
   Variant Configurations
   ======================================== */

const variantStyles: Record<ButtonVariant, string> = {
  primary: `
    bg-charcoal text-cream
    hover:bg-copper hover:-translate-y-0.5 hover:shadow-lg
    active:translate-y-0 active:shadow-sm
    shadow-md
  `,
  secondary: `
    bg-transparent text-charcoal border border-charcoal
    hover:bg-charcoal hover:text-cream hover:border-charcoal
    active:bg-charcoal active:text-cream
  `,
  ghost: `
    bg-transparent text-charcoal
    hover:text-copper
    active:text-copper/80
    relative
    after:content-[''] after:absolute after:bottom-0 after:left-0
    after:w-0 after:h-px after:bg-copper
    hover:after:w-full
    after:transition-all after:duration-300 after:ease-out-quart
  `
}

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'px-5 py-2.5 text-xs gap-1.5',
  md: 'px-8 py-4 text-sm gap-2',
  lg: 'px-10 py-5 text-base gap-2.5'
}

const iconSizeMap: Record<ButtonSize, string> = {
  sm: 'w-3.5 h-3.5',
  md: 'w-4 h-4',
  lg: 'w-5 h-5'
}

/* ========================================
   Spinner Component
   ======================================== */

function Spinner({ size = 'md' }: { size: ButtonSize }) {
  const sizeClasses = {
    sm: 'w-3 h-3 border-2',
    md: 'w-4 h-4 border-2',
    lg: 'w-5 h-4 border-[3px]'
  }

  return (
    <motion.span
      className={cn(
        'rounded-full border-current border-t-transparent',
        sizeClasses[size]
      )}
      animate={{ rotate: 360 }}
      transition={{
        duration: 1,
        repeat: Infinity,
        ease: 'linear'
      }}
    />
  )
}

/* ========================================
   Button Component
   ======================================== */

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      loading = false,
      isLoading = false,
      iconLeft,
      iconRight,
      disabled,
      className,
      children,
      href,
      ...props
    },
    ref
  ) => {
    const isDisabled = disabled || loading || isLoading
    const shouldShowSpinner = loading || isLoading

    // If href is provided, render as a link
    if (href) {
      return (
        <Link href={href} className={cn(
          'inline-flex items-center justify-center',
          'font-medium tracking-wider uppercase',
          'rounded-sm',
          'transition-all duration-300 ease-out-quart',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-2 focus-visible:ring-offset-cream',
          'disabled:opacity-60 disabled:cursor-not-allowed disabled:pointer-events-none',
          variantStyles[variant],
          sizeStyles[size],
          className
        )}>
          {children}
        </Link>
      )
    }

    return (
      <motion.button
        ref={ref}
        disabled={isDisabled}
        className={cn(
          // Base styles
          'inline-flex items-center justify-center',
          'font-medium tracking-wider uppercase',
          'rounded-sm',
          'transition-all duration-300 ease-out-quart',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-2 focus-visible:ring-offset-cream',
          'disabled:opacity-60 disabled:cursor-not-allowed disabled:pointer-events-none',

          // Variant styles
          variantStyles[variant],

          // Size styles
          sizeStyles[size],

          // Custom classes
          className
        )}
        whileHover={isDisabled ? undefined : {
          scale: 1.02,
          transition: { duration: 0.2, ease: 'easeOut' }
        }}
        whileTap={isDisabled ? undefined : {
          scale: 0.98,
          transition: { duration: 0.1 }
        }}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        {...props}
      >
        {/* Left Icon */}
        {iconLeft && !shouldShowSpinner && (
          <motion.span
            className={iconSizeMap[size]}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.1, type: 'spring', stiffness: 200 }}
          >
            {iconLeft}
          </motion.span>
        )}

        {/* Button Text */}
        <span className={cn(
          'truncate',
          shouldShowSpinner && 'opacity-0'
        )}>
          {children}
        </span>

        {/* Loading Spinner */}
        {shouldShowSpinner && (
          <motion.span
            className="absolute"
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: 180 }}
            transition={{ duration: 0.2 }}
          >
            <Spinner size={size} />
          </motion.span>
        )}

        {/* Right Icon */}
        {iconRight && !shouldShowSpinner && (
          <motion.span
            className={iconSizeMap[size]}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.1, type: 'spring', stiffness: 200 }}
          >
            {iconRight}
          </motion.span>
        )}
      </motion.button>
    )
  }
)

Button.displayName = 'Button'

export default Button
