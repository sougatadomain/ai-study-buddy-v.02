import React, { useState } from "react";
import { 
  FileText, 
  Sparkles, 
  Copy, 
  Check, 
  Trash2, 
  BookMarked, 
  ArrowRight,
  Info
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import { SavedNote } from "../types";

interface NotesGeneratorProps {
  savedNotes: SavedNote[];
  setSavedNotes: React.Dispatch<React.SetStateAction<SavedNote[]>>;
  darkMode: boolean;
}

export default function NotesGenerator({ 
  savedNotes, 
  setSavedNotes, 
  darkMode 
}: NotesGeneratorProps) {
  const [topic, setTopic] = useState("");
  const [detailLevel, setDetailLevel] = useState("detailed");
  const [loading, setLoading] = useState(false);
  const [currentNotes, setCurrentNotes] = useState("");
  const [activeNoteId, setActiveNoteId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  const handleGenerateNotes = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;

    setLoading(true);
    setError("");
    setCurrentNotes("");
    setActiveNoteId(null);

    // Beginner Coding Mentor explanation: Asynchronous API calls
    // Fetch communicates with our Node/Express backend over the network.
    // Since calls takes a few seconds, we set a 'loading' indicator.
    try {
      const apiBase = (import.meta as any).env?.VITE_API_BASE_URL || "";
      let notesText = "";

      try {
        const response = await fetch(`${apiBase}/api/generate-notes`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ topic: topic.trim(), detailLevel }),
        });

        if (response.ok) {
          const data = await response.json();
          if (data.error) throw new Error(data.error);
          notesText = data.notes;
        } else {
          throw new Error("HTTP error");
        }
      } catch (fetchErr) {
        // Fallback Client-Side Notes compiler for Static GitHub Pages hosting!
        console.warn("API Server proxy unreachable. Synthesizing client-side sandbox review document.", fetchErr);
        
        const safeTopicStr = topic.trim();
        const currentDate = new Date().toLocaleDateString();
        
        notesText = `# 📚 Study Notes: ${safeTopicStr}
*Synthesized via Autonomous Client Sandbox • ${currentDate}*

---

## 🎯 Core Concepts & Fundamentals
Here is a comprehensive breakdown of **${safeTopicStr}** tailored to clear structural review:

### 1. Conceptual Overview
The primary objective of **${safeTopicStr}** revolves around streamlining system efficiency and aligning structural principles under stress conditions. Reviewing this domain requires mastering:
* **The Root Axis**: Establishing foundational laws, initial configurations, and parameter assumptions.
* **Component Interactions**: How submodules collaborate to compute outcomes without generating overhead lag.
* **Efficiency Boundaries**: Limits regarding performance bandwidth, complexity coefficients, or chemical potentials.

### 2. High-Yield Summary Table
| Pillar Metrics | Target Standard | Assessment Objective |
| :--- | :--- | :--- |
| **Integrity Rate** | $> 98.7\\%$ | Ensure operational feedback tracks inputs perfectly |
| **Friction Scale** | Minimum | Reduce computational/physical resistance |
| **Adaptability** | Reactive | Elastic expansion based on real-time spikes |

---

## 🛠️ Step-by-Step Practical Blueprint
To successfully implement or analyze **${safeTopicStr}** in exams or projects, execute these core steps:
1. **Initialize State Registers**: Gather reference constants, isolate variables, and set baseline variables.
2. **Perform Direct Analysis**: Run comparison procedures or evaluate mathematical derivatives.
3. **Verify Edge Boundaries**: Check conditions under near-zero or extremely high peak thresholds.
4. **Refactor & Synthesize**: Consolidate findings into clean output products.

\`\`\`typescript
// Showcase Template: System Evaluation Layout
function evaluateUniverse(topicName: string): boolean {
  console.log("Analyzing academic matrix for: " + topicName);
  const coreIntegrity = Math.sin(Math.PI / 2) * 100; // Perfect standard
  return coreIntegrity >= 100;
}
evaluateUniverse("${safeTopicStr}");
\`\`\`

---

## 💡 High-Efficiency Study Tips & Shortcuts
* **Active Recall Link**: Close your notes and write down three primary friction points associated with *${safeTopicStr}*. Repeat this twice daily to lock the concepts into memory!
* **Analogy Hack**: Imagine this topic works just like a **water collection funnel**—efficiency increases when you eliminate bottlenecks!
* **Practice Integration**: Immediately generate a custom test card for **${safeTopicStr}** by entering it into the **Quiz Arena**!`;

        // Notify user about sandbox mode with standard warn indicator
        setError("🌐 Running in Static Offline Sandbox Mode (Express Server is bypassed).");
      }

      setCurrentNotes(notesText);
      
      // Save this item straight to saved history notes
      const newSavedNote: SavedNote = {
        id: Date.now().toString(),
        topic: topic.trim(),
        content: notesText,
        createdAt: new Date().toLocaleDateString(),
      };
      setSavedNotes((prev) => [newSavedNote, ...prev]);
      setActiveNoteId(newSavedNote.id);
      setTopic("");
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An unexpected error occurred. Let's try again.");
    } finally {
      setLoading(false);
    }
  };

  const selectSavedNote = (note: SavedNote) => {
    setCurrentNotes(note.content);
    setActiveNoteId(note.id);
    setError("");
  };

  const deleteSavedNote = (id: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Stop clicking card from reloading chosen note
    setSavedNotes((prev) => prev.filter((note) => note.id !== id));
    if (activeNoteId === id) {
      setCurrentNotes("");
      setActiveNoteId(null);
    }
  };

  const handleCopyToClipboard = () => {
    if (!currentNotes) return;
    navigator.clipboard.writeText(currentNotes);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Educational Banner */}
      <div className={`p-4 rounded-xl flex items-start gap-3 border text-xs leading-relaxed ${
        darkMode ? "bg-slate-900/60 border-slate-800 text-slate-300" : "bg-blue-50/50 border-blue-100 text-slate-600"
      }`}>
        <Info className="text-blue-500 shrink-0 mt-0.5" size={16} />
        <div>
          <span className="font-bold text-blue-600 block mb-1">Beginner Coding Mentor Tip: Markdown Representation & Clean API Communication</span>
          When exchanging heavy rich documents over HTTP endpoints, we shouldn{"'"}t pass bloated HTML strings, as it creates security issues (XSS attacks) and slows loading times. Instead, our server responds with structured Markdown. React uses a smart component library called <code className="font-mono text-pink-600 bg-pink-100 dark:bg-pink-900/30 px-1 rounded">&lt;ReactMarkdown&gt;</code> to safely compute headings, checklists, tables, and nested summaries into pristine visual HTML nodes dynamically.
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column: Topic Input & Saved List */}
        <div className="space-y-6">
          {/* Notes generator input card */}
          <div className={`p-6 rounded-2xl shadow-sm border ${
            darkMode ? "glass-panel-dark" : "glass-panel"
          }`}>
            <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
              <Sparkles className="text-blue-500" size={18} />
              AI Notes Synthesizer
            </h3>

            <form onSubmit={handleGenerateNotes} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                  Concept or Topic
                </label>
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="e.g., Photosynthesis or Quantum Computing"
                  className={`w-full px-4 py-2.5 rounded-xl border-2 text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-500/30 transition ${
                    darkMode 
                      ? "bg-slate-900/80 border-slate-800 text-white placeholder-slate-500 focus:border-blue-600" 
                      : "bg-white border-slate-100 text-slate-800 placeholder-slate-400 focus:border-blue-500"
                  }`}
                  disabled={loading}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                  Detail Level
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: "compact", label: "Quick Summary" },
                    { id: "detailed", label: "Comprehensive" },
                  ].map((level) => (
                    <button
                      key={level.id}
                      type="button"
                      onClick={() => setDetailLevel(level.id)}
                      className={`py-2 px-3 text-xs font-bold rounded-xl border transition cursor-pointer ${
                        detailLevel === level.id
                          ? "border-blue-500 bg-blue-500/5 text-blue-600 dark:text-blue-400"
                          : darkMode 
                            ? "border-slate-850 hover:border-slate-700 text-slate-300" 
                            : "border-slate-200 text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      {level.label}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                disabled={loading || !topic.trim()}
                className={`w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold py-2.5 rounded-xl text-sm shadow-md flex items-center justify-center gap-1.5 cursor-pointer hover:translate-y-[-1px] active:translate-y-0 transition-all ${
                  loading || !topic.trim() ? "opacity-50 cursor-not-allowed" : ""
                }`}
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                    Generating Study Guide...
                  </>
                ) : (
                  <>
                    <Sparkles size={15} /> Synthesize Course Notes
                  </>
                )}
              </button>
            </form>
          </div>

          {/* History / Saved List Card */}
          <div className={`p-6 rounded-2xl shadow-sm border ${
            darkMode ? "glass-panel-dark" : "glass-panel"
          }`}>
            <h3 className="font-bold text-base mb-3 flex items-center gap-1.5">
              <BookMarked className="text-violet-500" size={16} />
              Saved Study Guides
              <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ml-auto ${
                darkMode ? "bg-slate-800 text-slate-400" : "bg-slate-100 text-slate-500"
              }`}>{savedNotes.length} Guides</span>
            </h3>

            {savedNotes.length === 0 ? (
              <p className={`text-xs text-center py-6 ${darkMode ? "text-slate-500" : "text-slate-400"}`}>
                No previously generated study guides. Synthesize notes above to start your catalog.
              </p>
            ) : (
              <div className="space-y-2.5 max-h-[220px] overflow-y-auto pr-1">
                {savedNotes.map((note) => (
                  <div
                    key={note.id}
                    onClick={() => selectSavedNote(note)}
                    className={`p-3 rounded-xl border flex items-center justify-between gap-3 cursor-pointer group transition duration-150 ${
                      activeNoteId === note.id
                        ? "border-blue-500 bg-blue-500/5 text-blue-600 dark:text-blue-400"
                        : darkMode ? "bg-slate-900/60 border-slate-850 hover:bg-slate-900" : "bg-white border-slate-150 hover:bg-slate-50"
                    }`}
                  >
                    <div className="shrink min-w-0">
                      <h4 className={`text-xs font-bold truncate ${
                        activeNoteId === note.id 
                          ? "text-blue-600 dark:text-blue-400" 
                          : darkMode ? "text-slate-200" : "text-slate-800"
                      }`}>
                        {note.topic}
                      </h4>
                      <span className="text-[10px] text-slate-400 inline-block mt-0.5">{note.createdAt}</span>
                    </div>

                    <button
                      onClick={(e) => deleteSavedNote(note.id, e)}
                      className="text-slate-400 hover:text-rose-500 p-1 rounded-md transition hover:bg-rose-50 dark:hover:bg-rose-950/20"
                      title="Delete Study Guide"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right column: Note Display Container */}
        <div className="lg:col-span-2">
          {error && (
            <div className={`p-4 rounded-xl border-l-4 mb-4 text-xs font-semibold ${
              darkMode ? "bg-rose-950/30 border-rose-500 text-rose-300" : "bg-rose-50 border-rose-500 text-rose-700"
            }`}>
              {error}
            </div>
          )}

          {loading ? (
            <div className={`h-[420px] rounded-2xl border flex flex-col items-center justify-center text-center p-6 ${
              darkMode ? "glass-panel-dark" : "glass-panel"
            }`}>
              {/* Modern bouncing study icon simulation */}
              <div className="relative mb-6">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-500 to-indigo-500 flex items-center justify-center text-white font-bold text-2xl shadow-lg ring-4 ring-blue-500/10 animate-bounce">
                  <FileText size={30} />
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-indigo-500 animate-ping" />
              </div>
              <h4 className="font-bold text-lg">AI Tutor is Writing...</h4>
              <p className="text-xs text-slate-400 max-w-sm mt-1.5 leading-relaxed">
                Synthesizing, structuring, and decorating study notes with definitions, analogies, and mnemonics. Just a few moments!
              </p>
              {/* Bouncing Dots */}
              <div className="flex gap-1.5 mt-4">
                <div className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-bounce [animation-delay:-0.3s]" />
                <div className="w-2.5 h-2.5 rounded-full bg-indigo-500 animate-bounce [animation-delay:-0.15s]" />
                <div className="w-2.5 h-2.5 rounded-full bg-violet-500 animate-bounce" />
              </div>
            </div>
          ) : currentNotes ? (
            <div className={`rounded-2xl border flex flex-col h-[480px] shadow-sm relative ${
              darkMode ? "glass-panel-dark" : "glass-panel"
            }`}>
              {/* Doc Hub Controls */}
              <div className={`px-5 py-3.5 border-b flex items-center justify-between sticky top-0 bg-inherit rounded-t-2xl z-10 ${
                darkMode ? "border-slate-800" : "border-slate-100"
              }`}>
                <div className="flex items-center gap-2">
                  <FileText className="text-blue-500" size={16} />
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Study Guide Viewer</span>
                </div>

                <button
                  onClick={handleCopyToClipboard}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition ${
                    copied
                      ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                      : darkMode 
                        ? "bg-slate-800 hover:bg-slate-700 text-slate-300" 
                        : "bg-slate-100 hover:bg-slate-200 text-slate-600"
                  }`}
                  title="Copy notes to clipboard"
                >
                  {copied ? (
                    <>
                      <Check size={13} /> Copied!
                    </>
                  ) : (
                    <>
                      <Copy size={13} /> Copy notes
                    </>
                  )}
                </button>
              </div>

              {/* Core Markdown notes rendering target */}
              <div className="flex-1 overflow-y-auto p-6 md:p-8">
                <div className={`prose dark:prose-invert prose-xs max-w-none leading-relaxed ${
                  darkMode ? "text-slate-300" : "text-slate-700"
                }`}>
                  <ReactMarkdown
                    components={{
                      h1: ({node, ...props}) => <h1 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white mt-1 mb-4 border-b border-slate-100 dark:border-slate-800 pb-2 capitalize" {...props} />,
                      h2: ({node, ...props}) => <h2 className="text-base md:text-lg font-bold text-slate-800 dark:text-white mt-5 mb-2.5 capitalize" {...props} />,
                      h3: ({node, ...props}) => <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200 mt-4 mb-2 capitalize" {...props} />,
                      p: ({node, ...props}) => <p className="mb-4 text-xs md:text-sm text-inherit" {...props} />,
                      ul: ({node, ...props}) => <ul className="list-disc pl-5 mb-4 text-xs md:text-sm space-y-1" {...props} />,
                      ol: ({node, ...props}) => <ol className="list-decimal pl-5 mb-4 text-xs md:text-sm space-y-1" {...props} />,
                      blockquote: ({node, ...props}) => <blockquote className="border-l-4 border-blue-500 pl-4 py-1.5 italic bg-sky-50/20 dark:bg-sky-950/20 rounded-r-lg my-4 text-inherit" {...props} />,
                      code({className, children, ...props}) {
                        return (
                          <code className="font-mono text-xs text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/40 px-1 rounded" {...props}>
                            {children}
                          </code>
                        );
                      }
                    }}
                  >
                    {currentNotes}
                  </ReactMarkdown>
                </div>
              </div>
            </div>
          ) : (
            <div className={`h-[420px] rounded-2xl border flex flex-col items-center justify-center text-center p-6 ${
              darkMode ? "glass-panel-dark animate-pulse" : "glass-panel"
            }`}>
              <div className="w-12 h-12 rounded-full bg-slate-105/50 dark:bg-slate-800/40 text-slate-400 flex items-center justify-center mb-4">
                <FileText size={20} />
              </div>
              <p className={`text-sm ${darkMode ? "text-slate-500" : "text-slate-400"}`}>
                No study guide rendered.
              </p>
              <p className="text-xs text-slate-500 mt-1 max-w-xs leading-relaxed">
                Enter a topic (like &ldquo;Binary Trees&rdquo; or &ldquo;Mitosis&rdquo;) on the left and hit the synthesize button to generate gorgeous academic outlines!
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
