import React from "react";
import { 
  BookOpen, 
  Sun, 
  Moon, 
  MessageSquare, 
  FileText, 
  GraduationCap, 
  CalendarDays, 
  Clock, 
  Flame, 
  BarChart2,
  HelpCircle
} from "lucide-react";
import { StudyAnalytics } from "../types";

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  darkMode: boolean;
  setDarkMode: (mode: boolean) => void;
  analytics: StudyAnalytics;
}

export default function Header({ 
  activeTab, 
  setActiveTab, 
  darkMode, 
  setDarkMode, 
  analytics 
}: HeaderProps) {
  
  // Calculate total focus minutes from milliseconds
  const totalFocusMinutes = Math.round(analytics.totalFocusMs / 60000);

  const tabs = [
    { id: "chat", label: "AI Tutor", icon: MessageSquare },
    { id: "notes", label: "Notes Gen", icon: FileText },
    { id: "quiz", label: "Quiz Arena", icon: GraduationCap },
    { id: "planner", label: "Planner", icon: CalendarDays },
    { id: "timer", label: "Focus Timer", icon: Clock },
    { id: "analytics", label: "My Stats", icon: BarChart2 },
    { id: "guide", label: "Mentor Guide", icon: HelpCircle },
  ];

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300">
      {/* Decorative colored top bar */}
      <div className="h-1.5 w-full bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-600" />
      
      {/* Main Bar */}
      <div className={`px-6 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b transition-all duration-300 ${
        darkMode 
          ? "bg-slate-900/85 backdrop-blur-md border-slate-800 text-white" 
          : "bg-white/85 backdrop-blur-md border-slate-100 text-slate-800"
      }`}>
        {/* Logo and Title */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white font-mono font-bold text-xl shadow-md cursor-pointer hover:rotate-12 transition-transform duration-300">
            <BookOpen size={22} className="text-white animate-pulse" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent">
              AI Study Buddy
            </h1>
            <p className="text-xs text-slate-400 font-mono">YOUR SMART FELLOW • V1.0</p>
          </div>
        </div>

        {/* Gamified Live Metrics Dashboard */}
        <div className="flex items-center gap-4 text-xs font-semibold overflow-x-auto py-1 scrollbar-none md:overflow-visible">
          <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border ${
            darkMode ? "bg-slate-800/50 border-slate-700/60" : "bg-blue-50 border-blue-100/80"
          } transition-all duration-300`}>
            <Flame className="text-amber-500 animate-bounce" size={14} />
            <span className={darkMode ? "text-slate-300" : "text-slate-600"}>Streak:</span>
            <span className="text-amber-600 font-bold">{analytics.streakDays} Days</span>
          </div>

          <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border ${
            darkMode ? "bg-slate-800/50 border-slate-700/60" : "bg-purple-50 border-purple-100/80"
          } transition-all duration-300`}>
            <Clock className="text-purple-500" size={14} />
            <span className={darkMode ? "text-slate-300" : "text-slate-600"}>Focus:</span>
            <span className="text-purple-600 font-bold">{totalFocusMinutes}m</span>
          </div>

          <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border ${
            darkMode ? "bg-slate-800/50 border-slate-700/60" : "bg-emerald-50 border-emerald-100/80"
          } transition-all duration-300`}>
            <GraduationCap className="text-emerald-500" size={14} />
            <span className={darkMode ? "text-slate-300" : "text-slate-600"}>Aced:</span>
            <span className="text-emerald-600 font-bold">{analytics.perfectQuizzesCount} Quizzes</span>
          </div>
        </div>

        {/* Core Controls: Theme Switcher */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`w-9 h-9 rounded-lg flex items-center justify-center transition-all ${
              darkMode 
                ? "bg-slate-800 text-amber-400 hover:bg-slate-700 hover:text-amber-300" 
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
            title="Toggle Light/Dark Mode"
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </div>

      {/* Sub-Navigation Tabs */}
      <div className={`px-4 py-2 flex items-center overflow-x-auto gap-1 border-b shadow-xs transition-all ${
        darkMode ? "bg-slate-950/40 border-slate-900" : "bg-slate-50 border-slate-200/50"
      }`}>
        <div className="flex max-w-7xl mx-auto w-full gap-2 px-2 py-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-sm"
                    : darkMode
                      ? "text-slate-400 hover:text-white hover:bg-slate-800/60"
                      : "text-slate-600 hover:text-slate-900 hover:bg-white"
                }`}
              >
                <Icon size={16} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}
