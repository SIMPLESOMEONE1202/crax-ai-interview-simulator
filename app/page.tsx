'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

export default function HomePage() {
  const [file, setFile] = useState<File | null>(null)
  const [mode, setMode] = useState<string>('standard')
  const [isUploading, setIsUploading] = useState(false)
  const [selectedLevel, setSelectedLevel] = useState('Beginner')
  const router = useRouter()

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0]
    if (selectedFile) {
      setFile(selectedFile)
    }
  }

  const startInterview = async () => {
    if (!file) return

    setIsUploading(true)

    try {
      const formData = new FormData()
      formData.append('resume', file)
      formData.append('mode', mode)

      const response = await fetch('/api/parse-resume', {
        method: 'POST',
        body: formData,
      })

      if (response.ok) {
        const data = await response.json()

        localStorage.setItem('resumeData', JSON.stringify(data))
        localStorage.setItem('interviewMode', mode)
        localStorage.setItem('interviewLevel', selectedLevel)

        router.push('/interview')
      }
    } catch (error) {
      console.error('Error starting interview:', error)
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <Card className="w-full max-w-lg apple-card border-0 p-10">
        <CardContent className="space-y-10">

          {/* Title Section */}
          <div className="text-center space-y-3">
            <h1 className="text-4xl font-semibold tracking-tight">
              CRAX
            </h1>
            <p className="text-sm text-gray-500">
              Resume-Based Technical Interview Simulator
            </p>
          </div>

          {/* Upload Section */}
          <div className="space-y-3">
            <label className="text-sm text-gray-500">
              Upload Resume
            </label>

            <div className="border border-gray-200 rounded-2xl p-8 text-center hover:shadow-md transition cursor-pointer bg-white/60">
              <input
                type="file"
                accept=".pdf,.docx,.txt"
                onChange={handleFileUpload}
                className="hidden"
                id="resumeUpload"
              />
              <label
                htmlFor="resumeUpload"
                className="cursor-pointer text-sm"
              >
                {file ? file.name : 'Click to upload your resume'}
              </label>
            </div>
          </div>

          {/* Interview Mode */}
          <div className="space-y-3">
            <label className="text-sm text-gray-500">
              Interview Mode
            </label>

            <select
              value={mode}
              onChange={(e) => setMode(e.target.value)}
              className="
                w-full rounded-xl
                border border-gray-200
                px-4 py-3
                text-sm
                bg-white
                focus:outline-none
                focus:ring-2
                focus:ring-black
              "
            >
              <option value="standard">Standard Interview</option>
              <option value="deep-dive">Deep Dive Technical</option>
              <option value="behavioral">Behavioral Focus</option>
            </select>
          </div>

          {/* Level Selection */}
          <div className="space-y-3">
            <label className="text-sm text-gray-500">
              Difficulty Level
            </label>

            <select
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value)}
              className="
                w-full rounded-xl
                border border-gray-200
                px-4 py-3
                text-sm
                bg-white
                focus:outline-none
                focus:ring-2
                focus:ring-black
              "
            >
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>

          {/* Start Button */}
          <Button
            onClick={startInterview}
            disabled={!file || isUploading}
            className="
              w-full
              rounded-xl
              py-6
              text-sm
              font-medium
              bg-black
              text-white
              hover:bg-gray-900
            "
          >
            {isUploading ? 'Processing…' : 'Start Interview'}
          </Button>

        </CardContent>
      </Card>
    </div>
  )
}