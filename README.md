# Kiro AI - Technical Interview System

A structured, adaptive interview system that parses resumes, conducts technical interviews, and generates performance reports.

## Features

- **Resume Parsing**: Extract structured skills, projects, and experience from PDF/DOCX uploads
- **Adaptive Interviewing**: Dynamic question generation based on resume data and previous answers
- **Real-time Scoring**: Evaluate answers across multiple dimensions (clarity, depth, application, communication)
- **Comprehensive Reports**: Generate detailed performance analysis with strengths, weaknesses, and study recommendations
- **Minimal UI**: Clean, professional interface without chatbot elements

## Tech Stack

- **Frontend**: Next.js 14 (App Router), TypeScript, Tailwind CSS, shadcn/ui
- **Backend**: Next.js API routes, LLM integration
- **Styling**: Minimal, professional design with Inter font

## Project Structure

```
/app/
  page.tsx                → Landing page
  /interview/page.tsx     → Interview screen
  /report/page.tsx        → Final report
  /api/
    /parse-resume/route.ts
    /generate-question/route.ts
    /evaluate-answer/route.ts
    /generate-report/route.ts
    /llm/route.ts
/lib/
  llm.ts                  → LLM integration
  scoring.ts              → Scoring logic
  resume-schema.ts        → Resume validation
/types/
  interview.ts            → TypeScript definitions
```

## Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure LLM Integration**:
   - Replace the mock LLM API in `/app/api/llm/route.ts` with your preferred LLM service (OpenAI, Anthropic, etc.)
   - Add your API keys to environment variables

3. **Run development server**:
   ```bash
   npm run dev
   ```

4. **Open application**:
   Navigate to `http://localhost:3000`

## Usage

1. **Upload Resume**: Upload PDF, DOCX, or TXT resume file
2. **Select Mode**: Choose interview type (Standard, Deep Dive, Behavioral)
3. **Start Interview**: System parses resume and generates first question
4. **Answer Questions**: Respond to adaptive technical questions (max 10)
5. **View Report**: Get comprehensive performance analysis

## Core Logic

### Resume Parsing
- Extracts skills, projects, tech stack, experience level, and risk areas
- Returns structured JSON matching `ResumeData` type
- Validates data integrity before proceeding

### Interview Engine
- Generates questions based on resume content
- Adjusts difficulty based on answer scores (increase if >7, decrease if <4)
- Maintains interview state and transcript

### Scoring System
- **Clarity**: 25% weight
- **Depth**: 25% weight  
- **Application**: 20% weight
- **Communication**: 30% weight

### Report Generation
- Analyzes complete interview transcript
- Identifies strengths, weaknesses, and red flags
- Provides targeted study recommendations

## LLM Integration

The system uses structured prompts for:

1. **Resume Extraction**: Strict JSON extraction with no explanations
2. **Question Generation**: Professional interviewer tone, single precise questions
3. **Answer Evaluation**: Structured scoring across four dimensions
4. **Report Generation**: Comprehensive analysis with actionable insights

## Customization

- **Modify scoring weights** in `/lib/scoring.ts`
- **Adjust question difficulty logic** in `/lib/scoring.ts`
- **Update UI styling** in component files and `globals.css`
- **Extend resume schema** in `/lib/resume-schema.ts`

## Production Deployment

1. Replace mock LLM API with production service
2. Add proper error handling and logging
3. Implement file upload validation and security
4. Add database for session persistence (optional)
5. Configure environment variables for API keys

## License

MIT License - see LICENSE file for details