import React, { useState, useEffect, useRef } from "react";
import { 
  MessageSquare, 
  Send, 
  Sparkles, 
  Trash2, 
  BookOpen, 
  BrainCircuit, 
  Code,
  Info
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import { ChatMessage } from "../types";

interface AIChatProps {
  chatHistory: ChatMessage[];
  setChatHistory: React.Dispatch<React.SetStateAction<ChatMessage[]>>;
  darkMode: boolean;
}

export default function AIChat({ chatHistory, setChatHistory, darkMode }: AIChatProps) {
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [error, setError] = useState("");

  const chatEndRef = useRef<HTMLDivElement | null>(null);

  // Suggested study topics matching popular courses
  const suggestionChips = [
    { label: "Explain Recursion simply", icon: Code },
    { label: "How to remember Krebs Cycle?", icon: BrainCircuit },
    { label: "Teach me Newton's Second Law", icon: BookOpen },
  ];

  // Auto scroll to latest messages inside the feed container
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory, typing]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    setError("");
    const userMsgText = textToSend.trim();
    setInput("");

    // Create the immediate user message
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      sender: "user",
      text: userMsgText,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setChatHistory((prev) => [...prev, userMessage]);
    setTyping(true);

    try {
      // Communicate with our custom full stack proxy route
      const apiBase = (import.meta as any).env?.VITE_API_BASE_URL || "";
      let replyText = "";

      try {
        const response = await fetch(`${apiBase}/api/chat`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: userMsgText,
            history: chatHistory, // Provide history so the model can recall conversational context!
          }),
        });

        if (response.ok) {
          const data = await response.json();
          if (data.error) throw new Error(data.error);
          replyText = data.reply;
        } else {
          throw new Error("HTTP error");
        }
      } catch (fetchErr) {
        // Fallback Client-Side Simulation for Static GitHub Pages hosting!
        console.warn("API Server proxy unreachable. Activating Autonomous Sandbox Tutor Mode.", fetchErr);
        
        const textLower = userMsgText.toLowerCase();
        if (textLower.includes("hello") || textLower.includes("hi ") || textLower.includes("hey")) {
          replyText = `### Hello there, scholar! 👋 
Welcome to **Autonomous Sandbox Tutor Mode**! Since your Study Buddy is running on a static site host (like GitHub Pages) without an active Express API back-end, I have initialized automatically to support your learning.

How can I help you today? I can:
1. Explain **React State vs. raw DOM manipulation**.
2. Suggest optimal workflows for the **Pomodoro time cycles**.
3. Recommend structural layouts for your **student study portfolio**.`;
        } else if (textLower.includes("react") || textLower.includes("state") || textLower.includes("dom") || textLower.includes("coding")) {
          replyText = `### React State & DOM Architecture 💻
In traditional frontend programming, updating the UI requires direct, expensive browser operations:
\`\`\`javascript
// Raw DOM update
const heading = document.getElementById("title");
heading.innerText = "New Goal Achieved!";
\`\`\`

In **React**, we use a declarative approach with **Virtual DOM diffing**:
\`\`\`typescript
const [goal, setGoal] = useState("Studying React States");
// Updating state automatically re-renders relevant elements!
setGoal("Mastered!"); 
\`\`\`
Since React controls updates via fiber trees, it scales flawlessly without manually traversing screen coordinates.`;
        } else if (textLower.includes("math") || textLower.includes("science") || textLower.includes("physics") || textLower.includes("equation")) {
          replyText = `### Physical Science & Math Analogy 🪐
Let's analyze the **Euler-Lagrange Equation** in classical mechanics:
$$\\frac{d}{dt} \\left( \\frac{\\partial L}{\\partial \\dot{q}_i} \\right) - \\frac{\\partial L}{\\partial q_i} = 0$$

Where $L = T - V$ is the Lagrangian (Kinetic energy minus Potential energy).
* **Connection**: This is incredibly similar to your smart **study habit loops**:
  1. **Kinetic Energy ($T$)**: Active focus bursts on the Pomodoro desk cycle.
  2. **Potential Energy ($V$)**: Quiet structured downtime during restorative breaks.
Maximizing your academic growth paths means optimizing the transitions between these dual energy states!`;
        } else {
          replyText = `### Tutor Advice: "${userMsgText}" 🧠
*Your query has been processed by our **Static Sandbox Engine**:*

Great prompt! To excel in this subject, I recommend following this structured study cycle:
1. ⏰ **Focus Trigger**: Fire up the **Pomodoro Timer** in the header tab to secure a distraction-free 25-minute loop.
2. 📝 **Note Synthesis**: Hop to the **Notes Synthesizer** tab to summarize details as you learn.
3. 🎓 **Self-Quiz**: Take a quick review test on the **Quiz Arena** tab to solidify your memory retention.
4. 📈 **Track Progress**: Inspect your live study streaks inside the local **Analytics Dashboard** to maintain momentum!`;
        }
        
        // Add subtle indicator that it was generated locally in browser console/toast
        setError("🌐 Running in Static Offline Sandbox Mode (Express Server is bypassed).");
      }

      const aiMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: "ai",
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };

      setChatHistory((prev) => [...prev, aiMessage]);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to retrieve student suggestions.");
    } finally {
      setTyping(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(input);
  };

  const handleClearHistory = () => {
    if (confirm("Are you sure you want to clear your tutoring conversation?")) {
      setChatHistory([]);
      setError("");
    }
  };

  return (
    <div className="space-y-6">
      {/* Educational Banner */}
      <div className={`p-4 rounded-xl flex items-start gap-3 border text-xs leading-relaxed ${
        darkMode ? "bg-slate-900/60 border-slate-800 text-slate-300" : "bg-blue-50/50 border-blue-100 text-slate-600"
      }`}>
        <Info className="text-blue-500 shrink-0 mt-0.5" size={16} />
        <div>
          <span className="font-bold text-blue-600 block mb-1">Beginner Coding Mentor Tip: Handling Async API Feeds inside Arrays</span>
          Whenever the student sends a message, we create a structured Javascript object and append it to our state array (<code className="font-mono text-purple-600 bg-purple-100 dark:bg-purple-900/30 px-1 rounded">chatHistory</code>). To preserve context, our Express/Typescript API route grabs the previous items in the array, packs them for the Gemini system model, and streams back the relevant response context, preserving real conversations!
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left Side: Rapid Study Suggestion Panel */}
        <div className="space-y-4 lg:col-span-1">
          <div className={`p-5 rounded-2xl border ${
            darkMode ? "glass-panel-dark" : "glass-panel"
          }`}>
            <h4 className="font-bold text-sm mb-1 text-slate-400 capitalize">Study Suggestion Prompts</h4>
            <p className="text-[11px] text-slate-500 mb-4">Click any prompt pill on the dashboard to immediately ask your AI study mentor:</p>

            <div className="space-y-2">
              {suggestionChips.map((chip, index) => {
                const Icon = chip.icon;
                return (
                  <button
                    key={index}
                    onClick={() => handleSendMessage(chip.label)}
                    className={`w-full text-left p-3 rounded-xl border text-xs flex items-center gap-2.5 transition cursor-pointer ${
                      darkMode 
                        ? "bg-slate-900/60 border-slate-850 hover:bg-slate-900 hover:border-slate-700 text-slate-300" 
                        : "bg-white border-slate-150 hover:bg-slate-50 hover:border-slate-300 text-slate-700"
                    }`}
                  >
                    <Icon className="text-indigo-500 shrink-0" size={14} />
                    <span className="truncate">{chip.label}</span>
                  </button>
                );
              })}
            </div>

            {chatHistory.length > 0 && (
              <button
                onClick={handleClearHistory}
                className="w-full mt-6 py-2 rounded-xl text-xs font-semibold border-2 border-rose-500/20 text-rose-500 hover:bg-rose-500/5 transition flex items-center justify-center gap-1 cursor-pointer"
              >
                <Trash2 size={13} /> Clear Tutor History
              </button>
            )}
          </div>
        </div>

        {/* Right Side: Primary Chat Canvas */}
        <div className="lg:col-span-3">
          <div className={`rounded-2xl border flex flex-col h-[520px] shadow-sm relative overflow-hidden ${
            darkMode ? "glass-panel-dark" : "glass-panel"
          }`}>
            {/* Thread Header */}
            <div className={`px-5 py-4 border-b flex items-center justify-between bg-inherit z-10 ${
              darkMode ? "border-slate-800" : "border-slate-100"
            }`}>
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-500 flex items-center justify-center font-bold text-sm">
                  AI
                </div>
                <div>
                  <span className="font-bold text-sm block">Live Tutoring Terminal</span>
                  <span className="text-[10px] text-slate-400 font-mono">POWERED BY GEMINI 3.5 FLASH • SECURE PROXY</span>
                </div>
              </div>
            </div>

            {/* Error Message bar banner */}
            {error && (
              <div className="bg-rose-500/10 border-b border-rose-500/20 text-rose-600 dark:text-rose-450 px-5 py-2 text-xs font-semibold flex items-center justify-between">
                <span>{error}</span>
                <span className="cursor-pointer underline" onClick={() => setError("")}>dismiss</span>
              </div>
            )}

            {/* Empty Context State mockup */}
            {chatHistory.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-6">
                <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800/40 text-slate-400 flex items-center justify-center mb-4">
                  <MessageSquare size={20} />
                </div>
                <h4 className="font-bold text-base">Knowledge Discovery Hub</h4>
                <p className="text-xs text-slate-400 mt-1 max-w-xs leading-relaxed">
                  Ask homework queries, analyze paragraphs, generate practice tests, or learn coding structures step-by-step with your virtual private study buddy!
                </p>
              </div>
            ) : (
              /* Message logs viewport */
              <div className="flex-1 overflow-y-auto p-5 space-y-4">
                {chatHistory.map((msg) => {
                  const isUser = msg.sender === "user";
                  return (
                    <div
                      key={msg.id}
                      className={`flex ${isUser ? "justify-end" : "justify-start"} animate-fade-in`}
                    >
                      <div className={`max-w-[85%] rounded-2xl p-4 text-xs md:text-sm shadow-xs ${
                        isUser
                          ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-br-xs"
                          : darkMode
                            ? "bg-slate-900 border border-slate-800 text-slate-200 rounded-bl-xs"
                            : "bg-slate-50 border border-slate-150 text-slate-800 rounded-bl-xs"
                      }`}>
                        {/* Conversation Header */}
                        <div className="flex items-center justify-between gap-6 mb-1 text-[10px] font-semibold text-slate-400">
                          <span>{isUser ? "You (Student)" : "AI Study Buddy"}</span>
                          <span>{msg.timestamp}</span>
                        </div>

                        {/* Text parsing with Markdown */}
                        {isUser ? (
                          <p className="whitespace-pre-wrap leading-relaxed">{msg.text}</p>
                        ) : (
                          <div className="prose dark:prose-invert prose-xs leading-relaxed max-w-none text-slate-200">
                            <ReactMarkdown
                              components={{
                                h1: ({node, ...props}) => <h1 className="text-sm font-bold text-slate-900 dark:text-white mt-2 mb-1" {...props} />,
                                h2: ({node, ...props}) => <h2 className="text-xs font-bold text-slate-800 dark:text-slate-200 mt-2 mb-1" {...props} />,
                                p: ({node, ...props}) => <p className="mb-2 leading-relaxed" {...props} />,
                                ul: ({node, ...props}) => <ul className="list-disc pl-4 mb-2 space-y-1" {...props} />,
                                ol: ({node, ...props}) => <ol className="list-decimal pl-4 mb-2 space-y-1" {...props} />,
                                code({className, children, ...props}) {
                                  return (
                                    <code className="font-mono text-xs text-indigo-600 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/40 px-1 rounded" {...props}>
                                      {children}
                                    </code>
                                  );
                                }
                              }}
                            >
                              {msg.text}
                            </ReactMarkdown>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}

                {/* Animated Typing Bubble for AI Responses */}
                {typing && (
                  <div className="flex justify-start animate-pulse">
                    <div className={`p-4 rounded-2xl rounded-bl-xs shadow-xs border ${
                      darkMode ? "bg-slate-900 border-slate-800" : "bg-slate-50 border-slate-150"
                    }`}>
                      <div className="flex items-center gap-1.5 py-1">
                        <div className="w-2 h-2 rounded-full bg-indigo-500 animate-bounce [animation-delay:-0.3s]" />
                        <div className="w-2 h-2 rounded-full bg-indigo-500 animate-bounce [animation-delay:-0.15s]" />
                        <div className="w-2 h-2 rounded-full bg-indigo-500 animate-bounce" />
                      </div>
                    </div>
                  </div>
                )}
                
                <div ref={chatEndRef} />
              </div>
            )}

            {/* Input submission row */}
            <form onSubmit={handleSubmit} className={`p-4 border-t sticky bottom-0 bg-inherit ${
              darkMode ? "border-slate-800" : "border-slate-150"
            }`}>
              <div className="flex gap-2.5">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask a study question... (e.g., Explain Big O notation or help with biology)"
                  className={`flex-1 px-4 py-3 rounded-xl border text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-500/30 transition ${
                    darkMode 
                      ? "bg-slate-900/80 border-slate-800 text-white placeholder-slate-500 focus:border-indigo-600" 
                      : "bg-white border-slate-200 text-slate-800 placeholder-slate-400 focus:border-indigo-500"
                  }`}
                  disabled={typing}
                />
                
                <button
                  type="submit"
                  disabled={typing || !input.trim()}
                  className={`bg-indigo-600 hover:bg-indigo-500 text-white px-5 rounded-xl shadow-md flex items-center justify-center transition cursor-pointer ${
                    typing || !input.trim() ? "opacity-55 cursor-not-allowed" : ""
                  }`}
                  title="Send message"
                >
                  <Send size={16} />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
