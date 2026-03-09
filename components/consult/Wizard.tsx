'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react'
import { useState, useEffect, useCallback } from 'react'
import { Step } from './Step'
import { EnhancedImageUpload } from './EnhancedImageUpload'
import { StyleSelector, HairStyle } from './StyleSelector'
import { SkinToneSelector, SkinTone } from './SkinToneSelector'
import { useVisionAnalysis, HairAnalysisResult } from '@/lib/hooks/useVisionAnalysis'

export interface WizardData {
  imageFile: File | null
  imagePreview: string | null
  cloudinaryData?: {
    secureUrl: string
    publicId: string
    format: string
  }
  selectedStyle: HairStyle | null
  skinTone: SkinTone | null
  analysisResult?: HairAnalysisResult
}

interface WizardProps {
  onComplete?: (data: WizardData) => void
}

const STEPS = [
  {
    number: 1,
    title: 'Upload Your Photo',
    description: 'Share a clear photo of your current hair colour. Our AI will analyze your base and find your perfect colourist match.'
  },
  {
    number: 2,
    title: 'Select Your Desired Style',
    description: 'Choose the colour technique you\'re dreaming of. We\'ll match you with specialists in that exact style.'
  },
  {
    number: 3,
    title: 'Your Skin Tone',
    description: 'Select the skin tone closest to yours. This helps us find colorists who excel with your complexion.'
  },
  {
    number: 4,
    title: 'Your Perfect Match',
    description: 'Based on your photo and preferences, we\'ve found elite colorists who specialize in your desired transformation.'
  }
]

// Cinematic animation variants
const cinematicVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    scale: 0.95,
    rotateY: direction > 0 ? 15 : -15,
    filter: 'blur(10px)',
  }),
  center: {
    opacity: 1,
    scale: 1,
    rotateY: 0,
    filter: 'blur(0px)',
  },
  exit: (direction: number) => ({
    opacity: 0,
    scale: 1.05,
    rotateY: direction < 0 ? 15 : -15,
    filter: 'blur(10px)',
  }),
}

// Magazine cover reveal animation
const magazineRevealVariants = {
  enter: {
    opacity: 0,
    scale: 0.9,
    rotateY: -15,
    filter: 'blur(10px)',
  },
  center: {
    opacity: 1,
    scale: 1,
    rotateY: 0,
    filter: 'blur(0px)',
  },
  exit: {
    opacity: 0,
    scale: 1.1,
    rotateY: 15,
    filter: 'blur(10px)',
  },
}

// Simulated colorist data (in production, this would come from Sanity)
const MOCK_COLORISTS = [
  {
    id: 1,
    name: 'Elena Vasquez',
    title: 'Master Colorist',
    specialties: ['Balayage', 'Color Correction', 'Blonding'],
    matchScore: 98,
    image: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=400&h=400&fit=crop&crop=face',
    location: 'New York, NY',
  },
  {
    id: 2,
    name: 'Sarah Chen',
    title: 'Senior Colorist',
    specialties: ['Dimensional Color', 'Lived-In Color', 'Hand-Painted'],
    matchScore: 95,
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&crop=face',
    location: 'Los Angeles, CA',
  },
  {
    id: 3,
    name: 'Marcus Williams',
    title: 'Color Director',
    specialties: ['Creative Color', 'Fashion Colors', 'Color Correction'],
    matchScore: 92,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
    location: 'Chicago, IL',
  },
]

export function Wizard({ onComplete }: WizardProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const [direction, setDirection] = useState(0)
  const [wizardData, setWizardData] = useState<WizardData>({
    imageFile: null,
    imagePreview: null,
    selectedStyle: null,
    skinTone: null
  })

  const { analyzeImage, isAnalyzing, error: analysisError, result: analysisResult } = useVisionAnalysis()

  // Auto-trigger analysis when image is uploaded
  useEffect(() => {
    const triggerAnalysis = async () => {
      if (wizardData.imagePreview && wizardData.cloudinaryData && !wizardData.analysisResult) {
        try {
          // Convert preview to base64 for API
          const base64Data = wizardData.imagePreview.split(',')[1] || wizardData.imagePreview

          const result = await analyzeImage({
            imageBase64: base64Data,
            desiredStyle: wizardData.selectedStyle?.name || undefined,
          })

          setWizardData(prev => ({ ...prev, analysisResult: result }))
        } catch (err) {
          console.error('Analysis failed:', err)
        }
      }
    }

    triggerAnalysis()
  }, [wizardData.imagePreview, wizardData.cloudinaryData, wizardData.selectedStyle, analyzeImage])

  const canGoNext = () => {
    switch (currentStep) {
      case 0:
        return wizardData.imagePreview !== null
      case 1:
        return wizardData.selectedStyle !== null
      case 2:
        return wizardData.skinTone !== null
      case 3:
        return true
      default:
        return false
    }
  }

  const handleNext = () => {
    if (canGoNext() && currentStep < STEPS.length - 1) {
      setDirection(1)
      setCurrentStep(prev => prev + 1)
    } else if (currentStep === STEPS.length - 1) {
      onComplete?.(wizardData)
    }
  }

  const handleBack = () => {
    if (currentStep > 0) {
      setDirection(-1)
      setCurrentStep(prev => prev - 1)
    }
  }

  const handleImageSelect = useCallback((
    file: File | null,
    preview: string | null,
    cloudinaryData?: { secureUrl: string; publicId: string; format: string }
  ) => {
    setWizardData(prev => ({
      ...prev,
      imageFile: file,
      imagePreview: preview,
      cloudinaryData,
      analysisResult: undefined // Reset analysis when new image is uploaded
    }))
  }, [])

  const handleStyleSelect = useCallback((style: HairStyle) => {
    setWizardData(prev => ({ ...prev, selectedStyle: style }))
  }, [])

  const handleSkinToneSelect = useCallback((tone: SkinTone) => {
    setWizardData(prev => ({ ...prev, skinTone: tone }))
  }, [])

  const progress = ((currentStep + 1) / STEPS.length) * 100

  return (
    <div className="h-full flex flex-col">
      {/* Progress Bar with cinematic styling */}
      <div className="flex-shrink-0 mb-8">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-body tracking-wider uppercase text-graphite/60">
            Step {currentStep + 1} of {STEPS.length}
          </span>
          <span className="text-xs font-body tracking-wider uppercase text-copper">
            {Math.round(progress)}% Complete
          </span>
        </div>
        <div className="h-1 bg-rose/30 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-copper to-rose rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>
      </div>

      {/* Step Content with cinematic transitions */}
      <div className="flex-1 overflow-hidden">
        <AnimatePresence mode="wait" initial={false} custom={direction}>
          <motion.div
            key={currentStep}
            custom={direction}
            variants={currentStep === 3 ? magazineRevealVariants : cinematicVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              duration: currentStep === 3 ? 1.2 : 0.8,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="h-full"
            style={{
              transformStyle: 'preserve-3d',
              perspective: '1000px',
            }}
          >
            {currentStep === 0 && (
              <Step
                stepNumber={STEPS[0].number}
                title={STEPS[0].title}
                description={STEPS[0].description}
                isVisible={currentStep === 0}
              >
                <EnhancedImageUpload
                  onImageSelect={handleImageSelect}
                  currentPreview={wizardData.imagePreview}
                  isAnalyzing={isAnalyzing}
                />
              </Step>
            )}

            {currentStep === 1 && (
              <Step
                stepNumber={STEPS[1].number}
                title={STEPS[1].title}
                description={STEPS[1].description}
                isVisible={currentStep === 1}
              >
                <StyleSelector
                  onSelect={handleStyleSelect}
                  selected={wizardData.selectedStyle}
                />
              </Step>
            )}

            {currentStep === 2 && (
              <Step
                stepNumber={STEPS[2].number}
                title={STEPS[2].title}
                description={STEPS[2].description}
                isVisible={currentStep === 2}
              >
                <SkinToneSelector
                  onSelect={handleSkinToneSelect}
                  selected={wizardData.skinTone}
                />
              </Step>
            )}

            {currentStep === 3 && (
              <Step
                stepNumber={STEPS[3].number}
                title={STEPS[3].title}
                description={STEPS[3].description}
                isVisible={currentStep === 3}
              >
                <EnhancedResults
                  analysisResult={wizardData.analysisResult}
                  selectedStyle={wizardData.selectedStyle}
                  skinTone={wizardData.skinTone}
                  imagePreview={wizardData.imagePreview}
                />
              </Step>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation with enhanced styling */}
      <AnimatePresence>
        {currentStep < 3 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="flex-shrink-0 flex items-center justify-between pt-8 border-t border-rose/20"
          >
            {/* Back Button */}
            <motion.button
              whileHover={{ x: -3 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleBack}
              disabled={currentStep === 0}
              className={`
                flex items-center gap-2 text-sm font-medium tracking-wider uppercase transition-colors
                ${currentStep === 0
                  ? 'text-graphite/30 cursor-not-allowed'
                  : 'text-charcoal hover:text-copper'
                }
              `}
            >
              <ChevronLeft className="w-4 h-4" strokeWidth={2} />
              Back
            </motion.button>

            {/* Next Button */}
            <motion.button
              whileHover={{ x: 3, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleNext}
              disabled={!canGoNext()}
              className={`
                flex items-center gap-2 px-8 py-4 rounded-sm text-sm font-medium tracking-wider uppercase transition-all relative overflow-hidden
                ${canGoNext()
                  ? 'bg-charcoal text-cream hover:bg-copper'
                  : 'bg-graphite/30 text-cream/50 cursor-not-allowed'
                }
              `}
            >
              {canGoNext() && (
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-copper/20 to-rose/20"
                  initial={{ x: '-100%' }}
                  animate={{ x: '100%' }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                />
              )}
              <span className="relative flex items-center gap-2">
                {currentStep === STEPS.length - 2 ? (
                  <>
                    <Sparkles className="w-4 h-4" strokeWidth={2} />
                    Reveal My Match
                  </>
                ) : (
                  <>
                    Next
                    <ChevronRight className="w-4 h-4" strokeWidth={2} />
                  </>
                )}
              </span>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

// Enhanced Results component with magazine cover reveal
function EnhancedResults({
  analysisResult,
  selectedStyle,
  skinTone,
  imagePreview,
}: {
  analysisResult?: HairAnalysisResult
  selectedStyle?: HairStyle | null
  skinTone?: SkinTone | null
  imagePreview?: string | null
}) {
  const [isRevealed, setIsRevealed] = useState(false)

  useEffect(() => {
    // Trigger reveal animation after component mounts
    const timer = setTimeout(() => setIsRevealed(true), 100)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="w-full">
      {/* Magazine Cover Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="relative mb-8"
      >
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 text-[8rem] font-display font-light text-copper/10 leading-none">
          LUMINOUS
        </div>
        <div className="text-center">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-copper text-sm font-medium tracking-[0.3em] uppercase mb-2"
          >
            Your Personalized Results
          </motion.p>
          <h3 className="text-3xl font-display text-charcoal">
            Your Perfect Colourist Awaits
          </h3>
        </div>
      </motion.div>

      {/* AI Analysis Summary */}
      {analysisResult && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-blush/30 rounded-xl p-6 mb-8 border border-copper/20"
        >
          <div className="flex items-start gap-4">
            {imagePreview && (
              <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                <img
                  src={imagePreview}
                  alt="Your photo"
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <div className="flex-1">
              <h4 className="font-display text-lg text-charcoal mb-2">AI Analysis Complete</h4>
              <p className="text-sm text-graphite/80 leading-relaxed">
                Your hair is <span className="font-medium text-charcoal">{analysisResult.currentHairColor.base}</span> with{' '}
                <span className="font-medium text-charcoal">{analysisResult.currentHairColor.tone}</span> tones. We've found
                elite colorists who specialize in <span className="font-medium text-charcoal">{selectedStyle?.name}</span>.
              </p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Top Match - Magazine Style */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.8, duration: 1 }}
        className="relative mb-8"
      >
        {/* Magazine frame */}
        <div className="border-8 border-charcoal rounded-lg overflow-hidden bg-paper shadow-2xl">
          {/* Featured Colorist */}
          <div className="grid md:grid-cols-2 gap-0">
            <div className="relative aspect-[3/4] overflow-hidden">
              <img
                src={MOCK_COLORISTS[0].image}
                alt={MOCK_COLORISTS[0].name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-copper text-xs tracking-widest uppercase mb-1">Top Match</p>
                <h3 className="text-2xl font-display text-cream">{MOCK_COLORISTS[0].name}</h3>
                <p className="text-cream/80 text-sm">{MOCK_COLORISTS[0].title}</p>
              </div>
            </div>

            <div className="p-8 flex flex-col justify-center bg-paper">
              {/* Match Score */}
              <div className="mb-6">
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-6xl font-display text-copper">{MOCK_COLORISTS[0].matchScore}</span>
                  <span className="text-xl text-copper">%</span>
                </div>
                <p className="text-sm text-graphite/70">Match Score</p>
              </div>

              {/* Specialties */}
              <div className="mb-6">
                <h4 className="text-sm font-medium tracking-wider uppercase text-graphite/70 mb-3">
                  Specialties
                </h4>
                <div className="flex flex-wrap gap-2">
                  {MOCK_COLORISTS[0].specialties.map((spec) => (
                    <span
                      key={spec}
                      className="px-3 py-1 bg-blush text-charcoal text-sm rounded-full"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>

              {/* Location */}
              <p className="text-sm text-graphite/60 mb-6">{MOCK_COLORISTS[0].location}</p>

              {/* Book Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-charcoal text-cream py-4 rounded-sm font-medium tracking-wider uppercase hover:bg-copper transition-colors"
              >
                Book Consultation
              </motion.button>
            </div>
          </div>
        </div>

        {/* Decorative corners */}
        <div className="absolute -top-1 -left-1 w-8 h-8 border-t-4 border-l-4 border-copper" />
        <div className="absolute -top-1 -right-1 w-8 h-8 border-t-4 border-r-4 border-copper" />
        <div className="absolute -bottom-1 -left-1 w-8 h-8 border-b-4 border-l-4 border-copper" />
        <div className="absolute -bottom-1 -right-1 w-8 h-8 border-b-4 border-r-4 border-copper" />
      </motion.div>

      {/* More Matches */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <h4 className="text-lg font-display text-charcoal mb-4">More Expert Matches</h4>
        <div className="grid sm:grid-cols-2 gap-4">
          {MOCK_COLORISTS.slice(1).map((colorist, index) => (
            <motion.div
              key={colorist.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4 + index * 0.2 }}
              className="bg-paper rounded-lg p-4 border border-rose/20 hover:border-copper/50 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <img
                  src={colorist.image}
                  alt={colorist.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div className="flex-1">
                  <h5 className="font-display text-charcoal">{colorist.name}</h5>
                  <p className="text-sm text-graphite/70">{colorist.title}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-copper font-medium">{colorist.matchScore}%</span>
                    <span className="text-xs text-graphite/50">match</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
