'use client'
import { Button } from '@/components/ui/button'
import { useState } from 'react'
import { LoaderOne } from '@/components/ui/loader'
import {
  MinimalCard,
  MinimalCardDescription,
  MinimalCardTitle,
} from '@/components/ui/minimal-card'
import Image from 'next/image'
import { ShineBorder } from '@/components/ui/shine-border'
import Link from 'next/link'
import { kevin_replica_id, kevin_persona_id } from '../AIxterConstants'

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
      replica_id: kevin_replica_id,
      persona_id: kevin_persona_id,
      audio_only:true,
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

export default function KevinAudio() {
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
      <MinimalCard className=" relative p-2 ">
        <ShineBorder shineColor={['#A07CFE', '#FE8FB5', '#FFBE7B']} />
        <Image
          alt="dust-aggregator"
          src="/images/KevinAI.png"
          width={50}
          height={50}
          quality={100}
          className=" rounded-full"
        />
        <div className=" flex justify-between py-2">
          <MinimalCardTitle>Kevin</MinimalCardTitle>
          <MinimalCardTitle>Trauma Recovery</MinimalCardTitle>
        </div>
        <MinimalCardDescription>
          Kevin is a patient and empathetic companion who supports you through
          emotional healing and resilience building. He helps you process
          difficult experiences, rebuild trust, and find strength within
          yourself — always at your own pace, in a safe and understanding space.
        </MinimalCardDescription>
        <Link
          href={'https://dustaggregator.vercel.app/'}
          target="_blank"
          rel="noopener noreferrer"
        ></Link>
        <Button
          onClick={joinConversation}
          disabled={isLoading}
          className=" cursor-pointer"
        >
          {isLoading ? <LoaderOne /> : 'Meet'}
        </Button>
      </MinimalCard>
    </>
  )
}
