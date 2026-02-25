import { NextRequest, NextResponse } from 'next/server'

// Mock LLM API for development
// Replace this with actual OpenAI or other LLM integration
export async function POST(request: NextRequest) {
  try {
    const { prompt, systemPrompt } = await request.json()

    // Mock responses for development
    if (systemPrompt.includes('resume intelligence')) {
      return NextResponse.json({
        skills: ["JavaScript", "React", "Node.js", "Python", "SQL"],
        projects: [
          {
            name: "E-commerce Platform",
            description: "Built a full-stack e-commerce application",
            techStack: ["React", "Node.js", "MongoDB"],
            metrics: ["Handled 10k+ users", "99.9% uptime"]
          }
        ],
        domains: ["Web Development", "Backend Systems"],
        experienceLevel: "Intermediate",
        riskAreas: ["System Design", "Database Optimization"]
      })
    }

    if (systemPrompt.includes('technical interviewer')) {
      return NextResponse.json({
        question: "Explain the difference between SQL and NoSQL databases. When would you choose one over the other?"
      })
    }

    if (systemPrompt.includes('interview evaluator')) {
      return NextResponse.json({
        clarity: 7,
        depth: 6,
        application: 8,
        communication: 7,
        overall: 7,
        feedback: "Good understanding of concepts with practical examples."
      })
    }

    if (systemPrompt.includes('report generator')) {
      return NextResponse.json({
        strengths: [
          "Strong understanding of web development fundamentals",
          "Good communication skills",
          "Practical project experience"
        ],
        weaknesses: [
          "Limited system design knowledge",
          "Could improve database optimization skills"
        ],
        redFlags: [],
        suggestedTopics: [
          "System Design Patterns",
          "Database Performance Tuning",
          "Microservices Architecture"
        ],
        confidenceAssessment: "Candidate shows solid intermediate-level skills with room for growth in advanced topics."
      })
    }

    return NextResponse.json({ error: 'Unknown prompt type' }, { status: 400 })
  } catch (error) {
    console.error('LLM API error:', error)
    return NextResponse.json(
      { error: 'LLM processing failed' },
      { status: 500 }
    )
  }
}