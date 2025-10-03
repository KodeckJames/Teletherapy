'use client'
import { TypingAnimation } from '@/components/ui/typing-animation'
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
import { TextAnimate } from '@/components/ui/text-animate'

export default function DashboardPage() {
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
        <div className=" flex justify-center flex-col items-center">
          <TypingAnimation className=" text-lg text-destructive">
            Disclaimer!
          </TypingAnimation>
          <TextAnimate
            animation="blurIn"
            as={'p'}
            className=" text-balance text-center text-sm"
          >
            While our AI therapists provide valuable support and guidance, they
            are not a replacement for professional medical advice. If
            you&apos;re experiencing a crisis, please contact emergency services
            or a crisis hotline immediately.
          </TextAnimate>
        </div>
    </>
  )
}
