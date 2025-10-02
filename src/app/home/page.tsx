'use client'
import { TypingAnimation } from '@/components/ui/typing-animation'
import { Button } from '@/components/ui/button'
import { useState } from 'react'
import { LoaderOne } from '@/components/ui/loader'
import { TextEffect } from '@/components/ui/text-effect'
import { MagicCard } from '@/components/ui/magic-card'
import Image from 'next/image'
import { CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useTheme } from 'next-themes'
import Link from 'next/link'
import { Video } from 'lucide-react'
import { PhoneCall } from 'lucide-react'
import { BotMessageSquare } from 'lucide-react'
import { RainbowButton } from '@/components/ui/rainbow-button'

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

  const { theme } = useTheme()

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
        className="text-center flex justify-center items-center text-balance text-lg pb-2"
      >
        Connect with our AI therapists designed to understand, support, and
        guide you through life&apos;s challenges
      </TextEffect>
      <div className=" grid grid-cols-2 gap-4">
        <MagicCard
          gradientColor={theme === 'dark' ? '#262626' : '#D9D9D955'}
          className="rounded-2xl"
        >
          <CardHeader className=" p-4">
            <div className=" flex items-center gap-2">
              <Image
                src={'/images/char1.png'}
                width={40}
                height={40}
                alt="Therapist 1"
                className=" rounded-full"
                quality={100}
                priority
              />
              <CardTitle>You&apos;re Not Alone</CardTitle>
            </div>
            <CardDescription>
              1 in 5 people experience mental health challenges. Taking the
              first step shows incredible strength.
            </CardDescription>
          </CardHeader>
        </MagicCard>
        <MagicCard
          gradientColor={theme === 'dark' ? '#262626' : '#D9D9D955'}
          className="rounded-2xl"
        >
          <CardHeader className=" p-4">
            <div className=" flex items-center gap-2">
              <Image
                src={'/images/char3.png'}
                width={40}
                height={40}
                alt="Therapist 1"
                className=" rounded-full"
                quality={100}
                priority
              />
              <CardTitle>Your Well-being Matters</CardTitle>
            </div>
            <CardDescription>
              Mental health is just as important as physical health. Small
              conversations can lead to big changes.
            </CardDescription>
          </CardHeader>
        </MagicCard>
        <MagicCard
          gradientColor={theme === 'dark' ? '#262626' : '#D9D9D955'}
          className="rounded-2xl"
        >
          <CardHeader className=" p-4">
            <div className=" flex items-center gap-2">
              <Image
                src={'/images/char4.png'}
                width={40}
                height={40}
                alt="Therapist 1"
                className=" rounded-full"
                quality={100}
                priority
              />
              <CardTitle>Start Your Journey</CardTitle>
            </div>
            <CardDescription>
              Our AI therapists are trained to listen, understand, and guide you
              with empathy and expertise.
            </CardDescription>
          </CardHeader>
        </MagicCard>
        <MagicCard
          gradientColor={theme === 'dark' ? '#262626' : '#D9D9D955'}
          className="rounded-2xl"
        >
          <CardHeader className=" p-4">
            <div className=" flex items-center gap-2">
              <Image
                src={'/images/char2.png'}
                width={40}
                height={40}
                alt="Therapist 1"
                className=" rounded-full"
                quality={100}
                priority
              />
              <CardTitle>Find Your Balance</CardTitle>
            </div>
            <CardDescription>
              Discover supportive conversations designed to help you manage
              stress, build resilience, and embrace a healthier mind.
            </CardDescription>
          </CardHeader>
        </MagicCard>
      </div>
      <div className=" flex gap-2 justify-around px-0.5 md:mt-4">
        <Link
          className=" grid place-items-center items-end bg-primary rounded-xl "
          href={'/home/voice'}
        >
          <PhoneCall className=" pt-0.5" />{' '}
          <RainbowButton className=" rounded-xl cursor-pointer">
            Voice Call
          </RainbowButton>
        </Link>
        <Link
          className=" grid place-items-center items-end bg-primary rounded-xl "
          href={'/home/live'}
        >
          <Video />{' '}
          <RainbowButton className=" rounded-xl cursor-pointer">
            Live Session
          </RainbowButton>
        </Link>
        <Link
          className=" grid place-items-center items-end bg-primary rounded-xl "
          href={'/home/chat'}
        >
          <BotMessageSquare className=" pt-0.5" />{' '}
          <RainbowButton className=" rounded-xl cursor-pointer">
            Start Chat
          </RainbowButton>
        </Link>
      </div>
      <Button onClick={joinConversation} disabled={isLoading}>
        {isLoading ? <LoaderOne /> : 'Hello'}
      </Button>
    </>
  )
}
