'use client'

import { motion } from 'framer-motion'
import { Wizard } from '@/components/consult/Wizard'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function ConsultPage() {
  return (
    <div className="min-h-screen bg-cream">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-cream/80 backdrop-blur-md border-b border-rose/10">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <motion.div
                whileHover={{ rotate: 180 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="w-10 h-10 rounded-full bg-copper flex items-center justify-center"
              >
                <span className="text-cream font-display text-xl font-light">L</span>
              </motion.div>
              <span className="font-display text-2xl text-charcoal group-hover:text-copper transition-colors">
                Luminous
              </span>
            </Link>

            {/* Back Link */}
            <Link
              href="/"
              className="flex items-center gap-2 text-sm font-body text-graphite/70 hover:text-copper transition-colors"
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={2} />
              Back to Home
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-20 min-h-screen">
        <div className="max-w-5xl mx-auto px-4 md:px-6 lg:px-8 py-12 md:py-16">
          {/* Page Title */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-center mb-12"
          >
            <p className="text-copper text-sm font-medium tracking-[0.3em] uppercase mb-4">
              AI Colour Match
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-light text-charcoal mb-4">
              Find Your Perfect Colourist
            </h1>
            <p className="text-lg text-graphite/70 font-body max-w-2xl mx-auto">
              Our intelligent analysis matches you with elite colorists who specialize in your desired transformation
            </p>
          </motion.div>

          {/* Wizard */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="bg-paper rounded-2xl p-6 md:p-8 lg:p-12 shadow-sm min-h-[600px]"
          >
            <Wizard />
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-12 flex flex-wrap items-center justify-center gap-8 text-center"
          >
            <div>
              <p className="text-2xl font-display text-copper">500+</p>
              <p className="text-sm text-graphite/60 font-body">Elite Colorists</p>
            </div>
            <div className="hidden md:block w-px h-12 bg-rose/20" />
            <div>
              <p className="text-2xl font-display text-copper">50k+</p>
              <p className="text-sm text-graphite/60 font-body">Transformations</p>
            </div>
            <div className="hidden md:block w-px h-12 bg-rose/20" />
            <div>
              <p className="text-2xl font-display text-copper">4.9★</p>
              <p className="text-sm text-graphite/60 font-body">Average Rating</p>
            </div>
          </motion.div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-rose/10 mt-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8">
          <p className="text-center text-sm text-graphite/50 font-body">
            © {new Date().getFullYear()} Luminous Hair. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}
