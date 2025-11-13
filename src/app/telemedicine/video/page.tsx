// app/telemedicine/video/page.tsx
'use client'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  MessageSquare,
  Mic,
  MicOff,
  PhoneOff,
  Shield,
  Users,
  Video,
  VideoOff
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

export default function VideoConsultation() {
  const [isVideoOn, setIsVideoOn] = useState(true)
  const [isAudioOn, setIsAudioOn] = useState(true)
  const [isCallActive, setIsCallActive] = useState(true)
  const [callDuration, setCallDuration] = useState(0)
  const [showChat, setShowChat] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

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
    // Simulate camera access
    if (videoRef.current && isVideoOn) {
      //we will implement it later  for now wacha tutumie hii
      // In a real app, you would get the actual video stream
      // For simulation, we'll just show a placeholder
      videoRef.current.srcObject = null
    }
  }, [isVideoOn])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs
      .toString()
      .padStart(2, '0')}`
  }

  const endCall = () => {
    setIsCallActive(false)
    setIsVideoOn(false)
    setIsAudioOn(false)
  }

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-blue-950 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Video Consultation
            </h1>
            <p className="text-gray-600 dark:text-gray-300">
              Secure video call with your healthcare provider
            </p>
          </div>
          <div className="flex items-center gap-4">
            <Badge variant="secondary" className="flex items-center gap-1">
              <Shield className="h-3 w-3" />
              Encrypted
            </Badge>
            <div className="text-sm text-gray-600 dark:text-gray-300">
              {formatTime(callDuration)}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Video Area */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="bg-white dark:bg-gray-800 border-0 shadow-xl">
              <CardContent className="p-0">
                <div className="relative bg-black rounded-lg aspect-video flex items-center justify-center">
                  {isCallActive ? (
                    <>
                      {/* Doctor's Video */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        {isVideoOn ? (
                          <div className="w-full h-full bg-gradient-to-br from-blue-900 to-purple-900 flex items-center justify-center">
                            <div className="text-center text-white">
                              <div className="w-32 h-32 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                <span className="text-2xl font-bold">DR</span>
                              </div>
                              <p className="text-xl font-semibold">
                                Dr. Sarah Wanjiku
                              </p>
                              <p className="text-blue-200">
                                General Practitioner
                              </p>
                            </div>
                          </div>
                        ) : (
                          <div className="text-white text-center">
                            <div className="w-32 h-32 bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
                              <VideoOff className="h-8 w-8" />
                            </div>
                            <p>Video is turned off</p>
                          </div>
                        )}
                      </div>

                      {/* Patient's Video (Picture-in-Picture) */}
                      <div className="absolute bottom-4 right-4 w-48 h-36 bg-gray-800 rounded-lg border-2 border-white shadow-lg">
                        <video
                          ref={videoRef}
                          autoPlay
                          muted
                          className="w-full h-full object-cover rounded-lg"
                        />
                        {!isVideoOn && (
                          <div className="absolute inset-0 bg-gray-900 rounded-lg flex items-center justify-center">
                            <div className="text-white text-center">
                              <VideoOff className="h-6 w-6 mx-auto mb-1" />
                              <p className="text-xs">Your video is off</p>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Call Status */}
                      <div className="absolute top-4 left-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
                        Live • {formatTime(callDuration)}
                      </div>
                    </>
                  ) : (
                    <div className="text-white text-center p-8">
                      <div className="w-32 h-32 bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
                        <PhoneOff className="h-8 w-8" />
                      </div>
                      <p className="text-xl font-semibold">Call Ended</p>
                      <p className="text-gray-400">
                        Your video consultation has ended
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Controls */}
            {isCallActive && (
              <Card className="bg-white dark:bg-gray-800 border-0 shadow-lg">
                <CardContent className="p-6">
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
                      variant={isVideoOn ? 'default' : 'destructive'}
                      onClick={() => setIsVideoOn(!isVideoOn)}
                      className="rounded-full w-16 h-16"
                    >
                      {isVideoOn ? (
                        <Video className="h-6 w-6" />
                      ) : (
                        <VideoOff className="h-6 w-6" />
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
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Doctor Info */}
            <Card className="bg-white dark:bg-gray-800 border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Consultation Info
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                    <span className="font-semibold text-blue-600 dark:text-blue-400">
                      SJ
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold">Dr. Sarah Wanjiku</p>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      General Practitioner
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-300">
                      Time:
                    </span>
                    <span className="font-medium">
                      {formatTime(callDuration)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-300">
                      Status:
                    </span>
                    <Badge
                      variant="default"
                      className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
                    >
                      In Progress
                    </Badge>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-300">
                      Encryption:
                    </span>
                    <Badge variant="secondary">Active</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Chat Panel */}
            {showChat && (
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
                          Hello! How can I help you today?
                        </p>
                        <span className="text-xs text-gray-500">
                          Dr. Wanjiku • 2:30 PM
                        </span>
                      </div>
                    </div>
                    <div className="flex justify-end">
                      <div className="bg-green-100 dark:bg-green-900 rounded-lg p-3 max-w-[80%]">
                        <p className="text-sm">
                          I&apos;ve been experiencing headaches for the past few days
                        </p>
                        <span className="text-xs text-gray-500">
                          You • 2:31 PM
                        </span>
                      </div>
                    </div>
                    <div className="flex justify-start">
                      <div className="bg-blue-100 dark:bg-blue-900 rounded-lg p-3 max-w-[80%]">
                        <p className="text-sm">
                          I understand. Can you describe the pain? Is it sharp
                          or dull?
                        </p>
                        <span className="text-xs text-gray-500">
                          Dr. Wanjiku • 2:32 PM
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

            {/* Call Ended Actions */}
            {!isCallActive && (
              <Card className="bg-white dark:bg-gray-800 border-0 shadow-lg">
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-3">Next Steps</h3>
                  <div className="space-y-3">
                    <Button className="w-full" variant="outline">
                      Download Consultation Summary
                    </Button>
                    <Button className="w-full" variant="outline">
                      View Prescription
                    </Button>
                    <Button className="w-full">
                      Book Follow-up Appointment
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
