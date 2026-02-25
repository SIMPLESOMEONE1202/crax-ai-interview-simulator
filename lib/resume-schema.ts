import { ResumeData } from '@/types/interview'

export function validateResumeData(data: any): ResumeData {
  if (!data || typeof data !== 'object') {
    throw new Error('Invalid resume data format')
  }
  
  const required = ['skills', 'projects', 'domains', 'experienceLevel', 'riskAreas']
  for (const field of required) {
    if (!(field in data)) {
      throw new Error(`Missing required field: ${field}`)
    }
  }
  
  if (!Array.isArray(data.skills)) {
    throw new Error('Skills must be an array')
  }
  
  if (!Array.isArray(data.projects)) {
    throw new Error('Projects must be an array')
  }
  
  if (!['Beginner', 'Intermediate', 'Advanced'].includes(data.experienceLevel)) {
    throw new Error('Invalid experience level')
  }
  
  return data as ResumeData
}

export function extractTextFromFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      const text = e.target?.result as string
      resolve(text)
    }
    reader.onerror = reject
    reader.readAsText(file)
  })
}