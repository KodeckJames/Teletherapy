'use client'
import { useState } from 'react'
import {
  FileText,
  Download,
  Share2,
  Calendar,
  User,
  X,
  CheckCircle,
  AlertCircle,
  Eye,
  Search,
  Filter,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { MagicCard } from '@/components/ui/magic-card'
import { useTheme } from 'next-themes'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'

type MedicalRecordType = {
  id: number
  date: string
  doctor: string
  type: string
  diagnosis: string
  prescription: string
  notes: string
  attachments: number
}

type LabResultType = {
  id: number
  date: string
  type: string
  status: string
  results: string
  details: string
}

const initialMedicalRecords: MedicalRecordType[] = [
  {
    id: 1,
    date: '2025-10-10',
    doctor: 'Dr. Sarah Moraa',
    type: 'Consultation',
    diagnosis: 'Upper Respiratory Infection',
    prescription: 'Amoxicillin 500mg',
    notes:
      'Patient presented with cough and fever. Recommended rest and hydration.',
    attachments: 2,
  },
  {
    id: 2,
    date: '2025-09-15',
    doctor: 'Dr. Michael Otieno',
    type: 'Follow-up',
    diagnosis: 'Hypertension',
    prescription: 'Lisinopril 10mg',
    notes: 'Blood pressure well controlled. Continue current medication.',
    attachments: 1,
  },
  {
    id: 3,
    date: '2025-08-20',
    doctor: 'Dr. Ann Mwangi',
    type: 'Annual Checkup',
    diagnosis: 'Routine Physical',
    prescription: 'None',
    notes: 'Overall health good. Recommended exercise and balanced diet.',
    attachments: 3,
  },
]

const initialLabResults: LabResultType[] = [
  {
    id: 1,
    date: '2025-10-08',
    type: 'Blood Test',
    status: 'Completed',
    results: 'Normal',
    details:
      'Cholesterol: 180 mg/dL, Glucose: 95 mg/dL. All values within normal range.',
  },
  {
    id: 2,
    date: '2025-09-10',
    type: 'X-Ray Chest',
    status: 'Completed',
    results: 'Clear',
    details: 'No abnormalities detected in chest X-ray.',
  },
]

const recordTypes = ['All', 'Consultation', 'Follow-up', 'Annual Checkup']

export default function MedicalRecordsPage() {
  const [medicalRecords] = useState(initialMedicalRecords)
  const [labResults] = useState(initialLabResults)
  const [feedback, setFeedback] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [showRecordModal, setShowRecordModal] = useState(false)
  const [selectedRecord, setSelectedRecord] = useState<
    MedicalRecordType | (LabResultType & { type: 'lab' }) | null
  >(null)
  const [showShareModal, setShowShareModal] = useState(false)
  const [shareEmail, setShareEmail] = useState('')
  const [showUpdateModal, setShowUpdateModal] = useState(false)
  const [updateForm, setUpdateForm] = useState({
    name: '',
    dob: '',
    allergies: '',
  })
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedType, setSelectedType] = useState('All')
  const { theme } = useTheme()

  const filteredRecords = medicalRecords.filter(
    (record) =>
      record.doctor.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.diagnosis.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.date.includes(searchTerm) ||
      selectedType === 'All' ||
      record.type === selectedType
  )

  const showFeedback = (message: string) => {
    setFeedback(message)
    setTimeout(() => setFeedback(''), 3000)
  }

  const handleExportRecords = async () => {
    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    showFeedback('Records exported successfully!')
    setIsLoading(false)
  }

  const handleShareAccess = () => {
    setShowShareModal(true)
  }

  const handleShareSubmit = async () => {
    if (!shareEmail) {
      showFeedback('Please enter an email address.')
      return
    }
    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    showFeedback('Access shared successfully!')
    setShareEmail('')
    setShowShareModal(false)
    setIsLoading(false)
  }

  const handleViewDetails = (record: MedicalRecordType) => {
    setSelectedRecord(record)
    setShowRecordModal(true)
  }

  const handleDownloadRecord = async (id: number) => {
    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 800))
    showFeedback(`Record ${id} downloaded!`)
    setIsLoading(false)
  }

  const handleViewLabDetails = (result: LabResultType) => {
    setSelectedRecord({ ...result, type: 'lab' })
    setShowRecordModal(true)
  }

  const handleDownloadHealthSummary = async () => {
    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    showFeedback('Health summary downloaded!')
    setIsLoading(false)
  }

  const handleShareWithDoctor = async () => {
    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    showFeedback('Records shared with doctor!')
    setIsLoading(false)
  }

  const handleUpdateInfo = () => {
    setShowUpdateModal(true)
  }

  const handleUpdateSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!updateForm.name || !updateForm.dob || !updateForm.allergies) {
      showFeedback('Please fill all fields.')
      return
    }
    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    showFeedback('Personal information updated!')
    setUpdateForm({ name: '', dob: '', allergies: '' })
    setShowUpdateModal(false)
    setIsLoading(false)
  }

  return (
    <div className="min-h-screen space-y-6 p-2 sm:p-4 md:p-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Medical Records
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground">
            Your complete health history and prescriptions
          </p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <Button
            variant="outline"
            onClick={handleExportRecords}
            disabled={isLoading}
            className="h-10 px-4 text-xs sm:text-sm"
          >
            <Download className="h-4 w-4 mr-2" />
            {isLoading ? 'Exporting...' : 'Export Records'}
          </Button>
          <Button
            variant="outline"
            onClick={handleShareAccess}
            disabled={isLoading}
            className="h-10 px-4 text-xs sm:text-sm"
          >
            <Share2 className="h-4 w-4 mr-2" />
            Share Access
          </Button>
        </div>
      </div>

      {feedback && (
        <div
          className={`p-3 sm:p-4 rounded-xl animate-in slide-in-from-top-2 duration-300 flex items-center gap-2 text-sm ${
            feedback.includes('success') ||
            feedback.includes('updated') ||
            feedback.includes('downloaded') ||
            feedback.includes('exported') ||
            feedback.includes('shared')
              ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
              : 'bg-destructive/10 text-destructive dark:bg-destructive/20'
          }`}
        >
          {feedback.includes('success') ||
          feedback.includes('updated') ||
          feedback.includes('downloaded') ||
          feedback.includes('exported') ||
          feedback.includes('shared') ? (
            <CheckCircle className="h-4 w-4" />
          ) : (
            <AlertCircle className="h-4 w-4" />
          )}
          {feedback}
        </div>
      )}

      {/* Search and Filter for Records */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search records by doctor, diagnosis, or date..."
              className="pl-10 h-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="flex-1 min-w-0 h-10 px-3 py-2 border border-input bg-background text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-input rounded-md"
            >
              {recordTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        {/* Medical History */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-xl sm:text-2xl font-semibold">Medical History</h2>
          {filteredRecords.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-sm text-muted-foreground">
                No records found matching your criteria.
              </p>
            </div>
          ) : (
            filteredRecords.map((record) => (
              <MagicCard
                key={record.id}
                gradientColor={theme === 'dark' ? '#262626' : '#D9D9D955'}
                className="rounded-2xl overflow-hidden transition-all hover:shadow-lg"
              >
                <Card className="border-0 bg-transparent">
                  <CardHeader className="pb-4">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 sm:gap-4">
                      <div className="space-y-1">
                        <CardTitle className="text-base sm:text-lg leading-tight">
                          {record.type}
                        </CardTitle>
                        <CardDescription className="flex flex-wrap items-center gap-4 text-xs sm:text-sm">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
                            {record.date}
                          </span>
                          <span className="flex items-center gap-1">
                            <User className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
                            <span className="truncate">{record.doctor}</span>
                          </span>
                        </CardDescription>
                      </div>
                      <Badge
                        variant="outline"
                        className="text-xs px-2 py-1 self-start sm:self-end mt-1 sm:mt-0"
                      >
                        {record.attachments} files
                      </Badge>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4 pt-0">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
                      <div className="space-y-1">
                        <span className="font-medium">Diagnosis:</span>
                        <p className="text-muted-foreground">
                          {record.diagnosis}
                        </p>
                      </div>
                      <div className="space-y-1">
                        <span className="font-medium">Prescription:</span>
                        <p className="text-muted-foreground">
                          {record.prescription}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <span className="font-medium text-xs sm:text-sm">
                        Notes:
                      </span>
                      <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">
                        {record.notes}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleViewDetails(record)}
                        disabled={isLoading}
                        className="h-8 px-3 text-xs flex-1 sm:flex-none"
                      >
                        <Eye className="h-4 w-4 mr-2" />
                        View Details
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDownloadRecord(record.id)}
                        disabled={isLoading}
                        className="h-8 px-3 text-xs flex-1 sm:flex-none"
                      >
                        <Download className="h-4 w-4 mr-2" />
                        Download
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </MagicCard>
            ))
          )}
        </div>

        {/* Lab Results & Quick Access */}
        <div className="space-y-6">
          {/* Lab Results */}
          <div>
            <h2 className="text-xl sm:text-2xl font-semibold mb-4">
              Lab Results
            </h2>
            <MagicCard
              gradientColor={theme === 'dark' ? '#262626' : '#D9D9D955'}
              className="rounded-2xl overflow-hidden"
            >
              <Card className="border-0 bg-transparent">
                <CardContent className="p-0">
                  {labResults.map((result, index) => (
                    <div
                      key={result.id}
                      className={`p-4 ${
                        index !== labResults.length - 1
                          ? 'border-b border-border'
                          : ''
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                        <div className="space-y-1">
                          <p className="font-medium text-sm">{result.type}</p>
                          <p className="text-xs text-muted-foreground">
                            {result.date}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 sm:text-right">
                          <Badge
                            variant={
                              result.results === 'Normal'
                                ? 'default'
                                : 'secondary'
                            }
                            className="text-xs px-2 py-1 h-6"
                          >
                            {result.results}
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            {result.status}
                          </span>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleViewLabDetails(result)}
                        className="mt-2 w-full justify-start text-xs"
                      >
                        <Eye className="h-3 w-3 mr-2" />
                        View Details
                      </Button>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </MagicCard>
          </div>

          {/* Quick Actions */}
          <div>
            <h2 className="text-xl sm:text-2xl font-semibold mb-4">
              Quick Actions
            </h2>
            <MagicCard
              gradientColor={theme === 'dark' ? '#262626' : '#D9D9D955'}
              className="rounded-2xl overflow-hidden"
            >
              <Card className="border-0 bg-transparent">
                <CardContent className="p-4 space-y-3">
                  <Button
                    variant="outline"
                    className="w-full justify-start h-10 text-xs sm:text-sm"
                    onClick={handleDownloadHealthSummary}
                    disabled={isLoading}
                  >
                    <FileText className="h-4 w-4 mr-2" />
                    Download Health Summary
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start h-10 text-xs sm:text-sm"
                    onClick={handleShareWithDoctor}
                    disabled={isLoading}
                  >
                    <Share2 className="h-4 w-4 mr-2" />
                    Share with Another Doctor
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start h-10 text-xs sm:text-sm"
                    onClick={handleUpdateInfo}
                  >
                    <User className="h-4 w-4 mr-2" />
                    Update Personal Information
                  </Button>
                </CardContent>
              </Card>
            </MagicCard>
          </div>
        </div>
      </div>

      {/* Record Details Modal */}
      {showRecordModal && selectedRecord && (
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
                    {selectedRecord.type === 'lab'
                      ? 'Lab Result Details'
                      : 'Record Details'}
                  </CardTitle>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowRecordModal(false)}
                    className="h-6 w-6 p-0"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </CardHeader>
                <CardContent className="space-y-4 pt-0 text-sm">
                  <div className="space-y-2">
                    <p className="font-medium">
                      Date:{' '}
                      <span className="text-muted-foreground">
                        {selectedRecord.date}
                      </span>
                    </p>
                    {'doctor' in selectedRecord && (
                      <>
                        <p className="font-medium">
                          Doctor:{' '}
                          <span className="text-muted-foreground">
                            {selectedRecord.doctor}
                          </span>
                        </p>
                        <p className="font-medium">
                          Diagnosis:{' '}
                          <span className="text-muted-foreground">
                            {selectedRecord.diagnosis}
                          </span>
                        </p>
                        <p className="font-medium">
                          Prescription:{' '}
                          <span className="text-muted-foreground">
                            {selectedRecord.prescription}
                          </span>
                        </p>
                      </>
                    )}
                    <p className="font-medium">Results/Notes:</p>
                    <p className="text-muted-foreground">
                      {'details' in selectedRecord
                        ? selectedRecord.details
                        : selectedRecord.notes}
                    </p>
                  </div>
                  <Button
                    className="w-full"
                    onClick={() => {
                      setShowRecordModal(false)
                      handleDownloadRecord(selectedRecord.id)
                    }}
                    variant="outline"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download
                  </Button>
                </CardContent>
              </Card>
            </MagicCard>
          </div>
        </div>
      )}

      {/* Share Access Modal */}
      {showShareModal && (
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
                <CardHeader className="pb-2">
                  <CardTitle className="text-base sm:text-lg">
                    Share Access
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 pt-0">
                  <Input
                    placeholder="Enter email address"
                    value={shareEmail}
                    onChange={(e) => setShareEmail(e.target.value)}
                    className="h-10"
                  />
                  <Button
                    className="w-full"
                    onClick={handleShareSubmit}
                    disabled={isLoading || !shareEmail}
                  >
                    {isLoading ? 'Sharing...' : 'Share Access'}
                  </Button>
                </CardContent>
              </Card>
            </MagicCard>
          </div>
        </div>
      )}

      {/* Update Info Modal */}
      {showUpdateModal && (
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
                <CardHeader className="pb-2">
                  <CardTitle className="text-base sm:text-lg">
                    Update Personal Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 pt-0">
                  <form onSubmit={handleUpdateSubmit} className="space-y-3">
                    <div>
                      <label className="text-sm font-medium mb-1 block">
                        Full Name
                      </label>
                      <Input
                        value={updateForm.name}
                        onChange={(e) =>
                          setUpdateForm({ ...updateForm, name: e.target.value })
                        }
                        className="h-10"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-1 block">
                        Date of Birth
                      </label>
                      <Input
                        type="date"
                        value={updateForm.dob}
                        onChange={(e) =>
                          setUpdateForm({ ...updateForm, dob: e.target.value })
                        }
                        className="h-10"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-1 block">
                        Allergies
                      </label>
                      <textarea
                        value={updateForm.allergies}
                        onChange={(e) =>
                          setUpdateForm({
                            ...updateForm,
                            allergies: e.target.value,
                          })
                        }
                        placeholder="List any known allergies..."
                        className="w-full h-20 px-3 py-2 border border-input rounded-md bg-background text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-input resize-none"
                        required
                      />
                    </div>
                    <Button
                      type="submit"
                      className="w-full"
                      disabled={isLoading}
                    >
                      {isLoading ? 'Updating...' : 'Update Information'}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </MagicCard>
          </div>
        </div>
      )}
    </div>
  )
}
