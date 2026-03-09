'use client'

import { useState, useCallback } from 'react'

export interface HairAnalysisResult {
  currentHairColor: {
    base: string
    tone: 'cool' | 'warm' | 'neutral'
    depth: 'light' | 'medium' | 'dark'
    condition: 'healthy' | 'damaged' | 'processed'
  }
  faceShape?: 'oval' | 'round' | 'square' | 'heart' | 'oblong'
  skinTone: {
    category: 'fair' | 'light' | 'medium' | 'olive' | 'tan' | 'dark'
    undertone: 'cool' | 'warm' | 'neutral'
  }
  recommendations: {
    styles: string[]
    colors: string[]
    techniques: string[]
  }
}

interface AnalysisRequest {
  imageBase64: string
  desiredStyle?: string
  additionalNotes?: string
}

export function useVisionAnalysis() {
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [result, setResult] = useState<HairAnalysisResult | null>(null)

  const analyzeImage = useCallback(async (request: AnalysisRequest): Promise<HairAnalysisResult> => {
    setIsAnalyzing(true)
    setError(null)

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(request),
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: 'Analysis failed' }))
        throw new Error(errorData.error || 'Failed to analyze image')
      }

      const data = await response.json()
      setResult(data)
      return data
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to analyze image'
      setError(errorMessage)
      throw err
    } finally {
      setIsAnalyzing(false)
    }
  }, [])

  const reset = useCallback(() => {
    setError(null)
    setResult(null)
    setIsAnalyzing(false)
  }, [])

  return {
    analyzeImage,
    isAnalyzing,
    error,
    result,
    reset
  }
}
