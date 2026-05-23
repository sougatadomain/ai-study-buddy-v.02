import React from "react";
import { 
  BookOpen, 
  Github, 
  Linkedin, 
  Globe, 
  Compass, 
  Code, 
  Database, 
  Layers, 
  Server,
  Terminal,
  Cpu,
  Bookmark,
  Share2
} from "lucide-react";

interface MentorGuideProps {
  darkMode: boolean;
}

export default function MentorGuide({ darkMode }: MentorGuideProps) {
  
  // LinkedIn caption template code snippet
  const linkedinTemplate = `🚀 I've just launched "AI Study Buddy" – a complete full-stack web application designed to help students study smarter!

Built on top of a lightning-fast React application and powered by an Express proxy server with Gemini API integration, this app brings together several smart study systems:
🔥 Study State Planner: Task workflows capturing and persisting study goals.
☕ Pomodoro Circle Timer: Custom audio oscillators built entirely in JavaScript to guide study cycles.
📝 Notes Generator: AI-driven structured Markdown summary generator.
🎓 Quiz Arena: Custom JSON-schema MCQ quiz evaluator.

🛠️ Tech Stack:
• Frontend: React 19, TypeScript, Tailwind CSS, Lucide Icons, React Markdown
• Backend: Node.js, Express, @google/genai SDK
• Persistence: LocalStorage API

This project allowed me to unlock deeper mastery of:
✅ Client State Hydration: Safely loading stored values without hydration flicker.
✅ Async API communication: Moving API keys out of client networks to bulletproof Express proxy routes.
✅ Browser Audio synthesizers: Programmatically toggling sine/triangle oscillator waves straight in client code instead of relying on heavy file packages.

👇 Check out the repository below and let me know your thoughts! Include any suggests.
#ReactJS #FullStack #AIStudyBuddy #TypeScript #WebDevelopment #SoftwareEngineering`;

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      {/* Intro Banner */}
      <div className={`p-8 rounded-3xl border relative overflow-hidden ${
        darkMode ? "glass-panel-dark" : "glass-panel"
      }`}>
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="flex items-center gap-3 mb-3">
          <Cpu className="text-blue-500" size={24} />
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-400 font-mono">Academic Portfolio Builder</span>
        </div>
        <h2 className="text-2xl font-black mb-2 bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent">
          Student & Mentorship Companion
        </h2>
        <p className={`text-slate-400 text-sm leading-relaxed max-w-2xl`}>
          Congratulations! You are building a full-stack learning workstation. 
          Use this interactive helper page to digest architectural concepts, review interview explanations, and unpack workflows needed to share your work on LinkedIn, GitHub, or hackathons.
        </p>
      </div>

      {/* Bento Grid: Core Learning Modules */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Module 1: DOM vs React State */}
        <div className={`p-6 rounded-2xl border ${darkMode ? "glass-panel-dark" : "glass-panel"}`}>
          <div className="flex items-center gap-2 mb-3.5">
            <Layers className="text-blue-500" size={18} />
            <h3 className="font-bold text-base">1. DOM Manipulation vs. React State</h3>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed mb-4">
            In standard JavaScript/HTML code, developers manually locate and append nodes:
          </p>
          <pre className="p-3.5 rounded-xl bg-slate-950/80 text-indigo-300 text-[10px] font-mono leading-relaxed mb-4 overflow-x-auto">
{`// Vanilla JS (Document Object Model)
const input = document.getElementById("task");
const list = document.getElementById("list");
const li = document.createElement("li");
li.innerText = input.value;
list.appendChild(li); // Manual Append`}
          </pre>
          <p className="text-xs text-slate-400 leading-relaxed">
            In **React**, we never touch browser coordinates directly. Instead, we declare a JavaScript list variable called <code className="font-mono bg-slate-800 text-pink-400 px-1 rounded">state</code>. When you modify this variable, React{"'"}s <strong>Virtual DOM</strong> computes the updates behind the scenes and aligns the browser instantly!
          </p>
        </div>

        {/* Module 2: Key Security & Proxy routing */}
        <div className={`p-6 rounded-2xl border ${darkMode ? "glass-panel-dark" : "glass-panel"}`}>
          <div className="flex items-center gap-2 mb-3.5">
            <Server className="text-purple-500" size={18} />
            <h3 className="font-bold text-base">2. Why We Use an Express API Proxy</h3>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed mb-4">
            If you embed API keys (like Google Gemini keys) inside active React modules, hackers can open the browser Console Inspect tab and copy them immediately.
          </p>
          <div className="p-3.5 rounded-xl bg-rose-500/5 border border-rose-500/10 text-[11px] leading-relaxed mb-4 text-rose-300">
            <strong>❌ Bad Pattern (Client API calls)</strong>: Communicating directly with Google API from the user{"'"}s browser leaks credentials instantly.
          </div>
          <div className="p-3.5 rounded-xl bg-emerald-500/5 border border-emerald-500/10 text-[11px] leading-relaxed mb-4 text-emerald-300">
            <strong>✅ Good Pattern (Proxy Servers)</strong>: Client ships clean queries to Express route <code className="font-mono text-purple-400">/api/chat</code>. Express matches credentials safely from system environments on Docker containers, queries Google securely, and returns the results.
          </div>
        </div>
      </div>

      {/* GitHub Ready Outlines */}
      <div className={`p-6 md:p-8 rounded-3xl border space-y-6 ${
        darkMode ? "glass-panel-dark" : "glass-panel"
      }`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Github className="text-blue-500" size={22} />
            <h3 className="font-bold text-lg">Portfolio Ready: GitHub Setup</h3>
          </div>
          <span className="text-[10px] uppercase font-mono tracking-wider px-2 py-0.5 rounded bg-slate-800 text-slate-400 font-bold">Recommended Repo Structure</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-slate-400 leading-relaxed">
          <div className="space-y-3">
            <h4 className="font-bold text-slate-200 flex items-center gap-1.5"><Compass size={14} /> Repository File Map</h4>
            <pre className="p-3 bg-slate-950/80 text-teal-400 rounded-xl font-mono text-[10px] overflow-x-auto leading-relaxed">
{`ai-study-buddy/
├── .env.example       # Blank variables guide
├── index.html         # SPA Root
├── package.json       # App scripts
├── tsconfig.json      # TypeScript settings
├── server.ts          # Express Node Proxy
└── src/               # React Code Tree
    ├── App.tsx        # Shell Hub
    ├── main.tsx       # State mounter
    └── components/    # Study Utilities
        ├── Header.tsx
        ├── AIChat.tsx
        └── QuizArena.tsx`}
            </pre>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold text-slate-200 flex items-center gap-1.5"><Terminal size={14} /> Commit Message Ideas</h4>
            <div className="space-y-2 text-[11px]">
              <div className="p-2.5 rounded bg-slate-900/40 border border-slate-800">
                <code className="text-emerald-400 font-mono font-bold block mb-0.5">git commit -m "feat: integrate express api proxy for secure gemini tokens"</code>
                Secures model credentials on container launch layers.
              </div>
              <div className="p-2.5 rounded bg-slate-900/40 border border-slate-800">
                <code className="text-emerald-400 font-mono font-bold block mb-0.5">git commit -m "feat: design pomodoro audio oscillators in client layer"</code>
                Programs organic sine oscillators for browser completion alarms.
              </div>
            </div>

            <h4 className="font-bold text-slate-200 flex items-center gap-1.5">📸 Screenshot Visual Guide</h4>
            <p className="text-[11px]">
              Capture screenshot cards highlighting active study sessions, loaded quiz cards showing correct feedback boxes, and the live stats tracker counting study streaks. Upload them into a <code className="font-mono text-purple-400 bg-slate-800 px-1 rounded">/screenshots</code> folder to build a gorgeous GitHub landing document!
            </p>
          </div>
        </div>
      </div>

      {/* LinkedIn Post Blueprint */}
      <div className={`p-6 md:p-8 rounded-3xl border space-y-4 ${
        darkMode ? "glass-panel-dark" : "glass-panel"
      }`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Linkedin className="text-blue-600" size={22} />
            <h3 className="font-bold text-lg">LinkedIn Professional Spotlight Blueprint</h3>
          </div>
          <button
            onClick={() => {
              navigator.clipboard.writeText(linkedinTemplate);
              alert("💼 Scholar template copied! Paste directly into LinkedIn edits.");
            }}
            className="flex items-center gap-1.5 px-3 py-1 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-semibold cursor-pointer transition shadow-sm"
          >
            <Share2 size={13} /> Copy Template
          </button>
        </div>
        <p className="text-xs text-slate-400 leading-relaxed">
          Recruiters browse social channels looking for builders who explain technical choices clearly. We{"'"}ve pre-structured a high-retention LinkedIn spotlight post explaining how you configured this applet. Paste it to highlight your mastery:
        </p>
        <div className="relative">
          <pre className="p-4 rounded-xl bg-slate-950/80 text-indigo-200 text-[10px] font-mono leading-relaxed max-h-[160px] overflow-y-auto select-all">
            {linkedinTemplate}
          </pre>
          <div className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-slate-950/90 to-transparent pointer-events-none rounded-b-xl" />
        </div>
      </div>

      {/* Deployment Workflows */}
      <div className={`p-6 md:p-8 rounded-3xl border space-y-6 ${
        darkMode ? "glass-panel-dark" : "glass-panel"
      }`}>
        <div className="flex items-center gap-2">
          <Globe className="text-emerald-500" size={22} />
          <h3 className="font-bold text-lg">One-Click Multi-Hosting Guide</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-slate-400 leading-relaxed">
          <div className="space-y-3.5">
            <h4 className="font-bold text-slate-200 flex items-center gap-1.5"><Layers className="text-purple-500" size={14} /> Client-Only (GitHub Pages)</h4>
            <p className="text-[11px]">
              If you want to host your app on <strong>GitHub Pages</strong> for free:
            </p>
            <ol className="list-decimal pl-4 text-[11px] space-y-1.5">
              <li>Initialize local repo: <code className="font-mono bg-slate-800 text-slate-300 px-1 rounded">git init && git add .</code>.</li>
              <li>Publish to GitHub Web repositories.</li>
              <li>Add standard GitHub Action or use static builds in <code className="font-mono bg-slate-800 text-slate-300 px-1 rounded">dist</code>.</li>
              <li>
                ⚠️ Learn warning details: Since GitHub Pages operates static servers, server proxy logic in <code className="font-mono bg-slate-800 text-slate-300 px-1.5 rounded">server.ts</code> won{"'"}t execute. Real server routers require Render, Heroku, or Cloud Run containers.
              </li>
            </ol>
          </div>

          <div className="space-y-3.5">
            <h4 className="font-bold text-slate-200 flex items-center gap-1.5"><Layers className="text-blue-500" size={14} /> Full-Stack Containers (Render / Vercel Serverless)</h4>
            <p className="text-[11px]">
              To deploy both the React client and Express API proxy as one product:
            </p>
            <ol className="list-decimal pl-4 text-[11px] space-y-1.5">
              <li>Import your GitHub workspace into **Render.com** (Web Service).</li>
              <li>Select **Node.js** runtime enviroment.</li>
              <li>Configure compile triggers: Build command: <code className="font-mono bg-slate-800 text-slate-300 px-1 rounded">npm run build</code>, Start command: <code className="font-mono bg-slate-800 text-slate-300 px-1 rounded">npm start</code>.</li>
              <li>Add Environment variables: Supply your secure <code className="font-mono bg-slate-800 text-rose-400 px-1 rounded">GEMINI_API_KEY</code> token inside Render secrets dashboards. Live deployment connects immediately!</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
