import { NextRequest, NextResponse } from "next/server"
import { callLLM } from "@/lib/llm"
import { FinalReport } from "@/types/interview"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const transcript = body?.transcript || []
    const resumeData = body?.resumeData

    if (!resumeData || !Array.isArray(transcript)) {
      return NextResponse.json(
        { error: "Invalid request data" },
        { status: 400 }
      )
    }

    // Safe overall score calculation
    const scores = transcript.map((item: any) => item.score || 0)

    const overallScore =
      scores.length > 0
        ? Math.round(
            scores.reduce((sum: number, score: number) => sum + score, 0) /
              scores.length
          )
        : 0

    // LLM prompt
    const reportPrompt = `
Generate a comprehensive interview report.

Resume Data:
${JSON.stringify(resumeData, null, 2)}

Interview Transcript:
${JSON.stringify(transcript, null, 2)}

Overall Score: ${overallScore}

Return ONLY valid JSON:
{
  "strengths": string[],
  "weaknesses": string[],
  "redFlags": string[],
  "suggestedTopics": string[],
  "confidenceAssessment": string
}
`

    const llmResponse = await callLLM(
      reportPrompt,
      "You are a strict interview report generator. Return only valid JSON."
    )

    // Safe parse
    let parsed
    try {
      parsed =
        typeof llmResponse === "string"
          ? JSON.parse(llmResponse)
          : llmResponse
    } catch (err) {
      console.error("Invalid LLM JSON:", llmResponse)
      return NextResponse.json(
        { error: "Invalid report format from LLM" },
        { status: 500 }
      )
    }

    const finalReport: FinalReport = {
      overallScore,
      strengths: parsed.strengths || [],
      weaknesses: parsed.weaknesses || [],
      redFlags: parsed.redFlags || [],
      suggestedTopics: parsed.suggestedTopics || [],
      confidenceAssessment:
        parsed.confidenceAssessment || "Assessment unavailable"
    }

    return NextResponse.json(finalReport)

  } catch (error) {
    console.error("Report generation error:", error)
    return NextResponse.json(
      { error: "Failed to generate report" },
      { status: 500 }
    )
  }
}