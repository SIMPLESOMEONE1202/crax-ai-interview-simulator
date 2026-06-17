# 🚀 CRAX – AI Resume-Based Interview Simulator

An intelligent, resume-driven technical interview platform that simulates realistic technical and behavioral interviews using LLMs.

Built with **Next.js 14, TypeScript, TailwindCSS, Groq LLM APIs**, and dynamic difficulty adjustment.

---

## ✨ Features

- 📄 Resume Parsing (PDF supported)
- 🧠 AI-powered Question Generation
- 🎯 Difficulty Adjustment Engine
- 🏆 Beginner / Intermediate / Advanced Modes
- 💬 Behavioral + Technical Interview Modes
- 📊 AI Evaluation & Scoring System
- 📈 Final Performance Report
- ⚡ Groq API Integration (High-Speed LLM Inference)
- 🎨 Minimal Apple-Style UI

---
# System Architecture & Diagrams

---

## 🏗️ System Architecture

```mermaid
graph TB
    subgraph Client["👤 Client Layer"]
        Browser["Browser<br/>(React UI + LocalStorage)"]
    end

    subgraph App["Next.js 14 — Single Deployment"]
        direction TB

        subgraph Frontend["App Router — Pages & Components"]
            UploadUI["Resume Upload UI"]
            InterviewUI["Interview Session UI<br/>(Question / Answer Flow)"]
            ReportUI["Performance Report UI"]
            Hooks["React Hooks<br/>(Session State)"]
            LS["LocalStorage<br/>(Preferences / History)"]
        end

        subgraph API["API Routes (/api)"]
            ParseRoute["/api/parse-resume"]
            QuestionRoute["/api/generate-question"]
            EvalRoute["/api/evaluate-answer"]
            ReportRoute["/api/generate-report"]
        end

        subgraph Core["Core Logic"]
            PDFParser["pdf2json<br/>Raw Text Extraction"]
            DifficultyEngine["Difficulty Adjustment Engine<br/>(continuous, per-answer)"]
        end
    end

    subgraph External["🤖 External LLM Service"]
        Groq["Groq API<br/>LLaMA 3.3 70B / 8B"]
    end

    Browser --> UploadUI
    Browser --> InterviewUI
    Browser --> ReportUI
    InterviewUI <--> Hooks
    Hooks -.->|"persist preferences only<br/>(session itself is ephemeral)"| LS

    UploadUI -->|"PDF Upload"| ParseRoute
    ParseRoute --> PDFParser
    PDFParser -->|"Raw Text"| ParseRoute
    ParseRoute -->|"Structure via LLM"| Groq

    InterviewUI -->|"Request Next Question"| QuestionRoute
    QuestionRoute --> DifficultyEngine
    DifficultyEngine -->|"Resume Skills + Level +<br/>Mode + Last Answer Score"| Groq

    InterviewUI -->|"Submit Answer"| EvalRoute
    EvalRoute -->|"Weighted Scoring"| Groq
    EvalRoute -->|"Score feeds next question"| DifficultyEngine

    ReportUI -->|"Request Final Report"| ReportRoute
    ReportRoute -->|"Aggregate Session Scores"| Groq

    style Browser fill:#1a1a1a,color:#fff,stroke:#fff
    style Groq fill:#f97316,color:#fff,stroke:#fff
    style DifficultyEngine fill:#b91c1c,color:#fff,stroke:#fff
    style LS fill:#374151,color:#fff,stroke:#fff
```

---

## 📄 Resume Parsing Flow

```mermaid
sequenceDiagram
    actor User
    participant UI as Upload UI
    participant Route as /api/parse-resume
    participant Parser as pdf2json
    participant LLM as Groq API

    User->>UI: Upload Resume (PDF)
    UI->>Route: POST file
    Route->>Parser: Extract Raw Text
    Parser-->>Route: Unstructured Text

    Route->>LLM: Structure resume<br/>(skills, experience, roles)
    LLM-->>Route: Structured JSON<br/>(skills · experience level · history)

    Route-->>UI: Parsed Resume Data
    UI->>UI: Store in React State<br/>(session-scoped)
    UI->>User: Show Confirmation +<br/>Mode / Level Selection
```

---

## 🔄 Adaptive Interview Session (State Machine)

```mermaid
stateDiagram-v2
    [*] --> SessionInit: Resume Parsed +<br/>Mode/Level Selected

    SessionInit --> GenerateQuestion: Initialize with<br/>Resume Context + Starting Level

    GenerateQuestion --> AwaitAnswer: Question Displayed

    AwaitAnswer --> Evaluate: User Submits Answer

    Evaluate --> ScoreAnswer: Weighted Scoring<br/>(via Groq)

    ScoreAnswer --> AdjustDifficulty: Update Running Score

    state AdjustDifficulty {
        [*] --> CheckPerformance
        CheckPerformance --> Increase: Strong Answer
        CheckPerformance --> Decrease: Weak Answer
        CheckPerformance --> Maintain: Adequate Answer
        Increase --> [*]
        Decrease --> [*]
        Maintain --> [*]
    }

    AdjustDifficulty --> MoreQuestions: Continuous re-evaluation —<br/>happens after EVERY answer

    MoreQuestions --> GenerateQuestion: Yes — Loop with<br/>Adjusted Difficulty
    MoreQuestions --> FinalReport: No — Session Complete

    FinalReport --> [*]: Display AI-Generated<br/>Performance Report

    note right of AdjustDifficulty
        This loop runs on every single
        answer, not at fixed checkpoints.
        Difficulty for question N+1 is a
        direct function of the score on
        question N.
    end note

    note left of SessionInit
        Session state (Q&A history,
        running score, current difficulty)
        lives in React state only.
        A page refresh resets this —
        nothing here is persisted.
    end note
```

---

## 📂 Project Structure

```mermaid
graph LR
    Root["crax-ai-interview-simulator/"]

    Root --> App["app/"]
    App --> ApiDir["api/"]
    ApiDir --> ParseAPI["parse-resume/<br/>route.ts"]
    ApiDir --> QuestionAPI["generate-question/<br/>route.ts"]
    ApiDir --> EvalAPI["evaluate-answer/<br/>route.ts"]
    ApiDir --> ReportAPI["generate-report/<br/>route.ts"]

    App --> Pages["Pages<br/>(Upload / Interview / Report)"]

    Root --> Components["components/"]
    Components --> UIComp["UI Components<br/>(Apple-style design system)"]

    Root --> Lib["lib/"]
    Lib --> GroqClient["groq.ts<br/>(LLM Client Wrapper)"]
    Lib --> DifficultyLib["difficulty-engine.ts"]
    Lib --> PDFLib["pdf-parser.ts"]

    Root --> EnvFile[".env.local<br/>GROQ_API_KEY"]

    style Root fill:#1a1a1a,color:#fff,stroke:#fff
    style ApiDir fill:#374151,color:#fff,stroke:#fff
    style Lib fill:#b91c1c,color:#fff,stroke:#fff
    style DifficultyLib fill:#b91c1c,color:#fff,stroke:#fff
```


## 🏗 Tech Stack

- **Frontend:** Next.js 14 (App Router), TypeScript
- **Styling:** Tailwind CSS
- **Backend:** Next.js API Routes
- **LLM Provider:** Groq (LLaMA 3.3 70B / 8B)
- **PDF Parsing:** pdf2json
- **State Management:** React Hooks + LocalStorage

---

## 🧠 System Architecture

1. User uploads resume
2. Resume is parsed and structured via LLM
3. Interview session initializes
4. Questions generated dynamically based on:
   - Resume skills
   - Experience level
   - Interview mode
   - Previous performance
5. Answers evaluated using weighted scoring
6. Final AI-generated performance report displayed

---

## 🎯 Interview Modes

- Standard Interview
- Deep Dive Technical
- Behavioral Focus

## 📊 Experience Levels

- Beginner
- Intermediate
- Advanced

---

## ⚙️ Setup Instructions

### 1️⃣ Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/crax-ai-interview-simulator.git
cd crax-ai-interview-simulator
```

### 2️⃣ Install Dependencies

```bash
npm install
```

### 3️⃣ Add Environment Variables

Create `.env.local`:

```
GROQ_API_KEY=your_api_key_here
```

### 4️⃣ Run Dev Server

```bash
npm run dev
```

Visit:

```
http://localhost:3000
```

---

## 🚀 Future Improvements

- Voice-based interview mode
- Real-time speech analysis
- Multi-language support
- User authentication
- Interview history dashboard
- Cloud deployment (Vercel)

---

## 🏆 Why This Project Stands Out

- Dynamic LLM-driven question generation
- Adaptive difficulty scaling
- Structured resume intelligence extraction
- Realistic interview simulation logic
- Production-ready API architecture

---

## 📜 License

MIT License

---

Built with ❤️ by Rudra Raj
