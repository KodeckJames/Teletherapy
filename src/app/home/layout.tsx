'use client'
import React, { useState } from 'react'
import { Sidebar, SidebarBody, SidebarLink } from '@/components/ui/sidebar'
import {
  BotMessageSquare,
  PhoneCall,
  Video,
  Home,
  Stethoscope,
  Users,
  Calendar,
  FileText,
  MessageCircle,
} from 'lucide-react'
import { motion } from 'motion/react'
import { cn } from '@/lib/utils'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AnimatedThemeToggler } from '@/components/magicui/animated-theme-toggler'
import { UserButton } from '@clerk/nextjs'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  // AI Therapy Links
  const aiTherapyLinks = [
    {
      label: 'Home',
      href: '/home',
      icon: (
        <Home className="h-5 w-5 shrink-0 text-neutral-700 dark:text-neutral-200" />
      ),
    },
    {
      label: 'Live Session',
      href: '/home/live',
      icon: (
        <Video className="h-5 w-5 shrink-0 text-neutral-700 dark:text-neutral-200" />
      ),
    },
    {
      label: 'Voice Call',
      href: '/home/voice',
      icon: (
        <PhoneCall className="h-5 w-5 shrink-0 text-neutral-700 dark:text-neutral-200" />
      ),
    },
    {
      label: 'AI Chat',
      href: '/home/chat',
      icon: (
        <BotMessageSquare className="h-5 w-5 shrink-0 text-neutral-700 dark:text-neutral-200" />
      ),
    },
  ]

  // Telemedicine Links
  const telemedicineLinks = [
    {
      label: 'Find Doctors',
      href: '/telemedicine/doctors',
      icon: (
        <Users className="h-5 w-5 shrink-0 text-neutral-700 dark:text-neutral-200" />
      ),
    },
    {
      label: 'Appointments',
      href: '/telemedicine/appointments',
      icon: (
        <Calendar className="h-5 w-5 shrink-0 text-neutral-700 dark:text-neutral-200" />
      ),
    },
    {
      label: 'Medical Records',
      href: '/telemedicine/records',
      icon: (
        <FileText className="h-5 w-5 shrink-0 text-neutral-700 dark:text-neutral-200" />
      ),
    },
    {
      label: 'Doctor Chat',
      href: '/telemedicine/chat',
      icon: (
        <MessageCircle className="h-5 w-5 shrink-0 text-neutral-700 dark:text-neutral-200" />
      ),
    },
  ]

  return (
    <div
      className={cn(
        'mx-auto flex w-full max-w-7xl flex-col md:flex-row h-screen overflow-hidden'
      )}
    >
      <Sidebar open={open} setOpen={setOpen}>
        <SidebarBody className="justify-between gap-10">
          <div className="flex flex-1 flex-col overflow-x-hidden overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            {open ? <Logo /> : <LogoIcon />}

            <div className="mt-8 flex flex-col gap-6">
              {/* AI Therapy Section */}
              <div className="space-y-2">
                <div className="px-3">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2 flex items-center gap-1">
                    <BotMessageSquare className="h-3 w-3" />
                    AI Therapy
                  </h3>
                </div>
                <div className="space-y-1">
                  {aiTherapyLinks.map((link, idx) => (
                    <div
                      key={idx}
                      className={cn(
                        'mx-2 rounded-md transition-colors hover:bg-accent duration-200',
                        pathname === link.href &&
                          'bg-primary text-primary-foreground'
                      )}
                    >
                      <SidebarLink link={link} />
                    </div>
                  ))}
                </div>
              </div>

              {/* Telemedicine Section */}
              <div className="space-y-2">
                <div className="px-3">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2 flex items-center gap-1">
                    <Stethoscope className="h-3 w-3" />
                    Telemedicine
                  </h3>
                </div>
                <div className="space-y-1">
                  {telemedicineLinks.map((link, idx) => (
                    <div
                      key={idx}
                      className={cn(
                        'mx-2 rounded-md transition-colors hover:bg-accent duration-200',
                        pathname === link.href &&
                          'bg-primary text-primary-foreground'
                      )}
                    >
                      <SidebarLink link={link} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="flex flex-col items-start justify-center gap-4 pb-8">
            <AnimatedThemeToggler />
            <UserButton />
          </div>
        </SidebarBody>
      </Sidebar>

      {/* Main content area */}
      <div className="flex flex-1 min-h-0">
        <div className="flex w-full flex-1 flex-col gap-2 rounded-l-2xl border p-2 md:p-10 overflow-y-auto">
          {children}
        </div>
      </div>
    </div>
  )
}

export const Logo = () => {
  return (
    <Link
      href="/home"
      className="relative z-20 flex items-center space-x-2 py-1 text-sm font-normal text-black dark:text-white"
    >
      <div className="flex items-center gap-2">
        <Image
          src="/images/teletherapyLogo.png"
          className="shrink-0 rounded-full"
          width={32}
          height={32}
          alt="Teletherapy Logo"
        />
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="font-bold whitespace-pre text-lg"
        >
          Teletherapy
        </motion.span>
      </div>
    </Link>
  )
}

export const LogoIcon = () => {
  return (
    <Link
      href="/home"
      className="relative z-20 flex items-center justify-center py-1 text-sm font-normal"
    >
      <Image
        src="/images/teletherapyLogo.png"
        className="shrink-0 rounded-full"
        width={32}
        height={32}
        alt="Teletherapy Logo"
      />
    </Link>
  )
}
