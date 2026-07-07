import { useState, useRef, useEffect } from "react";
import { listeningData } from "../data/listeningData";
import { ListeningExercise } from "../types";
import { Volume2, Play, Pause, RotateCcw, Check, X, Award, Eye, EyeOff, BookOpen, AlertCircle, Sparkles } from "lucide-react";
import { motion } from "motion/react";

interface ListeningSectionProps {
  onAddHistoryLog: (type: "quiz" | "grammar" | "listening" | "speaking" | "sync", title: string, detail: string, score?: number, totalQuestions?: number) => void;
  onIncrementListeningTime: (seconds: number) => void;
}

export default function ListeningSection({ onAddHistoryLog, onIncrementListeningTime }: ListeningSectionProps) {
  const [selectedLevel, setSelectedLevel] = useState<"Basic" | "Intermediate" | "Advanced">("Basic");
  const [activeExercise, setActiveExercise] = useState<ListeningExercise>(
    listeningData.find((ex) => ex.level === "Basic") || listeningData[0]
  );

  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1.0);
  const [showScript, setShowScript] = useState(false);

  // Quiz state
  const [selectedAnswers, setSelectedAnswers] = useState<{ [qId: string]: number }>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState(0);

  // AI Listening Practice Generator States
  const [showAiGenForm, setShowAiGenForm] = useState(false);
  const [aiListeningTopic, setAiListeningTopic] = useState("");
  const [aiListeningLoading, setAiListeningLoading] = useState(false);
  const [aiListeningError, setAiListeningError] = useState<string | null>(null);

  // TTS tracking
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const playTimerRef = useRef<any>(null);
  const startTimeRef = useRef<number>(0);

  // AI Listening Generation Handler
  const handleGenerateListening = async () => {
    if (!aiListeningTopic.trim()) return;

    setAiListeningLoading(true);
    setAiListeningError(null);

    try {
      const response = await fetch("/api/generate-listening-exercise", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: aiListeningTopic,
          level: selectedLevel
        })
      });

      if (!response.ok) {
        throw new Error("Không thể kết nối đến AI Server để tạo bài nghe.");
      }

      const data = await response.json();
      
      const newExercise: ListeningExercise = {
        ...data,
        id: `ai-listening-${Date.now()}`,
        level: selectedLevel
      };

      setActiveExercise(newExercise);
      setShowAiGenForm(false);
      setAiListeningTopic("");

      onAddHistoryLog(
        "listening",
        `Tạo bài nghe AI: ${newExercise.title}`,
        `Hệ thống AI biên soạn bài nghe online bám sát đề tài "${aiListeningTopic}" (${selectedLevel})`
      );
    } catch (err: any) {
      console.error(err);
      setAiListeningError(err.message || "Đã xảy ra lỗi.");
    } finally {
      setAiListeningLoading(false);
    }
  };

  useEffect(() => {
    // Stop speaking when switching exercise
    window.speechSynthesis.cancel();
    setIsPlaying(false);
    setShowScript(false);
    setSelectedAnswers({});
    setIsSubmitted(false);
    setQuizScore(0);
  }, [activeExercise]);

  useEffect(() => {
    return () => {
      window.speechSynthesis.cancel();
      stopListeningTimer();
    };
  }, []);

  const startListeningTimer = () => {
    startTimeRef.current = Date.now();
    playTimerRef.current = setInterval(() => {
      onIncrementListeningTime(1);
    }, 1000);
  };

  const stopListeningTimer = () => {
    if (playTimerRef.current) {
      clearInterval(playTimerRef.current);
      playTimerRef.current = null;
    }
  };

  const handlePlayPause = () => {
    if (isPlaying) {
      window.speechSynthesis.pause();
      setIsPlaying(false);
      stopListeningTimer();
    } else {
      if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
        // Already playing
        return;
      }

      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
        setIsPlaying(true);
        startListeningTimer();
        return;
      }

      // Start new synthesis
      const utter = new SpeechSynthesisUtterance(activeExercise.audioText);
      utter.lang = "en-US";
      utter.rate = playbackRate;

      // Select natural English voice if available
      const voices = window.speechSynthesis.getVoices();
      const engVoice = voices.find(
        (v) => v.lang.startsWith("en-") && (v.name.includes("Google") || v.name.includes("Natural"))
      ) || voices.find((v) => v.lang.startsWith("en-"));
      if (engVoice) {
        utter.voice = engVoice;
      }

      utter.onend = () => {
        setIsPlaying(false);
        stopListeningTimer();
      };

      utter.onerror = () => {
        setIsPlaying(false);
        stopListeningTimer();
      };

      utteranceRef.current = utter;
      window.speechSynthesis.speak(utter);
      setIsPlaying(true);
      startListeningTimer();
    }
  };

  const handleStop = () => {
    window.speechSynthesis.cancel();
    setIsPlaying(false);
    stopListeningTimer();
  };

  const handleRateChange = (rate: number) => {
    setPlaybackRate(rate);
    if (isPlaying) {
      // Must restart speech to apply new rate
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(activeExercise.audioText);
      utter.lang = "en-US";
      utter.rate = rate;
      const voices = window.speechSynthesis.getVoices();
      const engVoice = voices.find((v) => v.lang.startsWith("en-")) || null;
      if (engVoice) utter.voice = engVoice;

      utter.onend = () => {
        setIsPlaying(false);
        stopListeningTimer();
      };
      utter.onerror = () => {
        setIsPlaying(false);
        stopListeningTimer();
      };

      utteranceRef.current = utter;
      window.speechSynthesis.speak(utter);
    }
  };

  const exercisesForLevel = listeningData.filter((ex) => ex.level === selectedLevel);

  const handleAnswerSelect = (questionId: string, optionIndex: number) => {
    if (isSubmitted) return;
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleSubmitQuiz = () => {
    if (isSubmitted) return;

    // Check if all answered
    if (Object.keys(selectedAnswers).length < activeExercise.questions.length) {
      alert("Vui lòng trả lời đầy đủ tất cả các câu hỏi!");
      return;
    }

    let correctCount = 0;
    activeExercise.questions.forEach((q) => {
      if (selectedAnswers[q.id] === q.correctAnswer) {
        correctCount++;
      }
    });

    setQuizScore(correctCount);
    setIsSubmitted(true);

    onAddHistoryLog(
      "listening",
      `Bài luyện nghe: ${activeExercise.title}`,
      `Hoàn thành bài kiểm tra nghe cấp độ ${activeExercise.level}. Đúng ${correctCount}/${activeExercise.questions.length} câu.`,
      correctCount,
      activeExercise.questions.length
    );
  };

  const handleResetQuiz = () => {
    setSelectedAnswers({});
    setIsSubmitted(false);
    setQuizScore(0);
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 h-full" id="listening-section">
      {/* Left controls & Exercises list */}
      <div className="xl:col-span-4 flex flex-col gap-4">
        {/* AI Listening Generator Trigger Card */}
        <div className="bg-gradient-to-br from-emerald-500/10 to-teal-500/10 dark:from-emerald-950/20 dark:to-teal-950/20 border border-emerald-500/25 rounded-2xl p-4 flex flex-col gap-2.5">
          <div className="flex items-center gap-1.5">
            <Sparkles className="h-4 w-4 text-emerald-500 animate-pulse" />
            <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200 font-sans">Tự sinh bài nghe AI ✨</span>
          </div>
          <p className="text-[10px] text-zinc-500 leading-relaxed">Nhập chủ đề sư phạm hoặc đời sống để AI biên soạn ngay kịch bản đàm thoại, từ vựng và câu hỏi trắc nghiệm trực tuyến!</p>
          
          {showAiGenForm ? (
            <div className="flex flex-col gap-2 mt-1 border-t border-zinc-200/50 dark:border-zinc-850 pt-2.5">
              <input
                id="ai-listening-topic-input"
                type="text"
                placeholder="Ví dụ: Giảng bài, Classroom instructions..."
                value={aiListeningTopic}
                onChange={(e) => setAiListeningTopic(e.target.value)}
                className="w-full px-2.5 py-1.5 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg text-[10px] font-semibold text-zinc-800 dark:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <div className="flex gap-2">
                <button
                  id="btn-trigger-listening-gen"
                  onClick={handleGenerateListening}
                  disabled={aiListeningLoading || !aiListeningTopic.trim()}
                  className="flex-grow py-1.5 bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 text-white rounded-lg font-bold text-[10px] flex items-center justify-center gap-1 transition-all"
                >
                  {aiListeningLoading ? (
                    <>
                      <RotateCcw className="h-3 w-3 animate-spin" /> Đang biên soạn...
                    </>
                  ) : (
                    "Sinh đề nghe"
                  )}
                </button>
                <button
                  id="btn-cancel-listening-gen"
                  onClick={() => setShowAiGenForm(false)}
                  className="px-2.5 py-1.5 bg-zinc-150 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 rounded-lg text-[10px] font-bold"
                >
                  Hủy
                </button>
              </div>
            </div>
          ) : (
            <button
              id="btn-toggle-listening-gen"
              onClick={() => setShowAiGenForm(true)}
              className="w-full py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm transition-all"
            >
              <Sparkles className="h-3.5 w-3.5" /> Tạo bài nghe online ngay
            </button>
          )}

          {aiListeningError && (
            <span className="text-[9px] text-rose-500 font-semibold leading-tight">{aiListeningError}</span>
          )}
        </div>

        {/* Level selector */}
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4 flex flex-col gap-3">
          <h3 className="font-semibold text-sm text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
            <Volume2 className="h-4 w-4 text-emerald-500" /> Cấp độ luyện phản xạ
          </h3>
          <div className="grid grid-cols-3 gap-2">
            {(["Basic", "Intermediate", "Advanced"] as const).map((level) => (
              <button
                id={`level-btn-${level}`}
                key={level}
                onClick={() => {
                  setSelectedLevel(level);
                  const firstOfLevel = listeningData.find((ex) => ex.level === level);
                  if (firstOfLevel) setActiveExercise(firstOfLevel);
                }}
                className={`py-2 text-xs font-semibold rounded-xl border transition-all ${
                  selectedLevel === level
                    ? "bg-emerald-500 border-emerald-500 text-white shadow-sm"
                    : "bg-zinc-50 dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                }`}
              >
                {level === "Basic" ? "Cơ bản" : level === "Intermediate" ? "Trung cấp" : "Nâng cao"}
              </button>
            ))}
          </div>
        </div>

        {/* Exercises list */}
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4 flex flex-col gap-2 flex-grow max-h-[400px] overflow-y-auto">
          <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider px-1">
            Danh sách bài nghe ({exercisesForLevel.length})
          </span>
          <div className="flex flex-col gap-1.5 mt-1">
            {exercisesForLevel.map((ex) => (
              <button
                id={`ex-btn-${ex.id}`}
                key={ex.id}
                onClick={() => setActiveExercise(ex)}
                className={`p-3 rounded-xl text-left text-xs font-medium transition-all ${
                  activeExercise.id === ex.id
                    ? "bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-500 text-emerald-900 dark:text-emerald-300"
                    : "border border-zinc-100 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300"
                }`}
              >
                {ex.title}
              </button>
            ))}
          </div>
        </div>

        {/* Playback rate controls */}
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4 flex flex-col gap-3">
          <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Tốc độ phát giọng nói</span>
          <div className="flex gap-2">
            {[0.75, 1.0, 1.25].map((rate) => (
              <button
                id={`rate-btn-${rate}`}
                key={rate}
                onClick={() => handleRateChange(rate)}
                className={`flex-1 py-1.5 text-xs rounded-lg font-mono border transition-all ${
                  playbackRate === rate
                    ? "bg-zinc-900 dark:bg-zinc-100 border-zinc-900 dark:border-zinc-100 text-white dark:text-zinc-900"
                    : "bg-zinc-50 dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400"
                }`}
              >
                {rate === 0.75 ? "Chậm (0.75x)" : rate === 1.0 ? "Chuẩn (1.0x)" : "Nhanh (1.25x)"}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Right player and quiz details */}
      <div className="xl:col-span-8 flex flex-col gap-6 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 h-[calc(100vh-12rem)] overflow-y-auto">
        <div className="flex flex-col gap-4 border-b border-zinc-100 dark:border-zinc-800 pb-4">
          <div className="flex items-center justify-between">
            <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-400 rounded-full font-mono">
              Level: {activeExercise.level === "Basic" ? "Cơ bản" : activeExercise.level === "Intermediate" ? "Trung cấp" : "Nâng cao"}
            </span>
          </div>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white">{activeExercise.title}</h2>
        </div>

        {/* Custom audio player simulation panel */}
        <div className="bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 flex flex-col items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500 animate-pulse">
            <Volume2 className="h-8 w-8" />
          </div>

          <span className="text-xs text-zinc-500 dark:text-zinc-400 font-mono text-center">
            {isPlaying ? "Đang phát giọng đọc bản xứ chuẩn..." : "Sẵn sàng phát luyện phản xạ"}
          </span>

          <div className="flex items-center gap-4">
            <button
              id="btn-play-pause"
              onClick={handlePlayPause}
              className="px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full font-semibold text-sm flex items-center gap-2 shadow-md hover:shadow-lg transition-all"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-4 w-4 fill-white" /> Tạm dừng
                </>
              ) : (
                <>
                  <Play className="h-4 w-4 fill-white" /> Phát bài nghe
                </>
              )}
            </button>
            <button
              id="btn-stop-tts"
              onClick={handleStop}
              className="p-3 bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 rounded-full hover:bg-zinc-300 dark:hover:bg-zinc-700 transition-all"
              title="Dừng hẳn"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Tab section for Vocabulary & Script */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-sm text-zinc-800 dark:text-zinc-200 flex items-center gap-1.5">
              <BookOpen className="h-4 w-4 text-emerald-500" />
              Từ vựng cốt lõi bài nghe (Key Vocabulary)
            </h3>
            <button
              id="toggle-script"
              onClick={() => setShowScript(!showScript)}
              className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1 hover:underline"
            >
              {showScript ? (
                <>
                  <EyeOff className="h-3.5 w-3.5" /> Ẩn Transcript
                </>
              ) : (
                <>
                  <Eye className="h-3.5 w-3.5" /> Hiển thị Transcript
                </>
              )}
            </button>
          </div>

          {/* Transcript show/hide */}
          {showScript && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="bg-emerald-50/30 dark:bg-emerald-950/5 border border-emerald-100 dark:border-emerald-900/20 rounded-xl p-4 flex flex-col gap-3"
            >
              <div className="flex flex-col gap-1">
                <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider font-mono">English:</span>
                <p className="text-sm leading-relaxed text-zinc-800 dark:text-zinc-200">{activeExercise.audioText}</p>
              </div>
              <div className="flex flex-col gap-1 border-t border-emerald-100/50 dark:border-emerald-900/10 pt-2.5">
                <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider font-mono">Bản dịch tiếng Việt:</span>
                <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400 italic">{activeExercise.vietnameseTranslation}</p>
              </div>
            </motion.div>
          )}

          {/* Vocabulary items list */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {activeExercise.vocabulary.map((vocab, i) => (
              <div key={i} className="border border-zinc-100 dark:border-zinc-800 rounded-xl p-3 bg-zinc-50/50 dark:bg-zinc-800/10 flex flex-col gap-1">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-sm text-zinc-900 dark:text-white">{vocab.word}</span>
                  <span className="text-[10px] font-mono text-zinc-400">{vocab.phonetic}</span>
                </div>
                <span className="text-xs text-zinc-600 dark:text-zinc-400">{vocab.meaning}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Comprehension Quiz section */}
        <div className="flex flex-col gap-4 border-t border-zinc-100 dark:border-zinc-800 pt-6">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-sm text-zinc-800 dark:text-zinc-200 flex items-center gap-1.5">
              <Award className="h-4 w-4 text-emerald-500" />
              Câu hỏi kiểm tra năng lực nghe hiểu (Quiz)
            </h3>
            {isSubmitted && (
              <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950 px-2.5 py-1 rounded-lg">
                Đúng: {quizScore}/{activeExercise.questions.length} câu
              </span>
            )}
          </div>

          <div className="flex flex-col gap-5 mt-2">
            {activeExercise.questions.map((q, qIdx) => {
              const isCorrect = selectedAnswers[q.id] === q.correctAnswer;
              return (
                <div key={q.id} className="flex flex-col gap-3 p-4 bg-zinc-50/30 dark:bg-zinc-800/5 border border-zinc-200/50 dark:border-zinc-800/30 rounded-2xl">
                  <span className="font-semibold text-sm text-zinc-950 dark:text-zinc-50 leading-relaxed">
                    Câu {qIdx + 1}: {q.question}
                  </span>

                  <div className="grid grid-cols-1 gap-2 mt-1">
                    {q.options.map((opt, optIdx) => {
                      const isSelected = selectedAnswers[q.id] === optIdx;
                      let optionBg = "bg-white dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800";
                      let optionBorder = "border-zinc-200 dark:border-zinc-800";

                      if (isSubmitted) {
                        if (optIdx === q.correctAnswer) {
                          optionBg = "bg-emerald-50 dark:bg-emerald-950/20";
                          optionBorder = "border-emerald-500 text-emerald-900 dark:text-emerald-400";
                        } else if (isSelected && !isCorrect) {
                          optionBg = "bg-rose-50 dark:bg-rose-950/20";
                          optionBorder = "border-rose-500 text-rose-950 dark:text-rose-400";
                        } else {
                          optionBg = "bg-zinc-50/30 dark:bg-zinc-900/20 opacity-60";
                        }
                      } else if (isSelected) {
                        optionBg = "bg-emerald-50/30 dark:bg-emerald-950/10";
                        optionBorder = "border-emerald-500 ring-1 ring-emerald-500 text-emerald-900 dark:text-emerald-400";
                      }

                      return (
                        <button
                          id={`q-${q.id}-opt-${optIdx}`}
                          key={optIdx}
                          onClick={() => handleAnswerSelect(q.id, optIdx)}
                          className={`flex items-center justify-between text-left px-4 py-2.5 rounded-xl border text-xs font-medium transition-all ${optionBg} ${optionBorder}`}
                          disabled={isSubmitted}
                        >
                          <span>{opt}</span>
                          {isSubmitted && optIdx === q.correctAnswer && <Check className="h-4 w-4 text-emerald-500 flex-shrink-0 ml-2" />}
                          {isSubmitted && isSelected && !isCorrect && <X className="h-4 w-4 text-rose-500 flex-shrink-0 ml-2" />}
                        </button>
                      );
                    })}
                  </div>

                  {isSubmitted && (
                    <motion.div
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-2 text-xs text-zinc-500 dark:text-zinc-400 bg-zinc-50 dark:bg-zinc-950 p-3 rounded-lg border border-zinc-150 dark:border-zinc-850 flex gap-1.5"
                    >
                      <AlertCircle className="h-4 w-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold text-zinc-800 dark:text-zinc-200">Giải thích: </span>
                        {q.explanation}
                      </div>
                    </motion.div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex gap-3 justify-end mt-4">
            {isSubmitted ? (
              <button
                id="btn-reset-quiz"
                onClick={handleResetQuiz}
                className="px-5 py-2.5 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-750 text-zinc-700 dark:text-zinc-300 rounded-xl font-semibold text-xs transition-all"
              >
                Làm lại câu hỏi
              </button>
            ) : (
              <button
                id="btn-submit-listening-quiz"
                onClick={handleSubmitQuiz}
                className="px-6 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-semibold text-xs transition-all shadow-sm"
              >
                Nộp bài đánh giá
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
