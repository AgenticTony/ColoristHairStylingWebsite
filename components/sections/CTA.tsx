'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import Link from 'next/link'
import { fadeUp, staggerContainer, easings, durations } from '@/lib/animations'

export default function CTA() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 1.02])
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])

  const containerVariants = {
    ...staggerContainer,
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  }

  return (
    <section ref={sectionRef} className="relative py-20 md:py-24 lg:py-32 overflow-hidden">
      <motion.div style={{ opacity, scale }} className="relative z-10">
        <div className="container-custom">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={containerVariants}
            className="relative bg-gradient-to-br from-charcoal via-graphite to-charcoal rounded-2xl md:rounded-3xl overflow-hidden"
          >
            {/* Animated Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0" style={{
                backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255, 255, 255, 0.3) 1px, transparent 0)`,
                backgroundSize: '32px 32px',
              }} />
            </div>

            {/* Decorative gradient orbs */}
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.5, 0.3],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute -top-24 -right-24 w-96 h-96 bg-copper/20 rounded-full blur-3xl"
            />
            <motion.div
              animate={{
                scale: [1.2, 1, 1.2],
                opacity: [0.2, 0.4, 0.2],
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute -bottom-24 -left-24 w-96 h-96 bg-champagne/15 rounded-full blur-3xl"
            />

            {/* Content */}
            <div className="relative z-10 px-6 md:px-12 lg:px-16 py-16 md:py-20 lg:py-24 text-center">
              {/* Overline */}
              <motion.div
                variants={fadeUp}
                className="flex items-center justify-center gap-4 mb-8"
              >
                <div className="h-px w-12 bg-copper/50" />
                <span className="text-sm font-medium tracking-widest uppercase text-copper font-body">
                  Begin Your Journey
                </span>
                <div className="h-px w-12 bg-copper/50" />
              </motion.div>

              {/* Main Headline */}
              <motion.h2
                variants={fadeUp}
                className="font-display text-3xl md:text-4xl lg:text-6xl text-cream mb-6 leading-tight"
              >
                Ready for your{' '}
                <span className="italic text-copper">transformation</span>?
              </motion.h2>

              {/* Subheadline */}
              <motion.p
                variants={fadeUp}
                className="font-body text-base md:text-lg text-cream/70 max-w-2xl mx-auto mb-10 md:mb-12 leading-relaxed"
              >
                Whether you know exactly what you want or need guidance, we're here to craft your perfect colour.
                Choose your path below.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                variants={staggerContainer}
                className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6"
              >
                <motion.div variants={fadeUp} className="w-full sm:w-auto">
                  <Link
                    href="/booking"
                    className="group relative w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-copper text-cream px-8 md:px-10 py-4 md:py-5 rounded-sm text-sm font-medium tracking-wider uppercase transition-all duration-normal ease-out-quart hover:bg-champagne hover:shadow-glow hover:-translate-y-1"
                  >
                    <span>Book Now</span>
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
                  </Link>
                </motion.div>

                <motion.div variants={fadeUp} className="w-full sm:w-auto">
                  <Link
                    href="/consultation"
                    className="group relative w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-transparent text-cream border border-cream/30 px-8 md:px-10 py-4 md:py-5 rounded-sm text-sm font-medium tracking-wider uppercase transition-all duration-normal ease-out-quart hover:bg-cream hover:text-charcoal hover:border-cream"
                  >
                    <svg
                      className="w-5 h-5 transition-transform group-hover:scale-110"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                      />
                    </svg>
                    <span>Try AI Consultation</span>
                  </Link>
                </motion.div>
              </motion.div>

              {/* Trust Indicators */}
              <motion.div
                variants={fadeUp}
                className="flex flex-wrap items-center justify-center gap-6 md:gap-10 mt-12 pt-12 border-t border-cream/10"
              >
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-copper" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm text-cream/70 font-body">Free Consultation</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-copper" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm text-cream/70 font-body">Expert Colourists</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-copper" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm text-cream/70 font-body">Satisfaction Guaranteed</span>
                </div>
              </motion.div>
            </div>

            {/* Decorative corner elements */}
            <div className="absolute top-0 left-0 w-24 h-24 border-t-2 border-l-2 border-copper/20 rounded-tl-2xl" />
            <div className="absolute bottom-0 right-0 w-24 h-24 border-b-2 border-r-2 border-copper/20 rounded-br-2xl" />
          </motion.div>
        </div>
      </motion.div>

      {/* Background gradient fade */}
      <div className="absolute inset-0 bg-gradient-to-b from-cream via-transparent to-cream pointer-events-none" />
    </section>
  )
}
