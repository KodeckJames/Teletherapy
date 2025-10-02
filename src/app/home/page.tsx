'use client'
import { TypingAnimation } from '@/components/ui/typing-animation'
import { Button } from '@/components/ui/button'
import { useState } from 'react'
import { LoaderOne } from '@/components/ui/loader'
import { TextEffect } from '@/components/ui/text-effect'

const createConversation = async () => {
  const TAVUS_API_KEY = process.env.NEXT_PUBLIC_TAVUS_API_KEY

  if (!TAVUS_API_KEY) {
    throw new Error('TAVUS_API_KEY is not defined')
  }

  const url = 'https://tavusapi.com/v2/conversations'
  const options = {
    method: 'POST',
    headers: {
      'x-api-key': TAVUS_API_KEY,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      replica_id: 'r6ae5b6efc9d',
      persona_id: 'p3f5144a8ffe',
    }),
  }

  try {
    const response = await fetch(url, options)

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`)
    }

    const data = await response.json()
    console.log(data)
    return data // Return the data so it can be used
  } catch (error) {
    console.error('Error creating conversation:', error)
    throw error // Re-throw to handle in the component
  }
}

export default function DashboardPage() {
  const [isLoading, setIsLoading] = useState(false)

  const joinConversation = async () => {
    setIsLoading(true)
    try {
      const res = await createConversation()

      // Check if conversation_url exists in the response
      if (res && res.conversation_url) {
        window.location.href = res.conversation_url
      } else {
        console.error('No conversation_url in response:', res)
        alert('Failed to get conversation URL')
      }
    } catch (error) {
      console.error('Failed to join conversation:', error)
      alert('Failed to start conversation. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <>
      <TypingAnimation className="flex justify-center max-lg:text-3xl max-sm:text-xl">
        Healing Starts with a Conversation
      </TypingAnimation>
      <TextEffect
        per="line"
        preset="fade-in-blur"
        speedSegment={0.3}
        delay={0.5}
        as="p"
        className="px-auto text-center flex justify-center items-center text-balance text-lg"
      >
       Connect with AI therapists designed to understand, support, and guide you through life&apos;s challenges
      </TextEffect>
      <Button onClick={joinConversation} disabled={isLoading}>
        {isLoading ? <LoaderOne /> : 'Hello'}
      </Button>
    </>
  )
}
