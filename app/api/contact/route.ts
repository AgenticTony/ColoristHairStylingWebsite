import { NextRequest, NextResponse } from 'next/server'

interface BookingEnquiry {
  name: string
  email: string
  phone?: string
  service: string
  coloristId?: string
  preferredDate?: string
  message?: string
}

export async function POST(request: NextRequest) {
  try {
    const body: BookingEnquiry = await request.json()

    // Validate required fields
    if (!body.name || !body.email || !body.service) {
      return NextResponse.json(
        { error: 'Missing required fields: name, email, and service are required' },
        { status: 400 }
      )
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      )
    }

    // Generate a reference ID
    const referenceId = `LH${Date.now().toString(36).toUpperCase()}`

    // In production, you would:
    // 1. Save to database
    // 2. Send confirmation email to customer
    // 3. Send notification to salon
    // 4. Potentially integrate with CRM or booking system

    // Log the enquiry (for development)
    console.log('New booking enquiry:', {
      referenceId,
      ...body,
      timestamp: new Date().toISOString(),
    })

    // Simulate processing time
    await new Promise((resolve) => setTimeout(resolve, 500))

    return NextResponse.json({
      success: true,
      referenceId,
      message: 'Your enquiry has been received. We will contact you within 24 hours.',
    })
  } catch (error) {
    console.error('Contact API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
