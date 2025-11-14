'use client'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { MagicCard } from '@/components/ui/magic-card'
import {
  Calendar,
  Clock,
  MessageCircle,
  Phone,
  Video,
  AlertCircle,
  User,
} from 'lucide-react'
import { useTheme } from 'next-themes'
import { useEffect, useState, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'

type AppointmentType = {
  id: number
  doctorId: number
  doctorName: string
  specialty: string
  date: string
  time: string
  type: string
  status: string
  duration: string
  icon: React.ComponentType<{ className?: string }>
}

const initialAppointments: AppointmentType[] = [
  {
    id: 1,
    doctorId: 1,
    doctorName: 'Dr. Sarah Moraa',
    specialty: 'General Practitioner',
    date: '2025-11-20',
    time: '10:00 AM',
    type: 'Video Consultation',
    status: 'confirmed',
    duration: '30 min',
    icon: Video,
  },
  {
    id: 2,
    doctorId: 2,
    doctorName: 'Dr. Michael Otieno',
    specialty: 'Cardiologist',
    date: '2025-11-21',
    time: '2:30 PM',
    type: 'Voice Call',
    status: 'pending',
    duration: '45 min',
    icon: Phone,
  },
  {
    id: 3,
    doctorId: 3,
    doctorName: 'Dr. Ann Mwangi',
    specialty: 'Pediatrician',
    date: '2025-11-19',
    time: '11:15 AM',
    type: 'Chat Consultation',
    status: 'completed',
    duration: '20 min',
    icon: MessageCircle,
  },
]

const doctors = [
  { id: 1, name: 'Dr. Sarah Moraa', specialty: 'General Practitioner' },
  { id: 2, name: 'Dr. Michael Otieno', specialty: 'Cardiologist' },
  { id: 3, name: 'Dr. Ann Mwangi', specialty: 'Pediatrician' },
]

const timeSlots = [
  '9:00 AM',
  '9:30 AM',
  '10:00 AM',
  '10:30 AM',
  '11:00 AM',
  '11:30 AM',
  '2:00 PM',
  '2:30 PM',
  '3:00 PM',
  '3:30 PM',
  '4:00 PM',
  '4:30 PM',
]

const getIcon = (type: string) => {
  if (type.includes('Video')) return Video
  if (type.includes('Voice')) return Phone
  return MessageCircle
}

const getBaseType = (fullType: string) => {
  if (fullType.includes('Video')) return 'Video'
  if (fullType.includes('Voice')) return 'Voice'
  if (fullType.includes('Chat')) return 'Chat'
  return 'Video'
}

const getAvailableTimes = (
  date: string,
  doctorId: number,
  excludeId: number | null = null,
  appointments: AppointmentType[]
) => {
  const bookedTimes = appointments
    .filter(
      (a) => a.doctorId === doctorId && a.date === date && a.id !== excludeId
    )
    .map((a) => a.time)
  return timeSlots.filter((t) => !bookedTimes.includes(t))
}

function AppointmentsContent() {
  const [appointments, setAppointments] = useState(initialAppointments)
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split('T')[0]
  )
  const [selectedTime, setSelectedTime] = useState('')
  const [selectedType, setSelectedType] = useState('Video')
  const [selectedDoctorId, setSelectedDoctorId] = useState(1)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [feedback, setFeedback] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const { theme } = useTheme()
  const searchParams = useSearchParams()
  const today = new Date().toISOString().split('T')[0]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300'
      case 'completed':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300'
      case 'ongoing':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300'
      case 'cancelled':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300'
    }
  }

  const availableTimes = getAvailableTimes(
    selectedDate,
    selectedDoctorId,
    editingId,
    appointments
  )

  useEffect(() => {
    const doctorIdParam = searchParams.get('doctorId')
    if (doctorIdParam) {
      const parsedId = parseInt(doctorIdParam)
      if (!isNaN(parsedId) && doctors.find((d) => d.id === parsedId)) {
        setSelectedDoctorId(parsedId)
        setEditingId(null)
        setSelectedDate(today)
        setSelectedTime('')
        setSelectedType('Video')
        setError('')
      }
    }
  }, [searchParams, today])

  const validateAppointment = () => {
    if (!selectedDoctorId) {
      setError('Please select a doctor.')
      return false
    }
    if (!selectedDate || selectedDate < today) {
      setError('Please select a valid future date.')
      return false
    }
    if (!selectedTime || !availableTimes.includes(selectedTime)) {
      setError('Please select an available time slot.')
      return false
    }
    if (!selectedType) {
      setError('Please select a consultation type.')
      return false
    }
    if (availableTimes.length === 0) {
      setError('No available time slots for this doctor on the selected date.')
      return false
    }
    setError('')
    return true
  }

  const handleBookOrUpdate = async () => {
    if (!validateAppointment()) return

    setIsLoading(true)
    setError('')

    // Simulate async operation
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const selectedDoctor = doctors.find((d) => d.id === selectedDoctorId)
    if (!selectedDoctor) return

    const newType = `${selectedType} Consultation`

    if (editingId) {
      setAppointments((prev) =>
        prev.map((a) =>
          a.id === editingId
            ? {
                ...a,
                doctorId: selectedDoctorId,
                doctorName: selectedDoctor.name,
                specialty: selectedDoctor.specialty,
                date: selectedDate,
                time: selectedTime,
                type: newType,
                icon: getIcon(newType),
              }
            : a
        )
      )
      setEditingId(null)
      setFeedback('Appointment updated')
    } else {
      const newAppt = {
        id: Date.now(),
        doctorId: selectedDoctorId,
        doctorName: selectedDoctor.name,
        specialty: selectedDoctor.specialty,
        date: selectedDate,
        time: selectedTime,
        type: newType,
        status: 'pending',
        duration: '30 min',
        icon: getIcon(newType),
      }
      setAppointments((prev) => [...prev, newAppt])
      setSelectedTime('')
      setSelectedType('Video')
      setSelectedDate(today)
      setFeedback('Appointment booked')
    }
    setTimeout(() => setFeedback(''), 3000)
    setIsLoading(false)
  }

  const handleCancel = async (id: number) => {
    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 500))
    setAppointments((prev) => prev.filter((a) => a.id !== id))
    setFeedback('Appointment cancelled')
    setTimeout(() => setFeedback(''), 3000)
    setIsLoading(false)
  }

  const handleReschedule = (appointment: AppointmentType) => {
    setSelectedDate(appointment.date)
    setSelectedTime(appointment.time)
    setSelectedType(getBaseType(appointment.type))
    setSelectedDoctorId(appointment.doctorId)
    setEditingId(appointment.id)
    setError('')
  }

  useEffect(() => {
    if (feedback) {
      const timer = setTimeout(() => setFeedback(''), 3000)
      return () => clearTimeout(timer)
    }
  }, [feedback])

  useEffect(() => {
    setError('')
    setSelectedTime('')
  }, [selectedDate, selectedDoctorId])

  const selectedDoctor = doctors.find((d) => d.id === selectedDoctorId)

  return (
    <div className="min-h-screen space-y-6 p-2 sm:p-4 md:p-6">
      <div className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
          Appointments
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground">
          Manage your medical consultations
        </p>
      </div>

      {feedback && (
        <div className="p-3 sm:p-4 bg-green-100 text-green-800 rounded-xl dark:bg-green-900 dark:text-green-300 animate-in slide-in-from-top-2 duration-300">
          {feedback} successfully!
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        {/* Upcoming Appointments */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-xl sm:text-2xl font-semibold">
            Upcoming Appointments
          </h2>
          {appointments.map((appointment) => (
            <MagicCard
              key={appointment.id}
              gradientColor={theme === 'dark' ? '#262626' : '#D9D9D955'}
              className="rounded-2xl overflow-hidden transition-all hover:shadow-lg"
            >
              <Card className="border-0 bg-transparent">
                <CardHeader className="pb-3">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 sm:gap-4">
                    <div className="space-y-1">
                      <CardTitle className="text-base sm:text-lg leading-tight">
                        {appointment.doctorName}
                      </CardTitle>
                      <CardDescription className="text-xs sm:text-sm">
                        {appointment.specialty}
                      </CardDescription>
                    </div>
                    <Badge
                      className={`${getStatusColor(
                        appointment.status
                      )} text-xs px-2 py-1 self-start sm:self-end`}
                    >
                      {appointment.status.charAt(0).toUpperCase() +
                        appointment.status.slice(1)}
                    </Badge>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4 pt-0">
                  <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2 sm:gap-4 text-xs sm:text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
                      <span>{appointment.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
                      <span>
                        {appointment.time} • {appointment.duration}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <appointment.icon className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
                      <span className="truncate">{appointment.type}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {appointment.status !== 'completed' && (
                      <>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleReschedule(appointment)}
                          disabled={isLoading}
                          className="h-8 px-3 text-xs flex-1 sm:flex-none"
                        >
                          {isLoading ? 'Loading...' : 'Reschedule'}
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleCancel(appointment.id)}
                          disabled={isLoading}
                          className="h-8 px-3 text-xs flex-1 sm:flex-none"
                        >
                          {isLoading ? 'Loading...' : 'Cancel'}
                        </Button>
                      </>
                    )}
                  </div>
                </CardContent>
              </Card>
            </MagicCard>
          ))}
        </div>

        {/* Book New / Reschedule Appointment */}
        <div className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-semibold">
            {editingId ? 'Reschedule Appointment' : 'Book New Appointment'}
          </h2>
          <MagicCard
            gradientColor={theme === 'dark' ? '#262626' : '#D9D9D955'}
            className="rounded-2xl overflow-hidden"
          >
            <Card className="border-0 bg-transparent">
              <CardHeader className="pb-2">
                <CardTitle className="text-base sm:text-lg">
                  Available Slots
                </CardTitle>
                <CardDescription className="text-sm">
                  {editingId
                    ? 'Update your appointment details'
                    : 'Select date and time for your consultation'}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 pt-0">
                {editingId && selectedDoctor && (
                  <div className="space-y-1 p-3 bg-muted/50 rounded-lg border">
                    <h3 className="font-medium text-sm">
                      Updating for: {selectedDoctor.name}
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      {selectedDoctor.specialty}
                    </p>
                  </div>
                )}
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Select Doctor
                  </label>
                  <div className="space-y-2 max-h-40 overflow-y-auto">
                    {doctors.map((doctor) => (
                      <Button
                        key={doctor.id}
                        variant={
                          selectedDoctorId === doctor.id ? 'default' : 'outline'
                        }
                        size="sm"
                        onClick={() => setSelectedDoctorId(doctor.id)}
                        className="w-full justify-start h-10"
                      >
                        <User className="h-4 w-4 mr-2 flex-shrink-0" />
                        {doctor.name}
                        <span className="ml-auto text-xs text-muted-foreground">
                          ({doctor.specialty})
                        </span>
                      </Button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Select Date
                  </label>
                  <Input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => {
                      setSelectedDate(e.target.value)
                      setError('')
                    }}
                    min={today}
                    className="h-10"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Available Times
                  </label>
                  {availableTimes.length === 0 ? (
                    <div className="text-xs text-muted-foreground text-center py-4">
                      No available slots for this date
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
                      {availableTimes.map((time) => (
                        <Button
                          key={time}
                          variant={
                            selectedTime === time ? 'default' : 'outline'
                          }
                          size="sm"
                          onClick={() => {
                            setSelectedTime(time)
                            setError('')
                          }}
                          className="h-8 px-2 text-xs justify-center"
                        >
                          {time}
                        </Button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium mb-2 block">
                    Consultation Type
                  </label>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {[
                      { type: 'Video', icon: Video },
                      { type: 'Voice', icon: Phone },
                      { type: 'Chat', icon: MessageCircle },
                    ].map(({ type, icon: Icon }) => (
                      <Button
                        key={type}
                        variant={selectedType === type ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => {
                          setSelectedType(type)
                          setError('')
                        }}
                        className="h-10 justify-start gap-2"
                      >
                        <Icon className="h-4 w-4 flex-shrink-0" />
                        {type}
                      </Button>
                    ))}
                  </div>
                </div>

                {error && (
                  <div className="flex items-center gap-2 p-2 bg-destructive/10 text-destructive rounded-md text-xs">
                    <AlertCircle className="h-3 w-3" />
                    {error}
                  </div>
                )}

                <Button
                  className="w-full h-10"
                  disabled={
                    isLoading ||
                    !selectedTime ||
                    !selectedType ||
                    availableTimes.length === 0
                  }
                  onClick={handleBookOrUpdate}
                >
                  {isLoading
                    ? 'Processing...'
                    : editingId
                    ? 'Update Appointment'
                    : 'Book Appointment'}
                </Button>
              </CardContent>
            </Card>
          </MagicCard>
        </div>
      </div>
    </div>
  )
}

export default function AppointmentsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen space-y-6 p-2 sm:p-4 md:p-6">
          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Appointments
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground">
              Loading...
            </p>
          </div>
        </div>
      }
    >
      <AppointmentsContent />
    </Suspense>
  )
}
