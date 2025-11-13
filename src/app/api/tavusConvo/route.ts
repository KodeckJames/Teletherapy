import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  const TAVUS_API_KEY = process.env.TAVUS_SECRET_KEY

  if (!TAVUS_API_KEY) {
    return NextResponse.json(
      { error: 'TAVUS_API_KEY is not configured' },
      { status: 500 }
    )
  }

  try {
    const body = await request.json()

    const url = 'https://tavusapi.com/v2/conversations'
    const options = {
      method: 'POST',
      headers: {
        'x-api-key': TAVUS_API_KEY,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    }

    const response = await fetch(url, options)

    if (!response.ok) {
      const errorText = await response.text()
      return NextResponse.json(
        { error: `API Error: ${response.status}`, details: errorText },
        { status: response.status }
      )
    }

    const data = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    console.error('Error creating conversation:', error)
    return NextResponse.json(
      { error: 'Failed to create conversation' },
      { status: 500 }
    )
  }
}
