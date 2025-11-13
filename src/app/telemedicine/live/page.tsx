'use client'
import { useState } from 'react'
import { Video, VideoOff, Mic, MicOff, Phone, PhoneOff, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { MagicCard } from '@/components/ui/magic-card'
import { useTheme } from 'next-themes'
import { TypingAnimation } from '@/components/ui/typing-animation'

export default function LiveVideoPage() {
  const [isCallActive, setIsCallActive] = useState(false)
  const [isVideoOn, setIsVideoOn] = useState(true)
  const [isMuted, setIsMuted] = useState(false)
  const { theme } = useTheme()

  const handleCallToggle = () => {
    setIsCallActive(!isCallActive)
  }

  const handleVideoToggle = () => {
    setIsVideoOn(!isVideoOn)
  }

  const handleMuteToggle = () => {
    setIsMuted(!isMuted)
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <TypingAnimation className="text-2xl font-bold">
          Video Consultation
        </TypingAnimation>
        <p className="text-muted-foreground mt-2">
          {isCallActive ? 'Live video consultation in progress' : 'Ready to start your video consultation'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Video Feed - Main */}
        <div className="lg:col-span-3">
          <MagicCard
            gradientColor={theme === 'dark' ? '#262626' : '#D9D9D955'}
            className="rounded-2xl"
          >
            <Card className="border-0">
              <CardContent className="p-0">
                <div className="aspect-video bg-black rounded-t-2xl relative flex items-center justify-center">
                  {isCallActive ? (
                    <>
                      {/* Doctor Video Feed */}
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-900 to-purple-900 rounded-t-2xl flex items-center justify-center">
                        <div className="text-center text-white">
                          <Users className="h-16 w-16 mx-auto mb-4 opacity-50" />
                          <p className="text-lg">Dr. Sarah Johnson</p>
                          <p className="text-sm opacity-75">General Practitioner</p>
                        </div>
                      </div>
                      
                      {/* Self View - Picture in Picture */}
                      <div className="absolute bottom-4 right-4 w-48 h-36 bg-gray-800 rounded-lg border-2 border-white">
                        {isVideoOn ? (
                          <div className="w-full h-full bg-gradient-to-br from-gray-700 to-gray-900 rounded-lg flex items-center justify-center">
                            <span className="text-white text-sm">You</span>
                          </div>
                        ) : (
                          <div className="w-full h-full bg-gray-600 rounded-lg flex items-center justify-center">
                            <VideoOff className="h-8 w-8 text-white" />
                          </div>
                        )}
                      </div>
                    </>
                  ) : (
                    <div className="text-center text-white">
                      <Video className="h-16 w-16 mx-auto mb-4 opacity-50" />
                      <p className="text-lg">Video Consultation</p>
                      <p className="text-sm opacity-75">Click start to begin</p>
                    </div>
                  )}
                </div>

                {/* Controls */}
                <div className="p-6">
                  <div className="flex justify-center gap-4">
                    <Button
                      variant={isVideoOn ? "default" : "destructive"}
                      size="lg"
                      onClick={handleVideoToggle}
                      className="rounded-full w-16 h-16 p-0 cursor-pointer"
                    >
                      {isVideoOn ? <Video className="h-6 w-6" /> : <VideoOff className="h-6 w-6" />}
                    </Button>

                    <Button
                      variant={isMuted ? "destructive" : "outline"}
                      size="lg"
                      onClick={handleMuteToggle}
                      className="rounded-full w-16 h-16 p-0 cursor-pointer"
                    >
                      {isMuted ? <MicOff className="h-6 w-6" /> : <Mic className="h-6 w-6" />}
                    </Button>

                    <Button
                      variant={isCallActive ? "destructive" : "default"}
                      size="lg"
                      onClick={handleCallToggle}
                      className="rounded-full w-20 h-20 p-0 cursor-pointer"
                    >
                      {isCallActive ? <PhoneOff className="h-8 w-8" /> : <Phone className="h-8 w-8" />}
                    </Button>
                  </div>

                  {/* Call Info */}
                  <div className="text-center mt-4 space-y-2">
                    {isCallActive && (
                      <div className="text-2xl font-mono font-bold">15:32</div>
                    )}
                    <p className="text-sm text-muted-foreground">
                      {isCallActive 
                        ? 'Secure video connection • End-to-end encrypted'
                        : 'High-quality video consultation available'
                      }
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </MagicCard>
        </div>

        {/* Side Panel */}
        <div className="space-y-4">
          {/* Participant Info */}
          <MagicCard
            gradientColor={theme === 'dark' ? '#262626' : '#D9D9D955'}
            className="rounded-2xl"
          >
            <Card className="border-0">
              <CardHeader>
                <CardTitle className="text-lg">Participants</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-3 p-2 bg-primary/10 rounded-lg">
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                    <span className="text-xs text-white">SJ</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium">Dr. Sarah Johnson</p>
                    <p className="text-xs text-muted-foreground">Host</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-2 rounded-lg">
                  <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
                    <span className="text-xs">You</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium">You</p>
                    <p className="text-xs text-muted-foreground">Patient</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </MagicCard>

          {/* Consultation Tools */}
          <MagicCard
            gradientColor={theme === 'dark' ? '#262626' : '#D9D9D955'}
            className="rounded-2xl"
          >
            <Card className="border-0">
              <CardHeader>
                <CardTitle className="text-lg">Consultation Tools</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full justify-start cursor-pointer" size="sm">
                  Share Screen
                </Button>
                <Button variant="outline" className="w-full justify-start cursor-pointer" size="sm">
                  Share Medical Images
                </Button>
                <Button variant="outline" className="w-full justify-start cursor-pointer" size="sm">
                  Virtual Whiteboard
                </Button>
                <Button variant="outline" className="w-full justify-start cursor-pointer" size="sm">
                  Record Session
                </Button>
              </CardContent>
            </Card>
          </MagicCard>

          {/* Session Notes */}
          <MagicCard
            gradientColor={theme === 'dark' ? '#262626' : '#D9D9D955'}
            className="rounded-2xl"
          >
            <Card className="border-0">
              <CardHeader>
                <CardTitle className="text-lg">Session Notes</CardTitle>
              </CardHeader>
              <CardContent>
                <textarea 
                  className="w-full h-32 p-3 text-sm border rounded-lg resize-none bg-background"
                  placeholder="Add notes during your consultation..."
                />
                <Button className="w-full mt-2 cursor-pointer" size="sm">
                  Save Notes
                </Button>
              </CardContent>
            </Card>
          </MagicCard>
        </div>
      </div>
    </div>
  )
}