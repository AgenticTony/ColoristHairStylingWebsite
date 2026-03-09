'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { fadeUp, staggerContainer, heroText, easings, durations } from '@/lib/animations'
import Link from 'next/link'

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%'])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  const containerVariants = {
    ...staggerContainer,
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  }

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden grain-overlay"
    >
      {/* Background with gradient mesh */}
      <div className="absolute inset-0 bg-gradient-to-br from-cream via-blush to-rose opacity-80" />

      {/* Decorative gradient orbs */}
      <motion.div
        style={{ y }}
        className="absolute top-20 right-10 w-96 h-96 bg-champagne/20 rounded-full blur-3xl"
      />
      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], ['0%', '30%']) }}
        className="absolute bottom-20 left-10 w-80 h-80 bg-rose/30 rounded-full blur-3xl"
      />

      {/* Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 container-custom px-4 md:px-6 lg:px-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="max-w-5xl mx-auto text-center">
          {/* Overline */}
          <motion.div
            variants={fadeUp}
            className="flex items-center justify-center gap-4 mb-8"
          >
            <div className="h-px w-16 bg-copper/50" />
            <span className="text-sm font-medium tracking-widest uppercase text-copper">
              Elite Hair Colourist
            </span>
            <div className="h-px w-16 bg-copper/50" />
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            variants={heroText}
            className="font-display text-hero leading-none text-charcoal mb-8 text-balance"
          >
            Where artistry meets
            <br />
            <span className="italic text-copper">colour</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={fadeUp}
            className="font-body text-lg md:text-xl text-graphite max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            Transforming your look with bespoke colour formulations crafted by
            an award-winning master colourist.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={staggerContainer}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <motion.div variants={fadeUp}>
              <Link
                href="/booking"
                className="btn-primary group relative overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Book a Consultation
                  <svg
                    className="w-4 h-4 transition-transform group-hover:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </span>
              </Link>
            </motion.div>

            <motion.div variants={fadeUp}>
              <Link
                href="/consult"
                className="btn-secondary group relative overflow-hidden transition-transform duration-normal ease-out-quart hover:-translate-y-0.5"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Try Colour Match AI
                  <svg
                    className="w-4 h-4 transition-transform group-hover:scale-110"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </span>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          delay: 1,
          duration: durations.slow,
          ease: easings.outExpo,
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs tracking-widest uppercase text-graphite/60">
          Scroll to explore
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="w-px h-12 bg-gradient-to-b from-copper to-transparent"
        />
      </motion.div>

      {/* Decorative corner elements */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.8, duration: durations.normal, ease: easings.outExpo }}
        className="absolute top-8 left-8 w-16 h-16 border-t-2 border-l-2 border-copper/20"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.8, duration: durations.normal, ease: easings.outExpo }}
        className="absolute bottom-8 right-8 w-16 h-16 border-b-2 border-r-2 border-copper/20"
      />
    </section>
  )
}
