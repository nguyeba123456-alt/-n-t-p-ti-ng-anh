import { useState, useMemo } from "react";
import { quizChaptersData } from "../data/quizData";
import { 
  fillBlankExercises, 
  trueFalseExercises, 
  tenseComparisonExercises, 
  extraQuizChapters 
} from "../data/practiceData";
import { 
  QuizChapter, 
  QuizQuestion, 
  FillBlankExercise, 
  TrueFalseExercise, 
  TenseComparisonExercise 
} from "../types";
import { 
  Sparkles, 
  CheckCircle2, 
  XCircle, 
  AlertCircle, 
  RefreshCw, 
  Send, 
  HelpCircle, 
  GraduationCap, 
  ArrowRight,
  BookOpen,
  Check,
  FileText,
  Bookmark,
  Award,
  ListFilter
} from "lucide-react";
import { motion } from "motion/react";

interface PracticeSectionProps {
  onAddHistoryLog: (type: "quiz" | "grammar" | "listening" | "speaking" | "sync", title: string, detail: string, score?: number, totalQuestions?: number) => void;
  onUpdateQuizScore: (chapterId: string, score: number) => void;
}

type PracticeMode = "quiz" | "fill-blank" | "true-false" | "tense-comparison" | "checker" | "ai-generator";

export default function PracticeSection({ onAddHistoryLog, onUpdateQuizScore }: PracticeSectionProps) {
  const [activeTab, setActiveTab] = useState<PracticeMode>("quiz");

  // Combine original quizzes with extra chapters
  const allQuizChapters = useMemo(() => {
    return [...quizChaptersData, ...extraQuizChapters];
  }, []);

  // ==========================================
  // STATE DEFINITIONS
  // ==========================================
  
  // 1. Multiple Choice (Quiz) States
  const [selectedChapter, setSelectedChapter] = useState<QuizChapter>(allQuizChapters[0]);
  const [userAnswers, setUserAnswers] = useState<{ [qId: string]: number }>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizResultScore, setQuizResultScore] = useState(0);

  // 2. Fill-in-the-blanks (Điền từ) States
  const [selectedFillBlank, setSelectedFillBlank] = useState<FillBlankExercise>(fillBlankExercises[0]);
  const [userFillBlankAnswers, setUserFillBlankAnswers] = useState<{ [qId: string]: string }>({});
  const [fillBlankSubmitted, setFillBlankSubmitted] = useState(false);
  const [fillBlankResultScore, setFillBlankResultScore] = useState(0);

  // 3. True/False States
  const [selectedTrueFalse, setSelectedTrueFalse] = useState<TrueFalseExercise>(trueFalseExercises[0]);
  const [userTrueFalseAnswers, setUserTrueFalseAnswers] = useState<{ [qId: string]: boolean }>({});
  const [trueFalseSubmitted, setTrueFalseSubmitted] = useState(false);
  const [trueFalseResultScore, setTrueFalseResultScore] = useState(0);

  // 4. Tense Comparison (Phân biệt thì) States
  const [selectedTenseComp, setSelectedTenseComp] = useState<TenseComparisonExercise>(tenseComparisonExercises[0]);
  const [userTenseCompAnswers, setUserTenseCompAnswers] = useState<{ [qId: string]: "A" | "B" }>({});
  const [tenseCompSubmitted, setTenseCompSubmitted] = useState(false);
  const [tenseCompResultScore, setTenseCompResultScore] = useState(0);

  // 5. AI Grammar Checker States
  const [grammarText, setGrammarText] = useState("");
  const [checkerLoading, setCheckerLoading] = useState(false);
  const [checkerResult, setCheckerResult] = useState<any>(null);
  const [checkerError, setCheckerError] = useState<string | null>(null);

  // 6. AI Generator States
  const [genCategory, setGenCategory] = useState<"quiz" | "fill-blank" | "true-false" | "tense-comparison">("quiz");
  const [genTopic, setGenTopic] = useState("");
  const [genLevel, setGenLevel] = useState<"Basic" | "Intermediate" | "Advanced">("Intermediate");
  const [genLoading, setGenLoading] = useState(false);
  const [genError, setGenError] = useState<string | null>(null);
  const [generatedExercise, setGeneratedExercise] = useState<any>(null);
  const [genUserAnswers, setGenUserAnswers] = useState<{ [key: string]: any }>({});
  const [genSubmitted, setGenSubmitted] = useState(false);
  const [genScore, setGenScore] = useState(0);

  // ==========================================
  // RESET HANDLERS
  // ==========================================
  const handleResetQuiz = () => {
    setUserAnswers({});
    setQuizSubmitted(false);
    setQuizResultScore(0);
  };

  const handleResetFillBlank = () => {
    setUserFillBlankAnswers({});
    setFillBlankSubmitted(false);
    setFillBlankResultScore(0);
  };

  const handleResetTrueFalse = () => {
    setUserTrueFalseAnswers({});
    setTrueFalseSubmitted(false);
    setTrueFalseResultScore(0);
  };

  const handleResetTenseComp = () => {
    setUserTenseCompAnswers({});
    setTenseCompSubmitted(false);
    setTenseCompResultScore(0);
  };

  const handleResetGenExercise = () => {
    setGenUserAnswers({});
    setGenSubmitted(false);
    setGenScore(0);
  };

  // ==========================================
  // SUBMIT HANDLERS
  // ==========================================
  
  // 1. Submit Multiple Choice Quiz
  const handleSubmitQuiz = () => {
    if (quizSubmitted) return;

    if (Object.keys(userAnswers).length < selectedChapter.questions.length) {
      alert("Vui lòng trả lời đầy đủ tất cả các câu hỏi!");
      return;
    }

    let correctCount = 0;
    selectedChapter.questions.forEach((q) => {
      if (userAnswers[q.id] === q.correctAnswer) {
        correctCount++;
      }
    });

    setQuizResultScore(correctCount);
    setQuizSubmitted(true);

    onUpdateQuizScore(selectedChapter.id, correctCount);
    onAddHistoryLog(
      "quiz",
      `Thi trắc nghiệm: ${selectedChapter.title}`,
      `Hoàn thành bài kiểm tra chương. Đạt ${correctCount}/${selectedChapter.questions.length} câu đúng.`,
      correctCount,
      selectedChapter.questions.length
    );
  };

  // 2. Submit Fill-in-the-blank
  const handleSubmitFillBlank = () => {
    if (fillBlankSubmitted) return;

    if (Object.keys(userFillBlankAnswers).length < selectedFillBlank.questions.length) {
      alert("Vui lòng điền từ vào tất cả các chỗ trống!");
      return;
    }

    let correctCount = 0;
    selectedFillBlank.questions.forEach((q) => {
      if (userFillBlankAnswers[q.id] === q.correctWord) {
        correctCount++;
      }
    });

    setFillBlankResultScore(correctCount);
    setFillBlankSubmitted(true);

    onAddHistoryLog(
      "quiz",
      `Điền từ: ${selectedFillBlank.title}`,
      `Hoàn thành bài tập điền từ vào chỗ trống. Đạt ${correctCount}/${selectedFillBlank.questions.length} câu đúng.`,
      correctCount,
      selectedFillBlank.questions.length
    );
  };

  // 3. Submit True / False
  const handleSubmitTrueFalse = () => {
    if (trueFalseSubmitted) return;

    if (Object.keys(userTrueFalseAnswers).length < selectedTrueFalse.questions.length) {
      alert("Vui lòng hoàn thành tất cả các câu Đúng/Sai!");
      return;
    }

    let correctCount = 0;
    selectedTrueFalse.questions.forEach((q) => {
      if (userTrueFalseAnswers[q.id] === q.isTrue) {
        correctCount++;
      }
    });

    setTrueFalseResultScore(correctCount);
    setTrueFalseSubmitted(true);

    onAddHistoryLog(
      "quiz",
      `Đúng/Sai: ${selectedTrueFalse.title}`,
      `Hoàn thành bài tập trắc nghiệm đúng sai. Đạt ${correctCount}/${selectedTrueFalse.questions.length} câu đúng.`,
      correctCount,
      selectedTrueFalse.questions.length
    );
  };

  // 4. Submit Tense Comparison
  const handleSubmitTenseComp = () => {
    if (tenseCompSubmitted) return;

    if (Object.keys(userTenseCompAnswers).length < selectedTenseComp.questions.length) {
      alert("Vui lòng hoàn thành tất cả các câu phân biệt cấu trúc thì!");
      return;
    }

    let correctCount = 0;
    selectedTenseComp.questions.forEach((q) => {
      const userAns = userTenseCompAnswers[q.id];
      if (userAns === q.correctOption) {
        correctCount++;
      }
    });

    setTenseCompResultScore(correctCount);
    setTenseCompSubmitted(true);

    onAddHistoryLog(
      "grammar",
      `Phân biệt thì: ${selectedTenseComp.title}`,
      `Hoàn thành bài tập so sánh và phân biệt cấu trúc thì tiếng Anh. Đạt ${correctCount}/${selectedTenseComp.questions.length} câu đúng.`,
      correctCount,
      selectedTenseComp.questions.length
    );
  };

  // 5. Run AI Grammar Checker
  const handleCheckGrammar = async () => {
    if (!grammarText.trim()) return;

    setCheckerLoading(true);
    setCheckerError(null);
    setCheckerResult(null);

    try {
      const response = await fetch("/api/check-grammar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: grammarText })
      });

      if (!response.ok) {
        throw new Error("Không thể liên kết với máy chủ phân tích ngữ pháp.");
      }

      const data = await response.json();
      setCheckerResult(data);

      onAddHistoryLog(
        "grammar",
        "Sửa lỗi ngữ pháp AI",
        `Kiểm tra đoạn văn: "${grammarText.slice(0, 30)}...". Phát hiện ${data.hasErrors ? data.corrections.length : 0} lỗi.`
      );
    } catch (err: any) {
      console.error(err);
      setCheckerError(err.message || "Đã xảy ra lỗi không xác định.");
    } finally {
      setCheckerLoading(false);
    }
  };

  // 6. AI Exercise Generation Handler
  const handleGenerateExercise = async () => {
    if (!genTopic.trim()) {
      alert("Vui lòng điền chủ đề bài tập!");
      return;
    }

    setGenLoading(true);
    setGenError(null);
    setGeneratedExercise(null);
    setGenUserAnswers({});
    setGenSubmitted(false);
    setGenScore(0);

    try {
      const response = await fetch("/api/generate-exercise", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          category: genCategory,
          topic: genTopic,
          level: genLevel
        })
      });

      if (!response.ok) {
        throw new Error("Không thể liên kết với máy chủ sinh bài tập AI.");
      }

      const data = await response.json();
      setGeneratedExercise(data);

      onAddHistoryLog(
        "quiz",
        `Đề AI: ${data.title}`,
        `Hệ thống AI tự động sinh đề thi chủ đề "${genTopic}" (${genLevel})`
      );
    } catch (err: any) {
      console.error(err);
      setGenError(err.message || "Đã xảy ra lỗi khi tạo đề thi.");
    } finally {
      setGenLoading(false);
    }
  };

  // 7. Submit AI Generated Exercise
  const handleSubmitGenExercise = () => {
    if (!generatedExercise || genSubmitted) return;

    const questions = generatedExercise.questions || [];
    
    if (Object.keys(genUserAnswers).length < questions.length) {
      alert("Vui lòng hoàn thành toàn bộ câu hỏi trong bài tập AI!");
      return;
    }

    let correctCount = 0;
    questions.forEach((q: any) => {
      const userChoice = genUserAnswers[q.id];
      if (genCategory === "quiz") {
        if (Number(userChoice) === q.correctAnswer) correctCount++;
      } else if (genCategory === "fill-blank") {
        if (userChoice === q.correctWord) correctCount++;
      } else if (genCategory === "true-false") {
        if (userChoice === q.isTrue) correctCount++;
      } else if (genCategory === "tense-comparison") {
        if (userChoice === q.correctOption) correctCount++;
      }
    });

    setGenScore(correctCount);
    setGenSubmitted(true);

    onAddHistoryLog(
      "quiz",
      `Sinh đề AI: ${generatedExercise.title}`,
      `Hoàn thành bài tập tự sinh của AI. Đạt ${correctCount}/${questions.length} câu đúng.`,
      correctCount,
      questions.length
    );
  };

  return (
    <div className="flex flex-col gap-6 h-full" id="practice-section">
      {/* Dynamic Sub Tabs */}
      <div className="flex border-b border-zinc-200 dark:border-zinc-800 pb-px overflow-x-auto scrollbar-none">
        {[
          { id: "quiz", label: "Trắc nghiệm 4 đáp án", icon: FileText },
          { id: "fill-blank", label: "Chọn từ điền vào chỗ trống", icon: Bookmark },
          { id: "true-false", label: "Trắc nghiệm Đúng / Sai", icon: CheckCircle2 },
          { id: "tense-comparison", label: "Phân biệt Cấu trúc Thì", icon: ListFilter },
          { id: "ai-generator", label: "Tự sinh đề thi AI ✨", icon: Sparkles },
          { id: "checker", label: "AI Sửa lỗi ngữ pháp", icon: Sparkles }
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              id={`practice-tab-${tab.id}`}
              key={tab.id}
              onClick={() => setActiveTab(tab.id as PracticeMode)}
              className={`flex items-center gap-2 px-4 py-3 text-xs font-semibold border-b-2 transition-all whitespace-nowrap ${
                isActive
                  ? "border-emerald-500 text-emerald-600 dark:text-emerald-400"
                  : "border-transparent text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200"
              }`}
            >
              <Icon className="h-4 w-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* ==========================================
          MODE 1: MULTIPLE CHOICE (QUIZ)
          ========================================== */}
      {activeTab === "quiz" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Chapter selection column */}
          <div className="lg:col-span-4 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4 flex flex-col gap-2.5 max-h-[calc(100vh-16rem)] overflow-y-auto">
            <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider px-1">Các chương trắc nghiệm</span>
            {allQuizChapters.map((chap) => (
              <button
                id={`chap-btn-${chap.id}`}
                key={chap.id}
                onClick={() => {
                  setSelectedChapter(chap);
                  setUserAnswers({});
                  setQuizSubmitted(false);
                  setQuizResultScore(0);
                }}
                className={`p-4 rounded-xl text-left border transition-all flex flex-col gap-1 ${
                  selectedChapter.id === chap.id
                    ? "bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-500 text-emerald-900 dark:text-emerald-300"
                    : "border-zinc-100 dark:border-zinc-850 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300"
                }`}
              >
                <h4 className="font-bold text-xs">{chap.title}</h4>
                <p className="text-[10px] text-zinc-400 dark:text-zinc-500 leading-relaxed mt-0.5">{chap.description}</p>
              </button>
            ))}
          </div>

          {/* Quiz rendering column */}
          <div className="lg:col-span-8 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 h-[calc(100vh-16rem)] overflow-y-auto flex flex-col gap-6">
            <div className="border-b border-zinc-100 dark:border-zinc-800 pb-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-zinc-900 dark:text-white">{selectedChapter.title}</h2>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">{selectedChapter.description}</p>
              </div>
              {quizSubmitted && (
                <div className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 dark:bg-emerald-950/35 border border-emerald-200 dark:border-emerald-900/30 rounded-xl">
                  <Award className="h-4 w-4 text-emerald-500" />
                  <span className="text-xs font-bold text-emerald-700 dark:text-emerald-300">
                    Điểm: {quizResultScore}/{selectedChapter.questions.length}
                  </span>
                </div>
              )}
            </div>

            <div className="flex flex-col gap-6">
              {selectedChapter.questions.map((q, qIdx) => {
                const isSelectedAnswerCorrect = userAnswers[q.id] === q.correctAnswer;
                return (
                  <div key={q.id} className="flex flex-col gap-3 p-4 bg-zinc-50/20 dark:bg-zinc-900/10 border border-zinc-150 dark:border-zinc-800/35 rounded-2xl">
                    <span className="font-semibold text-xs text-zinc-900 dark:text-white leading-relaxed">
                      Câu {qIdx + 1}: {q.question}
                    </span>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-1">
                      {q.options.map((opt, optIdx) => {
                        const isSelected = userAnswers[q.id] === optIdx;
                        let optBg = "bg-white dark:bg-zinc-950 hover:bg-zinc-50 dark:hover:bg-zinc-900";
                        let optBorder = "border-zinc-200 dark:border-zinc-800";

                        if (quizSubmitted) {
                          if (optIdx === q.correctAnswer) {
                            optBg = "bg-emerald-100/40 dark:bg-emerald-950/20";
                            optBorder = "border-emerald-500 text-emerald-900 dark:text-emerald-400";
                          } else if (isSelected && !isSelectedAnswerCorrect) {
                            optBg = "bg-rose-100/40 dark:bg-rose-950/20";
                            optBorder = "border-rose-500 text-rose-900 dark:text-rose-400";
                          } else {
                            optBg = "bg-zinc-50/50 dark:bg-zinc-900/5 opacity-50";
                          }
                        } else if (isSelected) {
                          optBg = "bg-emerald-50/30 dark:bg-emerald-950/10";
                          optBorder = "border-emerald-500 ring-1 ring-emerald-500";
                        }

                        return (
                          <button
                            id={`chap-q-${q.id}-opt-${optIdx}`}
                            key={optIdx}
                            onClick={() => {
                              if (quizSubmitted) return;
                              setUserAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
                            }}
                            className={`flex items-center text-left px-4 py-2.5 rounded-xl border text-xs font-medium transition-all ${optBg} ${optBorder}`}
                            disabled={quizSubmitted}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {quizSubmitted && (
                      <div className="mt-2 text-xs text-zinc-500 dark:text-zinc-400 bg-zinc-50 dark:bg-zinc-950 p-3 rounded-lg border border-zinc-150 dark:border-zinc-850 flex gap-1.5">
                        <HelpCircle className="h-4 w-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-zinc-800 dark:text-zinc-200">Gợi ý đáp án:</strong> {q.explanation}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex gap-3 justify-end mt-4 border-t border-zinc-100 dark:border-zinc-800 pt-4">
              {quizSubmitted ? (
                <button
                  id="btn-restart-quiz"
                  onClick={handleResetQuiz}
                  className="px-5 py-2 bg-zinc-100 dark:bg-zinc-850 hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 rounded-xl font-semibold text-xs transition-all"
                >
                  Làm lại chương này
                </button>
              ) : (
                <button
                  id="btn-submit-vocab-quiz"
                  onClick={handleSubmitQuiz}
                  className="px-6 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-semibold text-xs transition-all shadow-sm"
                >
                  Gửi câu trả lời
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ==========================================
          MODE 2: CHỌN TỪ ĐIỀN VÀO CHỖ TRỐNG (FILL BLANKS)
          ========================================== */}
      {activeTab === "fill-blank" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Exercises selector */}
          <div className="lg:col-span-4 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4 flex flex-col gap-2.5 max-h-[calc(100vh-16rem)] overflow-y-auto">
            <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider px-1">Các bài tập điền từ</span>
            {fillBlankExercises.map((ex) => (
              <button
                id={`fb-btn-${ex.id}`}
                key={ex.id}
                onClick={() => {
                  setSelectedFillBlank(ex);
                  handleResetFillBlank();
                }}
                className={`p-4 rounded-xl text-left border transition-all flex flex-col gap-1 ${
                  selectedFillBlank.id === ex.id
                    ? "bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-500 text-emerald-900 dark:text-emerald-300"
                    : "border-zinc-100 dark:border-zinc-850 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300"
                }`}
              >
                <h4 className="font-bold text-xs">{ex.title}</h4>
                <p className="text-[10px] text-zinc-400 dark:text-zinc-500 leading-relaxed mt-0.5">{ex.description}</p>
              </button>
            ))}
          </div>

          {/* Exercise rendering panel */}
          <div className="lg:col-span-8 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 h-[calc(100vh-16rem)] overflow-y-auto flex flex-col gap-6">
            <div className="border-b border-zinc-100 dark:border-zinc-800 pb-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-zinc-900 dark:text-white">{selectedFillBlank.title}</h2>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">{selectedFillBlank.description}</p>
              </div>
              {fillBlankSubmitted && (
                <div className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 dark:bg-emerald-950/35 border border-emerald-200 dark:border-emerald-900/30 rounded-xl">
                  <Award className="h-4 w-4 text-emerald-500" />
                  <span className="text-xs font-bold text-emerald-700 dark:text-emerald-300">
                    Đúng: {fillBlankResultScore}/{selectedFillBlank.questions.length}
                  </span>
                </div>
              )}
            </div>

            <div className="flex flex-col gap-6">
              {selectedFillBlank.questions.map((q, qIdx) => {
                const userChoice = userFillBlankAnswers[q.id] || "";
                const isCorrect = userChoice === q.correctWord;
                const optionsPool = [q.correctWord, ...q.distractors].sort();

                return (
                  <div key={q.id} className="flex flex-col gap-3 p-4 bg-zinc-50/20 dark:bg-zinc-900/10 border border-zinc-150 dark:border-zinc-800/35 rounded-2xl">
                    <div className="text-xs text-zinc-900 dark:text-white font-medium leading-relaxed flex flex-wrap items-center gap-y-2">
                      <span className="font-bold mr-1 bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 rounded text-[10px]">Câu {qIdx + 1}</span>
                      <span>{q.sentenceBefore}</span>
                      
                      {/* Select Option in place */}
                      <select
                        id={`fb-q-${q.id}-select`}
                        disabled={fillBlankSubmitted}
                        value={userChoice}
                        onChange={(e) => {
                          const val = e.target.value;
                          setUserFillBlankAnswers(prev => ({ ...prev, [q.id]: val }));
                        }}
                        className={`mx-1 px-3 py-1 text-xs font-bold rounded-lg border focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all ${
                          fillBlankSubmitted
                            ? isCorrect
                              ? "bg-emerald-100 border-emerald-500 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                              : "bg-rose-100 border-rose-500 text-rose-800 dark:bg-rose-950 dark:text-rose-300"
                            : "bg-zinc-50 dark:bg-zinc-950 border-zinc-300 dark:border-zinc-700 text-emerald-600 dark:text-emerald-400"
                        }`}
                      >
                        <option value="">-- Chọn từ thích hợp --</option>
                        {optionsPool.map((word) => (
                          <option key={word} value={word}>{word}</option>
                        ))}
                      </select>

                      <span>{q.sentenceAfter}</span>

                      {fillBlankSubmitted && (
                        <span className="ml-2">
                          {isCorrect ? (
                            <Check className="h-4 w-4 text-emerald-500 inline" />
                          ) : (
                            <span className="text-rose-500 text-xs font-bold font-mono">({q.correctWord})</span>
                          )}
                        </span>
                      )}
                    </div>

                    {fillBlankSubmitted && (
                      <div className="mt-2 text-xs text-zinc-500 dark:text-zinc-400 bg-zinc-50 dark:bg-zinc-950 p-3 rounded-lg border border-zinc-150 dark:border-zinc-850 flex gap-1.5">
                        <HelpCircle className="h-4 w-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-zinc-800 dark:text-zinc-200">Gợi ý đáp án:</strong> {q.explanation}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex gap-3 justify-end mt-4 border-t border-zinc-100 dark:border-zinc-800 pt-4">
              {fillBlankSubmitted ? (
                <button
                  id="btn-restart-fb"
                  onClick={handleResetFillBlank}
                  className="px-5 py-2 bg-zinc-100 dark:bg-zinc-850 hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 rounded-xl font-semibold text-xs transition-all"
                >
                  Làm lại bài này
                </button>
              ) : (
                <button
                  id="btn-submit-fb"
                  onClick={handleSubmitFillBlank}
                  className="px-6 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-semibold text-xs transition-all shadow-sm"
                >
                  Gửi câu trả lời
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ==========================================
          MODE 3: TRUE OR FALSE (ĐÚNG / SAI)
          ========================================== */}
      {activeTab === "true-false" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* True / False selection */}
          <div className="lg:col-span-4 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4 flex flex-col gap-2.5 max-h-[calc(100vh-16rem)] overflow-y-auto">
            <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider px-1">Các bài tập Đúng / Sai</span>
            {trueFalseExercises.map((ex) => (
              <button
                id={`tf-btn-${ex.id}`}
                key={ex.id}
                onClick={() => {
                  setSelectedTrueFalse(ex);
                  handleResetTrueFalse();
                }}
                className={`p-4 rounded-xl text-left border transition-all flex flex-col gap-1 ${
                  selectedTrueFalse.id === ex.id
                    ? "bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-500 text-emerald-900 dark:text-emerald-300"
                    : "border-zinc-100 dark:border-zinc-850 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300"
                }`}
              >
                <h4 className="font-bold text-xs">{ex.title}</h4>
                <p className="text-[10px] text-zinc-400 dark:text-zinc-500 leading-relaxed mt-0.5">{ex.description}</p>
              </button>
            ))}
          </div>

          {/* Exercise rendering panel */}
          <div className="lg:col-span-8 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 h-[calc(100vh-16rem)] overflow-y-auto flex flex-col gap-6">
            <div className="border-b border-zinc-100 dark:border-zinc-800 pb-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-zinc-900 dark:text-white">{selectedTrueFalse.title}</h2>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">{selectedTrueFalse.description}</p>
              </div>
              {trueFalseSubmitted && (
                <div className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 dark:bg-emerald-950/35 border border-emerald-200 dark:border-emerald-900/30 rounded-xl">
                  <Award className="h-4 w-4 text-emerald-500" />
                  <span className="text-xs font-bold text-emerald-700 dark:text-emerald-300">
                    Đúng: {trueFalseResultScore}/{selectedTrueFalse.questions.length}
                  </span>
                </div>
              )}
            </div>

            <div className="flex flex-col gap-6">
              {selectedTrueFalse.questions.map((q, qIdx) => {
                const userChoice = userTrueFalseAnswers[q.id];
                const isSelectedTrue = userChoice === true;
                const isSelectedFalse = userChoice === false;
                const isAnswerCorrect = userChoice === q.isTrue;

                return (
                  <div key={q.id} className="flex flex-col gap-3 p-4 bg-zinc-50/20 dark:bg-zinc-900/10 border border-zinc-150 dark:border-zinc-800/35 rounded-2xl">
                    <span className="font-semibold text-xs text-zinc-900 dark:text-white leading-relaxed">
                      Câu {qIdx + 1}: {q.statement}
                    </span>

                    <div className="flex gap-3 mt-1">
                      {/* TRUE BUTTON */}
                      <button
                        id={`tf-q-${q.id}-true`}
                        disabled={trueFalseSubmitted}
                        onClick={() => setUserTrueFalseAnswers(prev => ({ ...prev, [q.id]: true }))}
                        className={`px-6 py-2 rounded-xl text-xs font-bold border transition-all flex items-center gap-1.5 ${
                          trueFalseSubmitted
                            ? q.isTrue
                              ? "bg-emerald-100/40 border-emerald-500 text-emerald-700 dark:text-emerald-400"
                              : isSelectedTrue
                                ? "bg-rose-100/40 border-rose-500 text-rose-700 dark:text-rose-400"
                                : "bg-zinc-50 dark:bg-zinc-950 opacity-40 border-zinc-200 dark:border-zinc-850"
                            : isSelectedTrue
                              ? "bg-emerald-50/40 border-emerald-500 text-emerald-600"
                              : "bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-900 text-zinc-700 dark:text-zinc-300"
                        }`}
                      >
                        Đúng (True)
                      </button>

                      {/* FALSE BUTTON */}
                      <button
                        id={`tf-q-${q.id}-false`}
                        disabled={trueFalseSubmitted}
                        onClick={() => setUserTrueFalseAnswers(prev => ({ ...prev, [q.id]: false }))}
                        className={`px-6 py-2 rounded-xl text-xs font-bold border transition-all flex items-center gap-1.5 ${
                          trueFalseSubmitted
                            ? !q.isTrue
                              ? "bg-emerald-100/40 border-emerald-500 text-emerald-700 dark:text-emerald-400"
                              : isSelectedFalse
                                ? "bg-rose-100/40 border-rose-500 text-rose-700 dark:text-rose-400"
                                : "bg-zinc-50 dark:bg-zinc-950 opacity-40 border-zinc-200 dark:border-zinc-850"
                            : isSelectedFalse
                              ? "bg-emerald-50/40 border-emerald-500 text-emerald-600"
                              : "bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-900 text-zinc-700 dark:text-zinc-300"
                        }`}
                      >
                        Sai (False)
                      </button>
                    </div>

                    {trueFalseSubmitted && (
                      <div className="mt-2 text-xs text-zinc-500 dark:text-zinc-400 bg-zinc-50 dark:bg-zinc-950 p-3 rounded-lg border border-zinc-150 dark:border-zinc-850 flex gap-1.5">
                        <HelpCircle className="h-4 w-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-zinc-800 dark:text-zinc-200">Gợi ý đáp án:</strong> {q.explanation}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex gap-3 justify-end mt-4 border-t border-zinc-100 dark:border-zinc-800 pt-4">
              {trueFalseSubmitted ? (
                <button
                  id="btn-restart-tf"
                  onClick={handleResetTrueFalse}
                  className="px-5 py-2 bg-zinc-100 dark:bg-zinc-850 hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 rounded-xl font-semibold text-xs transition-all"
                >
                  Làm lại bài này
                </button>
              ) : (
                <button
                  id="btn-submit-tf"
                  onClick={handleSubmitTrueFalse}
                  className="px-6 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-semibold text-xs transition-all shadow-sm"
                >
                  Gửi câu trả lời
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ==========================================
          MODE 4: TENSE COMPARISON (PHÂN BIỆT THÌ)
          ========================================== */}
      {activeTab === "tense-comparison" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Tense selections list */}
          <div className="lg:col-span-4 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4 flex flex-col gap-2.5 max-h-[calc(100vh-16rem)] overflow-y-auto">
            <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider px-1">Các bài so sánh thì</span>
            {tenseComparisonExercises.map((ex) => (
              <button
                id={`tc-btn-${ex.id}`}
                key={ex.id}
                onClick={() => {
                  setSelectedTenseComp(ex);
                  handleResetTenseComp();
                }}
                className={`p-4 rounded-xl text-left border transition-all flex flex-col gap-1 ${
                  selectedTenseComp.id === ex.id
                    ? "bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-500 text-emerald-900 dark:text-emerald-300"
                    : "border-zinc-100 dark:border-zinc-850 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300"
                }`}
              >
                <h4 className="font-bold text-xs">{ex.title}</h4>
                <p className="text-[10px] text-zinc-400 dark:text-zinc-500 leading-relaxed mt-0.5">{ex.description}</p>
              </button>
            ))}
          </div>

          {/* Practice rendering panel */}
          <div className="lg:col-span-8 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 h-[calc(100vh-16rem)] overflow-y-auto flex flex-col gap-6">
            <div className="border-b border-zinc-100 dark:border-zinc-800 pb-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-zinc-900 dark:text-white">{selectedTenseComp.title}</h2>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">{selectedTenseComp.description}</p>
              </div>
              {tenseCompSubmitted && (
                <div className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 dark:bg-emerald-950/35 border border-emerald-200 dark:border-emerald-900/30 rounded-xl">
                  <Award className="h-4 w-4 text-emerald-500" />
                  <span className="text-xs font-bold text-emerald-700 dark:text-emerald-300">
                    Đúng: {tenseCompResultScore}/{selectedTenseComp.questions.length}
                  </span>
                </div>
              )}
            </div>

            <div className="flex flex-col gap-6">
              {selectedTenseComp.questions.map((q, qIdx) => {
                const userChoice = userTenseCompAnswers[q.id];
                const isSelectedA = userChoice === "A";
                const isSelectedB = userChoice === "B";
                const isAnswerCorrect = userChoice === q.correctOption;

                return (
                  <div key={q.id} className="flex flex-col gap-3 p-4 bg-zinc-50/20 dark:bg-zinc-900/10 border border-zinc-150 dark:border-zinc-800/35 rounded-2xl">
                    <span className="font-semibold text-xs text-zinc-900 dark:text-white leading-relaxed">
                      Câu {qIdx + 1}: {q.sentence.replace("_______", "______")}
                    </span>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-1">
                      {/* OPTION A */}
                      <button
                        id={`tc-q-${q.id}-optA`}
                        disabled={tenseCompSubmitted}
                        onClick={() => setUserTenseCompAnswers(prev => ({ ...prev, [q.id]: "A" }))}
                        className={`flex flex-col gap-1 p-3.5 rounded-xl border text-left transition-all ${
                          tenseCompSubmitted
                            ? q.correctOption === "A"
                              ? "bg-emerald-100/40 border-emerald-500 text-emerald-900 dark:text-emerald-300"
                              : isSelectedA
                                ? "bg-rose-100/40 border-rose-500 text-rose-900 dark:text-rose-300"
                                : "bg-zinc-50 dark:bg-zinc-950 opacity-40 border-zinc-200 dark:border-zinc-850 text-zinc-400"
                            : isSelectedA
                              ? "bg-emerald-50/30 border-emerald-500 ring-1 ring-emerald-500 text-emerald-950 dark:text-emerald-300"
                              : "bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300"
                        }`}
                      >
                        <span className="font-bold text-xs">{q.optionA}</span>
                        <span className="text-[10px] text-zinc-400 dark:text-zinc-500 font-medium">({q.tenseA})</span>
                      </button>

                      {/* OPTION B */}
                      <button
                        id={`tc-q-${q.id}-optB`}
                        disabled={tenseCompSubmitted}
                        onClick={() => setUserTenseCompAnswers(prev => ({ ...prev, [q.id]: "B" }))}
                        className={`flex flex-col gap-1 p-3.5 rounded-xl border text-left transition-all ${
                          tenseCompSubmitted
                            ? q.correctOption === "B"
                              ? "bg-emerald-100/40 border-emerald-500 text-emerald-900 dark:text-emerald-300"
                              : isSelectedB
                                ? "bg-rose-100/40 border-rose-500 text-rose-900 dark:text-rose-300"
                                : "bg-zinc-50 dark:bg-zinc-950 opacity-40 border-zinc-200 dark:border-zinc-850 text-zinc-400"
                            : isSelectedB
                              ? "bg-emerald-50/30 border-emerald-500 ring-1 ring-emerald-500 text-emerald-950 dark:text-emerald-300"
                              : "bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300"
                        }`}
                      >
                        <span className="font-bold text-xs">{q.optionB}</span>
                        <span className="text-[10px] text-zinc-400 dark:text-zinc-500 font-medium">({q.tenseB})</span>
                      </button>
                    </div>

                    {tenseCompSubmitted && (
                      <div className="mt-2 text-xs text-zinc-500 dark:text-zinc-400 bg-zinc-50 dark:bg-zinc-950 p-3 rounded-lg border border-zinc-150 dark:border-zinc-850 flex gap-1.5">
                        <HelpCircle className="h-4 w-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-zinc-800 dark:text-zinc-200">Gợi ý đáp án & Phân tích cấu trúc:</strong> {q.explanation}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex gap-3 justify-end mt-4 border-t border-zinc-100 dark:border-zinc-800 pt-4">
              {tenseCompSubmitted ? (
                <button
                  id="btn-restart-tc"
                  onClick={handleResetTenseComp}
                  className="px-5 py-2 bg-zinc-100 dark:bg-zinc-850 hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 rounded-xl font-semibold text-xs transition-all"
                >
                  Làm lại bài này
                </button>
              ) : (
                <button
                  id="btn-submit-tc"
                  onClick={handleSubmitTenseComp}
                  className="px-6 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-semibold text-xs transition-all shadow-sm"
                >
                  Gửi câu trả lời
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ==========================================
          MODE 4b: AI DYNAMIC EXERCISE GENERATOR
          ========================================== */}
      {activeTab === "ai-generator" && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* AI Generator Controls Form */}
          <div className="xl:col-span-5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 flex flex-col gap-4">
            <div>
              <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider flex items-center gap-1.5 mb-1">
                <Sparkles className="h-4 w-4 text-emerald-500 animate-pulse" /> Trợ lý Sư phạm AI
              </span>
              <h3 className="text-sm font-bold text-zinc-800 dark:text-zinc-200">Tự động biên soạn đề ôn tập</h3>
              <p className="text-[10px] text-zinc-400 leading-relaxed mt-0.5">Hệ thống AI sẽ biên soạn một bộ đề thực hành bám sát nội dung bạn yêu cầu để luyện thi khảo sát tiếng Anh giáo viên.</p>
            </div>

            {/* Form Fields */}
            <div className="flex flex-col gap-3.5">
              {/* Category */}
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Dạng bài tập</label>
                <select
                  id="gen-category-select"
                  value={genCategory}
                  onChange={(e: any) => setGenCategory(e.target.value)}
                  className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl text-xs font-semibold text-zinc-800 dark:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="quiz">Trắc nghiệm 4 đáp án</option>
                  <option value="fill-blank">Chọn từ điền vào chỗ trống</option>
                  <option value="true-false">Trắc nghiệm Đúng / Sai</option>
                  <option value="tense-comparison">Phân biệt Cấu trúc Thì</option>
                </select>
              </div>

              {/* Level */}
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Cấp độ khó</label>
                <div className="grid grid-cols-3 gap-2">
                  {(["Basic", "Intermediate", "Advanced"] as const).map((lvl) => {
                    const labelVi = lvl === "Basic" ? "Cơ bản" : lvl === "Intermediate" ? "Trung cấp" : "Nâng cao";
                    const isSelected = genLevel === lvl;
                    return (
                      <button
                        id={`btn-gen-lvl-${lvl}`}
                        key={lvl}
                        type="button"
                        onClick={() => setGenLevel(lvl)}
                        className={`py-1.5 rounded-lg border text-[10px] font-bold transition-all ${
                          isSelected
                            ? "bg-emerald-500 border-emerald-500 text-white shadow-sm"
                            : "bg-zinc-50 dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-850"
                        }`}
                      >
                        {labelVi} ({lvl})
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Topic / Keywords */}
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Chủ đề học tập & Ngữ pháp trọng tâm</label>
                <input
                  id="gen-topic-input"
                  type="text"
                  placeholder="Ví dụ: Thì hiện tại hoàn thành, Từ vựng IELTS..."
                  value={genTopic}
                  onChange={(e) => setGenTopic(e.target.value)}
                  className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl text-xs font-semibold text-zinc-800 dark:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              {/* Suggestion tags */}
              <div className="flex flex-col gap-1.5">
                <span className="text-[9px] font-bold text-zinc-400 uppercase">Gợi ý từ chuyên gia:</span>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    "Present Perfect vs Past Simple",
                    "Relative Clauses (Mệnh đề quan hệ)",
                    "Subjunctive Mood (Câu giả định)",
                    "Modal Verbs in School Context",
                    "Teacher Classroom Instructions"
                  ].map((sug) => (
                    <button
                      id={`btn-sug-topic-${sug.replace(/\s+/g, "-")}`}
                      key={sug}
                      type="button"
                      onClick={() => setGenTopic(sug)}
                      className="px-2 py-1 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-750 text-zinc-600 dark:text-zinc-300 rounded text-[9px] font-medium transition-all"
                    >
                      {sug}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Action button */}
            <button
              id="btn-trigger-ai-generator"
              onClick={handleGenerateExercise}
              disabled={genLoading || !genTopic.trim()}
              className="mt-2 w-full py-2.5 bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 text-white rounded-xl font-semibold text-xs flex items-center justify-center gap-1.5 transition-all shadow-sm"
            >
              {genLoading ? (
                <>
                  <RefreshCw className="h-3.5 w-3.5 animate-spin" /> Đang soạn đề thi bằng AI...
                </>
              ) : (
                <>
                  <Sparkles className="h-3.5 w-3.5" /> Biên soạn bộ đề AI mới
                </>
              )}
            </button>
          </div>

          {/* AI Generator Output Canvas */}
          <div className="xl:col-span-7 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 h-[calc(100vh-16rem)] overflow-y-auto flex flex-col gap-5 justify-start">
            {!generatedExercise && !genLoading && !genError && (
              <div className="flex flex-col items-center justify-center text-center gap-3 py-16">
                <div className="w-12 h-12 bg-zinc-50 dark:bg-zinc-800/50 text-zinc-400 rounded-full flex items-center justify-center border border-zinc-200 dark:border-zinc-800">
                  <Sparkles className="h-5 w-5 text-emerald-500 animate-pulse" />
                </div>
                <div className="flex flex-col max-w-sm">
                  <span className="font-bold text-xs text-zinc-800 dark:text-zinc-200">Sẵn sàng phục vụ</span>
                  <p className="text-[10px] text-zinc-400 mt-0.5 leading-relaxed">Chọn chủ đề và định dạng bài tập bên trái, AI sẽ thiết kế các câu hỏi thực hành chuyên biệt kèm giải thích cặn kẽ ngay lập tức.</p>
                </div>
              </div>
            )}

            {genLoading && (
              <div className="flex flex-col gap-4 py-8">
                <div className="flex items-center gap-2">
                  <RefreshCw className="h-4 w-4 text-emerald-500 animate-spin" />
                  <span className="text-xs font-bold text-zinc-600 dark:text-zinc-400">Giảng viên AI đang soạn thảo bộ câu hỏi...</span>
                </div>
                <div className="h-4 bg-zinc-100 dark:bg-zinc-800 rounded-md animate-pulse w-2/3" />
                <div className="h-20 bg-zinc-50 dark:bg-zinc-800/40 rounded-xl animate-pulse" />
                <div className="h-4 bg-zinc-100 dark:bg-zinc-800 rounded-md animate-pulse w-1/2" />
                <div className="h-20 bg-zinc-50 dark:bg-zinc-800/40 rounded-xl animate-pulse" />
              </div>
            )}

            {genError && (
              <div className="p-4 bg-rose-50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/15 rounded-xl flex items-start gap-2.5">
                <AlertCircle className="h-5 w-5 text-rose-500 flex-shrink-0" />
                <div className="flex flex-col gap-1 text-xs text-rose-800 dark:text-rose-400">
                  <span className="font-bold">Lỗi sinh đề</span>
                  <span>{genError}</span>
                  <button
                    id="btn-retry-gen-exercise"
                    onClick={handleGenerateExercise}
                    className="text-left text-[10px] font-bold text-rose-600 dark:text-rose-400 underline mt-1.5"
                  >
                    Thử lại ngay
                  </button>
                </div>
              </div>
            )}

            {generatedExercise && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col gap-6"
              >
                {/* Header of Generated Quiz */}
                <div className="border-b border-zinc-100 dark:border-zinc-800 pb-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
                  <div>
                    <h2 className="text-sm font-bold text-zinc-900 dark:text-white flex items-center gap-1.5">
                      <BookOpen className="h-4 w-4 text-emerald-500" /> {generatedExercise.title}
                    </h2>
                    <p className="text-[10px] text-zinc-500 dark:text-zinc-400 mt-0.5">{generatedExercise.description}</p>
                  </div>
                  {genSubmitted && (
                    <div className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 dark:bg-emerald-950/35 border border-emerald-200 dark:border-emerald-900/30 rounded-xl">
                      <Award className="h-4 w-4 text-emerald-500" />
                      <span className="text-xs font-bold text-emerald-700 dark:text-emerald-300">
                        Đúng: {genScore}/{generatedExercise.questions.length}
                      </span>
                    </div>
                  )}
                </div>

                {/* Render Questions based on Category */}
                <div className="flex flex-col gap-6">
                  {generatedExercise.questions.map((q: any, qIdx: number) => {
                    const userVal = genUserAnswers[q.id];

                    // 1. Rendering MULTIPLE CHOICE
                    if (genCategory === "quiz") {
                      const isCorrect = Number(userVal) === q.correctAnswer;
                      return (
                        <div key={q.id} className="flex flex-col gap-3 p-4 bg-zinc-50/20 dark:bg-zinc-900/10 border border-zinc-150 dark:border-zinc-800/35 rounded-2xl">
                          <span className="font-semibold text-xs text-zinc-900 dark:text-white leading-relaxed">
                            Câu {qIdx + 1}: {q.question}
                          </span>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-1">
                            {q.options.map((opt: string, optIdx: number) => {
                              const isSelected = Number(userVal) === optIdx;
                              let optBg = "bg-white dark:bg-zinc-950 hover:bg-zinc-50 dark:hover:bg-zinc-900";
                              let optBorder = "border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300";

                              if (genSubmitted) {
                                if (optIdx === q.correctAnswer) {
                                  optBg = "bg-emerald-100/40 dark:bg-emerald-950/20";
                                  optBorder = "border-emerald-500 text-emerald-900 dark:text-emerald-400";
                                } else if (isSelected && !isCorrect) {
                                  optBg = "bg-rose-100/40 dark:bg-rose-950/20";
                                  optBorder = "border-rose-500 text-rose-900 dark:text-rose-400";
                                } else {
                                  optBg = "bg-zinc-50/50 dark:bg-zinc-900/5 opacity-50";
                                }
                              } else if (isSelected) {
                                optBg = "bg-emerald-50/30 dark:bg-emerald-950/10";
                                optBorder = "border-emerald-500 ring-1 ring-emerald-500";
                              }

                              return (
                                <button
                                  id={`gen-quiz-q-${q.id}-opt-${optIdx}`}
                                  key={optIdx}
                                  onClick={() => {
                                    if (genSubmitted) return;
                                    setGenUserAnswers(prev => ({ ...prev, [q.id]: optIdx }));
                                  }}
                                  className={`flex items-center text-left px-4 py-2.5 rounded-xl border text-xs font-medium transition-all ${optBg} ${optBorder}`}
                                  disabled={genSubmitted}
                                >
                                  {opt}
                                </button>
                              );
                            })}
                          </div>

                          {genSubmitted && (
                            <div className="mt-2 text-xs text-zinc-500 dark:text-zinc-400 bg-zinc-50 dark:bg-zinc-950 p-3 rounded-lg border border-zinc-150 dark:border-zinc-850 flex gap-1.5">
                              <HelpCircle className="h-4 w-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                              <div>
                                <strong className="text-zinc-800 dark:text-zinc-200">Gợi ý đáp án:</strong> {q.explanation}
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    }

                    // 2. Rendering FILL IN BLANKS
                    if (genCategory === "fill-blank") {
                      const isCorrect = userVal === q.correctWord;
                      const optionsPool = [q.correctWord, ...q.distractors].sort();

                      return (
                        <div key={q.id} className="flex flex-col gap-3 p-4 bg-zinc-50/20 dark:bg-zinc-900/10 border border-zinc-150 dark:border-zinc-800/35 rounded-2xl">
                          <div className="text-xs text-zinc-900 dark:text-white font-medium leading-relaxed flex flex-wrap items-center gap-y-2">
                            <span className="font-bold mr-1 bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 rounded text-[10px]">Câu {qIdx + 1}</span>
                            <span>{q.sentenceBefore}</span>
                            
                            <select
                              id={`gen-fb-q-${q.id}-select`}
                              disabled={genSubmitted}
                              value={userVal || ""}
                              onChange={(e) => {
                                const val = e.target.value;
                                setGenUserAnswers(prev => ({ ...prev, [q.id]: val }));
                              }}
                              className={`mx-1 px-3 py-1 text-xs font-bold rounded-lg border focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all ${
                                genSubmitted
                                  ? isCorrect
                                    ? "bg-emerald-100 border-emerald-500 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                                    : "bg-rose-100 border-rose-500 text-rose-800 dark:bg-rose-950 dark:text-rose-300"
                                  : "bg-zinc-50 dark:bg-zinc-950 border-zinc-300 dark:border-zinc-700 text-emerald-600 dark:text-emerald-400"
                              }`}
                            >
                              <option value="">-- Chọn từ thích hợp --</option>
                              {optionsPool.map((word: string) => (
                                <option key={word} value={word}>{word}</option>
                              ))}
                            </select>

                            <span>{q.sentenceAfter}</span>

                            {genSubmitted && (
                              <span className="ml-2">
                                {isCorrect ? (
                                  <Check className="h-4 w-4 text-emerald-500 inline" />
                                ) : (
                                  <span className="text-rose-500 text-xs font-bold font-mono">({q.correctWord})</span>
                                )}
                              </span>
                            )}
                          </div>

                          {genSubmitted && (
                            <div className="mt-2 text-xs text-zinc-500 dark:text-zinc-400 bg-zinc-50 dark:bg-zinc-950 p-3 rounded-lg border border-zinc-150 dark:border-zinc-850 flex gap-1.5">
                              <HelpCircle className="h-4 w-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                              <div>
                                <strong className="text-zinc-800 dark:text-zinc-200">Gợi ý đáp án:</strong> {q.explanation}
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    }

                    // 3. Rendering TRUE OR FALSE
                    if (genCategory === "true-false") {
                      const isSelectedTrue = userVal === true;
                      const isSelectedFalse = userVal === false;

                      return (
                        <div key={q.id} className="flex flex-col gap-3 p-4 bg-zinc-50/20 dark:bg-zinc-900/10 border border-zinc-150 dark:border-zinc-800/35 rounded-2xl">
                          <span className="font-semibold text-xs text-zinc-900 dark:text-white leading-relaxed">
                            Câu {qIdx + 1}: {q.statement}
                          </span>

                          <div className="flex gap-3 mt-1">
                            {/* TRUE BUTTON */}
                            <button
                              id={`gen-tf-q-${q.id}-true`}
                              disabled={genSubmitted}
                              onClick={() => setGenUserAnswers(prev => ({ ...prev, [q.id]: true }))}
                              className={`px-6 py-2 rounded-xl text-xs font-bold border transition-all flex items-center gap-1.5 ${
                                genSubmitted
                                  ? q.isTrue
                                    ? "bg-emerald-100/40 border-emerald-500 text-emerald-700 dark:text-emerald-400"
                                    : isSelectedTrue
                                      ? "bg-rose-100/40 border-rose-500 text-rose-700 dark:text-rose-400"
                                      : "bg-zinc-50 dark:bg-zinc-950 opacity-40 border-zinc-200 dark:border-zinc-850"
                                  : isSelectedTrue
                                    ? "bg-emerald-50/40 border-emerald-500 text-emerald-600"
                                    : "bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-900 text-zinc-700 dark:text-zinc-300"
                              }`}
                            >
                              Đúng (True)
                            </button>

                            {/* FALSE BUTTON */}
                            <button
                              id={`gen-tf-q-${q.id}-false`}
                              disabled={genSubmitted}
                              onClick={() => setGenUserAnswers(prev => ({ ...prev, [q.id]: false }))}
                              className={`px-6 py-2 rounded-xl text-xs font-bold border transition-all flex items-center gap-1.5 ${
                                genSubmitted
                                  ? !q.isTrue
                                    ? "bg-emerald-100/40 border-emerald-500 text-emerald-700 dark:text-emerald-400"
                                    : isSelectedFalse
                                      ? "bg-rose-100/40 border-rose-500 text-rose-700 dark:text-rose-400"
                                      : "bg-zinc-50 dark:bg-zinc-950 opacity-40 border-zinc-200 dark:border-zinc-850"
                                  : isSelectedFalse
                                    ? "bg-emerald-50/40 border-emerald-500 text-emerald-600"
                                    : "bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-900 text-zinc-700 dark:text-zinc-300"
                              }`}
                            >
                              Sai (False)
                            </button>
                          </div>

                          {genSubmitted && (
                            <div className="mt-2 text-xs text-zinc-500 dark:text-zinc-400 bg-zinc-50 dark:bg-zinc-950 p-3 rounded-lg border border-zinc-150 dark:border-zinc-850 flex gap-1.5">
                              <HelpCircle className="h-4 w-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                              <div>
                                <strong className="text-zinc-800 dark:text-zinc-200">Gợi ý đáp án:</strong> {q.explanation}
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    }

                    // 4. Rendering TENSE COMPARISON
                    if (genCategory === "tense-comparison") {
                      const isSelectedA = userVal === "A";
                      const isSelectedB = userVal === "B";

                      return (
                        <div key={q.id} className="flex flex-col gap-3 p-4 bg-zinc-50/20 dark:bg-zinc-900/10 border border-zinc-150 dark:border-zinc-800/35 rounded-2xl">
                          <span className="font-semibold text-xs text-zinc-900 dark:text-white leading-relaxed">
                            Câu {qIdx + 1}: {q.sentence.replace("_______", "______")}
                          </span>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-1">
                            {/* OPTION A */}
                            <button
                              id={`gen-tc-q-${q.id}-optA`}
                              disabled={genSubmitted}
                              onClick={() => setGenUserAnswers(prev => ({ ...prev, [q.id]: "A" }))}
                              className={`flex flex-col gap-1 p-3.5 rounded-xl border text-left transition-all ${
                                genSubmitted
                                  ? q.correctOption === "A"
                                    ? "bg-emerald-100/40 border-emerald-500 text-emerald-900 dark:text-emerald-300"
                                    : isSelectedA
                                      ? "bg-rose-100/40 border-rose-500 text-rose-900 dark:text-rose-300"
                                      : "bg-zinc-50 dark:bg-zinc-950 opacity-40 border-zinc-200 dark:border-zinc-850 text-zinc-400"
                                  : isSelectedA
                                    ? "bg-emerald-50/30 border-emerald-500 ring-1 ring-emerald-500 text-emerald-950 dark:text-emerald-300"
                                    : "bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300"
                              }`}
                            >
                              <span className="font-bold text-xs">{q.optionA}</span>
                              <span className="text-[10px] text-zinc-400 dark:text-zinc-500 font-medium">({q.tenseA})</span>
                            </button>

                            {/* OPTION B */}
                            <button
                              id={`gen-tc-q-${q.id}-optB`}
                              disabled={genSubmitted}
                              onClick={() => setGenUserAnswers(prev => ({ ...prev, [q.id]: "B" }))}
                              className={`flex flex-col gap-1 p-3.5 rounded-xl border text-left transition-all ${
                                genSubmitted
                                  ? q.correctOption === "B"
                                    ? "bg-emerald-100/40 border-emerald-500 text-emerald-900 dark:text-emerald-300"
                                    : isSelectedB
                                      ? "bg-rose-100/40 border-rose-500 text-rose-900 dark:text-rose-300"
                                      : "bg-zinc-50 dark:bg-zinc-950 opacity-40 border-zinc-200 dark:border-zinc-850 text-zinc-400"
                                  : isSelectedB
                                    ? "bg-emerald-50/30 border-emerald-500 ring-1 ring-emerald-500 text-emerald-950 dark:text-emerald-300"
                                    : "bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300"
                              }`}
                            >
                              <span className="font-bold text-xs">{q.optionB}</span>
                              <span className="text-[10px] text-zinc-400 dark:text-zinc-500 font-medium">({q.tenseB})</span>
                            </button>
                          </div>

                          {genSubmitted && (
                            <div className="mt-2 text-xs text-zinc-500 dark:text-zinc-400 bg-zinc-50 dark:bg-zinc-950 p-3 rounded-lg border border-zinc-150 dark:border-zinc-850 flex gap-1.5">
                              <HelpCircle className="h-4 w-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                              <div>
                                <strong className="text-zinc-800 dark:text-zinc-200">Gợi ý đáp án & Phân tích cấu trúc:</strong> {q.explanation}
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    }

                    return null;
                  })}
                </div>

                {/* Submit / Reset Actions */}
                <div className="flex gap-3 justify-end mt-4 border-t border-zinc-100 dark:border-zinc-800 pt-4">
                  {genSubmitted ? (
                    <button
                      id="btn-restart-gen-quiz"
                      onClick={handleResetGenExercise}
                      className="px-5 py-2 bg-zinc-100 dark:bg-zinc-850 hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 rounded-xl font-semibold text-xs transition-all"
                    >
                      Làm lại bài này
                    </button>
                  ) : (
                    <button
                      id="btn-submit-gen-quiz"
                      onClick={handleSubmitGenExercise}
                      className="px-6 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-semibold text-xs transition-all shadow-sm"
                    >
                      Gửi câu trả lời
                    </button>
                  )}
                </div>
              </motion.div>
            )}
          </div>
        </div>
      )}

      {/* ==========================================
          MODE 5: GRAMMAR AI CHECKER
          ========================================== */}
      {activeTab === "checker" && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* Input Panel */}
          <div className="xl:col-span-5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 flex flex-col gap-4">
            <div>
              <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider flex items-center gap-1.5 mb-1">
                <Sparkles className="h-4 w-4 text-emerald-500" /> Sửa lỗi thông minh
              </span>
              <h3 className="text-sm font-bold text-zinc-800 dark:text-zinc-200">Nhập đoạn văn tiếng Anh của bạn</h3>
              <p className="text-[10px] text-zinc-400 leading-relaxed mt-0.5">Hệ thống AI sẽ đánh giá ngữ pháp, sự tự nhiên và đề xuất cấu trúc thay thế thích hợp cho chứng chỉ giảng dạy.</p>
            </div>

            <textarea
              id="grammar-checker-textarea"
              placeholder="Ví dụ: She have teach English since fifteen years..."
              className="w-full h-56 p-4 text-xs font-medium bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500 text-zinc-900 dark:text-zinc-100 leading-relaxed"
              value={grammarText}
              onChange={(e) => setGrammarText(e.target.value)}
            />

            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono text-zinc-400">
                Ký tự: {grammarText.length}
              </span>
              <button
                id="btn-run-grammar-checker"
                onClick={handleCheckGrammar}
                disabled={checkerLoading || !grammarText.trim()}
                className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 text-white rounded-xl font-semibold text-xs flex items-center gap-1.5 transition-all shadow-sm"
              >
                {checkerLoading ? (
                  <>
                    <RefreshCw className="h-3.5 w-3.5 animate-spin" /> Đang phân tích...
                  </>
                ) : (
                  <>
                    <Send className="h-3.5 w-3.5" /> Kiểm tra lỗi
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Results Display */}
          <div className="xl:col-span-7 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 h-[calc(100vh-16rem)] overflow-y-auto flex flex-col gap-5 justify-start">
            {!checkerResult && !checkerLoading && !checkerError && (
              <div className="flex flex-col items-center justify-center text-center gap-3 py-16">
                <div className="w-12 h-12 bg-zinc-50 dark:bg-zinc-800/50 text-zinc-400 rounded-full flex items-center justify-center border border-zinc-200 dark:border-zinc-800">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div className="flex flex-col">
                  <span className="font-bold text-xs text-zinc-800 dark:text-zinc-200">Báo cáo trống</span>
                  <p className="text-[10px] text-zinc-400 mt-0.5">Nhập một đoạn văn bên trái và nhấn 'Kiểm tra lỗi' để nhận phản hồi phân tích chi tiết.</p>
                </div>
              </div>
            )}

            {checkerLoading && (
              <div className="flex flex-col gap-4 py-8">
                <div className="h-4 bg-zinc-100 dark:bg-zinc-800 rounded-md animate-pulse w-1/3" />
                <div className="h-20 bg-zinc-50 dark:bg-zinc-800/40 rounded-xl animate-pulse" />
                <div className="h-4 bg-zinc-100 dark:bg-zinc-800 rounded-md animate-pulse w-1/2" />
                <div className="h-12 bg-zinc-50 dark:bg-zinc-800/40 rounded-xl animate-pulse" />
              </div>
            )}

            {checkerError && (
              <div className="p-4 bg-rose-50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/15 rounded-xl flex items-start gap-2.5">
                <AlertCircle className="h-5 w-5 text-rose-500 flex-shrink-0" />
                <div className="flex flex-col gap-1 text-xs text-rose-800 dark:text-rose-400">
                  <span className="font-bold">Lỗi xử lý</span>
                  <span>{checkerError}</span>
                </div>
              </div>
            )}

            {checkerResult && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col gap-6"
              >
                {/* Status Indicator */}
                <div className="flex items-center gap-3 border-b border-zinc-100 dark:border-zinc-800 pb-4">
                  {checkerResult.hasErrors ? (
                    <div className="flex items-center gap-2 text-rose-500 font-bold text-sm">
                      <XCircle className="h-5 w-5" />
                      <span>Phát hiện {checkerResult.corrections.length} lỗi cần sửa</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 text-emerald-500 font-bold text-sm">
                      <CheckCircle2 className="h-5 w-5" />
                      <span>Tuyệt vời! Đoạn văn đạt chuẩn ngữ pháp</span>
                    </div>
                  )}
                </div>

                {/* Overall Feedback */}
                <div className="flex flex-col gap-2 bg-emerald-50/10 dark:bg-emerald-950/5 border border-emerald-500/20 rounded-2xl p-4">
                  <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                    <GraduationCap className="h-4 w-4" /> Đánh giá của cố vấn sư phạm:
                  </span>
                  <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">{checkerResult.overallFeedbackVi}</p>
                </div>

                {/* Specific Corrections Table */}
                {checkerResult.hasErrors && checkerResult.corrections.length > 0 && (
                  <div className="flex flex-col gap-3">
                    <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200">Chi tiết các điểm cần điều chỉnh:</span>
                    <div className="flex flex-col gap-4">
                      {checkerResult.corrections.map((corr: any, idx: number) => (
                        <div
                          key={idx}
                          className="border border-zinc-150 dark:border-zinc-800/80 rounded-2xl p-4 flex flex-col gap-3 bg-zinc-50/20 dark:bg-zinc-950/20"
                        >
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 items-center">
                            <div className="flex flex-col gap-1">
                              <span className="text-[10px] font-bold text-rose-500 uppercase tracking-wide font-mono">Bản gốc lỗi:</span>
                              <p className="text-xs font-medium text-rose-950 dark:text-rose-400 bg-rose-50/50 dark:bg-rose-950/10 px-3 py-2 border border-rose-200/50 dark:border-rose-900/10 rounded-xl line-through">
                                {corr.original}
                              </p>
                            </div>
                            <div className="flex flex-col gap-1">
                              <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wide font-mono">Đã sửa đổi:</span>
                              <p className="text-xs font-bold text-emerald-900 dark:text-emerald-400 bg-emerald-50/30 dark:bg-emerald-950/10 px-3 py-2 border border-emerald-200/50 dark:border-emerald-900/10 rounded-xl flex items-center gap-1.5">
                                <ArrowRight className="h-3.5 w-3.5 text-emerald-500" /> {corr.corrected}
                              </p>
                            </div>
                          </div>
                          <div className="text-[10px] text-zinc-500 dark:text-zinc-400 flex items-start gap-1.5 border-t border-zinc-150 dark:border-zinc-850 pt-2">
                            <AlertCircle className="h-4 w-4 text-emerald-500 flex-shrink-0" />
                            <span>
                              <strong className="text-zinc-700 dark:text-zinc-300">Lý do lỗi & Giải pháp:</strong> {corr.explanationVi}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

