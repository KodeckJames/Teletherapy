// app/telemedicine/voice/page.tsx
'use client'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Calendar,
  MessageSquare,
  Mic,
  MicOff,
  Phone,
  PhoneOff,
  Shield,
  User,
  Volume2,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

export default function VoiceConsultation() {
  const [isAudioOn, setIsAudioOn] = useState(true)
  const [isCallActive, setIsCallActive] = useState(true)
  const [callDuration, setCallDuration] = useState(0)
  const [callStatus, setCallStatus] = useState('connected')
  const [showChat, setShowChat] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isCallActive) {
      interval = setInterval(() => {
        setCallDuration((prev) => prev + 1)
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isCallActive])

  useEffect(() => {
    // Simulate call connection states
    if (isCallActive) {
      const timer = setTimeout(() => {
        setCallStatus('connected')
      }, 2000)
      return () => clearTimeout(timer)
    }
  }, [isCallActive])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs
      .toString()
      .padStart(2, '0')}`
  }

  const endCall = () => {
    setIsCallActive(false)
    setIsAudioOn(false)
  }

  const startCall = () => {
    setIsCallActive(true)
    setIsAudioOn(true)
    setCallDuration(0)
    setCallStatus('connecting...')
  }

  return (
    <div className="bg-gradient-to-br from-green-50 to-blue-50 dark:from-gray-900 dark:to-green-950 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Voice Consultation
            </h1>
            <p className="text-gray-600 dark:text-gray-300">
              Secure audio call with your healthcare provider
            </p>
          </div>
          <div className="flex items-center gap-4">
            <Badge variant="secondary" className="flex items-center gap-1">
              <Shield className="h-3 w-3" />
              Encrypted
            </Badge>
            {isCallActive && (
              <div className="text-sm text-gray-600 dark:text-gray-300">
                {formatTime(callDuration)}
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Main Call Area */}
          <div className="space-y-6">
            <Card className="bg-white dark:bg-gray-800 border-0 shadow-xl">
              <CardContent className="p-8">
                <div className="text-center">
                  {/* Animated Sound Waves */}
                  <div className="relative mb-8">
                    <div className="w-48 h-48 bg-gradient-to-br from-blue-500 to-green-500 rounded-full mx-auto flex items-center justify-center shadow-2xl">
                      <div className="w-32 h-32 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center">
                        {isCallActive ? (
                          <div className="flex space-x-1">
                            {[1, 2, 3, 2, 1].map((height, index) => (
                              <div
                                key={index}
                                className="w-2 bg-blue-500 rounded-full animate-pulse"
                                style={{
                                  height: `${height * 8}px`,
                                  animationDelay: `${index * 0.2}s`,
                                  animationDuration: '1s',
                                }}
                              />
                            ))}
                          </div>
                        ) : (
                          <Phone className="h-12 w-12 text-gray-400" />
                        )}
                      </div>
                    </div>

                    {/* Doctor Avatar */}
                    <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2">
                      <div className="w-20 h-20 bg-white dark:bg-gray-700 rounded-full border-4 border-white dark:border-gray-800 shadow-lg flex items-center justify-center">
                        <User className="h-8 w-8 text-blue-600" />
                      </div>
                    </div>
                  </div>

                  {/* Call Status */}
                  <div className="mt-12">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                      Dr. Sarah Wanjiku
                    </h2>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      General Practitioner
                    </p>

                    {isCallActive ? (
                      <div className="space-y-2">
                        <Badge
                          variant="default"
                          className={`${
                            callStatus === 'connected'
                              ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
                              : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300'
                          }`}
                        >
                          {callStatus === 'connected'
                            ? 'Connected'
                            : 'Connecting...'}
                        </Badge>
                        <p className="text-2xl font-mono font-bold text-gray-900 dark:text-white">
                          {formatTime(callDuration)}
                        </p>
                      </div>
                    ) : (
                      <Badge variant="secondary">Call Ended</Badge>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Controls */}
            <Card className="bg-white dark:bg-gray-800 border-0 shadow-lg">
              <CardContent className="p-6">
                {isCallActive ? (
                  <div className="flex justify-center gap-4">
                    <Button
                      size="lg"
                      variant={isAudioOn ? 'default' : 'destructive'}
                      onClick={() => setIsAudioOn(!isAudioOn)}
                      className="rounded-full w-16 h-16"
                    >
                      {isAudioOn ? (
                        <Mic className="h-6 w-6" />
                      ) : (
                        <MicOff className="h-6 w-6" />
                      )}
                    </Button>

                    <Button
                      size="lg"
                      variant="outline"
                      onClick={() => setShowChat(!showChat)}
                      className="rounded-full w-16 h-16"
                    >
                      <MessageSquare className="h-6 w-6" />
                    </Button>

                    <Button
                      size="lg"
                      variant="destructive"
                      onClick={endCall}
                      className="rounded-full w-16 h-16"
                    >
                      <PhoneOff className="h-6 w-6" />
                    </Button>
                  </div>
                ) : (
                  <div className="text-center space-y-4">
                    <Button
                      size="lg"
                      onClick={startCall}
                      className="rounded-full w-20 h-20 bg-green-600 hover:bg-green-700"
                    >
                      <Phone className="h-8 w-8" />
                    </Button>
                    <p className="text-gray-600 dark:text-gray-300">
                      Click to start a new consultation
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Consultation Info */}
            <Card className="bg-white dark:bg-gray-800 border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Consultation Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-300">
                      Doctor:
                    </span>
                    <span className="font-medium">Dr. Sarah Wanjiku</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-300">
                      Specialty:
                    </span>
                    <span className="font-medium">General Practitioner</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-300">
                      Time:
                    </span>
                    <span className="font-medium">
                      {isCallActive ? formatTime(callDuration) : 'Call ended'}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-300">
                      Status:
                    </span>
                    <Badge
                      variant={
                        isCallActive
                          ? callStatus === 'connected'
                            ? 'default'
                            : 'secondary'
                          : 'destructive'
                      }
                    >
                      {isCallActive ? callStatus : 'Ended'}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Chat Panel */}
            {showChat && isCallActive && (
              <Card className="bg-white dark:bg-gray-800 border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageSquare className="h-5 w-5" />
                    Secure Chat
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4 max-h-60 overflow-y-auto">
                    <div className="flex justify-start">
                      <div className="bg-blue-100 dark:bg-blue-900 rounded-lg p-3 max-w-[80%]">
                        <p className="text-sm">
                          Hello! I can hear you clearly. How are you feeling
                          today?
                        </p>
                        <span className="text-xs text-gray-500">
                          Dr. Wanjiku • Just now
                        </span>
                      </div>
                    </div>
                    <div className="flex justify-end">
                      <div className="bg-green-100 dark:bg-green-900 rounded-lg p-3 max-w-[80%]">
                        <p className="text-sm">
                          I&apos;m doing okay, just concerned about these symptoms.
                        </p>
                        <span className="text-xs text-gray-500">
                          You • Just now
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex gap-2">
                    <input
                      type="text"
                      placeholder="Type your message..."
                      className="flex-1 border rounded-lg px-3 py-2 text-sm"
                    />
                    <Button size="sm">Send</Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Post-Call Actions */}
            {!isCallActive && callDuration > 0 && (
              <Card className="bg-white dark:bg-gray-800 border-0 shadow-lg">
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-3">Consultation Complete</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span>Duration:</span>
                      <span className="font-medium">
                        {formatTime(callDuration)}
                      </span>
                    </div>
                    <Button className="w-full" variant="outline">
                      <Volume2 className="h-4 w-4 mr-2" />
                      Listen to Recording
                    </Button>
                    <Button className="w-full" variant="outline">
                      Download Summary
                    </Button>
                    <Button className="w-full">Book Follow-up</Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Audio Player for Recording */}
            <audio ref={audioRef} className="hidden" />
          </div>
        </div>
      </div>
    </div>
  )
}
