'use client'
import { useState } from 'react'
import { TypingAnimation } from '@/components/ui/typing-animation'
import { TextEffect } from '@/components/ui/text-effect'
import { MagicCard } from '@/components/ui/magic-card'
import Image from 'next/image'
import { CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useTheme } from 'next-themes'
import Link from 'next/link'
import { Video, PhoneCall, BotMessageSquare, Stethoscope, Users, Calendar, FileText } from 'lucide-react'
import { RainbowButton } from '@/components/ui/rainbow-button'
import { TextAnimate } from '@/components/ui/text-animate'
import { cn } from '@/lib/utils'

export default function HomePage() {
  const { theme } = useTheme()
  const [activeTab, setActiveTab] = useState<'ai-therapy' | 'telemedicine'>('ai-therapy')

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="text-center">
        <TypingAnimation className="flex justify-center max-lg:text-3xl max-sm:text-xl">
          Your Complete Healthcare Companion
        </TypingAnimation>
        <TextEffect
          per="line"
          preset="fade-in-blur"
          speedSegment={0.3}
          delay={0.5}
          as="p"
          className="text-center flex justify-center items-center text-balance text-lg pb-2"
        >
          Choose between AI-powered therapy sessions or consultations with licensed healthcare professionals
        </TextEffect>
      </div>

      {/* Tab Navigation */}
      <div className="flex justify-center">
        <div className="bg-muted/50 rounded-2xl p-1 flex">
          <button
            onClick={() => setActiveTab('ai-therapy')}
            className={cn(
              "px-6 py-3 rounded-xl font-medium transition-all duration-200 flex items-center gap-2",
              activeTab === 'ai-therapy' 
                ? "bg-background shadow-sm text-primary" 
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <BotMessageSquare className="h-4 w-4" />
            AI Therapy
          </button>
          <button
            onClick={() => setActiveTab('telemedicine')}
            className={cn(
              "px-6 py-3 rounded-xl font-medium transition-all duration-200 flex items-center gap-2",
              activeTab === 'telemedicine' 
                ? "bg-background shadow-sm text-primary" 
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <Stethoscope className="h-4 w-4" />
            Telemedicine
          </button>
        </div>
      </div>

      {/* AI Therapy Tab Content */}
      {activeTab === 'ai-therapy' && (
        <div className="space-y-6">
          {/* AI Therapy Cards */}
          <div className="grid grid-cols-2 gap-4">
            <MagicCard
              gradientColor={theme === 'dark' ? '#262626' : '#D9D9D955'}
              className="rounded-2xl"
            >
              <CardHeader className="p-4">
                <div className="flex items-center gap-2">
                  <Image
                    src={'/images/char1.png'}
                    width={40}
                    height={40}
                    alt="Therapist 1"
                    className="rounded-full"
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
              <CardHeader className="p-4">
                <div className="flex items-center gap-2">
                  <Image
                    src={'/images/char3.png'}
                    width={40}
                    height={40}
                    alt="Therapist 1"
                    className="rounded-full"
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
              <CardHeader className="p-4">
                <div className="flex items-center gap-2">
                  <Image
                    src={'/images/char4.png'}
                    width={40}
                    height={40}
                    alt="Therapist 1"
                    className="rounded-full"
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
              <CardHeader className="p-4">
                <div className="flex items-center gap-2">
                  <Image
                    src={'/images/char2.png'}
                    width={40}
                    height={40}
                    alt="Therapist 1"
                    className="rounded-full"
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

          {/* AI Therapy Communication Options */}
          <div className="flex gap-2 justify-around px-0.5 md:mt-4">
            <Link
              className="grid place-items-center items-end bg-primary rounded-xl p-4 hover:scale-105 transition-transform duration-200"
              href={'/home/voice'}
            >
              <PhoneCall className="mb-2 h-8 w-8" />
              <RainbowButton className="rounded-xl cursor-pointer w-full">
                Voice Call
              </RainbowButton>
            </Link>
            <Link
              className="grid place-items-center items-end bg-primary rounded-xl p-4 hover:scale-105 transition-transform duration-200"
              href={'/home/live'}
            >
              <Video className="mb-2 h-8 w-8" />
              <RainbowButton className="rounded-xl cursor-pointer w-full">
                Live Session
              </RainbowButton>
            </Link>
            <Link
              className="grid place-items-center items-end bg-primary rounded-xl p-4 hover:scale-105 transition-transform duration-200"
              href={'/home/chat'}
            >
              <BotMessageSquare className="mb-2 h-8 w-8" />
              <RainbowButton className="rounded-xl cursor-pointer w-full">
                Start Chat
              </RainbowButton>
            </Link>
          </div>

          {/* AI Therapy Disclaimer */}
          <div className="flex justify-center flex-col items-center">
            <TypingAnimation className="text-lg text-destructive">
              Disclaimer!
            </TypingAnimation>
            <TextAnimate
              animation="blurIn"
              as={'p'}
              className="text-balance text-center text-sm"
            >
              While our AI therapists provide valuable support and guidance, they
              are not a replacement for professional medical advice. If
              you&apos;re experiencing a crisis, please contact emergency services
              or a crisis hotline immediately.
            </TextAnimate>
          </div>
        </div>
      )}

      {/* Telemedicine Tab Content */}
      {activeTab === 'telemedicine' && (
        <div className="space-y-6">
          {/* Telemedicine Quick Access Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <MagicCard
              gradientColor={theme === 'dark' ? '#262626' : '#D9D9D955'}
              className="rounded-2xl cursor-pointer hover:scale-105 transition-transform duration-200"
            >
              <Link href="/telemedicine/doctors">
                <CardHeader className="p-4">
                  <div className="flex items-center gap-2">
                    <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
                      <Users className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    <CardTitle>Find Doctors</CardTitle>
                  </div>
                  <CardDescription>
                    Browse our network of licensed healthcare professionals and specialists
                  </CardDescription>
                </CardHeader>
              </Link>
            </MagicCard>

            <MagicCard
              gradientColor={theme === 'dark' ? '#262626' : '#D9D9D955'}
              className="rounded-2xl cursor-pointer hover:scale-105 transition-transform duration-200"
            >
              <Link href="/telemedicine/appointments">
                <CardHeader className="p-4">
                  <div className="flex items-center gap-2">
                    <div className="p-2 bg-green-100 dark:bg-green-900 rounded-lg">
                      <Calendar className="h-6 w-6 text-green-600 dark:text-green-400" />
                    </div>
                    <CardTitle>Book Appointment</CardTitle>
                  </div>
                  <CardDescription>
                    Schedule consultations with doctors based on your availability
                  </CardDescription>
                </CardHeader>
              </Link>
            </MagicCard>

            <MagicCard
              gradientColor={theme === 'dark' ? '#262626' : '#D9D9D955'}
              className="rounded-2xl cursor-pointer hover:scale-105 transition-transform duration-200"
            >
              <Link href="/telemedicine/records">
                <CardHeader className="p-4">
                  <div className="flex items-center gap-2">
                    <div className="p-2 bg-purple-100 dark:bg-purple-900 rounded-lg">
                      <FileText className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                    </div>
                    <CardTitle>Medical Records</CardTitle>
                  </div>
                  <CardDescription>
                    Access your health records, prescriptions, and treatment history
                  </CardDescription>
                </CardHeader>
              </Link>
            </MagicCard>

            <MagicCard
              gradientColor={theme === 'dark' ? '#262626' : '#D9D9D955'}
              className="rounded-2xl cursor-pointer hover:scale-105 transition-transform duration-200"
            >
              <Link href="/telemedicine/chat">
                <CardHeader className="p-4">
                  <div className="flex items-center gap-2">
                    <div className="p-2 bg-orange-100 dark:bg-orange-900 rounded-lg">
                      <Video className="h-6 w-6 text-orange-600 dark:text-orange-400" />
                    </div>
                    <CardTitle>Chat Consultation</CardTitle>
                  </div>
                  <CardDescription>
                    Start a real-time chat consultation with healthcare providers
                  </CardDescription>
                </CardHeader>
              </Link>
            </MagicCard>
          </div>

          {/* Telemedicine Communication Options */}
          <div className="bg-muted/50 rounded-2xl p-6">
            <h3 className="text-xl font-semibold mb-4 text-center">Start Doctor Consultation</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Link
                className="flex flex-col items-center justify-center p-6 bg-background rounded-xl border hover:border-primary transition-colors duration-200 hover:scale-105"
                href="/telemedicine/voice"
              >
                <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-full mb-3">
                  <PhoneCall className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                </div>
                <span className="font-medium">Voice Call</span>
                <span className="text-sm text-muted-foreground mt-1">Audio consultation with doctors</span>
              </Link>

              <Link
                className="flex flex-col items-center justify-center p-6 bg-background rounded-xl border hover:border-primary transition-colors duration-200 hover:scale-105"
                href="/telemedicine/video"
              >
                <div className="p-3 bg-green-100 dark:bg-green-900 rounded-full mb-3">
                  <Video className="h-8 w-8 text-green-600 dark:text-green-400" />
                </div>
                <span className="font-medium">Video Session</span>
                <span className="text-sm text-muted-foreground mt-1">Face-to-face consultation</span>
              </Link>

              <Link
                className="flex flex-col items-center justify-center p-6 bg-background rounded-xl border hover:border-primary transition-colors duration-200 hover:scale-105"
                href="/telemedicine/chat"
              >
                <div className="p-3 bg-purple-100 dark:bg-purple-900 rounded-full mb-3">
                  <BotMessageSquare className="h-8 w-8 text-purple-600 dark:text-purple-400" />
                </div>
                <span className="font-medium">Text Chat</span>
                <span className="text-sm text-muted-foreground mt-1">Messaging consultation</span>
              </Link>
            </div>
          </div>

          {/* Telemedicine Emergency Notice */}
          <div className="flex justify-center flex-col items-center bg-red-50 dark:bg-red-950/20 rounded-2xl p-6 border border-red-200 dark:border-red-800">
            <TypingAnimation className="text-lg text-red-600 dark:text-red-400">
              Important Medical Notice
            </TypingAnimation>
            <TextAnimate
              animation="blurIn"
              as={'p'}
              className="text-balance text-center text-sm text-red-700 dark:text-red-300"
            >
              For medical emergencies, please call your local emergency services immediately. 
              This platform is for non-emergency medical consultations only.
            </TextAnimate>
          </div>
        </div>
      )}

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
        <div className="bg-background rounded-2xl p-4 border">
          <div className="text-2xl font-bold text-primary">50+</div>
          <div className="text-sm text-muted-foreground">Licensed Doctors</div>
        </div>
        <div className="bg-background rounded-2xl p-4 border">
          <div className="text-2xl font-bold text-primary">24/7</div>
          <div className="text-sm text-muted-foreground">AI Support</div>
        </div>
        <div className="bg-background rounded-2xl p-4 border">
          <div className="text-2xl font-bold text-primary">10k+</div>
          <div className="text-sm text-muted-foreground">Sessions</div>
        </div>
        <div className="bg-background rounded-2xl p-4 border">
          <div className="text-2xl font-bold text-primary">100%</div>
          <div className="text-sm text-muted-foreground">Secure & Private</div>
        </div>
      </div>
    </div>
  )
}