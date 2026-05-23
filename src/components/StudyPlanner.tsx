import React, { useState } from "react";
import { 
  CheckSquare, 
  Square, 
  Trash2, 
  Plus, 
  Calendar, 
  Filter,
  Tag, 
  Sparkles,
  Info
} from "lucide-react";
import { Task } from "../types";

interface StudyPlannerProps {
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
  darkMode: boolean;
  onTaskCompleted: () => void;
}

export default function StudyPlanner({ 
  tasks, 
  setTasks, 
  darkMode,
  onTaskCompleted
}: StudyPlannerProps) {
  const [taskText, setTaskText] = useState("");
  const [category, setCategory] = useState<Task["category"]>("General");
  const [dueDate, setDueDate] = useState("");
  const [filter, setFilter] = useState<string>("All");

  // Explaining React State & Arrays to Beginners:
  // Unlike traditional JS where we use document.getElementById("todo-input").value and delete nodes,
  // React builds elements dynamically based on 'state' (tasks state array).
  // When state changes, React updates the DOM automatically!
  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskText.trim()) return;

    const newTask: Task = {
      id: Date.now().toString(), // Simple unique ID based on millisecond timestamp
      text: taskText.trim(),
      completed: false,
      category,
      dueDate: dueDate || undefined,
      createdAt: new Date().toISOString(),
    };

    // Correct way to update arrays in React: Never mutate array directly (e.g. tasks.push(newTask)).
    // Instead, use the spread operator '...' to create a copy of the array with the new element.
    setTasks((prevTasks) => [newTask, ...prevTasks]);
    setTaskText("");
    setDueDate("");
  };

  // Explanation: Toggle the 'completed' property of a task
  const handleToggleTask = (id: string, currentlyCompleted: boolean) => {
    // Array.prototype.map creates a NEW array by transforming each element based on a function
    setTasks((prevTasks) => 
      prevTasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );

    // Give completion signal to trigger analytics up
    if (!currentlyCompleted) {
      onTaskCompleted();
    }
  };

  // Explanation: Delete a task from the state array
  const handleDeleteTask = (id: string) => {
    // Array.prototype.filter creates a NEW array containing only items that match the condition
    setTasks((prevTasks) => prevTasks.filter((t) => t.id !== id));
  };

  // Filter tasks based on the active filter state
  const filteredTasks = tasks.filter((task) => {
    if (filter === "All") return true;
    if (filter === "Pending") return !task.completed;
    if (filter === "Completed") return task.completed;
    return task.category === filter;
  });

  const categories: Task["category"][] = ["General", "Reading", "Exam Prep", "Homework"];

  return (
    <div className="space-y-6">
      {/* Educational Banner */}
      <div className={`p-4 rounded-xl flex items-start gap-3 border text-xs leading-relaxed ${
        darkMode ? "bg-slate-900/60 border-slate-800 text-slate-300" : "bg-blue-50/50 border-blue-100 text-slate-600"
      }`}>
        <Info className="text-blue-500 shrink-0 mt-0.5" size={16} />
        <div>
          <span className="font-bold text-blue-600 block mb-1">Beginner Coding Mentor Tip: State-Driven Lists</span>
          In vanilla JavaScript, you would fetch input fields using <code className="font-mono text-pink-600 bg-pink-100 dark:bg-pink-900/30 px-1 rounded">document.querySelector</code>, construct HTML templates with string concatenation, and manually append children. Here, we declare the state using <code className="font-mono text-purple-600 bg-purple-100 dark:bg-purple-900/30 px-1 rounded">useState()</code>. When you add a task, React notices the state change and automatically re-renders the list in the browser. No manual DOM insertions necessary!
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Input Form */}
        <div className={`p-6 rounded-2xl shadow-sm border ${
          darkMode ? "glass-panel-dark" : "glass-panel"
        } transition-transform`}>
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="text-blue-500" size={18} />
            <h3 className="font-bold text-lg">Define Daily Goals</h3>
          </div>

          <form onSubmit={handleAddTask} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                Goal / Study Task
              </label>
              <input
                type="text"
                value={taskText}
                onChange={(e) => setTaskText(e.target.value)}
                placeholder="e.g., Learn recursion in JavaScript"
                className={`w-full px-4 py-2.5 rounded-xl border-2 text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-500 transition ${
                  darkMode 
                    ? "bg-slate-900/80 border-slate-800 text-white placeholder-slate-500 focus:border-blue-600" 
                    : "bg-white border-slate-100 text-slate-800 placeholder-slate-400 focus:border-blue-500"
                }`}
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as Task["category"])}
                  className={`w-full px-3 py-2.5 rounded-xl border text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-500/30 transition ${
                    darkMode 
                      ? "bg-slate-900/80 border-slate-800 text-white" 
                      : "bg-white border-slate-200 text-slate-800"
                  }`}
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                  Due Date
                </label>
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className={`w-full px-3 py-2.5 rounded-xl border text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-500/30 transition ${
                    darkMode 
                      ? "bg-slate-900/80 border-slate-800 text-white [color-scheme:dark]" 
                      : "bg-white border-slate-200 text-slate-800 [color-scheme:light]"
                  }`}
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full mt-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold py-2.5 rounded-xl text-sm shadow-md shadow-blue-500/10 flex items-center justify-center gap-1.5 cursor-pointer hover:translate-y-[-1px] active:translate-y-0 transition-all duration-150"
            >
              <Plus size={16} /> Add Study Task
            </button>
          </form>
        </div>

        {/* Right Columns: Tasks List Manager */}
        <div className={`lg:col-span-2 p-6 rounded-2xl shadow-sm border ${
          darkMode ? "glass-panel-dark" : "glass-panel"
        }`}>
          {/* List Headers & Tabs */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
            <h3 className="font-bold text-lg flex items-center gap-2">
              <CheckSquare className="text-indigo-500" size={18} />
              Study Tasks List
              <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                darkMode ? "bg-slate-800 text-slate-400" : "bg-slate-100 text-slate-500"
              }`}>{tasks.length} Total</span>
            </h3>

            {/* Inline Filter Selectors */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none text-xs">
              <span className="text-slate-400 shrink-0"><Filter size={12} className="inline mr-1" />Filter:</span>
              {["All", "Pending", "Completed", ...categories].map((filterVal) => (
                <button
                  key={filterVal}
                  onClick={() => setFilter(filterVal)}
                  className={`px-2.5 py-1 rounded-md transition font-medium cursor-pointer ${
                    filter === filterVal
                      ? "bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300"
                      : darkMode 
                        ? "text-slate-400 hover:text-white hover:bg-slate-800" 
                        : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                  }`}
                >
                  {filterVal}
                </button>
              ))}
            </div>
          </div>

          {/* Tasks Container */}
          {filteredTasks.length === 0 ? (
            <div className="text-center py-12">
              <div className="inline-flex w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800/50 text-slate-400 items-center justify-center mb-3">
                <CheckSquare size={20} />
              </div>
              <p className={`text-sm ${darkMode ? "text-slate-500" : "text-slate-400"}`}>
                No study tasks found here!
              </p>
              <p className="text-xs text-slate-500 mt-1">Get started by defining a new daily study goal.</p>
            </div>
          ) : (
            <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
              {filteredTasks.map((task) => {
                const getCategoryStyles = (cat: Task["category"]) => {
                  switch (cat) {
                    case "Reading": return "bg-teal-50 text-teal-700 border-teal-100 dark:bg-teal-950/40 dark:text-teal-400 dark:border-teal-900/30";
                    case "Exam Prep": return "bg-rose-50 text-rose-700 border-rose-100 dark:bg-rose-950/40 dark:text-rose-400 dark:border-rose-900/30";
                    case "Homework": return "bg-purple-50 text-purple-700 border-purple-100 dark:bg-purple-950/40 dark:text-purple-400 dark:border-purple-900/30";
                    default: return "bg-slate-50 text-slate-700 border-slate-100 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700";
                  }
                };

                return (
                  <div
                    key={task.id}
                    className={`p-3.5 rounded-xl border flex items-center justify-between gap-4 group transition-all duration-200 ${
                      task.completed 
                        ? darkMode ? "bg-slate-900/40 border-slate-850/50 opacity-60" : "bg-slate-50 border-slate-100 opacity-60"
                        : darkMode ? "bg-slate-900/80 border-slate-850 hover:bg-slate-900" : "bg-white border-slate-150 hover:bg-slate-50"
                    }`}
                  >
                    <div className="flex items-center gap-3 shrink min-w-0">
                      {/* Checkbox Trigger */}
                      <button
                        onClick={() => handleToggleTask(task.id, task.completed)}
                        className={`shrink-0 transition-colors duration-200 cursor-pointer ${
                          task.completed ? "text-blue-500" : "text-slate-400 hover:text-blue-500"
                        }`}
                      >
                        {task.completed ? (
                          <CheckSquare size={20} className="fill-blue-500/10" />
                        ) : (
                          <Square size={20} />
                        )}
                      </button>

                      {/* Task Text & Details */}
                      <div className="shrink min-w-0">
                        <span className={`text-sm font-medium block truncate ${
                          task.completed 
                            ? "line-through text-slate-500 font-normal" 
                            : darkMode ? "text-white" : "text-slate-800"
                        }`}>
                          {task.text}
                        </span>

                        <div className="flex flex-wrap items-center gap-2 mt-1">
                          {/* Category Badge */}
                          <div className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider border ${getCategoryStyles(task.category)}`}>
                            {task.category}
                          </div>

                          {/* Due Date Indicator */}
                          {task.dueDate && (
                            <div className="flex items-center gap-1 text-[11px] text-slate-400 font-mono">
                              <Calendar size={11} />
                              <span>{task.dueDate}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Delete Trigger Icon */}
                    <button
                      onClick={() => handleDeleteTask(task.id)}
                      className={`text-slate-400 hover:text-rose-500 p-1.5 rounded-md transition hover:bg-rose-50 dark:hover:bg-rose-950/20 cursor-pointer shrink-0`}
                      title="Delete Study Task"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
