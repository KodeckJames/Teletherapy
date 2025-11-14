'use client'
import { Button } from '@/components/ui/button'
import { LoaderOne } from '@/components/ui/loader'
import {
  MinimalCard,
  MinimalCardDescription,
  MinimalCardTitle,
} from '@/components/ui/minimal-card'
import { ShineBorder } from '@/components/ui/shine-border'
import Image from 'next/image'
import { useState } from 'react'
import { monica_persona_id, monica_replica_id } from '../AIxterConstants'
import Link from 'next/link'

const createConversation = async () => {
  const url = '/api/tavusConvo'
  const options = {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      replica_id: monica_replica_id,
      persona_id: monica_persona_id,
    }),
  }

  try {
    const response = await fetch(url, options)
    if (!response.ok) {
      const errorData = await response.json()
      console.error('API Error Response:', errorData)
      throw new Error(`API Error: ${response.status} ${response.statusText}`)
    }
    const data = await response.json()
    console.log(data)
    return data
  } catch (error) {
    console.error('Error creating conversation:', error)
    throw error
  }
}

export default function Monica() {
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
          src="/images/MonicaAI.png"
          width={50}
          height={50}
          quality={100}
          className=" rounded-full"
        />
        <div className=" flex justify-between py-2">
          <MinimalCardTitle>Monica</MinimalCardTitle>
          <MinimalCardTitle>Anxiety Management</MinimalCardTitle>
        </div>
        <MinimalCardDescription>
          Monica provides a safe, soothing space to help you manage stress and
          anxiety. Through mindfulness, breathing, and grounding techniques, she
          helps you calm your mind, understand your triggers, and regain a sense
          of balance and control.
        </MinimalCardDescription>

        <div className=' flex justify-between'>
          <Button
            onClick={joinConversation}
            disabled={isLoading}
            className=" cursor-pointer"
          >
            {isLoading ? <LoaderOne /> : 'Meet'}
          </Button>
          <Link href={'/home/vr'}><Button>Open VR</Button></Link>
        </div>
      </MinimalCard>
    </>
  )
}
