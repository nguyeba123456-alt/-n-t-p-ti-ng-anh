import { useState } from "react";
import { Search, Volume2, Bookmark, Trash2, HelpCircle, AlertCircle, BookOpen, Sparkles, Check, ArrowRight } from "lucide-react";
import { motion } from "motion/react";

interface DictionarySectionProps {
  savedWords: { word: string; definition: string; timestamp: string }[];
  onSaveWord: (word: string, definition: string) => void;
  onRemoveWord: (word: string) => void;
}

export default function DictionarySection({ savedWords, onSaveWord, onRemoveWord }: DictionarySectionProps) {
  const [searchWord, setSearchWord] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [justSaved, setJustSaved] = useState(false);

  const handleSearch = async () => {
    if (!searchWord.trim()) return;

    setLoading(true);
    setError(null);
    setResult(null);
    setJustSaved(false);

    try {
      const response = await fetch("/api/dictionary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ word: searchWord })
      });

      if (!response.ok) {
        throw new Error("Không thể kết nối với dịch vụ tra từ điển.");
      }

      const data = await response.json();
      setResult(data);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Đã xảy ra lỗi khi tìm kiếm.");
    } finally {
      setLoading(false);
    }
  };

  const handleSave = () => {
    if (!result) return;
    onSaveWord(result.word, result.vietnameseMeaning);
    setJustSaved(true);
    setTimeout(() => setJustSaved(false), 2000);
  };

  const speakWord = (text: string) => {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "en-US";
    utter.rate = 0.9;
    window.speechSynthesis.speak(utter);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full" id="dictionary-section">
      {/* Search & Lookup Results */}
      <div className="lg:col-span-8 flex flex-col gap-6 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 h-[calc(100vh-12rem)] overflow-y-auto">
        <div className="flex flex-col gap-3">
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white flex items-center gap-1.5">
            <BookOpen className="h-5 w-5 text-emerald-500" /> Tra Cứu Từ Điển Thông Minh (AI Dictionary)
          </h2>
          <p className="text-xs text-zinc-400">Tra cứu nhanh ý nghĩa, phiên âm IPA, từ loại, cụm từ kết hợp và ví dụ cụ thể cho kỳ thi sư phạm.</p>
        </div>

        {/* Input area */}
        <div className="flex gap-2 relative">
          <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-zinc-400" />
          <input
            id="dict-search-input"
            type="text"
            placeholder="Nhập từ cần tra (ví dụ: pedagogy, standard, evaluate...)"
            className="w-full pl-10 pr-4 py-3 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500 text-xs text-zinc-900 dark:text-zinc-100 font-medium"
            value={searchWord}
            onChange={(e) => setSearchWord(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          />
          <button
            id="btn-search-dictionary"
            onClick={handleSearch}
            className="px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-2xl font-semibold text-xs transition-all shadow-sm flex items-center gap-1"
          >
            {loading ? "Đang tra..." : "Tra từ"}
          </button>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col gap-4 py-8 animate-pulse">
            <div className="h-6 bg-zinc-100 dark:bg-zinc-800 rounded-md w-1/4" />
            <div className="h-4 bg-zinc-100 dark:bg-zinc-800 rounded-md w-1/3" />
            <div className="h-24 bg-zinc-50 dark:bg-zinc-850 rounded-xl" />
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="p-4 bg-rose-50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/15 rounded-2xl flex items-start gap-2">
            <AlertCircle className="h-4 w-4 text-rose-500 mt-0.5" />
            <span className="text-xs text-rose-800 dark:text-rose-400">{error}</span>
          </div>
        )}

        {/* Results */}
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-6"
          >
            {/* Header Result */}
            <div className="flex justify-between items-center border-b border-zinc-100 dark:border-zinc-800 pb-4">
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center gap-2.5">
                  <h3 className="text-2xl font-black text-zinc-900 dark:text-white">{result.word}</h3>
                  <button
                    id="btn-speak-dict-word"
                    onClick={() => speakWord(result.word)}
                    className="p-2 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-600 dark:text-zinc-300 rounded-full transition-all"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
                <div className="flex items-center gap-2 text-xs font-mono">
                  <span className="text-emerald-500 font-bold">{result.phonetic}</span>
                  <span className="text-zinc-400">•</span>
                  <span className="text-zinc-400 italic font-sans">({result.partOfSpeech})</span>
                </div>
              </div>

              <button
                id="btn-save-dict-word"
                onClick={handleSave}
                disabled={justSaved}
                className={`px-4 py-2 rounded-xl text-xs font-semibold border flex items-center gap-1.5 transition-all shadow-sm ${
                  justSaved
                    ? "bg-emerald-50 dark:bg-emerald-950 border-emerald-500 text-emerald-600 dark:text-emerald-400"
                    : "bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-750 text-zinc-700 dark:text-zinc-300"
                }`}
              >
                {justSaved ? (
                  <>
                    <Check className="h-4 w-4" /> Đã lưu
                  </>
                ) : (
                  <>
                    <Bookmark className="h-4 w-4" /> Lưu Sổ tay
                  </>
                )}
              </button>
            </div>

            {/* Vietnamese Meaning */}
            <div className="flex flex-col gap-2">
              <span className="text-xs font-bold text-zinc-500 uppercase tracking-wide">Nghĩa tiếng Việt</span>
              <p className="text-sm font-semibold text-zinc-800 dark:text-zinc-200 bg-zinc-50/50 dark:bg-zinc-950/20 border border-zinc-150 dark:border-zinc-850 p-4 rounded-2xl leading-relaxed">
                {result.vietnameseMeaning}
              </p>
            </div>

            {/* Collocations */}
            <div className="flex flex-col gap-3">
              <span className="text-xs font-bold text-zinc-500 uppercase tracking-wide flex items-center gap-1">
                <Sparkles className="h-4 w-4 text-emerald-500" /> Cụm từ thông dụng (Collocations)
              </span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {result.collocations.map((coll: any, index: number) => (
                  <div
                    key={index}
                    className="p-3 border border-zinc-150 dark:border-zinc-800/80 bg-zinc-50/30 dark:bg-zinc-950/20 rounded-xl flex flex-col gap-1"
                  >
                    <span className="font-bold text-xs text-emerald-600 dark:text-emerald-400 font-mono">{coll.phrase}</span>
                    <span className="text-[10px] text-zinc-500 dark:text-zinc-400 font-medium">Nghĩa: {coll.meaningVi}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Example sentences */}
            <div className="flex flex-col gap-3 border-t border-zinc-100 dark:border-zinc-800 pt-5">
              <span className="text-xs font-bold text-zinc-500 uppercase tracking-wide">Ví dụ minh họa (Contextual Examples)</span>
              <div className="flex flex-col gap-3">
                {result.examples.map((ex: any, index: number) => (
                  <div
                    key={index}
                    className="p-4 bg-zinc-50/20 dark:bg-zinc-950/10 border border-zinc-150 dark:border-zinc-800 rounded-xl flex flex-col gap-1.5"
                  >
                    <div className="flex items-start gap-1.5 font-semibold text-xs text-zinc-800 dark:text-zinc-200">
                      <ArrowRight className="h-4 w-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                      <p className="leading-relaxed font-sans">{ex.en}</p>
                    </div>
                    <p className="text-[10px] text-zinc-500 dark:text-zinc-400 italic pl-5">→ {ex.vi}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {!result && !loading && (
          <div className="flex flex-col items-center justify-center text-center gap-3 py-16">
            <div className="w-12 h-12 bg-zinc-50 dark:bg-zinc-800/40 border border-zinc-200 dark:border-zinc-800 rounded-full flex items-center justify-center text-zinc-400">
              <BookOpen className="h-5 w-5" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-xs text-zinc-800 dark:text-zinc-200">Sẵn sàng tra từ điển</span>
              <p className="text-[10px] text-zinc-400 mt-0.5">Nhập từ tiếng Anh ở thanh tìm kiếm phía trên để nhận giải nghĩa thông minh từ AI.</p>
            </div>
          </div>
        )}
      </div>

      {/* Vocabulary Notebook Sidebar */}
      <div className="lg:col-span-4 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4 flex flex-col gap-4 h-[calc(100vh-12rem)] overflow-y-auto">
        <div className="flex flex-col gap-0.5">
          <h3 className="font-bold text-sm text-zinc-900 dark:text-white flex items-center gap-1.5">
            <Bookmark className="h-4 w-4 text-emerald-500" /> Sổ Tay Từ Vựng ({savedWords.length})
          </h3>
          <p className="text-[10px] text-zinc-400 leading-relaxed mt-0.5">Danh sách các từ học thuật bạn đã lưu trong quá trình ôn tập.</p>
        </div>

        <div className="flex flex-col gap-2 overflow-y-auto pr-1 flex-grow">
          {savedWords.map((wordObj) => (
            <div
              key={wordObj.word}
              className="p-3 bg-zinc-50 dark:bg-zinc-950 border border-zinc-150 dark:border-zinc-850 rounded-xl flex items-start justify-between gap-2 group transition-all"
            >
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-xs text-zinc-900 dark:text-white">{wordObj.word}</span>
                  <button
                    id={`speak-notebook-word-${wordObj.word}`}
                    onClick={() => speakWord(wordObj.word)}
                    className="p-1 bg-zinc-200 dark:bg-zinc-800 rounded hover:bg-zinc-300 dark:hover:bg-zinc-700 text-zinc-600 dark:text-zinc-400"
                  >
                    <Volume2 className="h-2.5 w-2.5" />
                  </button>
                </div>
                <span className="text-[10px] text-zinc-500 dark:text-zinc-400 leading-relaxed line-clamp-2">{wordObj.definition}</span>
              </div>

              <button
                id={`remove-word-${wordObj.word}`}
                onClick={() => onRemoveWord(wordObj.word)}
                className="p-1.5 text-zinc-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-lg opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-all"
                title="Xóa từ"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}

          {savedWords.length === 0 && (
            <div className="text-center py-12 text-xs text-zinc-400 flex flex-col items-center justify-center gap-2">
              <HelpCircle className="h-5 w-5 text-zinc-300" />
              <span>Chưa có từ vựng nào được lưu.</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
