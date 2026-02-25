import { NextRequest, NextResponse } from "next/server"
import { PROMPTS, callLLM } from "@/lib/llm"
import { adjustDifficultyLevel } from "@/lib/scoring"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const resumeData = body?.resumeData
    const transcript = body?.transcript || []
    const difficultyLevel = body?.difficultyLevel ?? 1
    const selectedLevel = body?.level 
    const mode = body?.mode || "standard"

    if (!resumeData) {
      return NextResponse.json(
        { error: "Missing resume data" },
        { status: 400 }
      )
    }

  
    const finalLevel =
      selectedLevel ||
      resumeData?.experienceLevel ||
      "Beginner"

    let newDifficultyLevel = difficultyLevel

    if (Array.isArray(transcript) && transcript.length > 0) {
      const lastEntry = transcript[transcript.length - 1]
      const lastScore = lastEntry?.score

      if (typeof lastScore === "number") {
        newDifficultyLevel = adjustDifficultyLevel(
          difficultyLevel,
          lastScore
        )
      }
    }

   
    const llmResponse = await callLLM(
      PROMPTS.QUESTION_GENERATION.user(
        resumeData,
        transcript,
        newDifficultyLevel, 
        finalLevel,
        mode         
      ),
      PROMPTS.QUESTION_GENERATION.system
    )

    let questionText: string

    try {
      const parsed =
        typeof llmResponse === "string"
          ? JSON.parse(llmResponse)
          : llmResponse

      questionText = parsed?.question || parsed
    } catch {
      questionText =
        typeof llmResponse === "string"
          ? llmResponse
          : "Explain one of your core projects in depth."
    }

    if (!questionText || questionText.length < 5) {
      questionText = "Explain one of your core projects in depth."
    }

    return NextResponse.json({
      question: questionText,
      difficultyLevel: newDifficultyLevel,
      level: finalLevel 
    })

  } catch (error) {
    console.error("Question generation error:", error)

    return NextResponse.json(
      {
        error: "Failed to generate question",
        question: "Explain one of your core projects in depth.",
        difficultyLevel: 1,
        level: "Beginner"
      },
      { status: 500 }
    )
  }
}