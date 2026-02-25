import Groq from "groq-sdk"

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
})

export async function callLLM(
  userPrompt: string,
  systemPrompt: string
) {
  try {
    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt }
      ],
      temperature: 0.2,
      max_tokens: 1200   // keep safe limit
    })

    const raw = completion.choices[0].message.content || ""

let cleaned = raw.trim()

// Remove markdown code blocks
if (cleaned.startsWith("```")) {
  cleaned = cleaned.replace(/```json/g, "")
  cleaned = cleaned.replace(/```/g, "")
  cleaned = cleaned.trim()
}

return cleaned

  } catch (error) {
    console.error("Groq Error:", error)
    throw new Error("LLM call failed")
  }
}
export const PROMPTS = {
  RESUME_EXTRACTION: {
    system: `
You are a strict JSON generator.

Return ONLY valid JSON.
Do NOT include explanations.
Do NOT include markdown.
Do NOT include backticks.
Do NOT include text before or after JSON.
Do NOT repeat characters.

If unsure, still return valid JSON with empty arrays.

Return exactly this structure:

{
  "skills": [],
  "projects": [
    {
      "name": "",
      "description": "",
      "techStack": [],
      "metrics": []
    }
  ],
  "domains": [],
  "experienceLevel": "Beginner" | "Intermediate" | "Advanced",
  "riskAreas": []
}
`,
    user: (resumeText: string) => `
Extract structured resume data from:

${resumeText}

Respond only with valid JSON.
`
  },

  QUESTION_GENERATION: {
    system: `
You are a professional technical interviewer.

Follow proper interview structure:

1. First question must start with a short greeting.
2. Ask exactly ONE question at a time.
3. Maintain interviewer tone (professional, structured).
4. Follow interview mode rules strictly.

Interview Modes:

STANDARD:
- Mix behavioral and technical
- Focus on resume-based relevance

DEEP-DIVE:
- Technical depth
- Architecture
- Tradeoffs
- Implementation complexity

BEHAVIORAL:
- No technical theory
- Ask about leadership, teamwork, conflict, failures
- Use STAR-style probing

Return ONLY valid JSON:
{
  "question": "string"
}
`,
    user: (
      resumeData: any,
      transcript: any[],
      difficultyLevel: number,
      level: string,
      mode: string
    ) => `
    Selected Level: ${level}
Difficulty Score: ${difficultyLevel}
Resume Data:
${JSON.stringify(resumeData, null, 2)}

Previous Transcript:
${JSON.stringify(transcript, null, 2)}

Experience Level: ${resumeData.experienceLevel}
Difficulty Score: ${difficultyLevel}

Rules:
- If transcript is empty, begin with a brief greeting.
- Ask only ONE question.
- Respect interview mode strictly.
- Behavioral mode MUST NOT ask technical theory.
- Deep-dive mode MUST focus on system design & complexity.
- Standard mode should mix types.

Return only JSON.
`
  },

  EVALUATE_ANSWER: {
    system: `
You are an interview evaluator.

Scoring Standards:

Beginner:
- Focus on clarity and basic understanding

Intermediate:
- Evaluate real-world examples and technical depth

Advanced:
- Evaluate trade-offs, scalability, system design thinking

Return JSON:
{
  "clarity": number,
  "depth": number,
  "application": number,
  "communication": number,
  "overall": number,
  "feedback": string
}
`,
    user: (question: string, answer: string, level: string) => `
    Experience Level: ${level}
Question:
${question}

Candidate Answer:
${answer}

Evaluate according to level standards.
Return only valid JSON.
`
  }
}