'use client'
import { FileText, Download, Share2, Calendar, User } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { MagicCard } from '@/components/ui/magic-card'
import { useTheme } from 'next-themes'
import { Badge } from '@/components/ui/badge'

const medicalRecords = [
  {
    id: 1,
    date: "2024-01-10",
    doctor: "Dr. Sarah Moraa",
    type: "Consultation",
    diagnosis: "Upper Respiratory Infection",
    prescription: "Amoxicillin 500mg",
    notes: "Patient presented with cough and fever. Recommended rest and hydration.",
    attachments: 2
  },
  {
    id: 2,
    date: "2023-12-15",
    doctor: "Dr. Michael Ndungu",
    type: "Follow-up",
    diagnosis: "Hypertension",
    prescription: "Lisinopril 10mg",
    notes: "Blood pressure well controlled. Continue current medication.",
    attachments: 1
  },
  {
    id: 3,
    date: "2023-11-20",
    doctor: "Dr. Emily Wanjiku",
    type: "Annual Checkup",
    diagnosis: "Routine Physical",
    prescription: "None",
    notes: "Overall health good. Recommended exercise and balanced diet.",
    attachments: 3
  }
]

const labResults = [
  {
    id: 1,
    date: "2024-01-08",
    type: "Blood Test",
    status: "Completed",
    results: "Normal"
  },
  {
    id: 2,
    date: "2023-12-10",
    type: "X-Ray Chest",
    status: "Completed",
    results: "Clear"
  }
]

export default function MedicalRecordsPage() {
  const { theme } = useTheme()

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">Medical Records</h1>
          <p className="text-muted-foreground">Your complete health history and prescriptions</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="cursor-pointer">
            <Download className="h-4 w-4 mr-2" />
            Export Records
          </Button>
          <Button variant="outline" className="cursor-pointer">
            <Share2 className="h-4 w-4 mr-2" />
            Share Access
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Medical History */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-xl font-semibold">Medical History</h2>
          {medicalRecords.map(record => (
            <MagicCard
              key={record.id}
              gradientColor={theme === 'dark' ? '#262626' : '#D9D9D955'}
              className="rounded-2xl"
            >
              <Card className="border-0">
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{record.type}</CardTitle>
                      <CardDescription className="flex items-center gap-4 mt-1">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {record.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <User className="h-3 w-3" />
                          {record.doctor}
                        </span>
                      </CardDescription>
                    </div>
                    <Badge variant="outline">
                      {record.attachments} files
                    </Badge>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-3">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-medium">Diagnosis:</span>
                      <p className="text-muted-foreground">{record.diagnosis}</p>
                    </div>
                    <div>
                      <span className="font-medium">Prescription:</span>
                      <p className="text-muted-foreground">{record.prescription}</p>
                    </div>
                  </div>
                  
                  <div>
                    <span className="font-medium text-sm">Notes:</span>
                    <p className="text-muted-foreground text-sm">{record.notes}</p>
                  </div>
                  
                  <div className="flex gap-2 pt-2">
                    <Button variant="outline" size="sm" className="cursor-pointer">
                      <FileText className="h-4 w-4 mr-2" />
                      View Details
                    </Button>
                    <Button variant="outline" size="sm" className="cursor-pointer">
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </MagicCard>
          ))}
        </div>

        {/* Lab Results & Quick Access */}
        <div className="space-y-6">
          {/* Lab Results */}
          <div>
            <h2 className="text-xl font-semibold mb-4">Lab Results</h2>
            <MagicCard
              gradientColor={theme === 'dark' ? '#262626' : '#D9D9D955'}
              className="rounded-2xl"
            >
              <Card className="border-0">
                <CardContent className="p-0">
                  {labResults.map((result, index) => (
                    <div
                      key={result.id}
                      className={`p-4 ${index !== labResults.length - 1 ? 'border-b' : ''}`}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">{result.type}</p>
                          <p className="text-sm text-muted-foreground">{result.date}</p>
                        </div>
                        <div className="text-right">
                          <Badge 
                            variant={result.results === 'Normal' ? 'default' : 'secondary'}
                            className="mb-1"
                          >
                            {result.results}
                          </Badge>
                          <p className="text-xs text-muted-foreground">{result.status}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </MagicCard>
          </div>

          {/* Emergency Contacts */}
          <div>
            <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
            <MagicCard
              gradientColor={theme === 'dark' ? '#262626' : '#D9D9D955'}
              className="rounded-2xl"
            >
              <Card className="border-0">
                <CardContent className="p-4 space-y-3">
                  <Button variant="outline" className="w-full justify-start cursor-pointer">
                    <FileText className="h-4 w-4 mr-2" />
                    Download Health Summary
                  </Button>
                  <Button variant="outline" className="w-full justify-start cursor-pointer">
                    <Share2 className="h-4 w-4 mr-2" />
                    Share with Another Doctor
                  </Button>
                  <Button variant="outline" className="w-full justify-start cursor-pointer">
                    <User className="h-4 w-4 mr-2" />
                    Update Personal Information
                  </Button>
                </CardContent>
              </Card>
            </MagicCard>
          </div>
        </div>
      </div>
    </div>
  )
}