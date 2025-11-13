// app/telemedicine/chat/page.tsx
'use client'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Calendar,
  Paperclip,
  Phone,
  Send,
  Shield,
  Stethoscope,
  User,
  Video
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

interface Message {
  id: string
  text: string
  sender: 'patient' | 'doctor'
  timestamp: Date
  read: boolean
}

export default function ChatConsultation() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hello! Thank you for reaching out. How can I help you today?',
      sender: 'doctor',
      timestamp: new Date(Date.now() - 300000),
      read: true,
    },
    {
      id: '2',
      text: "Hi Dr. Johnson. I've been experiencing headaches for the past few days.",
      sender: 'patient',
      timestamp: new Date(Date.now() - 240000),
      read: true,
    },
    {
      id: '3',
      text: 'I understand. Can you describe the pain? Is it sharp, dull, or throbbing?',
      sender: 'doctor',
      timestamp: new Date(Date.now() - 180000),
      read: true,
    },
  ])
  const [newMessage, setNewMessage] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const sendMessage = () => {
    if (newMessage.trim() === '') return

    const patientMessage: Message = {
      id: Date.now().toString(),
      text: newMessage,
      sender: 'patient',
      timestamp: new Date(),
      read: true,
    }

    setMessages((prev) => [...prev, patientMessage])
    setNewMessage('')

    // Simulate doctor typing and response
    setIsTyping(true)
    setTimeout(() => {
      const doctorResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: getDoctorResponse(),
        sender: 'doctor',
        timestamp: new Date(),
        read: false,
      }
      setMessages((prev) => [...prev, doctorResponse])
      setIsTyping(false)
    }, 2000)
  }

  const getDoctorResponse = () => {
    const responses = [
      'I understand. Can you tell me more about that?',
      'How long have you been experiencing these symptoms?',
      'Have you taken any medication for this?',
      'That sounds concerning. Let me ask a few more questions to better understand your situation.',
      'Thank you for sharing that information. Is there anything else I should know?',
      'I recommend monitoring these symptoms and keeping me updated.',
      "Based on what you've described, I suggest we schedule a follow-up appointment.",
    ]
    return responses[Math.floor(Math.random() * responses.length)]
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    })
  }

  return (
    <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-gray-900 dark:to-purple-950 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Chat Consultation
            </h1>
            <p className="text-gray-600 dark:text-gray-300">
              Secure messaging with your healthcare provider
            </p>
          </div>
          <div className="flex items-center gap-4">
            <Badge variant="secondary" className="flex items-center gap-1">
              <Shield className="h-3 w-3" />
              Encrypted
            </Badge>
            <Badge
              variant="default"
              className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
            >
              Online
            </Badge>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Chat Main Area */}
          <div className="lg:col-span-3">
            <Card className="bg-white dark:bg-gray-800 border-0 shadow-xl flex flex-col">
              {/* Chat Header */}
              <CardHeader className="border-b bg-gradient-to-r from-blue-500 to-purple-500 text-white">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-12 w-12 border-2 border-white">
                      <AvatarImage src="/images/doctor1.png" alt="Doctor's image" />
                      <AvatarFallback className="bg-blue-600">
                        <User className="h-6 w-6" />
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle className="text-white">
                        Dr. Sarah Moraa
                      </CardTitle>
                      <p className="text-blue-100 text-sm">
                        General Practitioner • Online
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="secondary"
                      className="bg-white/20 hover:bg-white/30"
                    >
                      <Phone className="h-4 w-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="secondary"
                      className="bg-white/20 hover:bg-white/30"
                    >
                      <Video className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>

              {/* Messages Area */}
              <CardContent className="flex-1 p-0 overflow-hidden">
                <div className="flex flex-col" style={{ minHeight: '500px' }}>
                  {/* Messages Container */}
                  <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {messages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex ${
                          message.sender === 'patient'
                            ? 'justify-end'
                            : 'justify-start'
                        }`}
                      >
                        <div
                          className={`max-w-[70%] rounded-2xl p-4 ${
                            message.sender === 'patient'
                              ? 'bg-blue-500 text-white rounded-br-none'
                              : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white rounded-bl-none'
                          }`}
                        >
                          <p className="text-sm">{message.text}</p>
                          <div
                            className={`text-xs mt-1 ${
                              message.sender === 'patient'
                                ? 'text-blue-100'
                                : 'text-gray-500'
                            }`}
                          >
                            {formatTime(message.timestamp)}
                            {message.sender === 'patient' && (
                              <span className="ml-2">
                                {message.read ? '✓✓' : '✓'}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}

                    {isTyping && (
                      <div className="flex justify-start">
                        <div className="bg-gray-100 dark:bg-gray-700 rounded-2xl rounded-bl-none p-4">
                          <div className="flex space-x-1">
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                            <div
                              className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                              style={{ animationDelay: '0.1s' }}
                            ></div>
                            <div
                              className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                              style={{ animationDelay: '0.2s' }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    )}

                    <div ref={messagesEndRef} />
                  </div>

                  {/* Input Area */}
                  <div className="border-t p-4">
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="cursor-pointer"
                      >
                        <Paperclip className="h-4 w-4" />
                      </Button>
                      <div className="flex-1 relative">
                        <textarea
                          value={newMessage}
                          onChange={(e) => setNewMessage(e.target.value)}
                          onKeyPress={handleKeyPress}
                          placeholder="Type your message..."
                          className="w-full border rounded-lg px-3 py-2 pr-10 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600"
                          rows={2}
                        />
                      </div>
                      <Button
                        onClick={sendMessage}
                        disabled={newMessage.trim() === ''}
                        className="cursor-pointer bg-blue-500 hover:bg-blue-600"
                      >
                        <Send className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Doctor Profile */}
            <Card className="bg-white dark:bg-gray-800 border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="text-center">
                  <Avatar className="h-20 w-20 mx-auto mb-4 border-4 border-blue-500">
                    <AvatarImage src="/images/doctor1.png" alt="Doctor's image" />
                    <AvatarFallback className="bg-blue-600 text-white">
                      <User className="h-8 w-8" />
                    </AvatarFallback>
                  </Avatar>
                  <h3 className="font-semibold text-lg">Dr. Sarah Moraa</h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-3">
                    General Practitioner
                  </p>
                  <div className="flex items-center justify-center gap-1 mb-4">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-sm text-green-600">Online now</span>
                  </div>
                </div>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-300">
                      Experience:
                    </span>
                    <span className="font-medium">15 years</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-300">
                      Response Time:
                    </span>
                    <span className="font-medium">2-5 min</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-300">
                      Rating:
                    </span>
                    <span className="font-medium text-yellow-600">4.9 ★</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="bg-white dark:bg-gray-800 border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-sm">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button
                  variant="outline"
                  className="w-full justify-start cursor-pointer"
                >
                  <Paperclip className="h-4 w-4 mr-2" />
                  Share Medical Records
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start cursor-pointer"
                >
                  <Stethoscope className="h-4 w-4 mr-2" />
                  Request Prescription
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start cursor-pointer"
                >
                  <Calendar className="h-4 w-4 mr-2" />
                  Schedule Follow-up
                </Button>
              </CardContent>
            </Card>

            {/* Consultation Notes */}
            <Card className="bg-white dark:bg-gray-800 border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-sm">Consultation Notes</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Started:</span>
                    <span>2:30 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Messages:</span>
                    <span>{messages.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Status:</span>
                    <Badge variant="default">Active</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
