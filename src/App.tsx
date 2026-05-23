import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import StudyPlanner from "./components/StudyPlanner";
import PomodoroTimer from "./components/PomodoroTimer";
import NotesGenerator from "./components/NotesGenerator";
import QuizArena from "./components/QuizArena";
import StudyAnalyticsView from "./components/StudyAnalyticsView";
import MentorGuide from "./components/MentorGuide";
import AIChat from "./components/AIChat";
import { Task, ChatMessage, SavedNote, StudyAnalytics } from "./types";
import { BookOpen, Sparkles, MessageSquare, Info } from "lucide-react";

export default function App() {
  // 1. Theme Configuration
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem("darkMode");
    return saved ? JSON.parse(saved) : true; // Default to eye-safe dark mode
  });

  // 2. Active View Navigation
  const [activeTab, setActiveTab] = useState<string>("chat");

  // 3. Application core states
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  const [savedNotes, setSavedNotes] = useState<SavedNote[]>(() => {
    const saved = localStorage.getItem("savedNotes");
    return saved ? JSON.parse(saved) : [];
  });

  const [chatHistory, setChatHistory] = useState<ChatMessage[]>(() => {
    const saved = localStorage.getItem("chatHistory");
    return saved ? JSON.parse(saved) : [];
  });

  const [analytics, setAnalytics] = useState<StudyAnalytics>(() => {
    const saved = localStorage.getItem("analytics");
    if (saved) return JSON.parse(saved);
    
    return {
      totalFocusMs: 0,
      tasksCompletedCount: 0,
      quizzesTakenCount: 0,
      perfectQuizzesCount: 0,
      streakDays: 1, // Start with 1 default streak day
      lastStudyDate: new Date().toLocaleDateString(),
    };
  });

  // 4. Save states when variables change (Data Persistence)
  useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem("savedNotes", JSON.stringify(savedNotes));
  }, [savedNotes]);

  useEffect(() => {
    localStorage.setItem("chatHistory", JSON.stringify(chatHistory));
  }, [chatHistory]);

  useEffect(() => {
    localStorage.setItem("analytics", JSON.stringify(analytics));
  }, [analytics]);

  // Streak tracker math on startup
  useEffect(() => {
    const todayStr = new Date().toLocaleDateString();
    if (analytics.lastStudyDate && analytics.lastStudyDate !== todayStr) {
      const lastDate = new Date(analytics.lastStudyDate);
      const todayDate = new Date(todayStr);
      // Calculate day discrepancy
      const diffTime = Math.abs(todayDate.getTime() - lastDate.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays === 1) {
        // Incremet streak!
        setAnalytics((prev) => ({
          ...prev,
          streakDays: prev.streakDays + 1,
          lastStudyDate: todayStr,
        }));
      } else if (diffDays > 1) {
        // Streak broken
        setAnalytics((prev) => ({
          ...prev,
          streakDays: 1,
          lastStudyDate: todayStr,
        }));
      }
    }
  }, []);

  // Upward triggers to reward user statistics
  const handleFocusSessionCompleted = (minutes: number) => {
    const milliseconds = minutes * 60 * 1000;
    setAnalytics((prev) => ({
      ...prev,
      totalFocusMs: prev.totalFocusMs + milliseconds,
      lastStudyDate: new Date().toLocaleDateString(),
    }));
  };

  const handleTaskCompleted = () => {
    setAnalytics((prev) => ({
      ...prev,
      tasksCompletedCount: prev.tasksCompletedCount + 1,
      lastStudyDate: new Date().toLocaleDateString(),
    }));
  };

  const handleQuizCompleted = (score: number, perfect: boolean) => {
    setAnalytics((prev) => ({
      ...prev,
      quizzesTakenCount: prev.quizzesTakenCount + 1,
      perfectQuizzesCount: perfect ? prev.perfectQuizzesCount + 1 : prev.perfectQuizzesCount,
      lastStudyDate: new Date().toLocaleDateString(),
    }));
  };

  const handleClearStats = () => {
    const resetData: StudyAnalytics = {
      totalFocusMs: 0,
      tasksCompletedCount: 0,
      quizzesTakenCount: 0,
      perfectQuizzesCount: 0,
      streakDays: 1,
      lastStudyDate: new Date().toLocaleDateString(),
    };
    setAnalytics(resetData);
    setTasks([]);
    setSavedNotes([]);
    setChatHistory([]);
    alert("Local Storage database cleared out!");
  };

  // Switch display component sheets based on the Header's navigation value
  const renderTabContent = () => {
    switch (activeTab) {
      case "chat":
        return <AIChat chatHistory={chatHistory} setChatHistory={setChatHistory} darkMode={darkMode} />;
      case "notes":
        return <NotesGenerator savedNotes={savedNotes} setSavedNotes={setSavedNotes} darkMode={darkMode} />;
      case "quiz":
        return <QuizArena darkMode={darkMode} onQuizCompleted={handleQuizCompleted} />;
      case "planner":
        return <StudyPlanner tasks={tasks} setTasks={setTasks} darkMode={darkMode} onTaskCompleted={handleTaskCompleted} />;
      case "timer":
        return <PomodoroTimer darkMode={darkMode} onFocusSessionCompleted={handleFocusSessionCompleted} />;
      case "analytics":
        return <StudyAnalyticsView analytics={analytics} darkMode={darkMode} onClearStats={handleClearStats} />;
      case "guide":
        return <MentorGuide darkMode={darkMode} />;
      default:
        return <AIChat chatHistory={chatHistory} setChatHistory={setChatHistory} darkMode={darkMode} />;
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 pb-12 flex flex-col ${
      darkMode 
        ? "bg-slate-950 text-slate-100" 
        : "bg-slate-50 text-slate-800"
    }`}>
      {/* Dynamic Header */}
      <Header 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        darkMode={darkMode} 
        setDarkMode={setDarkMode}
        analytics={analytics}
      />

      {/* Main Container Shell */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-8">
        <div id="tab-holder" className="space-y-6">
          {renderTabContent()}
        </div>
      </main>

      {/* Aesthetic Footer */}
      <footer className={`mt-auto text-center py-6 border-t font-mono text-[11px] ${
        darkMode ? "border-slate-900 text-slate-500" : "border-slate-100 text-slate-400"
      }`}>
        <p className="tracking-wide">AI STUDY BUDDY • HARNESS INDUSTRIAL STATE ENGAGEMENT</p>
        <p className="mt-1 opacity-70">BUILT WITH REACT, EXPRESS, TAILWIND & GEMINI SDK</p>
      </footer>
    </div>
  );
}
