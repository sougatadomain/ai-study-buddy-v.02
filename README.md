# AI Study Buddy 🚀

An elegant, modern, AI-powered full-stack learning workstation designed to help students study smarter. Built with physical-science analogies, structured quizzes, focus timers, and a virtual mentoring companion.

This project is beginner-friendly, heavily commented, and visually crafted to be **portfolio-ready** for internships, GitHub showcases, and hackathons.

## 🌟 Key Features

1. **AI Tutor Chat Terminal**:
   - Multi-turn conversational chat powered securely by **Gemini 3.5**.
   - Handles complex math equations, coding structures, and text-summarization queries.
   - Tailored mentoring voice to keep students motivated.

2. **AI Course Notes Synthesizer**:
   - Generates beautifully structured course notes and topic summaries in formatted Markdown.
   - Side-by-side split screen viewer with quick copy to clipboard.
   - Keeps a history of synthesized study guides locally.

3. **Dynamic MCQ Quiz Arena**:
   - Generates original 5-question multiple choice quizzes for any given topic or difficulty.
   - Direct feedback loops showing correct/incorrect choices and detailed educational justifications.

4. **Study State Planner**:
   - Sleek, interactive planner to organize daily tasks, exams, and homework.
   - Filter, search, and track completed items.

5. **Pomodoro Circle Timer**:
   - Programmed with work, short break, and long break loops.
   - Programmatic audio synthesizers built using native browser oscillators—alerts students when time is up without heavy memory overhead.

6. **Gamified Metrics Dashboard**:
   - Real-time tracker assessing Focus minutes, completed study tasks, aced quizzes, and streak days.

7. **Aesthetic UI**:
   - Responsive design with an eye-safe Dark Theme (default) and Light theme switcher.
   - Built on space-efficient glassmorphism layout patterns.

---

## 🛠️ Tech Stack & Architecture

- **Frontend**: React 19, TypeScript, Tailwind CSS, Lucide Icons, React Markdown
- **Backend Proxy**: Node.js, Express, @google/genai SDK
- **Data Persistence**: Web Storage (LocalStorage) API

### The Proxy Pattern Schema
```text
           [ Student Browser Web Canvas ]
                         │
             /api/chat   │   /api/generate-quiz
                         ▼
             [ Express.js Proxy Server ]
                         │
    Secure Header │ env.GEMINI_API_KEY
                         ▼
               [ Google Gemini Core ]
```

---

## ⚡ Setup & Local Running

Ready to launch AI Study Buddy on your local computer? Follow these steps:

### 1. Prerequisites
Ensure you have **Node.js** (v18+) installed.

### 2. Installation
Clone the repository and install all dependencies:
```bash
git clone https://github.com/YOUR_USERNAME/ai-study-buddy.git
cd ai-study-buddy
npm install
```

### 3. Set Up API Key
Create a `.env` file at the root of your project:
```env
GEMINI_API_KEY="your_actual_gemini_api_key_here"
```

### 4. Boot Dev Servers
```bash
# Start both express proxy and client asset builder simultaneously
npm run dev
```
Open **`http://localhost:3000`** in your browser to start studying!

---

## 🚀 Step-by-Step Deployment Guide

Share your new application with mentors or recruiters online using these simple workflows:

### Method A: Full-Stack Container (Recommended for API integration)
To enable the Express proxy backend and safely query the Gemini model:
1. Register a free account on **[Render.com](https://render.com/)**.
2. Click **New** -> **Web Service** and connect your GitHub repository.
3. Configure the following parameters:
   - **Environment**: Node
   - **Build Command**: `npm run build`
   - **Start Command**: `npm start`
4. Go to **Environment** under parameters and set:
   - Key: `GEMINI_API_KEY`
   - Value: *(Your private Gemini API key)*
5. Click **Deploy**. Your professional application is live on a secure Cloud container!

### Method B: Vercel Full-Stack (Recommended for Instant Serverless Native Deploy)
We have custom-configured `/vercel.json` and `/api/index.ts` to support deploying your full-stack application as a unified serverless solution on Vercel:
1. Register/Login on **[Vercel](https://vercel.com/)**.
2. Click **Add New** -> **Project** and import your repository from GitHub.
3. Vercel automatically detects the framework as **Vite**.
4. Set the **Build Command** override to: `npm run build` (this compiles the frontend and backend).
5. Set the following **Environment Variable** in your registry page:
   - Key: `GEMINI_API_KEY`
   - Value: *(Your private Gemini API key)*
6. Click **Deploy**! Vercel serves the React frontend statically and automatically executes the Express route handlers as seamless serverless functions under `/api/*` on-demand!

### Method C: Decentralized (Static GitHub Pages Frontend + Vercel API Backend)
If you wish to host your high-performance static frontend for free on **GitHub Pages**, but route calls to your live backend APIs:
1. First, deploy your backend API to Vercel (using **Method B**) or Render (using **Method A**). Copy the live URL (e.g., `https://ai-study-buddy-api.vercel.app`).
2. When deploying your frontend React build to **GitHub Pages**, specify your live backend URL in GitHub secrets or build environment parameters:
   - Key: `VITE_API_BASE_URL`
   - Value: `https://ai-study-buddy-api.vercel.app` (exclude trailing slashes)
3. Under **Settings** -> **Pages** in your GitHub repository, enable **GitHub Actions** deployment with standard Vite configuration, or build manually and push the `/dist` directory to your gh-pages branch.
4. Your static web page on GitHub Pages will now communicate across origins smoothly over the network with your live backend companion!

---

## 📚 Coding Mentor Tutorials Included Inside!

This repository serves as an educational coding workbook! Look through the codebase to digest these key architectural paradigms:
- **Client State Hydration**: Learn how code initializes and matches browser metrics gracefully inside `src/App.tsx`.
- **Cleanup Handlers**: Look under `src/components/PomodoroTimer.tsx` to understand why React requires clear-ups in `useEffect()` to avoid CPU-draining memory leaks.
- **Synthesized Audio Oscillators**: Learn how browser oscillator nodes synthesize physical sine and triangle chime waves programmatically under the Pomodoro trigger.
- **REST APIs**: Trace how objects move from standard React inputs to Node Express controllers under `server.ts`.

---

## 🤝 Project Credits & Contributions

Developed as part of an advanced AI mentorship showcase. Contributions are welcome! Feel free to open Pull Requests to introduce features like customized sounds, calendar exports, or flashcard modules.

*Harness the smart way to study!* ⭐ Give this repo a star if you find it helpful!
