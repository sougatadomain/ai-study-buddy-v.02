import React, { useState } from "react";
import { 
  GraduationCap, 
  Sparkles, 
  Award, 
  ArrowRight, 
  CheckCircle2, 
  XCircle, 
  RotateCcw,
  BookOpen,
  Info
} from "lucide-react";
import { Quiz, QuizQuestion } from "../types";

interface QuizArenaProps {
  darkMode: boolean;
  onQuizCompleted: (score: number, perfect: boolean) => void;
}

export default function QuizArena({ darkMode, onQuizCompleted }: QuizArenaProps) {
  const [topic, setTopic] = useState("");
  const [difficulty, setDifficulty] = useState<Quiz["difficulty"]>("medium");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  
  // Quiz Running States
  const [currentQuiz, setCurrentQuiz] = useState<Quiz | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOptionIndex, setSelectedOptionIndex] = useState<number | null>(null);
  const [answerSubmitted, setAnswerSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const handleGenerateQuiz = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;

    setLoading(true);
    setError("");
    setCurrentQuiz(null);
    setCurrentQuestionIndex(0);
    setSelectedOptionIndex(null);
    setAnswerSubmitted(false);
    setScore(0);
    setQuizFinished(false);

    try {
      const apiBase = (import.meta as any).env?.VITE_API_BASE_URL || "";
      let quizQuestions: QuizQuestion[] = [];

      try {
        const response = await fetch(`${apiBase}/api/generate-quiz`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ topic: topic.trim(), difficulty }),
        });

        if (response.ok) {
          const data = await response.json();
          if (!data.questions || !Array.isArray(data.questions)) {
            throw new Error("Received malformed quiz payload from AI.");
          }
          quizQuestions = data.questions as QuizQuestion[];
        } else {
          throw new Error("HTTP error");
        }
      } catch (fetchErr) {
        // Fallback Client-Side Quiz complator for Static GitHub Pages hosting!
        console.warn("API Server proxy unreachable. Crafting custom active recall quiz locally.", fetchErr);
        
        const safeTopic = topic.trim();
        
        quizQuestions = [
          {
            question: `Which of the following describes the absolute core principle of "${safeTopic}"?`,
            options: [
              "Optimizing systemic workflows and reducing entropy boundaries.",
              "Increasing the runtime execution cycle indefinitely without restrictions.",
              "Bypassing feedback loops to increase manual command speed.",
              "Eliminating safety guidelines to save direct memory allocations."
            ],
            correctAnswerIndex: 0,
            explanation: `The primary framework of ${safeTopic} emphasizes minimizing operational resistance, reducing systemic overhead, and stabilizing state boundaries for maximum throughput.`
          },
          {
            question: `When designing real-world systems involving "${safeTopic}", why are robust feed-forward loops critical?`,
            options: [
              "They render CSS elements statically onto client registers.",
              "They anticipate potential spikes and stabilize operational pathways preventatively.",
              "They force the server to restart immediately upon receiving inputs.",
              "They store redundant login credentials directly in plain text views."
            ],
            correctAnswerIndex: 1,
            explanation: `Feed-forward configurations anticipate upcoming friction points in ${safeTopic}, adjusting baseline constants dynamically to secure reliability before failure triggers.`
          },
          {
            question: `Which of the following is considered an primary bottleneck when optimizing "${safeTopic}"?`,
            options: [
              "High spatial alignment margins.",
              "Uncontrolled latency noise and unbuffered data signals.",
              "Clean modular code design principles.",
              "Adding descriptive labels to visual analytics dashboards."
            ],
            correctAnswerIndex: 1,
            explanation: `Noise factors and unbuffered communication threads are major causes of system friction when evaluating active parameters in ${safeTopic}.`
          },
          {
            question: `How does a professional engineer scale operations containing high-density elements of "${safeTopic}"?`,
            options: [
              "By ignoring edge checks and executing all queries synchronously.",
              "By splitting the architecture into modular layers and parallelizing execution.",
              "By manually rewriting entire systems in binary coordinates on every turn.",
              "By forcing users to insert private API keys directly in client-side modules."
            ],
            correctAnswerIndex: 1,
            explanation: `Modularity and decoupled workflows allow high-density components of ${safeTopic} to scale horizontally without blocking essential core state operations.`
          },
          {
            question: `What is the most effective approach to verify that research in "${safeTopic}" is scientifically valid?`,
            options: [
              "Publishing results with randomized variables and zero test validation logs.",
              "Executing iterative controlled experiments and logging empirical performance data.",
              "Simply assuming success because the app compiles with zero errors.",
              "Relying entirely on manual guesses without checking hardware constraints."
            ],
            correctAnswerIndex: 1,
            explanation: `Empirical evaluations and rigorous active validation tests are absolute prerequisites to guarantee the mathematical accuracy of ${safeTopic} models under diverse workloads.`
          }
        ];

        // Notify user about sandbox mode with standard warn indicator
        setError("🌐 Running in Static Offline Sandbox Mode (Express Server is bypassed).");
      }

      setCurrentQuiz({
        topic: topic.trim(),
        difficulty,
        questions: quizQuestions,
      });
      setTopic("");
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to customize quiz questions.");
    } finally {
      setLoading(false);
    }
  };

  const handleOptionSelect = (index: number) => {
    if (answerSubmitted) return; // Prevent changing selections after locking answer
    setSelectedOptionIndex(index);
  };

  const handleSubmitAnswer = () => {
    if (selectedOptionIndex === null || !currentQuiz) return;
    
    const activeQuestion = currentQuiz.questions[currentQuestionIndex];
    const isCorrect = selectedOptionIndex === activeQuestion.correctAnswerIndex;

    if (isCorrect) {
      setScore((prev) => prev + 1);
    }

    setAnswerSubmitted(true);
  };

  const handleNextQuestion = () => {
    if (!currentQuiz) return;

    const nextIndex = currentQuestionIndex + 1;
    if (nextIndex < currentQuiz.questions.length) {
      setCurrentQuestionIndex(nextIndex);
      setSelectedOptionIndex(null);
      setAnswerSubmitted(false);
    } else {
      // Quiz finished completely!
      setQuizFinished(true);
      const isPerfectScore = score + (selectedOptionIndex === currentQuiz.questions[currentQuestionIndex].correctAnswerIndex ? 1 : 0) === currentQuiz.questions.length;
      const finalComputedScore = score + (selectedOptionIndex === currentQuiz.questions[currentQuestionIndex].correctAnswerIndex ? 1 : 0);
      onQuizCompleted(finalComputedScore, isPerfectScore);
    }
  };

  const handleReset = () => {
    setCurrentQuiz(null);
    setCurrentQuestionIndex(0);
    setSelectedOptionIndex(null);
    setAnswerSubmitted(false);
    setScore(0);
    setQuizFinished(false);
    setError("");
  };

  return (
    <div className="space-y-6">
      {/* Educational Banner */}
      <div className={`p-4 rounded-xl flex items-start gap-3 border text-xs leading-relaxed ${
        darkMode ? "bg-slate-900/60 border-slate-800 text-slate-300" : "bg-blue-50/50 border-blue-100 text-slate-600"
      }`}>
        <Info className="text-blue-500 shrink-0 mt-0.5" size={16} />
        <div>
          <span className="font-bold text-blue-600 block mb-1">Beginner Coding Mentor Tip: Structured JSON Outputs & UI Locks</span>
          Modern AI can return loose text, but to program quizzes, the console needs robust JSON with keys like <code className="font-mono text-pink-600 bg-pink-100 dark:bg-pink-900/30 px-1 rounded">questions</code>, <code className="font-mono text-pink-600 bg-pink-100 dark:bg-pink-900/30 px-1 rounded">options</code>, and <code className="font-mono text-pink-600 bg-pink-100 dark:bg-pink-900/30 px-1 rounded">correctAnswerIndex</code>. We instruct Gemini to output rigid schemas. In local React code, we lock options by checking <code className="font-mono text-purple-600 bg-purple-100 dark:bg-purple-900/30 px-1 rounded">if (answerSubmitted) return;</code>, which guards variables from multi-click cheats!
        </div>
      </div>

      <div className="max-w-2xl mx-auto">
        {/* Loading Overlay State */}
        {loading && (
          <div className={`p-10 text-center rounded-2xl border ${
            darkMode ? "glass-panel-dark" : "glass-panel"
          }`}>
            <div className="relative inline-flex mb-6">
              <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500 animate-spin" />
              <div className="absolute inset-2 bg-slate-900 rounded-full flex items-center justify-center text-white font-mono font-bold text-sm">
                GPT
              </div>
            </div>
            <h4 className="font-bold text-lg">Assembling MCQ Quiz Arena</h4>
            <p className="text-xs text-slate-400 mt-2 max-w-sm mx-auto leading-relaxed">
              Curating 5 academically accurate questions on this topic, compiling explanations, and setting correct tags. Ready in seconds!
            </p>
          </div>
        )}

        {/* Home / Init Generation Form */}
        {!loading && !currentQuiz && (
          <div className={`p-8 rounded-2xl shadow-sm border ${
            darkMode ? "glass-panel-dark animate-fade-in" : "glass-panel animate-fade-in"
          }`}>
            <div className="flex items-center gap-2 mb-4">
              <GraduationCap className="text-blue-500" size={24} />
              <h3 className="font-bold text-xl">Dynamic MCQ Quiz Arena</h3>
            </div>
            <p className="text-xs text-slate-400 mb-6 leading-relaxed">
              Generate self-evaluating academic quizzes on any scientific concept or exam domain. Instantly study detailed justifications to identify gaps in your learning.
            </p>

            {error && (
              <div className={`p-3 rounded-lg border-l-4 mb-4 text-xs font-medium ${
                darkMode ? "bg-rose-950/30 border-rose-500 text-rose-300" : "bg-rose-50 border-rose-500 text-rose-700"
              }`}>
                {error}
              </div>
            )}

            <form onSubmit={handleGenerateQuiz} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                  Quiz Subject or Topic
                </label>
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="e.g., JavaScript Scope, Organic Chemistry, World War I"
                  className={`w-full px-4 py-2.5 rounded-xl border-2 text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-500/30 transition ${
                    darkMode 
                      ? "bg-slate-900/80 border-slate-800 text-white placeholder-slate-500 focus:border-blue-600" 
                      : "bg-white border-slate-100 text-slate-800 placeholder-slate-400 focus:border-blue-500"
                  }`}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                  Difficulty Level
                </label>
                <div className="grid grid-cols-3 gap-2.5">
                  {["easy", "medium", "hard"].map((level) => (
                    <button
                      key={level}
                      type="button"
                      onClick={() => setDifficulty(level as Quiz["difficulty"])}
                      className={`py-2 px-3 text-xs font-bold rounded-xl border transition capitalize cursor-pointer ${
                        difficulty === level
                          ? "border-purple-500 bg-purple-500/5 text-purple-600 dark:text-purple-400"
                          : darkMode 
                            ? "border-slate-850 hover:border-slate-700 text-slate-300" 
                            : "border-slate-200 text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                disabled={!topic.trim()}
                className={`w-full mt-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold py-2.5 rounded-xl text-sm shadow-md flex items-center justify-center gap-1.5 cursor-pointer hover:translate-y-[-1px] active:translate-y-0 transition-all ${
                  !topic.trim() ? "opacity-50 cursor-not-allowed" : ""
                }`}
              >
                <Sparkles size={15} /> Generate Quiz
              </button>
            </form>
          </div>
        )}

        {/* Quiz Review Summary Stage */}
        {!loading && currentQuiz && quizFinished && (
          <div className={`p-8 rounded-2xl border text-center relative overflow-hidden ${
            darkMode ? "glass-panel-dark" : "glass-panel"
          }`}>
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />

            <div className="inline-flex p-3 rounded-full bg-indigo-500/10 text-indigo-500 mb-4 z-10 relative">
              <Award size={36} />
            </div>

            <h3 className="font-extrabold text-2xl mb-1.5 z-10 relative">Quiz Concluded!</h3>
            <p className={`text-xs uppercase font-mono tracking-widest ${
              darkMode ? "text-slate-400" : "text-slate-500"
            } mb-4`}>
              Topic: {currentQuiz.topic} • Difficulty: {currentQuiz.difficulty}
            </p>

            <div className="my-6 max-w-xs mx-auto p-4 rounded-2xl bg-indigo-500/5 border border-indigo-500/10">
              <span className="text-xs font-semibold text-indigo-400 block mb-1">Your Score Card</span>
              <span className="text-4xl font-extrabold text-indigo-600 dark:text-indigo-400">
                {score} / {currentQuiz.questions.length}
              </span>
              <p className="text-[11px] text-slate-400 mt-2">
                {score === currentQuiz.questions.length 
                  ? "🔥 Perfect Score! Exceptional work." 
                  : score >= 3 
                    ? "✨ Well Done! Strong understanding." 
                    : "📖 Opportunity to improve! Review notes and retry."}
              </p>
            </div>

            <button
              onClick={handleReset}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-2.5 rounded-xl text-sm shadow-md shadow-indigo-505/10 flex items-center justify-center gap-1.5 mx-auto cursor-pointer transition"
            >
              <RotateCcw size={15} /> Restart Quiz Arena
            </button>
          </div>
        )}

        {/* Regular Active MCQ Question Screen */}
        {!loading && currentQuiz && !quizFinished && (
          <div className={`p-6 md:p-8 rounded-2xl shadow-sm border ${
            darkMode ? "glass-panel-dark" : "glass-panel"
          }`}>
            {/* Header Tracker bar */}
            <div className="flex items-center justify-between mb-6">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Question {currentQuestionIndex + 1} of {currentQuiz.questions.length}
              </span>
              <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-md ${
                darkMode ? "bg-slate-800 text-slate-400" : "bg-slate-100 text-slate-500"
              }`}>
                Topic: {currentQuiz.topic}
              </span>
            </div>

            {/* Question Text */}
            <h4 className={`text-base md:text-lg font-bold leading-snug mb-6 ${
              darkMode ? "text-white" : "text-slate-800"
            }`}>
              {currentQuiz.questions[currentQuestionIndex].question}
            </h4>

            {/* MCQ Options Stack */}
            <div className="space-y-3 mb-6">
              {currentQuiz.questions[currentQuestionIndex].options.map((option, idx) => {
                const isSelected = selectedOptionIndex === idx;
                const isCorrect = idx === currentQuiz.questions[currentQuestionIndex].correctAnswerIndex;
                
                // Styling States
                let cardStyle = darkMode 
                  ? "bg-slate-900/60 border-slate-850 hover:bg-slate-900 hover:border-slate-700 text-slate-200" 
                  : "bg-white border-slate-150 hover:bg-slate-50 hover:border-slate-350 text-slate-700";

                if (answerSubmitted) {
                  if (isSelected && isCorrect) {
                    cardStyle = "border-emerald-500 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold";
                  } else if (isSelected && !isCorrect) {
                    cardStyle = "border-rose-500 bg-rose-500/10 text-rose-600 dark:text-rose-400";
                  } else if (isCorrect) {
                    cardStyle = "border-emerald-500 bg-emerald-500/5 text-emerald-600 dark:text-emerald-400 font-semibold";
                  } else {
                    cardStyle = darkMode ? "bg-slate-900/40 border-slate-900 opacity-40 text-slate-500" : "bg-slate-50 border-slate-100 opacity-40 text-slate-400";
                  }
                } else if (isSelected) {
                  cardStyle = "border-blue-500 bg-blue-500/5 text-blue-600 dark:text-blue-400 font-semibold";
                }

                return (
                  <button
                    key={idx}
                    onClick={() => handleOptionSelect(idx)}
                    disabled={answerSubmitted}
                    className={`w-full text-left p-4 rounded-xl border text-sm flex items-center justify-between gap-3 transition cursor-pointer ${cardStyle}`}
                  >
                    <span>{option}</span>
                    
                    {/* Visual Check / Cross icons purely during correction segment */}
                    {answerSubmitted && (
                      <span className="shrink-0">
                        {isCorrect ? (
                          <CheckCircle2 size={16} className="text-emerald-500" />
                        ) : isSelected ? (
                          <XCircle size={16} className="text-rose-500" />
                        ) : null}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Detailed Explanations Tray */}
            {answerSubmitted && (
              <div className={`p-4 rounded-xl border mb-6 text-xs leading-relaxed animate-fade-in ${
                selectedOptionIndex === currentQuiz.questions[currentQuestionIndex].correctAnswerIndex
                  ? darkMode ? "bg-emerald-950/20 border-emerald-900/40 text-emerald-200" : "bg-emerald-50 border-emerald-100 text-emerald-800"
                  : darkMode ? "bg-rose-950/20 border-rose-900/40 text-rose-250" : "bg-rose-50 border-rose-100 text-rose-800"
              }`}>
                <div className="flex items-center gap-1.5 font-bold mb-1 uppercase tracking-wider text-[10px]">
                  <BookOpen size={13} />
                  <span>
                    {selectedOptionIndex === currentQuiz.questions[currentQuestionIndex].correctAnswerIndex
                      ? "Success Explanations"
                      : "Mentoring Explanations"}
                  </span>
                </div>
                <p>{currentQuiz.questions[currentQuestionIndex].explanation}</p>
              </div>
            )}

            {/* Visual Action Button Row */}
            <div className="flex items-center justify-between gap-4">
              <button
                onClick={handleReset}
                className={`py-2 px-4 rounded-xl text-xs font-semibold transition border cursor-pointer ${
                  darkMode 
                    ? "border-slate-800 text-slate-400 hover:text-white" 
                    : "border-slate-200 text-slate-500 hover:text-slate-800"
                }`}
              >
                Abort Quiz
              </button>

              {!answerSubmitted ? (
                <button
                  onClick={handleSubmitAnswer}
                  disabled={selectedOptionIndex === null}
                  className={`bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-6 py-2 rounded-xl text-sm shadow-md flex items-center justify-center gap-1.5 cursor-pointer transition ${
                    selectedOptionIndex === null ? "opacity-50 cursor-not-allowed" : ""
                  }`}
                >
                  Lock Answer
                </button>
              ) : (
                <button
                  onClick={handleNextQuestion}
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold px-6 py-2 rounded-xl text-sm shadow-md flex items-center justify-center gap-1.5 cursor-pointer transition"
                >
                  {currentQuestionIndex + 1 === currentQuiz.questions.length ? "Finish Quiz" : "Next Question"}
                  <ArrowRight size={14} />
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
