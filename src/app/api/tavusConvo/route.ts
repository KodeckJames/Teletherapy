import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  console.log('=== API Route Called ===')
  
  const TAVUS_API_KEY = process.env.TAVUS_SECRET_KEY

  console.log('Environment check:')
  console.log('- TAVUS_SECRET_KEY exists:', !!TAVUS_API_KEY)
  console.log('- TAVUS_SECRET_KEY length:', TAVUS_API_KEY?.length)
  console.log('- TAVUS_SECRET_KEY first 5 chars:', TAVUS_API_KEY?.substring(0, 5))

  if (!TAVUS_API_KEY) {
    console.error('ERROR: TAVUS_API_KEY is not configured!')
    return NextResponse.json(
      { error: 'TAVUS_API_KEY is not configured' },
      { status: 500 }
    )
  }

  try {
    const body = await request.json()
    
    console.log('Request body received:', JSON.stringify(body, null, 2))
    console.log('- replica_id:', body.replica_id)
    console.log('- persona_id:', body.persona_id)
    
    const url = 'https://tavusapi.com/v2/conversations'
    const requestBody = {
      replica_id: body.replica_id,
      persona_id: body.persona_id,
    }
    
    console.log('Sending to Tavus:', JSON.stringify(requestBody, null, 2))
    
    const options = {
      method: 'POST',
      headers: {
        'x-api-key': TAVUS_API_KEY,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody),
    }

    console.log('Making request to:', url)
    const response = await fetch(url, options)
    
    console.log('Tavus API response status:', response.status)
    console.log('Tavus API response headers:', Object.fromEntries(response.headers.entries()))
    
    if (!response.ok) {
      const errorText = await response.text()
      console.error('=== TAVUS API ERROR ===')
      console.error('Status:', response.status)
      console.error('Error response:', errorText)
      console.error('Sent data:', JSON.stringify(requestBody, null, 2))
      
      return NextResponse.json(
        { 
          error: `Tavus API Error: ${response.status}`, 
          details: errorText,
          sentData: requestBody,
          status: response.status
        },
        { status: response.status }
      )
    }

    const data = await response.json()
    console.log('=== SUCCESS ===')
    console.log('Response data:', JSON.stringify(data, null, 2))
    return NextResponse.json(data)
  } catch (error) {
    console.error('=== CATCH BLOCK ERROR ===')
    console.error('Error:', error)
    console.error('Error type:', error instanceof Error ? error.constructor.name : typeof error)
    console.error('Error message:', error instanceof Error ? error.message : 'Unknown error')
    
    return NextResponse.json(
      { 
        error: 'Failed to create conversation', 
        details: error instanceof Error ? error.message : 'Unknown error',
        errorType: error instanceof Error ? error.constructor.name : typeof error
      },
      { status: 500 }
    )
  }
}