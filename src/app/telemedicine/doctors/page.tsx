'use client'
import { useState } from 'react'
import { Search, Star, MapPin, Calendar } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { MagicCard } from '@/components/ui/magic-card'
import { useTheme } from 'next-themes'

const doctors = [
  {
    id: 1,
    name: "Dr. Sarah ",
    specialty: "General Practitioner",
    experience: "12 years",
    rating: 4.9,
    reviews: 127,
    location: "Nairobi, N",
    languages: ["English", "Spanish"],
    availability: "Today",
    price: "12,000",
    isOnline: true
  },
  {
    id: 2,
    name: "Dr. Michael Kamau",
    specialty: "Cardiologist",
    experience: "15 years",
    rating: 4.8,
    reviews: 89,
    location: "Narok, CA",
    languages: ["English", "Mandarin"],
    availability: "Tomorrow",
    price: "20,000",
    isOnline: true
  },
  {
    id: 3,
    name: "Dr. Mary  Achieng",
    specialty: "Pediatrician",
    experience: "8 years",
    rating: 4.7,
    reviews: 156,
    location: "Mombasa ",
    languages: ["English", "Spanish"],
    availability: "Today",
    price: "15,000",
    isOnline: false
  },
  {
    id: 4,
    name: "Dr. James Otieno",
    specialty: "Dermatologist",
    experience: "10 years",
    rating: 4.9,
    reviews: 203,
    location: "Nairobi, IL",
    languages: ["English"],
    availability: "Tomorrow",
    price: "18,000",
    isOnline: true
  }
]

export default function DoctorsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedSpecialty, setSelectedSpecialty] = useState('All')
  const { theme } = useTheme()

  const specialties = ['All', 'General Practitioner', 'Cardiologist', 'Pediatrician', 'Dermatologist', 'Psychiatrist']

  const filteredDoctors = doctors.filter(doctor => 
    doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (selectedSpecialty === 'All' || doctor.specialty === selectedSpecialty)
  )

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
  }

  const getColorBySpecialty = (specialty: string) => {
    const colors = {
      'General Practitioner': 'bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-400',
      'Cardiologist': 'bg-red-100 text-red-600 dark:bg-red-900 dark:text-red-400',
      'Pediatrician': 'bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-400',
      'Dermatologist': 'bg-purple-100 text-purple-600 dark:bg-purple-900 dark:text-purple-400',
      'Psychiatrist': 'bg-orange-100 text-orange-600 dark:bg-orange-900 dark:text-orange-400'
    }
    return colors[specialty as keyof typeof colors] || 'bg-gray-100 text-gray-600 dark:bg-gray-900 dark:text-gray-400'
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">Find a Doctor</h1>
          <p className="text-muted-foreground">Book appointments with licensed healthcare professionals</p>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Search doctors by name or specialty..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {specialties.map(specialty => (
            <Button
              key={specialty}
              variant={selectedSpecialty === specialty ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedSpecialty(specialty)}
              className="cursor-pointer"
            >
              {specialty}
            </Button>
          ))}
        </div>
      </div>

      {/* Doctors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDoctors.map(doctor => (
          <MagicCard
            key={doctor.id}
            gradientColor={theme === 'dark' ? '#262626' : '#D9D9D955'}
            className="rounded-2xl"
          >
            <Card className="border-0">
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center font-semibold ${getColorBySpecialty(doctor.specialty)}`}>
                        {getInitials(doctor.name)}
                      </div>
                      {doctor.isOnline && (
                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-background" />
                      )}
                    </div>
                    <div>
                      <CardTitle className="text-lg">{doctor.name}</CardTitle>
                      <CardDescription>{doctor.specialty}</CardDescription>
                    </div>
                  </div>
                  <Badge variant={doctor.isOnline ? "default" : "secondary"}>
                    {doctor.isOnline ? 'Online' : 'Offline'}
                  </Badge>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 text-yellow-500 fill-current" />
                    <span>{doctor.rating}</span>
                    <span className="text-muted-foreground">({doctor.reviews})</span>
                  </div>
                  <span className="font-semibold text-primary">{doctor.price}</span>
                </div>

                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span>{doctor.location}</span>
                </div>

                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  <span>Available {doctor.availability}</span>
                </div>

                <div className="flex flex-wrap gap-1">
                  {doctor.languages.map(lang => (
                    <Badge key={lang} variant="outline" className="text-xs">
                      {lang}
                    </Badge>
                  ))}
                </div>

                <div className="flex gap-2 pt-2">
                  <Button variant="outline" size="sm" className="flex-1 cursor-pointer">
                    View Profile
                  </Button>
                  <Button size="sm" className="flex-1 cursor-pointer">
                    Book Now
                  </Button>
                </div>
              </CardContent>
            </Card>
          </MagicCard>
        ))}
      </div>

      {filteredDoctors.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No doctors found matching your criteria.</p>
        </div>
      )}
    </div>
  )
}