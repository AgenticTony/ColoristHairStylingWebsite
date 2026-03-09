import { NextRequest, NextResponse } from 'next/server'

export const runtime = 'edge'

export async function POST(request: NextRequest) {
  try {
    const { imageBase64, desiredStyle, additionalNotes } = await request.json()

    if (!imageBase64) {
      return NextResponse.json(
        { error: 'Image data is required' },
        { status: 400 }
      )
    }

    const apiKey = process.env.GLM_API_KEY

    if (!apiKey) {
      return NextResponse.json(
        { error: 'GLM API key not configured. Please add GLM_API_KEY to your environment variables.' },
        { status: 500 }
      )
    }

    // Prepare the prompt for hair analysis
    const prompt = `Analyze this hair photo and provide a detailed analysis in JSON format:

{
  "currentHairColor": {
    "base": "one of: blonde, brunette, black, red, gray, white",
    "tone": "one of: cool, warm, neutral",
    "depth": "one of: light, medium, dark",
    "condition": "one of: healthy, damaged, processed"
  },
  "faceShape": "one of: oval, round, square, heart, oblong (if visible)",
  "skinTone": {
    "category": "one of: fair, light, medium, olive, tan, dark",
    "undertone": "one of: cool, warm, neutral"
  },
  "recommendations": {
    "styles": ["array of 3-5 recommended hair styles like 'balayage', 'highlights', 'lowlights', 'ombre', 'dimensional colour'"],
    "colors": ["array of 3-5 recommended color directions like 'honey blonde', 'copper highlights', 'ash blonde', 'chocolate brown', 'platinum'"],
    "techniques": ["array of recommended techniques based on current condition"]
  }
}

Additional context:
${desiredStyle ? `Desired style: ${desiredStyle}` : ''}
${additionalNotes ? `Additional notes: ${additionalNotes}` : ''}

Please respond ONLY with valid JSON, no additional text.`

    const startTime = Date.now()

    // GLM z.ai API call
    const response = await fetch('https://api.z.ai/api/coding/paas/v4/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'glm-4v-flash',
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'image_url',
                image_url: {
                  url: `data:image/jpeg;base64,${imageBase64}`,
                },
              },
              {
                type: 'text',
                text: prompt,
              },
            ],
          },
        ],
        max_tokens: 1024,
      }),
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      console.error('GLM API error:', errorData)
      return NextResponse.json(
        { error: 'GLM API request failed', details: errorData },
        { status: response.status }
      )
    }

    const data = await response.json()
    const analysisTime = Date.now() - startTime

    // Parse the AI response
    let analysis
    try {
      const textContent = data.choices?.[0]?.message?.content || '{}'

      // Remove any markdown code blocks if present
      const cleanedText = textContent.replace(/```json\n?|\n?```/g, '').trim()
      analysis = JSON.parse(cleanedText)
    } catch (parseError) {
      console.error('Failed to parse GLM response:', parseError)
      // Return a fallback analysis if parsing fails
      analysis = {
        currentHairColor: {
          base: 'brunette',
          tone: 'neutral',
          depth: 'medium',
          condition: 'healthy'
        },
        recommendations: {
          styles: ['balayage', 'dimensional colour'],
          colors: ['caramel', 'honey highlights'],
          techniques: ['hand-painted highlights']
        }
      }
    }

    // Enhance with metadata
    const enhancedResult = {
      ...analysis,
      metadata: {
        analyzedAt: new Date().toISOString(),
        analysisTime: analysisTime,
        model: 'glm-4v-flash',
      }
    }

    return NextResponse.json(enhancedResult)
  } catch (error) {
    console.error('Vision analysis error:', error)

    return NextResponse.json(
      {
        error: 'Failed to analyze image',
        details: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    )
  }
}
