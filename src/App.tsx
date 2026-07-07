import { useState, useEffect } from "react";
import { UserProgress, HistoryLog } from "./types";
import {
  GraduationCap,
  BookOpen,
  Volume2,
  Mic,
  MessageSquare,
  Award,
  BookMarked,
  BarChart3,
  Moon,
  Sun,
  Flame,
  Menu,
  X,
  ChevronRight
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// Section Components
import GrammarSection from "./components/GrammarSection";
import ListeningSection from "./components/ListeningSection";
import SpeakingSection from "./components/SpeakingSection";
import CommunicationSection from "./components/CommunicationSection";
import PracticeSection from "./components/PracticeSection";
import DictionarySection from "./components/DictionarySection";
import ProgressSection from "./components/ProgressSection";

// Local storage key
const STORAGE_KEY = "teacher_prep_user_progress";

const defaultProgress: UserProgress = {
  userId: "user-" + Math.random().toString(36).substr(2, 9),
  syncCode: "",
  streakCount: 1,
  lastActiveDate: new Date().toISOString().split("T")[0],
  completedLessons: [],
  quizScores: {},
  speakingAttempts: {},
  totalListeningTime: 0,
  savedWords: [],
  dailyGoalMinutes: 15,
  logs: [
    {
      id: "initial-log",
      timestamp: new Date().toISOString(),
      type: "sync",
      title: "Chào mừng bạn đến với Teacher English Prep",
      detail: "Khởi tạo hệ thống thành công. Sẵn sàng cho kỳ thi khảo sát năng lực giáo viên!"
    }
  ]
};

export default function App() {
  const [activeSection, setActiveSection] = useState<string>("grammar");
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("theme");
      if (stored) return stored === "dark";
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    }
    return false;
  });

  const [progress, setProgress] = useState<UserProgress>(defaultProgress);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Load progress on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setProgress(parsed);
      } catch (e) {
        console.error("Lỗi khi tải tiến trình:", e);
      }
    }
  }, []);

  // Sync theme to document element
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  // Save progress changes
  const saveProgress = (updated: UserProgress) => {
    setProgress(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  // Helper: append action log
  const addHistoryLog = (
    type: "quiz" | "grammar" | "listening" | "speaking" | "sync",
    title: string,
    detail: string,
    score?: number,
    totalQuestions?: number
  ) => {
    const newLog: HistoryLog = {
      id: `log-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      timestamp: new Date().toISOString(),
      type,
      title,
      detail,
      score,
      totalQuestions
    };

    const updatedLogs = [...progress.logs, newLog];
    // Keep last 40 logs to prevent size bloating
    if (updatedLogs.length > 40) updatedLogs.shift();

    saveProgress({
      ...progress,
      logs: updatedLogs
    });
  };

  // Updaters
  const incrementListeningTime = (seconds: number) => {
    saveProgress({
      ...progress,
      totalListeningTime: progress.totalListeningTime + seconds
    });
  };

  const updateSpeakingAttempt = (sentenceId: string, score: number) => {
    saveProgress({
      ...progress,
      speakingAttempts: {
        ...progress.speakingAttempts,
        [sentenceId]: Math.max(progress.speakingAttempts[sentenceId] || 0, score)
      }
    });
  };

  const updateQuizScore = (chapterId: string, score: number) => {
    saveProgress({
      ...progress,
      quizScores: {
        ...progress.quizScores,
        [chapterId]: Math.max(progress.quizScores[chapterId] || 0, score)
      }
    });
  };

  const handleSaveWord = (word: string, definition: string) => {
    // Check if already saved
    if (progress.savedWords.some((w) => w.word.toLowerCase() === word.toLowerCase())) return;

    const newWord = {
      word,
      definition,
      timestamp: new Date().toISOString()
    };

    saveProgress({
      ...progress,
      savedWords: [...progress.savedWords, newWord]
    });

    addHistoryLog("grammar", "Lưu sổ tay từ vựng", `Đã lưu từ "${word}" vào số tay học tập.`);
  };

  const handleRemoveWord = (word: string) => {
    const filtered = progress.savedWords.filter((w) => w.word.toLowerCase() !== word.toLowerCase());
    saveProgress({
      ...progress,
      savedWords: filtered
    });
  };

  const handleRestoreProgress = (restored: UserProgress) => {
    setProgress(restored);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(restored));
  };

  const navigationItems = [
    { id: "grammar", label: "Cấu Trúc Ngữ Pháp", icon: BookOpen },
    { id: "listening", label: "Luyện Nghe Phản Xạ", icon: Volume2 },
    { id: "speaking", label: "Phát Âm & Ghi Âm", icon: Mic },
    { id: "communication", label: "Giao Tiếp Sư Phạm", icon: MessageSquare },
    { id: "practice", label: "Trắc Nghiệm & Sửa Lỗi AI", icon: Award },
    { id: "dictionary", label: "Tra Từ Điển Thông Minh", icon: BookMarked },
    { id: "progress", label: "Tiến Trình & Đồng Bộ", icon: BarChart3 }
  ];

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 flex flex-col font-sans transition-all duration-300" id="main-container">
      {/* Top Bar - Creator Information Banner */}
      <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-750 text-white text-[11px] font-semibold py-2 px-4 shadow-sm border-b border-emerald-500/10 flex flex-col md:flex-row items-center justify-center gap-x-4 gap-y-1.5 transition-all text-center" id="creator-topbar">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
          </span>
          <span>
            Giáo viên: <strong className="text-emerald-100 font-extrabold uppercase tracking-wide">Nguyễn Bá Thính</strong>
          </span>
        </div>
        <span className="hidden md:inline text-emerald-300/60">•</span>
        <span>Trường THCS Phan Đình Phùng, Cư Jút, Lâm Đồng</span>
        <span className="hidden md:inline text-emerald-300/60">•</span>
        <div className="flex items-center gap-3">
          <span>SĐT: <strong className="font-mono text-emerald-100">0935136608</strong></span>
          <span className="opacity-40">|</span>
          <span>Email: <strong className="font-mono text-emerald-100">nbtcomputer@gmail.com</strong></span>
        </div>
      </div>

      {/* Upper Navigation Bar */}
      <header className="sticky top-0 z-40 bg-white/80 dark:bg-zinc-900/85 backdrop-blur border-b border-zinc-200 dark:border-zinc-800 transition-colors" id="app-header">
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              id="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-xl transition-all"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center text-white shadow-sm shadow-emerald-500/20">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-sm tracking-tight">Teacher Prep</span>
                <span className="text-[10px] text-zinc-400 font-mono tracking-wider uppercase font-semibold">Khảo Sát Tiếng Anh Giáo Viên</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Quick stats badges */}
            <div className="hidden md:flex items-center gap-1 bg-orange-50 dark:bg-orange-950/20 px-3 py-1.5 rounded-full border border-orange-100 dark:border-orange-900/30">
              <Flame className="h-4 w-4 text-orange-500 fill-current" />
              <span className="text-xs font-bold text-orange-800 dark:text-orange-400">{progress.streakCount} Ngày học</span>
            </div>

            <div className="hidden md:flex items-center gap-1 bg-emerald-50 dark:bg-emerald-950/20 px-3 py-1.5 rounded-full border border-emerald-100 dark:border-emerald-900/30">
              <BookMarked className="h-4 w-4 text-emerald-500" />
              <span className="text-xs font-bold text-emerald-800 dark:text-emerald-400">{progress.savedWords.length} Từ vựng</span>
            </div>

            {/* Dark mode toggle */}
            <button
              id="theme-toggle-btn"
              onClick={() => setDarkMode(!darkMode)}
              className="p-2.5 bg-zinc-50 dark:bg-zinc-850 hover:bg-zinc-150 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800 rounded-xl transition-all"
              title="Chuyển chế độ Sáng/Tối"
            >
              {darkMode ? <Sun className="h-4 w-4 text-amber-500" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Workspace Frame */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-6 py-6 flex flex-col lg:grid lg:grid-cols-12 gap-6 h-[calc(100vh-4rem)]">
        {/* Left Desktop Sidebar Navigation */}
        <aside className="hidden lg:block lg:col-span-3 flex flex-col gap-1.5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-4 rounded-2xl h-[calc(100vh-8rem)] sticky top-24 overflow-y-auto">
          <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider px-3 mb-2 block">
            Nội dung ôn luyện (Syllabus)
          </span>
          {navigationItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                id={`nav-item-${item.id}`}
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`w-full flex items-center justify-between p-3 rounded-xl text-xs font-bold transition-all ${
                  isActive
                    ? "bg-emerald-500 text-white shadow-sm shadow-emerald-500/10"
                    : "hover:bg-zinc-50 dark:hover:bg-zinc-800/60 text-zinc-600 dark:text-zinc-400"
                }`}
              >
                <div className="flex items-center gap-3">
                  <IconComponent className="h-4.5 w-4.5 flex-shrink-0" />
                  <span>{item.label}</span>
                </div>
                {!isActive && <ChevronRight className="h-3.5 w-3.5 text-zinc-300" />}
              </button>
            );
          })}

          {/* Creator Information Card in Sidebar */}
          <div className="mt-auto pt-4 border-t border-zinc-150 dark:border-zinc-800/80 flex flex-col gap-2">
            <div className="p-3 bg-emerald-500/5 dark:bg-emerald-950/10 border border-emerald-500/20 dark:border-emerald-900/30 rounded-xl flex flex-col gap-1">
              <span className="text-[9px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">Bản quyền tác giả</span>
              <span className="font-extrabold text-xs text-zinc-800 dark:text-zinc-100">GV. Nguyễn Bá Thính</span>
              <span className="text-[10px] text-zinc-500 dark:text-zinc-400 leading-tight">THCS Phan Đình Phùng</span>
              <span className="text-[10px] text-zinc-400 dark:text-zinc-500 leading-tight">Cư Jút, Lâm Đồng</span>
            </div>
          </div>
        </aside>

        {/* Mobile menu modal dropdown */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="lg:hidden absolute left-0 right-0 top-16 bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 p-4 flex flex-col gap-1 shadow-lg z-30"
            >
              {navigationItems.map((item) => {
                const IconComponent = item.icon;
                const isActive = activeSection === item.id;
                return (
                  <button
                    id={`mobile-nav-item-${item.id}`}
                    key={item.id}
                    onClick={() => {
                      setActiveSection(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 p-3.5 rounded-xl text-xs font-bold ${
                      isActive ? "bg-emerald-500 text-white" : "text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800"
                    }`}
                  >
                    <IconComponent className="h-4.5 w-4.5" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Central Display View */}
        <main className="lg:col-span-9 h-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.15 }}
              className="h-full"
            >
              {activeSection === "grammar" && <GrammarSection />}
              {activeSection === "listening" && (
                <ListeningSection
                  onAddHistoryLog={addHistoryLog}
                  onIncrementListeningTime={incrementListeningTime}
                />
              )}
              {activeSection === "speaking" && (
                <SpeakingSection
                  onAddHistoryLog={addHistoryLog}
                  onUpdateSpeakingAttempt={updateSpeakingAttempt}
                />
              )}
              {activeSection === "communication" && <CommunicationSection />}
              {activeSection === "practice" && (
                <PracticeSection
                  onAddHistoryLog={addHistoryLog}
                  onUpdateQuizScore={updateQuizScore}
                />
              )}
              {activeSection === "dictionary" && (
                <DictionarySection
                  savedWords={progress.savedWords}
                  onSaveWord={handleSaveWord}
                  onRemoveWord={handleRemoveWord}
                />
              )}
              {activeSection === "progress" && (
                <ProgressSection
                  progress={progress}
                  onRestoreProgress={handleRestoreProgress}
                  onAddHistoryLog={addHistoryLog}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
