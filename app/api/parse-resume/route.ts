import { NextRequest, NextResponse } from "next/server"
import { PROMPTS, callLLM } from "@/lib/llm"
import { validateResumeData } from "@/lib/resume-schema"
import PDFParser from "pdf2json"

/* -----------------------------------------
   PDF TEXT EXTRACTION
------------------------------------------ */

function extractTextFromPDF(buffer: Buffer): Promise<string> {
  return new Promise((resolve, reject) => {
    const pdfParser = new PDFParser()

    pdfParser.on("pdfParser_dataError", (errData: any) => {
      if (errData?.parserError) {
        reject(errData.parserError)
      } else {
        reject(errData)
      }
    })

    pdfParser.on("pdfParser_dataReady", (pdfData: any) => {
      let text = ""

      pdfData.Pages.forEach((page: any) => {
        page.Texts.forEach((textItem: any) => {
          textItem.R.forEach((r: any) => {
            try {
              text += decodeURIComponent(r.T) + " "
            } catch {
              text += r.T + " "
            }
          })
        })
      })

      resolve(text)
    })

    pdfParser.parseBuffer(buffer)
  })
}

/* -----------------------------------------
   POST HANDLER
------------------------------------------ */

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get("resume") as File | null

    if (!file) {
      return NextResponse.json(
        { error: "No file uploaded" },
        { status: 400 }
      )
    }

    /* -----------------------------------------
       FILE TYPE VALIDATION
    ------------------------------------------ */

    const allowedTypes = [
      "application/pdf",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "text/plain"
    ]

    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { error: "Unsupported file type" },
        { status: 400 }
      )
    }

    /* -----------------------------------------
       EXTRACT RAW TEXT
    ------------------------------------------ */

    const arrayBuffer = await file.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)

    const rawText = (await extractTextFromPDF(buffer)).slice(0, 4000)

    if (!rawText || rawText.length < 50) {
      return NextResponse.json(
        { error: "Resume content too short or unreadable" },
        { status: 400 }
      )
    }

    /* -----------------------------------------
       CALL LLM FOR STRUCTURED EXTRACTION
    ------------------------------------------ */

    const llmResponse = await callLLM(
      PROMPTS.RESUME_EXTRACTION.user(rawText),
      PROMPTS.RESUME_EXTRACTION.system
    )

    /* -----------------------------------------
       SAFE JSON PARSING
    ------------------------------------------ */

    let parsedData

    try {
      parsedData =
        typeof llmResponse === "string"
          ? JSON.parse(llmResponse)
          : llmResponse
    } catch (err) {
      console.error("LLM returned invalid JSON:", llmResponse)
      return NextResponse.json(
        { error: "Failed to parse resume structure" },
        { status: 500 }
      )
    }

    /* -----------------------------------------
       VALIDATE SCHEMA
    ------------------------------------------ */

    const validatedData = validateResumeData(parsedData)

    /* -----------------------------------------
       EXPERIENCE LEVEL FALLBACK
    ------------------------------------------ */

    validatedData.experienceLevel =
      validatedData.experienceLevel || "Beginner"

    return NextResponse.json(validatedData)

  } catch (error) {
    console.error("Resume parsing error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}