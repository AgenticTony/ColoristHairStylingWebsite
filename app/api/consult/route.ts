import { NextRequest, NextResponse } from 'next/server'

// Types for the consultation request
interface ConsultationRequest {
  image: string
  currentHairColor: string
  desiredStyle: string
  skinTone: string
  maintenance: 'low' | 'medium' | 'high'
  additionalNotes?: string
}

interface ConsultationResponse {
  recommendations: {
    colorist: {
      id: string
      name: string
      title: string
      specialties: string[]
      matchScore: number
    }
    matchReason: string
  }[]
  suggestedStyles: {
    name: string
    description: string
    maintenance: 'low' | 'medium' | 'high'
    estimatedCost: string
  }[]
  colorAnalysis: {
    currentTone: string
    recommendedTones: string[]
    undertones: string[]
  }
}

// Placeholder colorist data
const colorists = [
  {
    id: '1',
    name: 'Elena Moreau',
    title: 'Master Colorist & Founder',
    specialties: ['Balayage', 'Colour Correction', 'Bridal', 'Blonde Specialist'],
  },
  {
    id: '2',
    name: 'Marcus Chen',
    title: 'Senior Colour Specialist',
    specialties: ['Vivid Colours', 'Platinum Blonde', 'Creative', 'Colour Correction'],
  },
  {
    id: '3',
    name: 'Sofia Reyes',
    title: 'Balayage Expert',
    specialties: ['Balayage', 'Ombre', 'Natural Highlights', 'Brunette'],
  },
  {
    id: '4',
    name: 'James Wright',
    title: 'Hair Transformation Artist',
    specialties: ['Complete Transformations', 'Colour Corrections', "Men's Colour"],
  },
]

export async function POST(request: NextRequest) {
  try {
    const body: ConsultationRequest = await request.json()

    // Validate required fields
    if (!body.image || !body.desiredStyle) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // In production, this would call the Anthropic Vision API
    // For now, return a simulated response based on the input

    // Simple matching logic based on desired style
    const styleLower = body.desiredStyle.toLowerCase()

    let matchedColorists = colorists.map((colorist) => {
      let score = 50 // Base score

      // Boost score based on specialty match
      if (styleLower.includes('balayage') && colorist.specialties.includes('Balayage')) {
        score += 30
      }
      if (styleLower.includes('blonde') && colorist.specialties.some(s => s.includes('Blonde'))) {
        score += 25
      }
      if (styleLower.includes('correction') && colorist.specialties.includes('Colour Correction')) {
        score += 25
      }
      if (styleLower.includes('vivid') && colorist.specialties.includes('Vivid Colours')) {
        score += 30
      }
      if (styleLower.includes('bridal') && colorist.specialties.includes('Bridal')) {
        score += 25
      }

      // Cap at 98
      score = Math.min(score, 98)

      return {
        colorist: {
          ...colorist,
          matchScore: score,
        },
        matchReason: getMatchReason(colorist.specialties, styleLower),
      }
    })

    // Sort by match score and take top 3
    matchedColorists = matchedColorists
      .sort((a, b) => b.colorist.matchScore - a.colorist.matchScore)
      .slice(0, 3)

    // Generate style suggestions based on input
    const suggestedStyles = generateStyleSuggestions(body)

    // Generate color analysis
    const colorAnalysis = {
      currentTone: body.currentHairColor || 'Medium Brown',
      recommendedTones: getRecommendedTones(body.skinTone, body.desiredStyle),
      undertones: ['Warm', 'Golden'],
    }

    const response: ConsultationResponse = {
      recommendations: matchedColorists,
      suggestedStyles,
      colorAnalysis,
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Consultation API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

function getMatchReason(specialties: string[], style: string): string {
  if (style.includes('balayage')) {
    return 'Specializes in creating seamless, natural-looking balayage with expert hand-painting techniques.'
  }
  if (style.includes('blonde')) {
    return 'Expert in achieving and maintaining beautiful blonde tones while keeping hair healthy.'
  }
  if (style.includes('correction')) {
    return 'Highly experienced in colour corrections, transforming problematic colour into beautiful results.'
  }
  if (style.includes('vivid')) {
    return 'Known for creating stunning vivid colours and creative colour placements.'
  }
  return 'A versatile colorist who can bring your vision to life with expert technique.'
}

function generateStyleSuggestions(input: ConsultationRequest): ConsultationResponse['suggestedStyles'] {
  const styles: ConsultationResponse['suggestedStyles'] = []

  // Add suggestions based on desired style
  if (input.desiredStyle.toLowerCase().includes('balayage')) {
    styles.push({
      name: 'Sun-Kissed Balayage',
      description: 'Soft, natural-looking highlights that mimic the effects of the sun. Perfect for a low-maintenance, lived-in look.',
      maintenance: input.maintenance === 'high' ? 'high' : 'low',
      estimatedCost: '£250-350',
    })
  }

  styles.push({
    name: 'Dimensional Colour',
    description: 'Multi-tonal colour that adds depth and movement to your hair. Works beautifully with any base colour.',
    maintenance: 'medium',
    estimatedCost: '£200-300',
  })

  styles.push({
    name: 'Face-Framing Highlights',
    description: 'Strategic highlights around the face to brighten your features and add a youthful glow.',
    maintenance: 'low',
    estimatedCost: '£150-200',
  })

  return styles.slice(0, 3)
}

function getRecommendedTones(skinTone: string, desiredStyle: string): string[] {
  // Simplified recommendations based on skin tone
  const toneMap: Record<string, string[]> = {
    'fair': ['Honey Blonde', 'Strawberry Blonde', 'Light Golden Brown'],
    'light': ['Caramel', 'Toffee', 'Champagne Blonde'],
    'medium': ['Chestnut', 'Copper', 'Warm Brown'],
    'olive': ['Bronze', 'Dark Golden Blonde', 'Rich Brunette'],
    'tan': ['Caramel Brown', 'Copper Red', 'Deep Bronze'],
    'dark': ['Mahogany', 'Espresso', 'Rich Auburn'],
  }

  return toneMap[skinTone.toLowerCase()] || ['Caramel', 'Toffee', 'Chestnut']
}
