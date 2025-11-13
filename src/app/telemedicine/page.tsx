'use client'
import { TypingAnimation } from '@/components/ui/typing-animation'
import { TextEffect } from '@/components/ui/text-effect'
import { MagicCard } from '@/components/ui/magic-card'
import Image from 'next/image'
import { CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useTheme } from 'next-themes'
import Link from 'next/link'
import { Video, PhoneCall, BotMessageSquare, Calendar, Users, FileText } from 'lucide-react'
import { RainbowButton } from '@/components/ui/rainbow-button'
import { TextAnimate } from '@/components/ui/text-animate'

export default function TelemedicinePage() {
  const { theme } = useTheme()

  return (
    <div className="space-y-6">
      <TypingAnimation className="flex justify-center max-lg:text-3xl max-sm:text-xl">
        Professional Medical Care, Anytime, Anywhere
      </TypingAnimation>
      
      <TextEffect
        per="line"
        preset="fade-in-blur"
        speedSegment={0.3}
        delay={0.5}
        as="p"
        className="text-center flex justify-center items-center text-balance text-lg pb-2"
      >
        Connect with licensed healthcare professionals for comprehensive medical consultations and treatment
      </TextEffect>

      {/* Quick Access Cards */}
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
          <Link href="/home">
            <CardHeader className="p-4">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-orange-100 dark:bg-orange-900 rounded-lg">
                  <BotMessageSquare className="h-6 w-6 text-orange-600 dark:text-orange-400" />
                </div>
                <CardTitle>AI Therapy</CardTitle>
              </div>
              <CardDescription>
                Switch to AI-powered mental health support and therapy sessions
              </CardDescription>
            </CardHeader>
          </Link>
        </MagicCard>
      </div>

      {/* Communication Options */}
      <div className="bg-muted/50 rounded-2xl p-6">
        <h3 className="text-xl font-semibold mb-4 text-center">Start Consultation</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            className="flex flex-col items-center justify-center p-6 bg-background rounded-xl border hover:border-primary transition-colors duration-200"
            href="/telemedicine/voice"
          >
            <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-full mb-3">
              <PhoneCall className="h-8 w-8 text-blue-600 dark:text-blue-400" />
            </div>
            <span className="font-medium">Voice Call</span>
            <span className="text-sm text-muted-foreground mt-1">Audio consultation</span>
          </Link>

          <Link
            className="flex flex-col items-center justify-center p-6 bg-background rounded-xl border hover:border-primary transition-colors duration-200"
            href="/telemedicine/live"
          >
            <div className="p-3 bg-green-100 dark:bg-green-900 rounded-full mb-3">
              <Video className="h-8 w-8 text-green-600 dark:text-green-400" />
            </div>
            <span className="font-medium">Video Session</span>
            <span className="text-sm text-muted-foreground mt-1">Face-to-face consultation</span>
          </Link>

          <Link
            className="flex flex-col items-center justify-center p-6 bg-background rounded-xl border hover:border-primary transition-colors duration-200"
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

      {/* Emergency Notice */}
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
  )
}