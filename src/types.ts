export interface Task {
  id: string;
  text: string;
  completed: boolean;
  category: "General" | "Reading" | "Exam Prep" | "Homework";
  dueDate?: string;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  sender: "user" | "ai";
  text: string;
  timestamp: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export interface Quiz {
  topic: string;
  difficulty: "easy" | "medium" | "hard";
  questions: QuizQuestion[];
}

export interface SavedNote {
  id: string;
  topic: string;
  content: string;
  createdAt: string;
}

export interface StudyAnalytics {
  totalFocusMs: number; // in milliseconds or converted to minutes
  tasksCompletedCount: number;
  quizzesTakenCount: number;
  perfectQuizzesCount: number;
  lastStudyDate?: string;
  streakDays: number;
}
