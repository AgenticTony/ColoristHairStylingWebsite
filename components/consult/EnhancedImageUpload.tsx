'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { Camera, X, Sparkles, Loader2, Upload } from 'lucide-react'
import { useState, useCallback, useRef } from 'react'

interface ImageUploadProps {
  onImageSelect: (file: File | null, preview: string | null, cloudinaryData?: {
    secureUrl: string
    publicId: string
    format: string
  }) => void
  currentPreview: string | null
  isAnalyzing?: boolean
}

const MAX_FILE_SIZE = 10 * 1024 * 1024 // 10MB
const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp']

export function EnhancedImageUpload({ onImageSelect, currentPreview, isAnalyzing }: ImageUploadProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isUploading, setIsUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const validateFile = (file: File): boolean => {
    if (!ACCEPTED_TYPES.includes(file.type)) {
      setError('Please upload a JPEG, PNG, or WebP image')
      return false
    }

    if (file.size > MAX_FILE_SIZE) {
      setError('Image size must be less than 10MB')
      return false
    }

    setError(null)
    return true
  }

  const processFile = useCallback(async (file: File) => {
    if (!validateFile(file)) return

    setIsUploading(true)
    setUploadProgress(0)

    try {
      // Simulate progress for UX
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => Math.min(prev + 10, 90))
      }, 200)

      // Read file as base64 (no Cloudinary upload needed - GLM accepts base64 directly)
      const reader = new FileReader()
      reader.onloadend = () => {
        clearInterval(progressInterval)
        setUploadProgress(100)

        // Pass base64 preview - cloudinaryData is optional
        onImageSelect(file, reader.result as string, undefined)
        setIsUploading(false)
        setUploadProgress(0)
      }
      reader.onerror = () => {
        setError('Failed to read image file')
        setIsUploading(false)
        setUploadProgress(0)
      }
      reader.readAsDataURL(file)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to process image')
      setIsUploading(false)
      setUploadProgress(0)
    }
  }, [onImageSelect])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)

    const file = e.dataTransfer.files[0]
    if (file) {
      processFile(file)
    }
  }, [processFile])

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback(() => {
    setIsDragging(false)
  }, [])

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      processFile(file)
    }
  }, [processFile])

  const handleCameraCapture = useCallback(async () => {
    // Create a file input element for camera
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = 'image/*'
    input.capture = 'environment' // Request camera on mobile

    input.onchange = async (e) => {
      const file = (e.target as HTMLInputElement).files?.[0]
      input.remove()

      if (file) {
        processFile(file)
      }
    }

    input.click()
  }, [processFile])

  const handleRemove = useCallback(() => {
    onImageSelect(null, null)
    setError(null)
    setUploadProgress(0)
  }, [onImageSelect])

  return (
    <div className="w-full max-w-2xl mx-auto">
      <AnimatePresence mode="wait">
        {!currentPreview ? (
          <motion.div
            key="upload"
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            className={`
              relative border-2 border-dashed rounded-2xl overflow-hidden
              transition-all duration-300
              ${isDragging
                ? 'border-copper bg-blush/50 scale-[1.02] shadow-lg'
                : 'border-rose/30 bg-paper hover:border-copper/50 hover:bg-blush/30'
              }
            `}
          >
            {/* Upload Progress Overlay */}
            {isUploading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute inset-0 bg-cream/95 backdrop-blur-sm z-10 flex flex-col items-center justify-center"
              >
                <Loader2 className="w-8 h-8 text-copper animate-spin mb-4" />
                <p className="text-sm font-body text-charcoal">Uploading...</p>
                <div className="w-64 h-2 bg-rose/20 rounded-full overflow-hidden mt-4">
                  <motion.div
                    className="h-full bg-copper"
                    style={{ width: `${uploadProgress}%` }}
                  />
                </div>
              </motion.div>
            )}

            {/* Content */}
            <div className="p-12 md:p-16 flex flex-col items-center justify-center text-center">
              {/* Camera Icon with animated glow */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="relative mb-6"
              >
                <motion.div
                  animate={{
                    scale: [1, 1.05, 1],
                    rotate: [0, 5, -5],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    times: [0, 0.5, 1]
                  }}
                  className="absolute inset-0 w-32 h-32 bg-copper/20 rounded-full blur-3xl"
                />
                <div className="w-28 h-28 rounded-full bg-gradient-to-br from-blush to-rose flex items-center justify-center relative z-10">
                  <Camera className="w-12 h-12 text-copper" strokeWidth={1.5} />
                </div>
              </motion.div>

              {/* Title */}
              <motion.h3
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-2xl font-display text-charcoal mb-2"
              >
                Upload Your Photo
              </motion.h3>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-graphite/70 font-body mb-8"
              >
                Drag & drop, use your camera, or click to browse
              </motion.p>

              {/* Action Buttons */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                {/* Camera Button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleCameraCapture}
                  className="flex items-center gap-2 bg-charcoal text-cream px-6 py-3 rounded-lg font-medium tracking-wider uppercase transition-all hover:bg-copper"
                >
                  <Camera className="w-5 h-5" strokeWidth={1.5} />
                  Camera
                </motion.button>

                {/* Upload Button */}
                <motion.label
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 bg-transparent text-charcoal border-2 border-charcoal px-6 py-3 rounded-lg font-medium tracking-wider uppercase transition-all hover:bg-charcoal hover:text-cream cursor-pointer"
                >
                  <Upload className="w-5 h-5" strokeWidth={1.5} />
                  Browse
                  <input
                    ref={fileInputRef}
                    type="file"
                    className="hidden"
                    accept={ACCEPTED_TYPES.join(',')}
                    onChange={handleFileSelect}
                  />
                </motion.label>
              </motion.div>

              {/* File Requirements */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="text-xs text-graphite/50 font-body mt-6"
              >
                JPEG, PNG, or WebP up to 10MB • For best results, use good lighting
              </motion.p>
            </div>

            {/* Corner Accents */}
            <div className="absolute top-0 left-0 w-8 h-8 border-l-2 border-t-2 border-copper/30 rounded-tl-lg" />
            <div className="absolute top-0 right-0 w-8 h-8 border-r-2 border-t-2 border-copper/30 rounded-tr-lg" />
            <div className="absolute bottom-0 left-0 w-8 h-8 border-l-2 border-b-2 border-copper/30 rounded-bl-lg" />
            <div className="absolute bottom-0 right-0 w-8 h-8 border-r-2 border-b-2 border-copper/30 rounded-br-lg" />
          </motion.div>
        ) : (
          <motion.div
            key="preview"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="relative rounded-2xl overflow-hidden"
          >
            {/* Image Preview */}
            <img
              src={currentPreview}
              alt="Your photo"
              className="w-full h-[400px] object-cover"
            />

            {/* Analysis Overlay */}
            {isAnalyzing && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/40 to-transparent flex items-end justify-center pb-12"
              >
                <div className="text-center">
                  <Loader2 className="w-8 h-8 text-copper animate-spin mx-auto mb-3" />
                  <p className="text-cream font-medium mb-1">Analyzing your photo...</p>
                  <p className="text-cream/70 text-sm">Our AI is examining your hair colour and skin tone</p>
                </div>
              </motion.div>
            )}

            {/* Remove Button */}
            {!isAnalyzing && (
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleRemove}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-charcoal/80 backdrop-blur-sm text-cream flex items-center justify-center hover:bg-error transition-colors z-20"
              >
                <X className="w-5 h-5" strokeWidth={2} />
              </motion.button>
            )}

            {/* Success Badge */}
            {!isAnalyzing && (
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
                className="absolute top-4 left-4 w-10 h-10 rounded-full bg-success/90 backdrop-blur-sm text-cream flex items-center justify-center z-20"
              >
                <Sparkles className="w-5 h-5" strokeWidth={2} />
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Error Message */}
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mt-4 text-error text-sm font-body text-center"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}
