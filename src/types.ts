export interface GrammarTense {
  id: string;
  name: string;
  englishName: string;
  formula: {
    affirmative: string; // Khẳng định
    negative: string;    // Phủ định
    interrogative: string; // Nghi vấn
  };
  usage: string[]; // Cách dùng
  examples: {
    en: string;
    vi: string;
    explanation?: string;
  }[];
  keywords: string[]; // Từ nhận biết
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number; // Index of the correct option
  explanation: string;
}

export interface QuizChapter {
  id: string;
  title: string;
  description: string;
  questions: QuizQuestion[];
}

export interface ListeningExercise {
  id: string;
  title: string;
  level: "Basic" | "Intermediate" | "Advanced";
  audioText: string; // The text to read aloud via TTS
  vietnameseTranslation: string;
  vocabulary: { word: string; meaning: string; phonetic: string }[];
  questions: {
    id: string;
    question: string;
    options: string[];
    correctAnswer: number;
    explanation: string;
  }[];
}

export interface SpeakingExercise {
  id: string;
  category: "giao-tiep" | "giang-day" | "hoc-thuat";
  level: "Basic" | "Intermediate" | "Advanced";
  sentence: string;
  translation: string;
  phonetics: string;
  ipaExplanation: string;
}

export interface DialogueLine {
  speaker: string;
  text: string;
  translation: string;
}

export interface CommunicationScenario {
  id: string;
  title: string;
  category: string;
  description: string;
  dialogue: DialogueLine[];
  keyPhrases: { phrase: string; meaning: string; usage: string }[];
}

export interface HistoryLog {
  id: string;
  timestamp: string; // ISO string
  type: "quiz" | "grammar" | "listening" | "speaking" | "sync";
  title: string;
  detail: string;
  score?: number;
  totalQuestions?: number;
}

export interface UserProgress {
  userId: string;
  syncCode: string;
  streakCount: number;
  lastActiveDate: string; // YYYY-MM-DD
  completedLessons: string[]; // list of lesson IDs
  quizScores: { [chapterId: string]: number }; // high score per quiz
  totalListeningTime: number; // in seconds
  speakingAttempts: { [sentenceId: string]: number };
  savedWords: { word: string; definition: string; timestamp: string }[];
  logs: HistoryLog[];
  dailyGoalMinutes: number;
}

export interface FillBlankQuestion {
  id: string;
  sentenceBefore: string;
  sentenceAfter: string;
  correctWord: string;
  distractors: string[]; // Other incorrect candidate words to show in the pool
  explanation: string;
}

export interface FillBlankExercise {
  id: string;
  title: string;
  description: string;
  questions: FillBlankQuestion[];
}

export interface TrueFalseQuestion {
  id: string;
  statement: string;
  isTrue: boolean;
  explanation: string;
}

export interface TrueFalseExercise {
  id: string;
  title: string;
  description: string;
  questions: TrueFalseQuestion[];
}

export interface TenseComparisonQuestion {
  id: string;
  sentence: string;
  tenseA: string; // Name of Tense A (e.g. "Present Perfect")
  tenseB: string; // Name of Tense B (e.g. "Past Simple")
  optionA: string; // Verb form for Tense A (e.g. "has taught")
  optionB: string; // Verb form for Tense B (e.g. "taught")
  correctOption: "A" | "B";
  explanation: string;
}

export interface TenseComparisonExercise {
  id: string;
  title: string;
  description: string;
  questions: TenseComparisonQuestion[];
}

