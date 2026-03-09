'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { Check } from 'lucide-react'
import { useState } from 'react'

export interface SkinTone {
  id: string
  name: string
  hex: string
  description?: string
}

const SKIN_TONES: SkinTone[] = [
  { id: 'porcelain', name: 'Porcelain', hex: '#F5E6E0', description: 'Fair with cool pink undertones' },
  { id: 'ivory', name: 'Ivory', hex: '#F9ECE4', description: 'Fair with warm yellow undertones' },
  { id: 'beige', name: 'Beige', hex: '#E8DCCA', description: 'Light medium with neutral undertones' },
  { id: 'honey', name: 'Honey', hex: '#D4B896', description: 'Medium with warm golden undertones' },
  { id: 'olive', name: 'Olive', hex: '#C9B8A0', description: 'Medium with green/neutral undertones' },
  { id: 'caramel', name: 'Caramel', hex: '#B89B7A', description: 'Medium deep with warm undertones' },
  { id: 'mocha', name: 'Mocha', hex: '#9C7B5A', description: 'Deep with cool red undertones' },
  { id: 'ebony', name: 'Ebony', hex: '#6B4423', description: 'Deep with neutral undertones' }
]

interface SkinToneSelectorProps {
  onSelect: (tone: SkinTone) => void
  selected: SkinTone | null
}

export function SkinToneSelector({ onSelect, selected }: SkinToneSelectorProps) {
  const [hoveredTone, setHoveredTone] = useState<SkinTone | null>(null)

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="grid grid-cols-4 md:grid-cols-8 gap-4 mb-8">
        {SKIN_TONES.map((tone, index) => {
          const isSelected = selected?.id === tone.id
          const isHovered = hoveredTone?.id === tone.id

          return (
            <motion.button
              key={tone.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05, duration: 0.3 }}
              onHoverStart={() => setHoveredTone(tone)}
              onHoverEnd={() => setHoveredTone(null)}
              onClick={() => onSelect(tone)}
              className="relative group"
            >
              {/* Color Circle */}
              <motion.div
                className={`
                  aspect-square rounded-full mb-2 transition-all duration-300
                  ${isSelected ? 'ring-4 ring-copper ring-offset-4' : 'ring-2 ring-rose/30'}
                `}
                style={{ backgroundColor: tone.hex }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              />

              {/* Selection Check */}
              <AnimatePresence>
                {isSelected && (
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    className="absolute inset-0 flex items-center justify-center pointer-events-none"
                  >
                    <div className="w-6 h-6 rounded-full bg-copper flex items-center justify-center">
                      <Check className="w-3 h-3 text-cream" strokeWidth={3} />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Name Label */}
              <p className={`text-xs font-body text-center ${isSelected ? 'text-copper font-medium' : 'text-graphite/70'}`}>
                {tone.name}
              </p>
            </motion.button>
          )
        })}
      </div>

      {/* Selected Tone Details */}
      <AnimatePresence mode="wait">
        {hoveredTone && (
          <motion.div
            key="hovered"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="text-center py-4 px-6 bg-paper rounded-lg"
          >
            <p className="text-lg font-display text-charcoal">{hoveredTone.name}</p>
            <p className="text-sm text-graphite/70 mt-1">{hoveredTone.description}</p>
          </motion.div>
        )}

        {!hoveredTone && selected && (
          <motion.div
            key="selected"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="text-center py-4 px-6 bg-blush/30 rounded-lg border border-copper/20"
          >
            <p className="text-lg font-display text-copper">{selected.name} tone selected</p>
            <p className="text-sm text-graphite/70 mt-1">{selected.description}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Instructions */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-6 text-center text-graphite/60 font-body text-sm"
      >
        {selected ? (
          <span className="text-copper">✓ Perfect! We'll find colorists who specialize with your skin tone.</span>
        ) : (
          'Hover over tones for descriptions, click to select'
        )}
      </motion.p>
    </div>
  )
}
