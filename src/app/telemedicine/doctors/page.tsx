'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Search, Star, MapPin, Calendar, X } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { MagicCard } from '@/components/ui/magic-card'
import { useTheme } from 'next-themes'

type DoctorType = {
  id: number
  name: string
  specialty: string
  experience: string
  rating: number
  reviews: number
  location: string
  languages: string[]
  availability: string
  price: string
  isOnline: boolean
  bio: string
}

const doctors: DoctorType[] = [
  {
    id: 1,
    name: 'Dr. Sarah Moraa',
    specialty: 'General Practitioner',
    experience: '12 years',
    rating: 4.9,
    reviews: 127,
    location: 'Nairobi, KE',
    languages: ['English', 'Swahili'],
    availability: 'Today',
    price: '12,000 KES',
    isOnline: true,
    bio: 'Experienced general practitioner with a focus on preventive care and chronic disease management. Committed to patient-centered healthcare.',
  },
  {
    id: 2,
    name: 'Dr. Michael Otieno',
    specialty: 'Cardiologist',
    experience: '15 years',
    rating: 4.8,
    reviews: 89,
    location: 'Nairobi, KE',
    languages: ['English', 'Swahili'],
    availability: 'Tomorrow',
    price: '20,000 KES',
    isOnline: true,
    bio: 'Specialist in cardiovascular health, with expertise in echocardiography and interventional cardiology. Passionate about heart wellness.',
  },
  {
    id: 3,
    name: 'Dr. Ann Mwangi',
    specialty: 'Pediatrician',
    experience: '8 years',
    rating: 4.7,
    reviews: 156,
    location: 'Mombasa, KE',
    languages: ['English', 'Swahili'],
    availability: 'Today',
    price: '15,000 KES',
    isOnline: false,
    bio: 'Dedicated pediatrician specializing in child development and vaccinations. Creating a nurturing environment for young patients.',
  },
  {
    id: 4,
    name: 'Dr. Alice Johnson',
    specialty: 'Neurologist',
    experience: '10 years',
    rating: 4.9,
    reviews: 203,
    location: 'Nairobi, KE',
    languages: ['English'],
    availability: 'Tomorrow',
    price: '18,000 KES',
    isOnline: true,
    bio: 'Neurology expert focusing on migraine management and neurodegenerative disorders. Advancing patient care through innovative treatments.',
  },
]

export default function DoctorsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedSpecialty, setSelectedSpecialty] = useState('All')
  const [showProfile, setShowProfile] = useState(false)
  const [profileDoctor, setProfileDoctor] = useState<DoctorType | null>(null)
  const { theme } = useTheme()
  const router = useRouter()

  const specialties = [
    'All',
    'General Practitioner',
    'Cardiologist',
    'Pediatrician',
    'Neurologist',
  ]

  const filteredDoctors = doctors.filter(
    (doctor) =>
      doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (selectedSpecialty === 'All' || doctor.specialty === selectedSpecialty)
  )

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
  }

  const getColorBySpecialty = (specialty: string) => {
    const colors = {
      'General Practitioner':
        'bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-400',
      Cardiologist: 'bg-red-100 text-red-600 dark:bg-red-900 dark:text-red-400',
      Pediatrician:
        'bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-400',
      Neurologist:
        'bg-purple-100 text-purple-600 dark:bg-purple-900 dark:text-purple-400',
    }
    return (
      colors[specialty as keyof typeof colors] ||
      'bg-gray-100 text-gray-600 dark:bg-gray-900 dark:text-gray-400'
    )
  }

  const handleViewProfile = (doctor: DoctorType) => {
    setProfileDoctor(doctor)
    setShowProfile(true)
  }

  const handleBookNow = (doctorId: number) => {
    router.push(`/appointments?doctorId=${doctorId}`)
  }

  return (
    <>
      <div className="space-y-6 p-2 sm:p-4 md:p-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Find a Doctor
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground">
              Book appointments with licensed healthcare professionals
            </p>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search doctors by name or specialty..."
              className="pl-10 h-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {specialties.map((specialty) => (
              <Button
                key={specialty}
                variant={
                  selectedSpecialty === specialty ? 'default' : 'outline'
                }
                size="sm"
                onClick={() => setSelectedSpecialty(specialty)}
                className="h-8 px-3 text-xs"
              >
                {specialty}
              </Button>
            ))}
          </div>
        </div>

        {/* Doctors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {filteredDoctors.map((doctor) => (
            <MagicCard
              key={doctor.id}
              gradientColor={theme === 'dark' ? '#262626' : '#D9D9D955'}
              className="rounded-2xl overflow-hidden"
            >
              <Card className="border-0 bg-transparent">
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="relative flex-shrink-0">
                        <div
                          className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center font-semibold text-xs sm:text-sm ${getColorBySpecialty(
                            doctor.specialty
                          )}`}
                        >
                          {getInitials(doctor.name)}
                        </div>
                        {doctor.isOnline && (
                          <div className="absolute bottom-0 right-0 w-2 h-2 sm:w-3 sm:h-3 bg-green-500 rounded-full border-2 border-background" />
                        )}
                      </div>
                      <div className="space-y-1">
                        <CardTitle className="text-base sm:text-lg leading-tight">
                          {doctor.name}
                        </CardTitle>
                        <CardDescription className="text-xs sm:text-sm">
                          {doctor.specialty}
                        </CardDescription>
                      </div>
                    </div>
                    <Badge
                      variant={doctor.isOnline ? 'default' : 'secondary'}
                      className="text-xs px-2 py-1 self-start sm:self-end mt-1 sm:mt-0"
                    >
                      {doctor.isOnline ? 'Online' : 'Offline'}
                    </Badge>
                  </div>
                </CardHeader>

                <CardContent className="space-y-3 pt-0">
                  <div className="flex items-center justify-between text-xs sm:text-sm">
                    <div className="flex items-center gap-1">
                      <Star className="h-3 w-3 sm:h-4 sm:w-4 text-yellow-500 fill-current" />
                      <span>{doctor.rating}</span>
                      <span className="text-muted-foreground">
                        ({doctor.reviews})
                      </span>
                    </div>
                    <span className="font-semibold text-primary text-xs sm:text-sm">
                      {doctor.price}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground">
                    <MapPin className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
                    <span className="truncate">{doctor.location}</span>
                  </div>

                  <div className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground">
                    <Calendar className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
                    <span>Available {doctor.availability}</span>
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {doctor.languages.map((lang) => (
                      <Badge
                        key={lang}
                        variant="outline"
                        className="text-xs h-5 px-2"
                      >
                        {lang}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex gap-2 pt-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 h-9 text-xs"
                      onClick={() => handleViewProfile(doctor)}
                    >
                      View Profile
                    </Button>
                    <Button
                      size="sm"
                      className="flex-1 h-9 text-xs"
                      onClick={() => handleBookNow(doctor.id)}
                    >
                      Book Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </MagicCard>
          ))}
        </div>

        {filteredDoctors.length === 0 && (
          <div className="text-center py-12 col-span-full">
            <p className="text-sm sm:text-base text-muted-foreground">
              No doctors found matching your criteria.
            </p>
          </div>
        )}
      </div>

      {/* Doctor Profile Modal */}
      {showProfile && profileDoctor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/50">
          <div
            className="w-full max-w-sm sm:max-w-md"
            onClick={(e) => e.stopPropagation()}
          >
            <MagicCard
              gradientColor={theme === 'dark' ? '#262626' : '#D9D9D955'}
              className="rounded-2xl overflow-hidden"
            >
              <Card className="border-0 bg-transparent">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-base sm:text-lg">
                    Doctor Profile
                  </CardTitle>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowProfile(false)}
                    className="h-6 w-6 p-0"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </CardHeader>
                <CardContent className="space-y-4 pt-0">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center font-semibold ${getColorBySpecialty(
                        profileDoctor.specialty
                      )}`}
                    >
                      {getInitials(profileDoctor.name)}
                    </div>
                    <div>
                      <h3 className="font-semibold text-sm sm:text-base">
                        {profileDoctor.name}
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        {profileDoctor.specialty}
                      </p>
                    </div>
                  </div>
                  <div className="space-y-2 text-xs sm:text-sm">
                    <div className="flex items-center gap-2">
                      <Star className="h-3 w-3 text-yellow-500 fill-current" />
                      <span>
                        {profileDoctor.rating} ({profileDoctor.reviews} reviews)
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-3 w-3" />
                      <span>{profileDoctor.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-3 w-3" />
                      <span>
                        Available {profileDoctor.availability} •{' '}
                        {profileDoctor.experience} experience
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-primary">
                        {profileDoctor.price}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {profileDoctor.languages.map((lang: string) => (
                      <Badge
                        key={lang}
                        variant="outline"
                        className="text-xs h-5 px-2"
                      >
                        {lang}
                      </Badge>
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {profileDoctor.bio}
                  </p>
                  <div className="flex gap-2 pt-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 h-9 text-xs"
                      onClick={() => {
                        setShowProfile(false)
                        handleBookNow(profileDoctor.id)
                      }}
                    >
                      Book Now
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="flex-1 h-9 text-xs"
                      onClick={() => setShowProfile(false)}
                    >
                      Close
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </MagicCard>
          </div>
        </div>
      )}
    </>
  )
}
