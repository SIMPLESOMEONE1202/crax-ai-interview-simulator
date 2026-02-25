import Groq from "groq-sdk"
import { NextResponse } from "next/server"

export async function GET() {
  try {
    const groq = new Groq({
      apiKey: process.env.GROQ_API_KEY
    })

    const models = await groq.models.list()

    return NextResponse.json(models)

  } catch (error) {
    return NextResponse.json({ error })
  }
}