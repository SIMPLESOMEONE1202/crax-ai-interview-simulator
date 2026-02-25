'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { FinalReport } from '@/types/interview'

export default function ReportPage() {
  const [report, setReport] = useState<FinalReport | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const generateReport = async () => {
      const transcript = localStorage.getItem('finalTranscript')
      const resumeData = localStorage.getItem('resumeData')
      
      if (!transcript || !resumeData) {
        router.push('/')
        return
      }

      try {
        const response = await fetch('/api/generate-report', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            transcript: JSON.parse(transcript),
            resumeData: JSON.parse(resumeData)
          })
        })

        const reportData = await response.json()
        setReport(reportData)
      } catch (error) {
        console.error('Error generating report:', error)
      } finally {
        setIsLoading(false)
      }
    }

    generateReport()
  }, [router])

  const startNewInterview = () => {
    localStorage.clear()
    router.push('/')
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p>Generating your report...</p>
        </div>
      </div>
    )
  }

  if (!report) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="mb-4">Error generating report</p>
          <Button onClick={startNewInterview}>Start New Interview</Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">Interview Report</h1>
          <p className="text-muted-foreground">Technical Interview Performance Analysis</p>
        </div>

        {/* Overall Score */}
        <Card>
          <CardHeader>
            <CardTitle>Overall Score</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center">
              <div className="text-6xl font-bold text-primary mb-2">
                {report.overallScore}/10
              </div>
              <div className="w-full bg-secondary rounded-full h-3">
                <div
                  className="bg-primary h-3 rounded-full transition-all duration-500"
                  style={{ width: `${(report.overallScore / 10) * 100}%` }}
                ></div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Strengths */}
        <Card>
          <CardHeader>
            <CardTitle>Strengths</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {report?.strengths?.map((strength, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  {strength}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Areas for Improvement */}
        <Card>
          <CardHeader>
            <CardTitle>Areas for Improvement</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {report?.weaknesses?.map((weakness, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-yellow-500 mr-2">⚠</span>
                  {weakness}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Red Flags */}
        {report.redFlags.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Red Flags</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {report?.redFlags?.map((flag, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-red-500 mr-2">✗</span>
                    {flag}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}

        {/* Suggested Study Topics */}
        <Card>
          <CardHeader>
            <CardTitle>Suggested Study Topics</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {report?.suggestedTopics?.map((topic, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-blue-500 mr-2">📚</span>
                  {topic}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Confidence Assessment */}
        <Card>
          <CardHeader>
            <CardTitle>Confidence Assessment</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">{report.confidenceAssessment}</p>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="text-center">
          <Button onClick={startNewInterview} size="lg">
            Start New Interview
          </Button>
        </div>
      </div>
    </div>
  )
}