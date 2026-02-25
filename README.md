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