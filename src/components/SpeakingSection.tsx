import { useState, useEffect, useRef } from "react";
import { speakingData } from "../data/speakingData";
import { SpeakingExercise } from "../types";
import { Mic, MicOff, Volume2, Play, Square, Award, CheckCircle2, ChevronRight, HelpCircle, RefreshCw } from "lucide-react";
import { motion } from "motion/react";

interface SpeakingSectionProps {
  onAddHistoryLog: (type: "quiz" | "grammar" | "listening" | "speaking" | "sync", title: string, detail: string, score?: number, totalQuestions?: number) => void;
  onUpdateSpeakingAttempt: (sentenceId: string, score: number) => void;
}

export default function SpeakingSection({ onAddHistoryLog, onUpdateSpeakingAttempt }: SpeakingSectionProps) {
  const [selectedLevel, setSelectedLevel] = useState<"Basic" | "Intermediate" | "Advanced">("Basic");
  const [activeExercise, setActiveExercise] = useState<SpeakingExercise>(
    speakingData.find((ex) => ex.level === "Basic") || speakingData[0]
  );

  const [isListening, setIsListening] = useState(false);
  const [transcribedText, setTranscribedText] = useState("");
  const [similarityScore, setSimilarityScore] = useState<number | null>(null);
  const [isRecordingAudio, setIsRecordingAudio] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);

  const [recognitionError, setRecognitionError] = useState<string | null>(null);

  // References for MediaRecorder (Voice Playback)
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  // Web Speech Recognition Reference
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    // Reset states on active exercise change
    setTranscribedText("");
    setSimilarityScore(null);
    setAudioUrl(null);
    setRecognitionError(null);
    if (isListening) {
      stopSpeechRecognition();
    }
  }, [activeExercise]);

  useEffect(() => {
    // Initialize Speech Recognition if supported
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const rec = new SpeechRecognition();
      rec.continuous = false;
      rec.interimResults = false;
      rec.lang = "en-US";

      rec.onstart = () => {
        setIsListening(true);
        setRecognitionError(null);
      };

      rec.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setTranscribedText(transcript);
        calculateSimilarity(transcript, activeExercise.sentence);
      };

      rec.onerror = (event: any) => {
        console.error("Speech Recognition Error", event);
        if (event.error === "not-allowed") {
          setRecognitionError("Không có quyền truy cập Microphone. Vui lòng cho phép trình duyệt truy cập mic.");
        } else {
          setRecognitionError(`Lỗi nhận diện giọng nói: ${event.error}`);
        }
        setIsListening(false);
      };

      rec.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = rec;
    } else {
      setRecognitionError("Trình duyệt không hỗ trợ Web Speech API. Bạn vẫn có thể ghi âm và nghe lại giọng nói của mình.");
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
    };
  }, [activeExercise]);

  const speakModelSentence = () => {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(activeExercise.sentence);
    utter.lang = "en-US";
    utter.rate = 0.9; // speak slightly slower for learning

    const voices = window.speechSynthesis.getVoices();
    const engVoice = voices.find(
      (v) => v.lang.startsWith("en-") && (v.name.includes("Google") || v.name.includes("Natural"))
    ) || voices.find((v) => v.lang.startsWith("en-"));
    if (engVoice) {
      utter.voice = engVoice;
    }

    window.speechSynthesis.speak(utter);
  };

  const startSpeechRecognition = () => {
    if (recognitionRef.current) {
      try {
        setTranscribedText("Đang lắng nghe...");
        setSimilarityScore(null);
        recognitionRef.current.start();
      } catch (e) {
        console.error(e);
      }
    }
  };

  const stopSpeechRecognition = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
    }
  };

  // Recording Voice using MediaRecorder API
  const startRecordingAudio = async () => {
    try {
      setAudioUrl(null);
      audioChunksRef.current = [];
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: "audio/wav" });
        const url = URL.createObjectURL(audioBlob);
        setAudioUrl(url);
        setIsRecordingAudio(false);

        // Auto stop stream tracks
        stream.getTracks().forEach((track) => track.stop());
      };

      mediaRecorderRef.current = mediaRecorder;
      mediaRecorder.start();
      setIsRecordingAudio(true);

      // Start Web Speech Recognition in parallel for native comparison if available
      startSpeechRecognition();
    } catch (err) {
      console.error("Error accessing microphone:", err);
      setRecognitionError("Không thể kích hoạt Microphone. Hãy chắc chắn rằng bạn đã cấp quyền và thiết bị hoạt động.");
    }
  };

  const stopRecordingAudio = () => {
    if (mediaRecorderRef.current && isRecordingAudio) {
      mediaRecorderRef.current.stop();
      stopSpeechRecognition();
    }
  };

  // Compare similarity between words
  const calculateSimilarity = (spoken: string, model: string) => {
    const cleanSpoken = spoken.toLowerCase().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?]/g, "").trim().split(/\s+/);
    const cleanModel = model.toLowerCase().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?]/g, "").trim().split(/\s+/);

    let matchCount = 0;
    cleanModel.forEach((word) => {
      if (cleanSpoken.includes(word)) {
        matchCount++;
      }
    });

    const score = Math.round((matchCount / cleanModel.length) * 100);
    setSimilarityScore(score);

    // Save evaluation to local state and logs
    onUpdateSpeakingAttempt(activeExercise.id, score);
    onAddHistoryLog(
      "speaking",
      `Luyện nói: ${activeExercise.sentence.slice(0, 30)}...`,
      `Nhận diện giọng nói chính xác ${score}%. Từ đã nói: "${spoken}"`,
      score,
      100
    );
  };

  const filteredExercises = speakingData.filter((ex) => ex.level === selectedLevel);

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 h-full" id="speaking-section">
      {/* Left List of exercises */}
      <div className="xl:col-span-4 flex flex-col gap-4">
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4 flex flex-col gap-3">
          <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Cấp độ phát âm</span>
          <div className="grid grid-cols-3 gap-2">
            {(["Basic", "Intermediate", "Advanced"] as const).map((level) => (
              <button
                id={`speak-level-btn-${level}`}
                key={level}
                onClick={() => {
                  setSelectedLevel(level);
                  const firstOfLevel = speakingData.find((ex) => ex.level === level);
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

        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4 flex flex-col gap-2 flex-grow max-h-[400px] overflow-y-auto">
          <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider px-1">
            Danh sách câu mẫu ({filteredExercises.length})
          </span>
          <div className="flex flex-col gap-1.5 mt-1">
            {filteredExercises.map((ex) => (
              <button
                id={`speak-ex-btn-${ex.id}`}
                key={ex.id}
                onClick={() => setActiveExercise(ex)}
                className={`p-3 rounded-xl text-left border transition-all ${
                  activeExercise.id === ex.id
                    ? "bg-emerald-50 dark:bg-emerald-950/20 border-emerald-500 text-emerald-900 dark:text-emerald-300"
                    : "border-zinc-100 dark:border-zinc-850 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300"
                }`}
              >
                <div className="flex items-center gap-1.5 justify-between">
                  <span className="text-[10px] font-mono text-zinc-400 font-bold uppercase">{ex.category}</span>
                </div>
                <p className="text-xs font-semibold mt-1 truncate">{ex.sentence}</p>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Right Comparison Area */}
      <div className="xl:col-span-8 flex flex-col gap-6 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 h-[calc(100vh-12rem)] overflow-y-auto">
        <div className="flex flex-col gap-3 pb-4 border-b border-zinc-100 dark:border-zinc-800">
          <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-zinc-100 dark:bg-zinc-850 text-zinc-600 dark:text-zinc-300 rounded-full font-mono w-max">
            Chủ đề: {activeExercise.category === "giao-tiep" ? "Giao tiếp hàng ngày" : activeExercise.category === "giang-day" ? "Sư phạm giảng dạy" : "Thuật ngữ học thuật"}
          </span>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white leading-relaxed">{activeExercise.sentence}</h2>
          <span className="text-xs font-mono text-zinc-400 dark:text-zinc-500 italic mt-0.5">{activeExercise.phonetics}</span>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 font-medium">Bản dịch: <span className="italic">{activeExercise.translation}</span></p>
        </div>

        {/* Listen and speak buttons */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Model speaker */}
          <div className="bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 flex flex-col items-center gap-4 justify-between">
            <div className="flex flex-col items-center gap-1.5 text-center">
              <div className="w-12 h-12 bg-zinc-100 dark:bg-zinc-800 rounded-full flex items-center justify-center text-zinc-600 dark:text-zinc-300">
                <Volume2 className="h-5 w-5" />
              </div>
              <span className="font-bold text-xs text-zinc-800 dark:text-zinc-200">1. Nghe Người Bản Xứ</span>
              <span className="text-[10px] text-zinc-400">Giọng đọc chuẩn chuẩn CEFR C1</span>
            </div>

            <button
              id="btn-speak-model"
              onClick={speakModelSentence}
              className="w-full py-2.5 bg-zinc-900 dark:bg-zinc-100 hover:bg-zinc-800 dark:hover:bg-zinc-200 text-white dark:text-zinc-900 rounded-xl font-semibold text-xs flex items-center justify-center gap-2 transition-all shadow-sm"
            >
              <Play className="h-4 w-4 fill-current" /> Phát âm mẫu
            </button>
          </div>

          {/* User microphone recorder */}
          <div className="bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 flex flex-col items-center gap-4 justify-between">
            <div className="flex flex-col items-center gap-1.5 text-center">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center ${isRecordingAudio ? "bg-rose-500 text-white animate-pulse" : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300"}`}>
                <Mic className="h-5 w-5" />
              </div>
              <span className="font-bold text-xs text-zinc-800 dark:text-zinc-200">2. Luyện Nói & Ghi Âm</span>
              <span className="text-[10px] text-zinc-400">Phát âm vào mic để so sánh</span>
            </div>

            {isRecordingAudio ? (
              <button
                id="btn-stop-record"
                onClick={stopRecordingAudio}
                className="w-full py-2.5 bg-rose-500 hover:bg-rose-600 text-white rounded-xl font-semibold text-xs flex items-center justify-center gap-2 transition-all shadow-sm"
              >
                <Square className="h-4 w-4 fill-white" /> Dừng & So sánh
              </button>
            ) : (
              <button
                id="btn-start-record"
                onClick={startRecordingAudio}
                className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-semibold text-xs flex items-center justify-center gap-2 transition-all shadow-sm"
              >
                <Mic className="h-4 w-4" /> Bắt đầu ghi âm
              </button>
            )}
          </div>
        </div>

        {/* Local Recording playback */}
        {audioUrl && (
          <div className="bg-zinc-50 dark:bg-zinc-950 border border-zinc-250 dark:border-zinc-800 p-4 rounded-xl flex items-center justify-between gap-3">
            <span className="text-xs text-zinc-600 dark:text-zinc-400 font-semibold flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" /> File ghi âm của bạn:
            </span>
            <audio src={audioUrl} controls className="h-8 max-w-[200px] md:max-w-[300px]" />
          </div>
        )}

        {/* Similarity Evaluation result */}
        {(transcribedText || similarityScore !== null) && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 flex flex-col gap-4 bg-zinc-50/50 dark:bg-zinc-900/5"
          >
            <div className="flex items-center justify-between border-b border-zinc-150 dark:border-zinc-800 pb-3">
              <h3 className="font-bold text-sm text-zinc-800 dark:text-zinc-200 flex items-center gap-1.5">
                <Award className="h-4 w-4 text-emerald-500" /> Kết quả đánh giá phát âm
              </h3>
              {similarityScore !== null && (
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                  similarityScore >= 80
                    ? "bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-400"
                    : similarityScore >= 50
                    ? "bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-400"
                    : "bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-400"
                }`}>
                  Chính xác: {similarityScore}%
                </span>
              )}
            </div>

            <div className="flex flex-col gap-3 text-xs leading-relaxed">
              <div>
                <span className="font-semibold text-zinc-500 block">Bạn đã phát âm:</span>
                <span className="font-semibold text-zinc-900 dark:text-white text-sm font-mono bg-white dark:bg-zinc-950 px-3 py-1.5 border border-zinc-200 dark:border-zinc-800 rounded-lg mt-1 block">
                  {transcribedText || "..."}
                </span>
              </div>

              <div>
                <span className="font-semibold text-zinc-500 block">Mẫu chuẩn người bản xứ:</span>
                <span className="font-semibold text-emerald-600 dark:text-emerald-400 text-sm font-mono bg-white dark:bg-zinc-950 px-3 py-1.5 border border-zinc-200 dark:border-zinc-800 rounded-lg mt-1 block">
                  {activeExercise.sentence}
                </span>
              </div>
            </div>
          </motion.div>
        )}

        {/* Pronunciation tips */}
        <div className="bg-amber-50/40 dark:bg-amber-950/5 border border-amber-100 dark:border-amber-900/20 rounded-2xl p-4 flex gap-3 mt-auto">
          <HelpCircle className="h-5 w-5 text-amber-500 flex-shrink-0 mt-0.5" />
          <div className="flex flex-col gap-1">
            <span className="font-bold text-xs text-amber-800 dark:text-amber-400">Mẹo luyện phát âm sư phạm (IPA Tips)</span>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">{activeExercise.ipaExplanation}</p>
          </div>
        </div>

        {/* Display mic errors if any */}
        {recognitionError && (
          <div className="text-xs text-rose-500 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/10 p-3 rounded-xl">
            {recognitionError}
          </div>
        )}
      </div>
    </div>
  );
}
