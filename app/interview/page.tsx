'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { InterviewState, ResumeData } from '@/types/interview'

export default function InterviewPage() {
  const [interviewState, setInterviewState] = useState<InterviewState | null>(null)
  const [currentAnswer, setCurrentAnswer] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [resumeData, setResumeData] = useState<ResumeData | null>(null)
  const [selectedLevel, setSelectedLevel] = useState<string>('Beginner')
  const router = useRouter()

  useEffect(() => {
    const storedResumeData = localStorage.getItem('resumeData')
    if (!storedResumeData) {
      router.push('/')
      return
    }

    const parsedResumeData = JSON.parse(storedResumeData)
    const storedLevel = localStorage.getItem('interviewLevel') || 'Beginner'

    setResumeData(parsedResumeData)
    setSelectedLevel(storedLevel)

    initializeInterview(parsedResumeData, storedLevel)
  }, [router])

  const initializeInterview = async (resumeData: ResumeData, level: string) => {
    try {
      const response = await fetch('/api/generate-question', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          resumeData,
          transcript: [],
          difficultyLevel: 5,
          level: selectedLevel,
          mode: localStorage.getItem("interviewMode") || "standard"
        })
      })

      const data = await response.json()

      setInterviewState({
        currentQuestion: data.question,
        questionNumber: 1,
        totalQuestions: 10,
        difficultyLevel: data.difficultyLevel || 5,
        transcript: []
      })
    } catch (error) {
      console.error('Error initializing interview:', error)
    }
  }

  const submitAnswer = async () => {
    if (!interviewState || !currentAnswer.trim() || !resumeData) return

    setIsSubmitting(true)

    try {
      const evaluationResponse = await fetch('/api/evaluate-answer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: interviewState.currentQuestion,
          answer: currentAnswer
        })
      })

      const evaluation = await evaluationResponse.json()

      const newTranscript = [
        ...interviewState.transcript,
        {
          question: interviewState.currentQuestion,
          answer: currentAnswer,
          score: evaluation.overall
        }
      ]

      if (interviewState.questionNumber >= interviewState.totalQuestions) {
        localStorage.setItem('finalTranscript', JSON.stringify(newTranscript))
        router.push('/report')
        return
      }

      const nextQuestionResponse = await fetch('/api/generate-question', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          resumeData,
          transcript: newTranscript,
          difficultyLevel: interviewState.difficultyLevel,
          level: selectedLevel
        })
      })

      const nextQuestionData = await nextQuestionResponse.json()

      setInterviewState({
        currentQuestion: nextQuestionData.question,
        questionNumber: interviewState.questionNumber + 1,
        totalQuestions: interviewState.totalQuestions,
        difficultyLevel:
          nextQuestionData.difficultyLevel || interviewState.difficultyLevel,
        transcript: newTranscript
      })

      setCurrentAnswer('')
    } catch (error) {
      console.error('Error submitting answer:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const endInterview = () => {
    if (interviewState) {
      localStorage.setItem(
        'finalTranscript',
        JSON.stringify(interviewState.transcript)
      )
      router.push('/report')
    }
  }

  if (!interviewState) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-sm text-gray-500">Preparing your interview…</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen px-10 py-14">
      <div className="max-w-4xl mx-auto space-y-12">

        {/* Header + Progress */}
        <div className="space-y-4">
          <div className="flex justify-between items-center text-sm text-gray-500">
            <span>
              Question {interviewState.questionNumber} of {interviewState.totalQuestions}
            </span>
            <span className="uppercase tracking-wide text-xs">
              {selectedLevel} Level
            </span>
          </div>

          {/* Progress Bar */}
          <div className="h-1 bg-gray-200 rounded-full">
            <div
              className="h-1 bg-black rounded-full transition-all duration-500"
              style={{
                width: `${
                  (interviewState.questionNumber /
                    interviewState.totalQuestions) *
                  100
                }%`
              }}
            />
          </div>
        </div>

        {/* Question Card */}
        <Card className="apple-card border-0">
          <CardContent className="p-12">
            <h2 className="text-3xl font-semibold tracking-tight leading-snug">
              {interviewState.currentQuestion}
            </h2>
          </CardContent>
        </Card>

        {/* Answer Section */}
        <Card className="apple-card border-0">
          <CardContent className="p-10 space-y-6">
            <textarea
              value={currentAnswer}
              onChange={(e) => setCurrentAnswer(e.target.value)}
              placeholder="Write your structured answer here..."
              className="
                w-full h-48
                p-6
                rounded-2xl
                border border-gray-200
                bg-white
                text-sm
                leading-relaxed
                resize-none
                focus:outline-none
                focus:ring-2
                focus:ring-black
              "
            />

            <div className="flex justify-between items-center">
              <Button
                variant="outline"
                onClick={endInterview}
                className="rounded-xl"
              >
                End Interview
              </Button>

              <Button
                onClick={submitAnswer}
                disabled={!currentAnswer.trim() || isSubmitting}
                className="
                  rounded-xl
                  px-6
                  bg-black
                  text-white
                  hover:bg-gray-900
                "
              >
                {isSubmitting ? 'Submitting…' : 'Submit Answer'}
              </Button>
            </div>
          </CardContent>
        </Card>

      </div>
    </div>
  )
}