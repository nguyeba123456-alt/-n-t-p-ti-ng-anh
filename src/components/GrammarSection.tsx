import { useState } from "react";
import { grammarTensesData } from "../data/grammarData";
import { GrammarTense } from "../types";
import { Search, BookOpen, Key, Info, HelpCircle } from "lucide-react";
import { motion } from "motion/react";

export default function GrammarSection() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTense, setSelectedTense] = useState<GrammarTense>(grammarTensesData[0]);

  const filteredTenses = grammarTensesData.filter(
    (tense) =>
      tense.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tense.englishName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full" id="grammar-section">
      {/* Left Sidebar: List of Tenses */}
      <div className="lg:col-span-4 flex flex-col gap-4 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4 h-[calc(100vh-12rem)] overflow-y-auto">
        <div className="relative">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-zinc-400" />
          <input
            id="search-tense"
            type="text"
            placeholder="Tìm kiếm thì tiếng Anh..."
            className="w-full pl-9 pr-4 py-2 text-sm bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 text-zinc-900 dark:text-zinc-100"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="flex flex-col gap-1 overflow-y-auto pr-1">
          {filteredTenses.map((tense) => (
            <button
              id={`tense-btn-${tense.id}`}
              key={tense.id}
              onClick={() => setSelectedTense(tense)}
              className={`flex flex-col items-start text-left p-3 rounded-xl transition-all duration-200 ${
                selectedTense.id === tense.id
                  ? "bg-emerald-50 dark:bg-emerald-950/30 border-l-4 border-emerald-500 text-emerald-900 dark:text-emerald-300"
                  : "hover:bg-zinc-50 dark:hover:bg-zinc-800/50 text-zinc-700 dark:text-zinc-300"
              }`}
            >
              <span className="font-semibold text-sm">{tense.name}</span>
              <span className="text-xs text-zinc-400 font-mono mt-0.5">{tense.englishName}</span>
            </button>
          ))}
          {filteredTenses.length === 0 && (
            <div className="text-center py-8 text-sm text-zinc-400">Không tìm thấy kết quả phù hợp.</div>
          )}
        </div>
      </div>

      {/* Right Content: Tense details */}
      <div className="lg:col-span-8 flex flex-col gap-6 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 h-[calc(100vh-12rem)] overflow-y-auto">
        <motion.div
          key={selectedTense.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="flex flex-col gap-6"
        >
          {/* Header */}
          <div className="border-b border-zinc-100 dark:border-zinc-800 pb-4">
            <div className="flex items-center gap-2 text-emerald-500 font-medium text-xs uppercase tracking-wider">
              <BookOpen className="h-4 w-4" />
              <span>Chương Trình Lý Thuyết Sư Phạm</span>
            </div>
            <h1 className="text-2xl font-bold text-zinc-900 dark:text-white mt-1">{selectedTense.name}</h1>
            <p className="text-sm font-mono text-zinc-400 mt-0.5">{selectedTense.englishName}</p>
          </div>

          {/* Formulas */}
          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-semibold text-zinc-800 dark:text-zinc-200 flex items-center gap-2">
              <Info className="h-4 w-4 text-emerald-500" />
              Cấu trúc / Công thức (Formulas)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="bg-emerald-50/50 dark:bg-emerald-950/10 border border-emerald-100 dark:border-emerald-900/30 rounded-xl p-4">
                <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">Khẳng định (+)</span>
                <p className="text-xs font-mono text-zinc-700 dark:text-zinc-300 mt-2 break-words">
                  {selectedTense.formula.affirmative}
                </p>
              </div>
              <div className="bg-rose-50/50 dark:bg-rose-950/10 border border-rose-100 dark:border-rose-900/30 rounded-xl p-4">
                <span className="text-xs font-semibold text-rose-700 dark:text-rose-400">Phủ định (-)</span>
                <p className="text-xs font-mono text-zinc-700 dark:text-zinc-300 mt-2 break-words">
                  {selectedTense.formula.negative}
                </p>
              </div>
              <div className="bg-sky-50/50 dark:bg-sky-950/10 border border-sky-100 dark:border-sky-900/30 rounded-xl p-4">
                <span className="text-xs font-semibold text-sky-700 dark:text-sky-400">Nghi vấn (?)</span>
                <p className="text-xs font-mono text-zinc-700 dark:text-zinc-300 mt-2 break-words">
                  {selectedTense.formula.interrogative}
                </p>
              </div>
            </div>
          </div>

          {/* Usage */}
          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-semibold text-zinc-800 dark:text-zinc-200 flex items-center gap-2">
              <HelpCircle className="h-4 w-4 text-emerald-500" />
              Cách dùng phổ biến (Common Usages)
            </h3>
            <ul className="flex flex-col gap-2 pl-4 list-disc text-sm text-zinc-600 dark:text-zinc-400">
              {selectedTense.usage.map((use, index) => (
                <li key={index} className="leading-relaxed">
                  {use}
                </li>
              ))}
            </ul>
          </div>

          {/* Signal Words */}
          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-semibold text-zinc-800 dark:text-zinc-200 flex items-center gap-2">
              <Key className="h-4 w-4 text-emerald-500" />
              Dấu hiệu nhận biết (Signal Keywords)
            </h3>
            <div className="flex flex-wrap gap-2">
              {selectedTense.keywords.map((word, index) => (
                <span
                  key={index}
                  className="px-2.5 py-1 text-xs font-mono bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 rounded-lg border border-zinc-200 dark:border-zinc-700"
                >
                  {word}
                </span>
              ))}
            </div>
          </div>

          {/* Examples */}
          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-semibold text-zinc-800 dark:text-zinc-200">Ví dụ minh họa chi tiết (Detailed Examples)</h3>
            <div className="flex flex-col gap-3">
              {selectedTense.examples.map((example, index) => (
                <div
                  key={index}
                  className="bg-zinc-50 dark:bg-zinc-800/30 border border-zinc-150 dark:border-zinc-800 p-4 rounded-xl flex flex-col gap-1.5"
                >
                  <p className="font-semibold text-sm text-emerald-600 dark:text-emerald-400 font-sans leading-relaxed">
                    {example.en}
                  </p>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 italic">
                    → {example.vi}
                  </p>
                  {example.explanation && (
                    <div className="mt-1 text-xs text-zinc-400 flex items-start gap-1">
                      <span className="font-semibold text-[10px] bg-zinc-200 dark:bg-zinc-700 text-zinc-600 dark:text-zinc-400 px-1.5 py-0.5 rounded uppercase font-mono">Giải thích:</span>
                      <span>{example.explanation}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
