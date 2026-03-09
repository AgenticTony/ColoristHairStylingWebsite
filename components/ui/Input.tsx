// ========================================
// Input Component
// Elite Hair Colorist Website
// Luminous Editorial Design System
// ========================================

'use client'

import { motion, HTMLMotionProps, useAnimation } from 'framer-motion'
import { ReactNode, forwardRef, useState } from 'react'
import { cn } from '@/lib/utils'

/* ========================================
   Types & Interfaces
   ======================================== */

export interface InputProps extends Omit<HTMLMotionProps<'input'>, 'size'> {
  /**
   * Label text for the input
   */
  label?: string

  /**
   * Error message to display
   */
  error?: string

  /**
   * Helper text to display below the input
   */
  helperText?: string

  /**
   * Icon to display on the left side of the input
   */
  iconLeft?: ReactNode

  /**
   * Icon to display on the right side of the input
   */
  iconRight?: ReactNode

  /**
   * Optional input styling
   */
  optional?: boolean

  /**
   * Container CSS classes
   */
  containerClassName?: string

  /**
   * Input wrapper CSS classes
   */
  wrapperClassName?: string
}

/* ========================================
   Input Component
   ======================================== */

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      helperText,
      iconLeft,
      iconRight,
      optional = false,
      containerClassName,
      wrapperClassName,
      className,
      type = 'text',
      id,
      ...props
    },
    ref
  ) => {
    const [isFocused, setIsFocused] = useState(false)
    const controls = useAnimation()

    const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`
    const hasError = !!error

    const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
      setIsFocused(true)
      controls.start({
        scale: 1.02,
        transition: { duration: 0.2, ease: 'easeOut' }
      })
      props.onFocus?.(e)
    }

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
      setIsFocused(false)
      controls.start({
        scale: 1,
        transition: { duration: 0.2, ease: 'easeOut' }
      })
      props.onBlur?.(e)
    }

    return (
      <div className={cn('w-full', containerClassName)}>
        {/* Label */}
        {label && (
          <label
            htmlFor={inputId}
            className={cn(
              'block text-sm font-medium tracking-wide text-charcoal mb-2',
              'transition-colors duration-200',
              isFocused && 'text-copper',
              hasError && 'text-error'
            )}
          >
            {label}
            {optional && (
              <span className="ml-1 text-xs text-graphite font-normal">
                (optional)
              </span>
            )}
          </label>
        )}

        {/* Input Wrapper */}
        <motion.div
          animate={controls}
          className={cn(
            'relative',
            wrapperClassName
          )}
        >
          {/* Left Icon */}
          {iconLeft && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-graphite pointer-events-none">
              {iconLeft}
            </div>
          )}

          {/* Focus Ring Background */}
          <motion.div
            className={cn(
              'absolute inset-0 rounded-lg opacity-0 pointer-events-none transition-opacity duration-200',
              isFocused && !hasError && 'bg-copper/5',
              hasError && 'bg-error/5'
            )}
            initial={false}
            animate={{
              opacity: isFocused || hasError ? 1 : 0
            }}
          />

          {/* Input */}
          <motion.input
            ref={ref}
            id={inputId}
            type={type}
            className={cn(
              // Base styles
              'w-full px-4 py-3',
              'text-charcoal placeholder:text-graphite/50',
              'bg-paper',
              // Border
              'border',
              hasError
                ? 'border-error focus:border-error'
                : 'border-graphite/30 focus:border-copper',
              // Border radius
              'rounded-lg',
              // Focus styles
              'focus:outline-none focus:ring-2',
              hasError
                ? 'focus:ring-error/20'
                : 'focus:ring-copper/20',
              // Transitions
              'transition-all duration-200 ease-out-quart',
              // Icon padding
              iconLeft && 'pl-10',
              iconRight && 'pr-10',
              // Error state
              hasError && 'text-error',
              className
            )}
            onFocus={handleFocus}
            onBlur={handleBlur}
            {...props}
          />

          {/* Right Icon */}
          {iconRight && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-graphite pointer-events-none">
              {iconRight}
            </div>
          )}

          {/* Animated Border */}
          <motion.div
            className={cn(
              'absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-copper to-champagne',
              'origin-left'
            )}
            initial={{ scaleX: 0 }}
            animate={{
              scaleX: isFocused && !hasError ? 1 : 0
            }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Error Border */}
          <motion.div
            className={cn(
              'absolute bottom-0 left-0 h-0.5 bg-error origin-left'
            )}
            initial={false}
            animate={{
              scaleX: hasError ? 1 : 0
            }}
            transition={{ duration: 0.2 }}
          />
        </motion.div>

        {/* Helper Text / Error Message */}
        {(helperText || error) && (
          <motion.div
            className={cn(
              'mt-1.5 text-xs',
              hasError ? 'text-error' : 'text-graphite'
            )}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            {error || helperText}
          </motion.div>
        )}
      </div>
    )
  }
)

Input.displayName = 'Input'

export default Input
