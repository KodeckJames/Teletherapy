'use client'
import { useState } from 'react'
import { Calendar, Clock, User, Video, Phone, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { MagicCard } from '@/components/ui/magic-card'
import { useTheme } from 'next-themes'
import { Input } from '@/components/ui/input'

const appointments = [
  {
    id: 1,
    doctorName: "Dr. Sarah Moraa",
    specialty: "General Practitioner",
    date: "2024-01-15",
    time: "10:00 AM",
    type: "Video Consultation",
    status: "confirmed",
    duration: "30 min",
    icon: Video
  },
  {
    id: 2,
    doctorName: "Dr. Michael  Otieno",
    specialty: "Cardiologist",
    date: "2024-01-16",
    time: "2:30 PM",
    type: "Voice Call",
    status: "pending",
    duration: "45 min",
    icon: Phone
  },
  {
    id: 3,
    doctorName: "Dr. Ann Mwangi",
    specialty: "Pediatrician",
    date: "2024-01-14",
    time: "11:15 AM",
    type: "Chat Consultation",
    status: "completed",
    duration: "20 min",
    icon: MessageCircle
  }
]

const timeSlots = [
  '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM'
]

export default function AppointmentsPage() {
  const [selectedDate, setSelectedDate] = useState('2024-01-15')
  const [selectedTime, setSelectedTime] = useState('')
  const { theme } = useTheme()

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
      case 'pending': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300'
      case 'completed': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300'
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Appointments</h1>
        <p className="text-muted-foreground">Manage your medical consultations</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upcoming Appointments */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-xl font-semibold">Upcoming Appointments</h2>
          {appointments.map(appointment => (
            <MagicCard
              key={appointment.id}
              gradientColor={theme === 'dark' ? '#262626' : '#D9D9D955'}
              className="rounded-2xl"
            >
              <Card className="border-0">
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{appointment.doctorName}</CardTitle>
                      <CardDescription>{appointment.specialty}</CardDescription>
                    </div>
                    <Badge className={getStatusColor(appointment.status)}>
                      {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                    </Badge>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span>{appointment.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span>{appointment.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <appointment.icon className="h-4 w-4 text-muted-foreground" />
                      <span>{appointment.type}</span>
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="cursor-pointer">
                      Reschedule
                    </Button>
                    <Button variant="outline" size="sm" className="cursor-pointer">
                      Cancel
                    </Button>
                    {appointment.status === 'confirmed' && (
                      <Button size="sm" className="cursor-pointer">
                        Join Call
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </MagicCard>
          ))}
        </div>

        {/* Book New Appointment */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Book New Appointment</h2>
          <MagicCard
            gradientColor={theme === 'dark' ? '#262626' : '#D9D9D955'}
            className="rounded-2xl"
          >
            <Card className="border-0">
              <CardHeader>
                <CardTitle>Available Slots</CardTitle>
                <CardDescription>Select date and time for your consultation</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Select Date</label>
                  <Input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
                
                <div>
                  <label className="text-sm font-medium mb-2 block">Available Times</label>
                  <div className="grid grid-cols-2 gap-2">
                    {timeSlots.map(time => (
                      <Button
                        key={time}
                        variant={selectedTime === time ? "default" : "outline"}
                        size="sm"
                        onClick={() => setSelectedTime(time)}
                        className="cursor-pointer"
                      >
                        {time}
                      </Button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium mb-2 block">Consultation Type</label>
                  <div className="grid grid-cols-3 gap-2">
                    <Button variant="outline" size="sm" className="cursor-pointer">
                      <Video className="h-4 w-4 mr-2" />
                      Video
                    </Button>
                    <Button variant="outline" size="sm" className="cursor-pointer">
                      <Phone className="h-4 w-4 mr-2" />
                      Voice
                    </Button>
                    <Button variant="outline" size="sm" className="cursor-pointer">
                      <MessageCircle className="h-4 w-4 mr-2" />
                      Chat
                    </Button>
                  </div>
                </div>

                <Button className="w-full cursor-pointer" disabled={!selectedTime}>
                  Book Appointment
                </Button>
              </CardContent>
            </Card>
          </MagicCard>
        </div>
      </div>
    </div>
  )
}