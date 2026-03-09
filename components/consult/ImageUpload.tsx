'use client'

import { motion } from 'framer-motion'
import { useState, useCallback } from 'react'
import { Camera, X } from 'lucide-react'

interface ImageUploadProps {
  onImageSelect: (file: File | null, preview: string | null) => void
  currentPreview: string | null
}

const MAX_FILE_SIZE = 10 * 1024 * 1024 // 10MB
const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp']

export function ImageUpload({ onImageSelect, currentPreview }: ImageUploadProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [error, setError] = useState<string | null>(null)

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

  const handleFile = useCallback((file: File) => {
    if (validateFile(file)) {
      const reader = new FileReader()
      reader.onloadend = () => {
        onImageSelect(file, reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }, [onImageSelect])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)

    const file = e.dataTransfer.files[0]
    if (file) {
      handleFile(file)
    }
  }, [handleFile])

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback(() => {
    setIsDragging(false)
  }, [])

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      handleFile(file)
    }
  }, [handleFile])

  const handleRemove = useCallback(() => {
    onImageSelect(null, null)
    setError(null)
  }, [onImageSelect])

  return (
    <div className="w-full max-w-2xl mx-auto">
      {!currentPreview ? (
        <motion.div
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          className={`
            relative border-2 border-dashed rounded-lg
            transition-all duration-300
            ${isDragging
              ? 'border-copper bg-blush/50 scale-[1.02]'
              : 'border-rose/50 bg-paper hover:border-copper hover:bg-blush/30'
            }
          `}
        >
          <div className="p-16 md:p-24 flex flex-col items-center justify-center text-center">
            {/* Camera Icon */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="mb-6"
            >
              <div className="w-24 h-24 rounded-full bg-blush flex items-center justify-center">
                <Camera className="w-10 h-10 text-copper" strokeWidth={1.5} />
              </div>
            </motion.div>

            <motion.h3
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-xl font-display text-charcoal mb-2"
            >
              Drag & drop your photo here
            </motion.h3>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-graphite/60 font-body mb-8"
            >
              or click to browse
            </motion.p>

            <motion.label
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="cursor-pointer inline-flex items-center gap-2 bg-charcoal text-cream px-8 py-4 rounded-sm text-sm font-medium tracking-wider uppercase transition-all hover:bg-copper"
            >
              Choose Photo
              <input
                type="file"
                className="hidden"
                accept={ACCEPTED_TYPES.join(',')}
                onChange={handleInputChange}
              />
            </motion.label>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-6 text-xs text-graphite/50 font-body"
            >
              JPEG, PNG, or WebP up to 10MB
            </motion.p>
          </div>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative rounded-lg overflow-hidden shadow-lg"
        >
          <img
            src={currentPreview}
            alt="Preview"
            className="w-full h-auto object-cover max-h-[500px]"
          />
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleRemove}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-charcoal/80 text-cream flex items-center justify-center hover:bg-error transition-colors"
          >
            <X className="w-5 h-5" strokeWidth={2} />
          </motion.button>
        </motion.div>
      )}

      {error && (
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 text-error text-sm font-body text-center"
        >
          {error}
        </motion.p>
      )}
    </div>
  )
}
