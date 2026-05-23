import React, { useState, useEffect, useRef } from "react";
import { Play, Pause, RotateCcw, Flame, Coffee, Award, Sparkles, Volume2, VolumeX, Info } from "lucide-react";

interface PomodoroTimerProps {
  darkMode: boolean;
  onFocusSessionCompleted: (minutes: number) => void;
}

type TimerMode = "work" | "shortBreak" | "longBreak";

export default function PomodoroTimer({ darkMode, onFocusSessionCompleted }: PomodoroTimerProps) {
  // Preset Values in seconds
  const modePresets: Record<TimerMode, number> = {
    work: 25 * 60,       // 25 minutes
    shortBreak: 5 * 60,  // 5 minutes
    longBreak: 15 * 60,  // 15 minutes
  };

  const [mode, setMode] = useState<TimerMode>("work");
  const [timeLeft, setTimeLeft] = useState(modePresets.work);
  const [isActive, setIsActive] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);

  // useRef lets us persist standard Javascript setInterval ids across component renders
  // without triggering visual updates themselves, avoiding infinite loop traps.
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Handle switching timer preset modes
  const handleModeChange = (newMode: TimerMode) => {
    setIsActive(false);
    setMode(newMode);
    setTimeLeft(modePresets[newMode]);
  };

  // Explaining React hooks & intervals to Beginners:
  // Traditional JS uses setInterval, which executes indefinitely unless clearInterval is called.
  // In React components, if we change states, the component re-runs. If we don't manage intervals inside
  // 'useEffect' triggers properly, they'll multiply, causing the clock to tick super fast!
  useEffect(() => {
    if (isActive) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            handleTimerFinish();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }

    // This is the CLEANUP function of useEffect!
    // React calls this automatically whenever 'isActive' changes or when the user leaves the tab.
    // It prevents memory leaks and phantom timers ticking in the background.
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isActive]);

  const handleTimerFinish = () => {
    setIsActive(false);
    
    // Play sound notification if enabled
    if (soundEnabled) {
      try {
        const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
        
        // Let's programmatically synthesize a warm organic retro bell chime using osc oscillators!
        // No external audio files needed so it never breaks in sandbox.
        const osc1 = audioContext.createOscillator();
        const osc2 = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        osc1.type = "sine";
        osc1.frequency.setValueAtTime(523.25, audioContext.currentTime); // C5 note
        osc1.frequency.exponentialRampToValueAtTime(880, audioContext.currentTime + 0.3); // A5 note
        
        osc2.type = "triangle";
        osc2.frequency.setValueAtTime(261.63, audioContext.currentTime); // C4 note
        
        gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 1.2);
        
        osc1.connect(gainNode);
        osc2.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        osc1.start();
        osc2.start();
        osc1.stop(audioContext.currentTime + 1.2);
        osc2.stop(audioContext.currentTime + 1.2);
      } catch (err) {
        console.warn("Synthesizer alert failed due to browser constraints: ", err);
      }
    }

    // Reward minutes to global student statistics
    const completedMinutes = Math.round(modePresets[mode] / 60);
    if (mode === "work") {
      onFocusSessionCompleted(completedMinutes);
      alert(`🎉 Work Session Completed! You studied for ${completedMinutes} mintues. Grab some water!`);
    } else {
      alert(`☕ Break time is over! Ready to return to study focus mode?`);
    }

    // Reset to work
    handleModeChange("work");
  };

  const handleToggleTimer = () => {
    setIsActive(!isActive);
  };

  const handleResetTimer = () => {
    setIsActive(false);
    setTimeLeft(modePresets[mode]);
  };

  // Convert raw seconds to formatted MM:SS reading
  const formatTime = (secs: number): string => {
    const minutes = Math.floor(secs / 60);
    const seconds = secs % 60;
    return `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
  };

  // Calculation for Ring Progress Indicator
  const totalSeconds = modePresets[mode];
  const percentLeft = (timeLeft / totalSeconds) * 100;
  // Circumference for a ring radius of 80
  const circumference = 2 * Math.PI * 80;
  const strokeDashoffset = circumference - (percentLeft / 100) * circumference;

  return (
    <div className="space-y-6">
      {/* Educational Banner */}
      <div className={`p-4 rounded-xl flex items-start gap-3 border text-xs leading-relaxed ${
        darkMode ? "bg-slate-900/60 border-slate-800 text-slate-300" : "bg-blue-50/50 border-blue-100 text-slate-600"
      }`}>
        <Info className="text-blue-500 shrink-0 mt-0.5" size={16} />
        <div>
          <span className="font-bold text-blue-600 block mb-1">Beginner Coding Mentor Tip: Timers & Component Unmounting</span>
          Using <code className="font-mono text-pink-600 bg-pink-100 dark:bg-pink-900/30 px-1 rounded">setInterval</code> inside client frameworks warrants caution! In state frameworks, whenever a component is hidden or closed (e.g. clicking on another tab), the component "unmounts". If you don{"'"}t clear your interval, it continues ticking, writing search operations, leaking memory, or throwing errors. The <code className="font-mono text-purple-600 bg-purple-100 dark:bg-purple-900/30 px-1 rounded">return () =&gt; clearInterval(timer)</code> inside <code className="font-mono text-purple-600 bg-purple-100 dark:bg-purple-900/30 px-1 rounded">useEffect</code> cleans everything up automatically!
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        {/* Visual Timer Ring Panel */}
        <div className={`p-8 rounded-2xl shadow-sm border flex flex-col items-center justify-center text-center relative overflow-hidden ${
          darkMode ? "glass-panel-dark" : "glass-panel"
        }`}>
          {/* Animated Glow Accents */}
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl" />

          {/* Sound Toggler */}
          <button 
            onClick={() => setSoundEnabled(!soundEnabled)} 
            className={`absolute top-4 right-4 p-2 rounded-lg transition-colors cursor-pointer ${
              darkMode ? "text-slate-400 hover:text-white" : "text-slate-500 hover:text-slate-800"
            }`}
            title={soundEnabled ? "Mute Bell" : "Enable Bell Alert"}
          >
            {soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
          </button>

          {/* Radial Clock Stage */}
          <div className="relative w-52 h-52 flex items-center justify-center my-4">
            {/* SVG Progress Ring */}
            <svg className="absolute top-0 left-0 w-full h-full -rotate-90">
              <circle
                cx="104"
                cy="104"
                r="80"
                className={`stroke-2 fill-none ${
                  darkMode ? "stroke-slate-800" : "stroke-slate-100"
                }`}
              />
              <circle
                cx="104"
                cy="104"
                r="80"
                className={`stroke-[5px] fill-none transition-all duration-300 ${
                  mode === "work" 
                    ? "stroke-blue-500" 
                    : mode === "shortBreak" 
                      ? "stroke-emerald-500" 
                      : "stroke-violet-500"
                }`}
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
              />
            </svg>

            {/* Central Clock Metrics */}
            <div className="text-center z-10 select-none">
              <span className={`text-4xl font-extrabold font-mono tracking-tight block ${
                isActive ? "animate-pulse" : ""
              }`}>
                {formatTime(timeLeft)}
              </span>
              <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full mt-1.5 inline-block ${
                mode === "work"
                  ? "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
                  : mode === "shortBreak"
                    ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
                    : "bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-300"
              }`}>
                {mode === "work" ? "Study Focus" : mode === "shortBreak" ? "Short Break" : "Long Rest"}
              </span>
            </div>
          </div>

          {/* Controls button row */}
          <div className="flex items-center gap-3 z-10 mt-2">
            <button
              onClick={handleToggleTimer}
              className={`px-5 py-2.5 rounded-xl text-white font-bold text-sm shadow-md flex items-center gap-1.5 transition duration-150 cursor-pointer ${
                isActive
                  ? "bg-amber-500 hover:bg-amber-600 shadow-amber-500/10"
                  : "bg-blue-600 hover:bg-blue-700 shadow-blue-600/10"
              }`}
            >
              {isActive ? <Pause size={15} /> : <Play size={15} />}
              {isActive ? "Pause" : "Start Focus"}
            </button>

            <button
              onClick={handleResetTimer}
              className={`p-3 rounded-xl border font-bold text-sm transition cursor-pointer ${
                darkMode 
                  ? "border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800" 
                  : "border-slate-200 text-slate-500 hover:text-slate-800 hover:bg-slate-50"
              }`}
              title="Reset Timer"
            >
              <RotateCcw size={15} />
            </button>
          </div>
        </div>

        {/* Focus Guides Panel */}
        <div className="space-y-4">
          <h4 className="font-bold text-base flex items-center gap-2">
            <Sparkles className="text-amber-500" size={16} /> Select Session Mode
          </h4>
          
          <div className="grid grid-cols-3 gap-2.5">
            <button
              onClick={() => handleModeChange("work")}
              className={`p-3 rounded-xl border flex flex-col items-center text-center gap-1.5 transition cursor-pointer ${
                mode === "work"
                  ? "border-blue-500 bg-blue-500/5 text-blue-600 dark:text-blue-400"
                  : darkMode
                    ? "border-slate-800 hover:border-slate-700 text-slate-300 hover:bg-slate-800/40"
                    : "border-slate-150 hover:border-slate-200 text-slate-600 hover:bg-slate-50"
              }`}
            >
              <Flame size={18} className="text-blue-500" />
              <div className="text-xs font-bold font-sans">25m Work</div>
            </button>

            <button
              onClick={() => handleModeChange("shortBreak")}
              className={`p-3 rounded-xl border flex flex-col items-center text-center gap-1.5 transition cursor-pointer ${
                mode === "shortBreak"
                  ? "border-emerald-500 bg-emerald-500/5 text-emerald-600 dark:text-emerald-400"
                  : darkMode
                    ? "border-slate-800 hover:border-slate-700 text-slate-300 hover:bg-slate-800/40"
                    : "border-slate-150 hover:border-slate-200 text-slate-600 hover:bg-slate-50"
              }`}
            >
              <Coffee size={18} className="text-emerald-500" />
              <div className="text-xs font-bold font-sans">5m Break</div>
            </button>

            <button
              onClick={() => handleModeChange("longBreak")}
              className={`p-3 rounded-xl border flex flex-col items-center text-center gap-1.5 transition cursor-pointer ${
                mode === "longBreak"
                  ? "border-violet-500 bg-violet-500/5 text-violet-600 dark:text-violet-400"
                  : darkMode
                    ? "border-slate-800 hover:border-slate-700 text-slate-300 hover:bg-slate-800/40"
                    : "border-slate-150 hover:border-slate-200 text-slate-600 hover:bg-slate-50"
              }`}
            >
              <Award size={18} className="text-violet-500" />
              <div className="text-xs font-bold font-sans">15m Rest</div>
            </button>
          </div>

          <div className={`p-5 rounded-2xl border ${
            darkMode ? "bg-slate-900/40 border-slate-800/80" : "bg-slate-50/50 border-slate-100"
          }`}>
            <h5 className="font-bold text-xs uppercase tracking-wider text-slate-400 mb-2.5">
              The Pomodoro Ritual
            </h5>
            <ol className="text-xs space-y-2 text-slate-400 list-decimal pl-4 leading-relaxed">
              <li>
                <strong className={darkMode ? "text-slate-200" : "text-slate-700"}>Deep Dive (25m)</strong>: Disable notifications and study continuously.
              </li>
              <li>
                <strong className={darkMode ? "text-slate-200" : "text-slate-700"}>Breathe (5m)</strong>: Step away from screens, stretch, and grab water.
              </li>
              <li>
                <strong className={darkMode ? "text-slate-200" : "text-slate-700"}>Cycle</strong>: Complete 4 study blocks in a row, then celebrate with a 15-minute rest.
              </li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
