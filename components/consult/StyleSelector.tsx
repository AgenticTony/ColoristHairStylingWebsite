'use client'

import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { useState } from 'react'

export interface HairStyle {
  id: string
  name: string
  description: string
  image?: string
}

const STYLES: HairStyle[] = [
  {
    id: 'balayage',
    name: 'Balayage',
    description: 'Hand-painted, sun-kissed highlights for a natural, lived-in look'
  },
  {
    id: 'highlights',
    name: 'Highlights',
    description: 'Traditional foiled highlights from root to tip for all-over brightness'
  },
  {
    id: 'lowlights',
    name: 'Lowlights',
    description: 'Darker strands woven through to add depth and dimension'
  },
  {
    id: 'ombre',
    name: 'Ombré',
    description: 'Gradual transition from darker roots to lighter ends'
  },
  {
    id: 'colour-correction',
    name: 'Colour Correction',
    description: 'Complete colour transformation and tonal adjustment'
  },
  {
    id: 'dimensional-colour',
    name: 'Dimensional Colour',
    description: 'Multi-tonal colour work for maximum depth and movement'
  }
]

interface StyleSelectorProps {
  onSelect: (style: HairStyle) => void
  selected: HairStyle | null
}

export function StyleSelector({ onSelect, selected }: StyleSelectorProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {STYLES.map((style, index) => {
          const isSelected = selected?.id === style.id
          const isHovered = hoveredId === style.id

          return (
            <motion.button
              key={style.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              onHoverStart={() => setHoveredId(style.id)}
              onHoverEnd={() => setHoveredId(null)}
              onClick={() => onSelect(style)}
              className={`
                relative p-6 rounded-lg text-left transition-all duration-300
                ${isSelected
                  ? 'bg-charcoal text-cream shadow-xl'
                  : isHovered
                    ? 'bg-blush shadow-lg scale-[1.02]'
                    : 'bg-paper shadow-sm hover:shadow-md'
                }
              `}
            >
              {/* Selection Indicator */}
              {isSelected && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute top-4 right-4 w-6 h-6 rounded-full bg-copper flex items-center justify-center"
                >
                  <Check className="w-4 h-4 text-cream" strokeWidth={3} />
                </motion.div>
              )}

              {/* Style Name */}
              <h3 className={`text-xl font-display mb-2 ${isSelected ? 'text-cream' : 'text-charcoal'}`}>
                {style.name}
              </h3>

              {/* Description */}
              <p className={`text-sm font-body leading-relaxed ${isSelected ? 'text-cream/70' : 'text-graphite/70'}`}>
                {style.description}
              </p>

              {/* Hover Border */}
              <motion.div
                className="absolute bottom-0 left-0 h-0.5 bg-copper"
                initial={{ width: 0 }}
                animate={{ width: isHovered || isSelected ? '100%' : '0%' }}
                transition={{ duration: 0.3 }}
              />
            </motion.button>
          )
        })}
      </div>

      {/* Selection Hint */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-8 text-center text-graphite/60 font-body text-sm"
      >
        {selected ? (
          <span className="text-copper">✓ Perfect choice! Your colorist will specialize in this technique.</span>
        ) : (
          'Select a style to continue'
        )}
      </motion.p>
    </div>
  )
}
