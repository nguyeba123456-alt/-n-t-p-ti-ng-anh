import { useState } from "react";
import { communicationData } from "../data/communicationData";
import { CommunicationScenario, DialogueLine } from "../types";
import { MessageSquare, Volume2, Globe, Sparkles, CornerDownRight } from "lucide-react";
import { motion } from "motion/react";

export default function CommunicationSection() {
  const [activeScenario, setActiveScenario] = useState<CommunicationScenario>(communicationData[0]);

  const speakLine = (line: DialogueLine) => {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(line.text);
    // Alternate voice based on speaker role
    const isTeacher = line.speaker.includes("Teacher") || line.speaker.includes("Minh");
    utter.lang = "en-US";
    utter.rate = 0.95;

    const voices = window.speechSynthesis.getVoices();
    const engVoices = voices.filter((v) => v.lang.startsWith("en-"));

    if (isTeacher && engVoices.length > 0) {
      // Find a female voice or first English voice
      const femaleVoice = engVoices.find((v) => v.name.toLowerCase().includes("female") || v.name.includes("Zira"));
      utter.voice = femaleVoice || engVoices[0];
    } else if (engVoices.length > 1) {
      // Male voice or second English voice
      const maleVoice = engVoices.find((v) => v.name.toLowerCase().includes("male") || v.name.includes("David"));
      utter.voice = maleVoice || engVoices[1];
    }

    window.speechSynthesis.speak(utter);
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 h-full" id="communication-section">
      {/* Left Sidebar: Scenarios list */}
      <div className="xl:col-span-4 flex flex-col gap-4">
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4 flex flex-col gap-2 flex-grow max-h-[500px] overflow-y-auto">
          <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider px-1 mb-2">
            Tình huống giao tiếp thực tế
          </span>
          <div className="flex flex-col gap-2">
            {communicationData.map((scenario) => (
              <button
                id={`comm-scenario-btn-${scenario.id}`}
                key={scenario.id}
                onClick={() => setActiveScenario(scenario)}
                className={`p-4 rounded-xl text-left border transition-all flex flex-col gap-1.5 ${
                  activeScenario.id === scenario.id
                    ? "bg-emerald-50 dark:bg-emerald-950/20 border-emerald-500 text-emerald-900 dark:text-emerald-300"
                    : "border-zinc-100 dark:border-zinc-850 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-bold tracking-wider font-mono uppercase bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 px-2 py-0.5 rounded">
                    {scenario.category}
                  </span>
                </div>
                <h3 className="font-bold text-xs leading-relaxed mt-1">{scenario.title}</h3>
                <p className="text-[10px] text-zinc-400 dark:text-zinc-500 mt-0.5 line-clamp-2">
                  {scenario.description}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Right Dialogue & Key Phrases Area */}
      <div className="xl:col-span-8 flex flex-col gap-6 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 h-[calc(100vh-12rem)] overflow-y-auto">
        {/* Header */}
        <div className="flex flex-col gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-4">
          <div className="flex items-center gap-1.5 text-xs text-emerald-500 font-semibold uppercase tracking-wider">
            <MessageSquare className="h-4 w-4" />
            <span>{activeScenario.category}</span>
          </div>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white">{activeScenario.title}</h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">{activeScenario.description}</p>
        </div>

        {/* Interactive Chat bubble flow */}
        <div className="flex flex-col gap-4 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 p-5 rounded-2xl max-h-[380px] overflow-y-auto">
          {activeScenario.dialogue.map((line, idx) => {
            const isLeft = idx % 2 === 0;
            return (
              <div key={idx} className={`flex flex-col ${isLeft ? "items-start" : "items-end"} gap-1 max-w-[85%] ${isLeft ? "self-start" : "self-end"}`}>
                <span className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-wide px-1">
                  {line.speaker}
                </span>
                <div
                  className={`p-3.5 rounded-2xl text-xs relative group flex flex-col gap-1.5 transition-all shadow-sm ${
                    isLeft
                      ? "bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 border border-zinc-150 dark:border-zinc-800 rounded-tl-none"
                      : "bg-emerald-500 text-white rounded-tr-none"
                  }`}
                >
                  <p className="font-medium pr-6 leading-relaxed">{line.text}</p>
                  <p className={`text-[10px] italic leading-relaxed pt-1 border-t ${isLeft ? "text-zinc-500 dark:text-zinc-400 border-zinc-100 dark:border-zinc-800" : "text-emerald-100 border-emerald-400/50"}`}>
                    {line.translation}
                  </p>

                  {/* Speak trigger button */}
                  <button
                    id={`speak-bubble-btn-${idx}`}
                    onClick={() => speakLine(line)}
                    className={`absolute right-2 top-2 p-1 rounded-full transition-all opacity-100 lg:opacity-0 lg:group-hover:opacity-100 ${
                      isLeft
                        ? "bg-zinc-100 dark:bg-zinc-850 hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-300"
                        : "bg-emerald-600/50 hover:bg-emerald-600 text-white"
                    }`}
                    title="Nghe câu này"
                  >
                    <Volume2 className="h-3 w-3" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Key Phrases */}
        <div className="flex flex-col gap-4 border-t border-zinc-100 dark:border-zinc-800 pt-5">
          <h3 className="font-bold text-sm text-zinc-800 dark:text-zinc-200 flex items-center gap-1.5">
            <Sparkles className="h-4 w-4 text-emerald-500" />
            Cấu trúc & Cụm từ quan trọng (Key Phrases)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {activeScenario.keyPhrases.map((phrase, idx) => (
              <div
                key={idx}
                className="border border-zinc-150 dark:border-zinc-800 rounded-xl p-4 bg-zinc-50/20 dark:bg-zinc-900/10 flex flex-col gap-2 hover:border-emerald-500/30 transition-all"
              >
                <div className="flex flex-col">
                  <span className="font-bold text-xs text-emerald-600 dark:text-emerald-400 font-mono">
                    {phrase.phrase}
                  </span>
                  <span className="text-[10px] text-zinc-500 dark:text-zinc-400 font-medium mt-0.5">
                    Nghĩa: {phrase.meaning}
                  </span>
                </div>
                <div className="text-[10px] text-zinc-500 dark:text-zinc-400 italic flex items-start gap-1 bg-zinc-50 dark:bg-zinc-950 p-2 rounded-lg border border-zinc-150 dark:border-zinc-850">
                  <CornerDownRight className="h-3.5 w-3.5 text-emerald-500 flex-shrink-0" />
                  <span>
                    <strong className="not-italic text-zinc-700 dark:text-zinc-300">Ví dụ:</strong> {phrase.usage}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
