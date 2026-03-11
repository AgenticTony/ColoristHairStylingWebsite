// ========================================
// BeforeAfterSlider Component
// Elite Hair Colorist Website
// ========================================

'use client'

import { useState, useRef, useCallback } from 'react'
import { motion, useMotionValue, useTransform, PanInfo } from 'framer-motion'
import Image from 'next/image'
import { SanityImage } from '@/types'
import { urlFor, isValidSanityImage, PLACEHOLDER_BEFORE_IMAGE, PLACEHOLDER_AFTER_IMAGE } from '@/lib/sanity'

interface BeforeAfterSliderProps {
  beforeImage: SanityImage
  afterImage: SanityImage
  label?: {
    before?: string
    after?: string
  }
  aspectRatio?: '4/5' | '3/4' | '1/1' | '16/9'
}

const DEFAULT_LABELS = { before: 'Before', after: 'After' } as const

export default function BeforeAfterSlider({
  beforeImage,
  afterImage,
  label = DEFAULT_LABELS,
  aspectRatio = '4/5',
}: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50)
  const [isDragging, setIsDragging] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const x = useMotionValue(sliderPosition)
  const scaleX = useTransform(x, [0, 100], [0, 1])

  const beforeUrl = (beforeImage && isValidSanityImage(beforeImage) && urlFor(beforeImage).url()) || PLACEHOLDER_BEFORE_IMAGE
  const afterUrl = (afterImage && isValidSanityImage(afterImage) && urlFor(afterImage).url()) || PLACEHOLDER_AFTER_IMAGE

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return

    const rect = containerRef.current.getBoundingClientRect()
    const newPosition = ((clientX - rect.left) / rect.width) * 100

    setSliderPosition(Math.max(0, Math.min(100, newPosition)))
  }, [])

  const handleMouseDown = () => setIsDragging(true)
  const handleMouseUp = () => setIsDragging(false)
  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      handleMove(e.clientX)
    }
  }

  const handleDrag = (_: any, info: PanInfo) => {
    if (!containerRef.current) return

    const rect = containerRef.current.getBoundingClientRect()
    const newPosition = sliderPosition + (info.delta.x / rect.width) * 100

    setSliderPosition(Math.max(0, Math.min(100, newPosition)))
  }

  const handleDragEnd = () => {
    setIsDragging(false)
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX)
  }

  return (
    <motion.div
      ref={containerRef}
      className="relative w-full overflow-hidden rounded-lg cursor-ew-resize select-none"
      style={{ aspectRatio: aspectRatio.replace('/', '/') }}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleDragEnd}
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Before Image (Background) */}
      <div className="absolute inset-0">
        <Image
          src={beforeUrl}
          alt={beforeImage?.alt ?? (label.before ?? DEFAULT_LABELS.before)}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover select-none"
          draggable={false}
        />
        <span className="absolute bottom-4 left-4 px-3 py-1.5 bg-charcoal/70 backdrop-blur-sm rounded-full text-xs font-medium tracking-wider text-paper uppercase">
          {label.before}
        </span>
      </div>

      {/* After Image (Clipped Overlay) */}
      <motion.div
        className="absolute inset-0 overflow-hidden"
        style={{
          clipPath: `inset(0 ${100 - sliderPosition}% 0 0)`,
        }}
      >
        <Image
          src={afterUrl}
          alt={afterImage?.alt ?? (label.after ?? DEFAULT_LABELS.after)}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover select-none"
          draggable={false}
        />
        <span className="absolute bottom-4 right-4 px-3 py-1.5 bg-copper/90 backdrop-blur-sm rounded-full text-xs font-medium tracking-wider text-paper uppercase">
          {label.after}
        </span>
      </motion.div>

      {/* Slider Handle */}
      <motion.div
        className="absolute top-0 bottom-0 w-1 bg-copper cursor-ew-resize z-10"
        style={{ left: `${sliderPosition}%` }}
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0}
        dragMomentum={false}
        onDragStart={handleMouseDown}
        onDrag={handleDrag}
        onDragEnd={handleDragEnd}
        whileHover={{ scale: 1.5 }}
        transition={{ scale: { duration: 0.2 } }}
      >
        {/* Handle Circle */}
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-paper rounded-full shadow-lg flex items-center justify-center"
          animate={isDragging ? { scale: 1.1 } : { scale: 1 }}
          transition={{ duration: 0.2 }}
        >
          <motion.div
            className="flex gap-1"
            animate={isDragging ? { gap: '4px' } : { gap: '2px' }}
          >
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              className="text-charcoal"
            >
              <path d="M4 2L0 6L4 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              className="text-charcoal"
            >
              <path d="M8 2L12 6L8 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Drag Instruction Overlay (fades out on first interaction) */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        initial={{ opacity: 0.6 }}
        animate={isDragging ? { opacity: 0 } : { opacity: 0.6 }}
        transition={{ duration: 0.3 }}
      >
        <div className="bg-cream/90 backdrop-blur-sm px-6 py-3 rounded-full">
          <p className="text-sm font-medium text-charcoal flex items-center gap-2">
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              className="text-copper"
            >
              <path d="M8 3V13M8 3L5 6M8 3L11 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Drag to compare
          </p>
        </div>
      </motion.div>
    </motion.div>
  )
}
