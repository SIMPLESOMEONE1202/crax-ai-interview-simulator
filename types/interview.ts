export type ResumeData = {
  skills: string[]
  projects: {
    name: string
    description: string
    techStack: string[]
    metrics?: string[]
  }[]
  domains: string[]
  experienceLevel: "Beginner" | "Intermediate" | "Advanced"
  riskAreas: string[]
}

export type InterviewState = {
  currentQuestion: string
  questionNumber: number
  totalQuestions: number
  difficultyLevel: number
  transcript: {
    question: string
    answer: string
    score?: number
  }[]
}

export type Evaluation = {
  clarity: number
  depth: number
  application: number
  communication: number
  overall: number
  feedback: string
}

export type FinalReport = {
  overallScore: number
  strengths: string[]
  weaknesses: string[]
  redFlags: string[]
  suggestedTopics: string[]
  confidenceAssessment: string
}