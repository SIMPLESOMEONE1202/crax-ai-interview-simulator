import { NextRequest, NextResponse } from "next/server"
import { PROMPTS, callLLM } from "@/lib/llm"
import { calculateOverallScore } from "@/lib/scoring"
import { Evaluation } from "@/types/interview"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const question = body?.question
    const answer = body?.answer

    if (!question || !answer) {
      return NextResponse.json(
        { error: "Missing question or answer" },
        { status: 400 }
      )
    }

    // Call LLM
    const llmResponse = await callLLM(
      PROMPTS.EVALUATE_ANSWER.user(question, answer, body?.level),
      PROMPTS.EVALUATE_ANSWER.system
    )

    // Parse safely
    let parsed: Evaluation

    try {
      parsed =
        typeof llmResponse === "string"
          ? JSON.parse(llmResponse)
          : llmResponse
    } catch (err) {
      console.error("Invalid LLM JSON:", llmResponse)
      return NextResponse.json(
        { error: "Invalid evaluation format from LLM" },
        { status: 500 }
      )
    }

    // Calculate weighted score
    const overallScore = calculateOverallScore(parsed)

    return NextResponse.json({
      ...parsed,
      overall: overallScore
    })

  } catch (error) {
    console.error("Answer evaluation error:", error)

    return NextResponse.json(
      { error: "Failed to evaluate answer" },
      { status: 500 }
    )
  }
}