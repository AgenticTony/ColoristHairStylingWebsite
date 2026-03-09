'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import { Sparkles, ChevronRight, Calendar } from 'lucide-react'

interface ColoristRecommendation {
  id: string
  name: string
  salon: string
  location: string
  specialty: string
  matchScore: number
  image?: string
}

interface SuggestedStyle {
  id: string
  name: string
  image?: string
}

// Mock data - in production this would come from AI analysis
const MOCK_COLORISTS: ColoristRecommendation[] = [
  {
    id: '1',
    name: 'Alexandra Chen',
    salon: 'Luminous London',
    location: 'Mayfair, London',
    specialty: 'Balayage & Colour Correction',
    matchScore: 98
  },
  {
    id: '2',
    name: 'Marcus Rivera',
    salon: 'Atelier MB',
    location: 'Chelsea, London',
    specialty: 'Dimensional Colour',
    matchScore: 95
  },
  {
    id: '3',
    name: 'Sophie Laurent',
    salon: 'Colour Collective',
    location: 'Notting Hill, London',
    specialty: 'Lived-in Blondes',
    matchScore: 92
  }
]

const MOCK_STYLES: SuggestedStyle[] = [
  { id: '1', name: 'Caramel Melt Balayage' },
  { id: '2', name: 'Honey Blonde Dimension' },
  { id: '3', name: 'Ash Blonde Mocha' },
  { id: '4', name: 'Champagne Highlights' }
]

interface ResultsProps {
  imageData: string | null
  selectedStyle: { name: string } | null
  skinTone: { name: string } | null
}

export function Results({ imageData, selectedStyle, skinTone }: ResultsProps) {
  const [isRevealed, setIsRevealed] = useState(false)
  const [showRecommendations, setShowRecommendations] = useState(false)

  useEffect(() => {
    const revealTimer = setTimeout(() => setIsRevealed(true), 500)
    const recommendationsTimer = setTimeout(() => setShowRecommendations(true), 1500)

    return () => {
      clearTimeout(revealTimer)
      clearTimeout(recommendationsTimer)
    }
  }, [])

  return (
    <div className="w-full h-full flex flex-col">
      {/* Magazine Cover Reveal */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative mb-12"
      >
        {/* Cover Image */}
        <motion.div
          initial={{ scale: 1.2, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative aspect-[3/4] max-w-md mx-auto rounded-lg overflow-hidden shadow-2xl"
        >
          {imageData && (
            <img
              src={imageData}
              alt="Your hair analysis"
              className="w-full h-full object-cover"
            />
          )}

          {/* Magazine Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/20 to-transparent" />

          {/* Magazine Title */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="absolute bottom-0 left-0 right-0 p-8 text-cream"
          >
            <p className="text-xs font-body tracking-[0.3em] uppercase mb-2">Luminous Hair</p>
            <h2 className="text-4xl md:text-5xl font-display font-light mb-2">Your Analysis</h2>
            <p className="text-sm text-cream/70 font-body">
              {selectedStyle?.name} • {skinTone?.name} skin tone
            </p>
          </motion.div>

          {/* Sparkle Accents */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 1, duration: 0.6, type: 'spring' }}
            className="absolute top-8 right-8"
          >
            <div className="w-16 h-16 rounded-full bg-copper/20 flex items-center justify-center backdrop-blur-sm">
              <Sparkles className="w-8 h-8 text-copper" strokeWidth={1.5} />
            </div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Colorist Recommendations */}
      <AnimatePresence>
        {showRecommendations && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.6 }}
            className="flex-1"
          >
            <div className="max-w-4xl mx-auto">
              {/* Section Title */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-center mb-8"
              >
                <h3 className="text-2xl font-display text-charcoal mb-2">Your Perfect Match</h3>
                <p className="text-graphite/70 font-body">Elite colorists specializing in your desired look</p>
              </motion.div>

              {/* Recommendations List */}
              <div className="space-y-4 mb-12">
                {MOCK_COLORISTS.map((colorist, index) => (
                  <motion.div
                    key={colorist.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    className="bg-paper rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center gap-4">
                      {/* Match Score */}
                      <div className="flex-shrink-0">
                        <div className="w-16 h-16 rounded-full bg-blush flex items-center justify-center">
                          <span className="text-xl font-display text-copper">{colorist.matchScore}%</span>
                        </div>
                        <p className="text-xs text-graphite/50 text-center mt-1">match</p>
                      </div>

                      {/* Colorist Info */}
                      <div className="flex-1">
                        <h4 className="text-lg font-display text-charcoal">{colorist.name}</h4>
                        <p className="text-sm text-graphite/70 font-body">{colorist.salon}</p>
                        <p className="text-xs text-graphite/50 font-body mt-1">
                          {colorist.location} • {colorist.specialty}
                        </p>
                      </div>

                      {/* Book Button */}
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex-shrink-0 bg-charcoal text-cream px-6 py-3 rounded-sm text-sm font-medium tracking-wider uppercase transition-all hover:bg-copper flex items-center gap-2"
                      >
                        Book
                        <ChevronRight className="w-4 h-4" strokeWidth={2} />
                      </motion.button>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Suggested Styles */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="mb-12"
              >
                <h4 className="text-lg font-display text-charcoal mb-4 text-center">Styles You May Love</h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {MOCK_STYLES.map((style, index) => (
                    <motion.div
                      key={style.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.7 + index * 0.1 }}
                      className="bg-blush/30 rounded-lg p-4 text-center hover:bg-blush/50 transition-colors cursor-pointer"
                    >
                      <p className="text-sm font-body text-charcoal">{style.name}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* CTA */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="text-center"
              >
                <p className="text-graphite/70 font-body mb-6">Ready for your transformation?</p>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-3 bg-copper text-cream px-10 py-5 rounded-sm text-sm font-medium tracking-wider uppercase transition-all hover:bg-champagne shadow-lg"
                >
                  <Calendar className="w-5 h-5" strokeWidth={1.5} />
                  Book Your Consultation
                </motion.button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
