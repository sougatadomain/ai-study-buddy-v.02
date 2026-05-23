import React from "react";
import { 
  BarChart2, 
  Flame, 
  Clock, 
  CheckCircle, 
  GraduationCap, 
  Database, 
  PartyPopper,
  Zap,
  Info
} from "lucide-react";
import { StudyAnalytics } from "../types";

interface StudyAnalyticsViewProps {
  analytics: StudyAnalytics;
  darkMode: boolean;
  onClearStats: () => void;
}

export default function StudyAnalyticsView({ 
  analytics, 
  darkMode,
  onClearStats 
}: StudyAnalyticsViewProps) {
  
  const totalFocusMinutes = Math.round(analytics.totalFocusMs / 60000);
  
  // Calculate a mock score average if they have taken any quizzes
  const totalQuizzes = analytics.quizzesTakenCount;
  
  return (
    <div className="space-y-6">
      {/* Educational Banner */}
      <div className={`p-4 rounded-xl flex items-start gap-3 border text-xs leading-relaxed ${
        darkMode ? "bg-slate-900/60 border-slate-800 text-slate-300" : "bg-blue-50/50 border-blue-100 text-slate-600"
      }`}>
        <Info className="text-blue-500 shrink-0 mt-0.5" size={16} />
        <div>
          <span className="font-bold text-blue-600 block mb-1">Beginner Coding Mentor Tip: Storage Persistence in Browsers</span>
          How do we prevent our tasks, notes, chat logs, and study statistics from resetting whenever we refresh the page? We serialize our state values into stringified JSON chunks using the Web browser{"'"}s synchronous key/value lookup API: <code className="font-mono text-purple-600 bg-purple-100 dark:bg-purple-900/30 px-1 rounded">localStorage.setItem("key", JSON.stringify(object))</code>. When the app initializes, we parse them back into system memory seamlessly!
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Metric Card 1: Streak */}
        <div className={`p-5 rounded-2xl border relative overflow-hidden flex items-center gap-4 ${
          darkMode ? "glass-panel-dark" : "glass-panel"
        }`}>
          <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0">
            <Flame size={24} className="animate-bounce" />
          </div>
          <div>
            <span className="text-xs text-slate-400 font-semibold block capitalize">Study Streak</span>
            <span className="text-2xl font-black">{analytics.streakDays} Days</span>
            <span className="text-[10px] text-slate-500 block mt-0.5">Consecutive learning</span>
          </div>
        </div>

        {/* Metric Card 2: Focus Time */}
        <div className={`p-5 rounded-2xl border relative overflow-hidden flex items-center gap-4 ${
          darkMode ? "glass-panel-dark" : "glass-panel"
        }`}>
          <div className="w-12 h-12 rounded-xl bg-purple-500/10 text-purple-500 flex items-center justify-center shrink-0">
            <Clock size={24} />
          </div>
          <div>
            <span className="text-xs text-slate-400 font-semibold block capitalize">Focus Minutes</span>
            <span className="text-2xl font-black">{totalFocusMinutes} Min</span>
            <span className="text-[10px] text-slate-500 block mt-0.5">Pomodoro session tracker</span>
          </div>
        </div>

        {/* Metric Card 3: Tasks done */}
        <div className={`p-5 rounded-2xl border relative overflow-hidden flex items-center gap-4 ${
          darkMode ? "glass-panel-dark" : "glass-panel"
        }`}>
          <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center shrink-0">
            <CheckCircle size={24} />
          </div>
          <div>
            <span className="text-xs text-slate-400 font-semibold block capitalize">Tasks Finished</span>
            <span className="text-2xl font-black">{analytics.tasksCompletedCount} Goals</span>
            <span className="text-[10px] text-slate-500 block mt-0.5">Completed objectives</span>
          </div>
        </div>

        {/* Metric Card 4: Quizzes aced */}
        <div className={`p-5 rounded-2xl border relative overflow-hidden flex items-center gap-4 ${
          darkMode ? "glass-panel-dark" : "glass-panel"
        }`}>
          <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center shrink-0">
            <GraduationCap size={24} />
          </div>
          <div>
            <span className="text-xs text-slate-400 font-semibold block capitalize">Quizzes Aced</span>
            <span className="text-2xl font-black">{analytics.perfectQuizzesCount} / {totalQuizzes}</span>
            <span className="text-[10px] text-slate-500 block mt-0.5">Perfect scorers</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* SVG Progress meters */}
        <div className={`p-6 rounded-2xl border lg:col-span-2 ${
          darkMode ? "glass-panel-dark" : "glass-panel"
        }`}>
          <h3 className="font-bold text-base mb-4 flex items-center gap-1.5">
            <BarChart2 className="text-blue-500" size={18} />
            Academic Achievements
          </h3>

          <div className="space-y-4">
            {/* Achievement 1 */}
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="flex items-center gap-1"><Zap size={12} className="text-amber-500" /> Focus Habit Index</span>
                <span>{Math.min(100, Math.round((totalFocusMinutes / 120) * 100))}%</span>
              </div>
              <div className={`w-full h-2 rounded-full overflow-hidden ${
                darkMode ? "bg-slate-800" : "bg-slate-100"
              }`}>
                <div 
                  className="h-full bg-gradient-to-r from-amber-500 to-orange-500 transition-all duration-500" 
                  style={{ width: `${Math.min(100, Math.round((totalFocusMinutes / 120) * 100))}%` }}
                />
              </div>
              <span className="text-[10px] text-slate-500 mt-1 block">Goal: Complete 120 Focus Minutes (2 Hours)</span>
            </div>

            {/* Achievement 2 */}
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="flex items-center gap-1"><CheckCircle size={12} className="text-emerald-500" /> Daily Task Master</span>
                <span>{Math.min(100, Math.round((analytics.tasksCompletedCount / 5) * 100))}%</span>
              </div>
              <div className={`w-full h-2 rounded-full overflow-hidden ${
                darkMode ? "bg-slate-800" : "bg-slate-100"
              }`}>
                <div 
                  className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-500" 
                  style={{ width: `${Math.min(100, Math.round((analytics.tasksCompletedCount / 5) * 100))}%` }}
                />
              </div>
              <span className="text-[10px] text-slate-500 mt-1 block">Goal: Mark 5 Study Tasks Complete</span>
            </div>

            {/* Achievement 3 */}
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="flex items-center gap-1"><GraduationCap size={12} className="text-blue-500" /> Exam Readiness Meter</span>
                <span>{Math.min(100, Math.round((analytics.quizzesTakenCount / 3) * 100))}%</span>
              </div>
              <div className={`w-full h-2 rounded-full overflow-hidden ${
                darkMode ? "bg-slate-800" : "bg-slate-100"
              }`}>
                <div 
                  className="h-full bg-gradient-to-r from-blue-500 to-indigo-505 transition-all duration-500" 
                  style={{ width: `${Math.min(100, Math.round((analytics.quizzesTakenCount / 3) * 100))}%` }}
                />
              </div>
              <span className="text-[10px] text-slate-500 mt-1 block">Goal: Conduct 3 practice MCQ evaluations</span>
            </div>
          </div>
        </div>

        {/* Database info card */}
        <div className={`p-6 rounded-2xl border ${
          darkMode ? "glass-panel-dark animate-fade-in" : "glass-panel"
        }`}>
          <h3 className="font-bold text-base mb-2.5 flex items-center gap-1.5 text-indigo-400">
            <Database size={16} /> Data Persistence
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed mb-4">
            AI Study Buddy stores all your tasks, synthesized notes, customized settings, and streak metrics inside the local browser container. If you refresh, close the browser, or turn off your computer, nothing is lost!
          </p>

          <button
            onClick={() => {
              if (confirm("Resetting statistics clears all Streaks, focus times, and custom meters. Do you accept?")) {
                onClearStats();
              }
            }}
            className="w-full py-2 rounded-xl text-xs font-semibold bg-rose-500/10 hover:bg-rose-500/15 border border-rose-500/20 text-rose-500 cursor-pointer transition text-center"
          >
            Purge Storage & Stats
          </button>
        </div>
      </div>
    </div>
  );
}
