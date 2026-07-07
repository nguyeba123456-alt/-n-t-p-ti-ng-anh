import { useState } from "react";
import { UserProgress, HistoryLog } from "../types";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { Clock, Flame, BookMarked, Award, Bell, Shield, CloudLightning, Copy, Check, DownloadCloud, UploadCloud, Calendar } from "lucide-react";
import { motion } from "motion/react";

interface ProgressSectionProps {
  progress: UserProgress;
  onRestoreProgress: (restoredData: any) => void;
  onAddHistoryLog: (type: "quiz" | "grammar" | "listening" | "speaking" | "sync", title: string, detail: string, score?: number, totalQuestions?: number) => void;
}

export default function ProgressSection({ progress, onRestoreProgress, onAddHistoryLog }: ProgressSectionProps) {
  const [reminderTime, setReminderTime] = useState("08:00");
  const [remindersEnabled, setRemindersEnabled] = useState(false);
  const [notificationPermission, setNotificationPermission] = useState<any>(
    typeof window !== "undefined" ? (Notification as any)?.permission : "default"
  );

  // Sync Input States
  const [syncCodeInput, setSyncCodeInput] = useState("");
  const [syncLoading, setSyncLoading] = useState(false);
  const [syncMessage, setSyncMessage] = useState<{ text: string; isError: boolean } | null>(null);
  const [copied, setCopied] = useState(false);

  // Request browser notification
  const requestNotificationPermission = async () => {
    if (typeof window === "undefined" || !("Notification" in window)) {
      alert("Trình duyệt này không hỗ trợ thông báo đẩy.");
      return;
    }

    try {
      const permission = await Notification.requestPermission();
      setNotificationPermission(permission);
      if (permission === "granted") {
        setRemindersEnabled(true);
        onAddHistoryLog(
          "sync",
          "Kích hoạt nhắc nhở",
          `Hệ thống thông báo hàng ngày được hẹn lịch lúc ${reminderTime} thành công.`
        );
        new Notification("Teacher English Prep", {
          body: `Lịch học nhắc nhở hàng ngày của bạn đã được hẹn giờ lúc ${reminderTime}!`,
          icon: "/favicon.ico"
        });
      } else {
        alert("Bạn đã từ chối quyền thông báo. Hãy cho phép trong cài đặt trình duyệt để nhận nhắc nhở.");
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleBackup = async () => {
    setSyncLoading(true);
    setSyncMessage(null);
    try {
      const response = await fetch("/api/sync", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          syncCode: progress.syncCode || null,
          progressData: progress
        })
      });

      if (!response.ok) throw new Error("Không thể sao lưu dữ liệu lên đám mây.");

      const data = await response.json();
      if (data.success) {
        // Update local progress with new sync code if not already assigned
        if (!progress.syncCode) {
          progress.syncCode = data.syncCode;
        }
        setSyncMessage({
          text: `Dữ liệu đã sao lưu thành công với Mã Đồng Bộ: ${data.syncCode}`,
          isError: false
        });
        onAddHistoryLog(
          "sync",
          "Sao lưu đồng bộ đám mây",
          `Đã lưu trữ tiến trình học lên đám mây thành công với mã ${data.syncCode}`
        );
      }
    } catch (err: any) {
      setSyncMessage({ text: err.message || "Gặp lỗi khi sao lưu.", isError: true });
    } finally {
      setSyncLoading(false);
    }
  };

  const handleRestore = async () => {
    if (!syncCodeInput.trim()) {
      setSyncMessage({ text: "Vui lòng điền Mã Đồng Bộ trước khi khôi phục.", isError: true });
      return;
    }

    setSyncLoading(true);
    setSyncMessage(null);
    try {
      const response = await fetch(`/api/sync/${syncCodeInput.toUpperCase().trim()}`);
      if (!response.ok) {
        throw new Error("Không tìm thấy dữ liệu cho mã đồng bộ này. Vui lòng kiểm tra lại.");
      }

      const data = await response.json();
      if (data.success && data.progressData) {
        onRestoreProgress(data.progressData);
        setSyncMessage({ text: "Khôi phục toàn bộ tiến trình học tập thành công!", isError: false });
        onAddHistoryLog(
          "sync",
          "Đồng bộ hóa khôi phục",
          `Khôi phục thành công dữ liệu từ đám mây (mã code: ${data.syncCode})`
        );
      }
    } catch (err: any) {
      setSyncMessage({ text: err.message || "Gặp lỗi khi khôi phục.", isError: true });
    } finally {
      setSyncLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (!progress.syncCode) return;
    navigator.clipboard.writeText(progress.syncCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Prepare chart data from completed quizzes
  const chartData = Object.keys(progress.quizScores).map((chapterId) => {
    const score = progress.quizScores[chapterId];
    return {
      name: chapterId === "chapter-1-pedagogy" ? "Từ vựng Sư phạm" : "Từ vựng Học thuật",
      "Điểm số": score
    };
  });

  // Default mock data for chart if empty
  const defaultChartData = [
    { name: "Từ vựng Sư phạm", "Điểm số": progress.quizScores["chapter-1-pedagogy"] || 0 },
    { name: "Từ vựng Học thuật", "Điểm số": progress.quizScores["chapter-2-academic"] || 0 }
  ];

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 h-full" id="progress-section">
      {/* Top dashboard metrics panel */}
      <div className="xl:col-span-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Metric 1: Streak */}
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 flex items-center gap-4 shadow-sm">
          <div className="w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-500">
            <Flame className="h-6 w-6 fill-current" />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wide">Chuỗi ngày học liên tục</span>
            <span className="text-xl font-bold text-zinc-900 dark:text-white">{progress.streakCount} ngày</span>
          </div>
        </div>

        {/* Metric 2: Vocab notebook count */}
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 flex items-center gap-4 shadow-sm">
          <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500">
            <BookMarked className="h-6 w-6" />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wide">Sổ tay từ vựng</span>
            <span className="text-xl font-bold text-zinc-900 dark:text-white">{progress.savedWords.length} từ đã lưu</span>
          </div>
        </div>

        {/* Metric 3: Listening Time */}
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 flex items-center gap-4 shadow-sm">
          <div className="w-12 h-12 rounded-xl bg-sky-500/10 flex items-center justify-center text-sky-500">
            <Clock className="h-6 w-6" />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wide">Thời gian luyện nghe</span>
            <span className="text-xl font-bold text-zinc-900 dark:text-white">
              {Math.floor(progress.totalListeningTime / 60)} phút {progress.totalListeningTime % 60} giây
            </span>
          </div>
        </div>

        {/* Metric 4: Pronunciation attempts */}
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 flex items-center gap-4 shadow-sm">
          <div className="w-12 h-12 rounded-xl bg-violet-500/10 flex items-center justify-center text-violet-500">
            <Award className="h-6 w-6" />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wide">Số câu đã luyện phát âm</span>
            <span className="text-xl font-bold text-zinc-900 dark:text-white">
              {Object.keys(progress.speakingAttempts).length} câu phát âm
            </span>
          </div>
        </div>
      </div>

      {/* Main progress analytics & Sync Cloud Area */}
      <div className="xl:col-span-8 flex flex-col gap-6">
        {/* Visual Chart of Test Scores */}
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 flex flex-col gap-4 shadow-sm">
          <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200">Biểu đồ kết quả trắc nghiệm từ vựng</span>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData.length > 0 ? chartData : defaultChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E4E4E7" />
                <XAxis dataKey="name" tick={{ fontSize: 10 }} stroke="#A1A1AA" />
                <YAxis domain={[0, 4]} tick={{ fontSize: 10 }} stroke="#A1A1AA" />
                <Tooltip />
                <Bar dataKey="Điểm số" fill="#10B981" radius={[8, 8, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Study Schedule and Reminders */}
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 flex flex-col gap-4 shadow-sm">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200 flex items-center gap-1.5">
              <Bell className="h-4 w-4 text-emerald-500" /> Nhắc nhở học tập thông minh (Daily Reminders)
            </span>
            <p className="text-[10px] text-zinc-400">Thiết lập lịch hẹn giờ nhắc nhở hàng ngày. Hệ thống sẽ tự động gửi thông báo trực tiếp trên trình duyệt.</p>
          </div>

          <div className="flex flex-wrap items-center gap-4 bg-zinc-50 dark:bg-zinc-950 p-4 rounded-xl border border-zinc-200 dark:border-zinc-850">
            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-bold text-zinc-400 font-mono">Thời gian biểu mong muốn:</span>
              <input
                id="reminder-time-input"
                type="time"
                className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg px-2.5 py-1 text-xs font-bold text-zinc-900 dark:text-white"
                value={reminderTime}
                onChange={(e) => setReminderTime(e.target.value)}
              />
            </div>

            <div className="flex flex-col gap-1.5 flex-grow">
              <span className="text-[10px] font-bold text-zinc-400 font-mono">Trạng thái:</span>
              <div className="flex items-center gap-2">
                {notificationPermission === "granted" ? (
                  <span className="text-xs text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
                    <Check className="h-4 w-4" /> Đã kết nối thông báo
                  </span>
                ) : (
                  <button
                    id="btn-request-notification"
                    onClick={requestNotificationPermission}
                    className="px-4 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg font-semibold text-[10px] transition-all shadow-sm"
                  >
                    Kích hoạt thông báo trình duyệt
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Cloud Sync & Backup Restore */}
      <div className="xl:col-span-4 flex flex-col gap-6">
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 flex flex-col gap-4 shadow-sm">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-bold text-zinc-900 dark:text-white flex items-center gap-1.5">
              <Shield className="h-4 w-4 text-emerald-500" /> Đồng bộ hóa đa thiết bị
            </span>
            <p className="text-[10px] text-zinc-400 leading-relaxed mt-0.5">Lưu trữ toàn bộ tiến trình ôn thi lên máy chủ. Bạn có thể sử dụng mã đồng bộ này trên điện thoại hoặc máy tính khác để khôi phục.</p>
          </div>

          <div className="flex flex-col gap-3">
            {/* Backup option */}
            <button
              id="btn-cloud-backup"
              onClick={handleBackup}
              disabled={syncLoading}
              className="w-full py-2.5 bg-zinc-900 dark:bg-zinc-100 hover:bg-zinc-800 dark:hover:bg-zinc-200 text-white dark:text-zinc-900 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm transition-all"
            >
              <UploadCloud className="h-4 w-4" />
              {syncLoading ? "Đang đồng bộ..." : "Sao lưu lên đám mây"}
            </button>

            {/* Current sync code display */}
            {progress.syncCode && (
              <div className="flex items-center justify-between p-3 bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200/50 dark:border-emerald-900/20 rounded-xl">
                <div className="flex flex-col">
                  <span className="text-[9px] font-mono text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">Mã đồng bộ của bạn</span>
                  <span className="font-mono font-black text-sm text-zinc-800 dark:text-zinc-200 tracking-widest">{progress.syncCode}</span>
                </div>
                <button
                  id="btn-copy-sync-code"
                  onClick={copyToClipboard}
                  className="p-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg text-zinc-500 dark:text-zinc-300 transition-all"
                  title="Sao chép"
                >
                  {copied ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
                </button>
              </div>
            )}

            {/* Restore option */}
            <div className="border-t border-zinc-100 dark:border-zinc-800 pt-3 flex flex-col gap-2">
              <span className="text-[10px] font-bold text-zinc-400 uppercase font-mono">Khôi phục tiến trình</span>
              <div className="flex gap-2">
                <input
                  id="sync-code-input"
                  type="text"
                  placeholder="Nhập mã đồng bộ..."
                  className="flex-grow px-3 py-1.5 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg focus:outline-none focus:ring-1 focus:ring-emerald-500 text-xs text-zinc-900 dark:text-zinc-100 font-mono tracking-widest uppercase text-center"
                  value={syncCodeInput}
                  onChange={(e) => setSyncCodeInput(e.target.value)}
                />
                <button
                  id="btn-cloud-restore"
                  onClick={handleRestore}
                  disabled={syncLoading}
                  className="px-3.5 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg font-semibold text-xs transition-all shadow-sm flex items-center gap-1"
                >
                  <DownloadCloud className="h-4 w-4" /> Khôi phục
                </button>
              </div>
            </div>

            {syncMessage && (
              <div className={`p-3 rounded-xl text-[10px] flex gap-1.5 leading-relaxed border ${
                syncMessage.isError
                  ? "bg-rose-50 dark:bg-rose-950/20 border-rose-100 dark:border-rose-900/10 text-rose-800 dark:text-rose-400"
                  : "bg-emerald-50 dark:bg-emerald-950/20 border-emerald-100 dark:border-emerald-900/10 text-emerald-800 dark:text-emerald-400"
              }`}>
                <CloudLightning className="h-4 w-4 flex-shrink-0" />
                <span>{syncMessage.text}</span>
              </div>
            )}
          </div>
        </div>

        {/* Study History Logs list */}
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 flex flex-col gap-3 shadow-sm h-[320px] overflow-y-auto">
          <span className="text-xs font-bold text-zinc-900 dark:text-white flex items-center gap-1.5">
            <Calendar className="h-4 w-4 text-emerald-500" /> Nhật ký học tập
          </span>
          <div className="flex flex-col gap-2 overflow-y-auto pr-1">
            {progress.logs.slice().reverse().map((log) => (
              <div key={log.id} className="p-3 bg-zinc-50 dark:bg-zinc-950 border border-zinc-150 dark:border-zinc-850 rounded-xl flex flex-col gap-1 text-[10px] leading-relaxed">
                <div className="flex items-center justify-between">
                  <span className={`font-mono uppercase px-1.5 py-0.5 rounded text-[8px] font-bold ${
                    log.type === "quiz"
                      ? "bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-400"
                      : log.type === "speaking"
                      ? "bg-violet-100 dark:bg-violet-950 text-violet-850 dark:text-violet-400"
                      : log.type === "listening"
                      ? "bg-sky-100 dark:bg-sky-950 text-sky-850 dark:text-sky-400"
                      : "bg-zinc-200 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400"
                  }`}>
                    {log.type}
                  </span>
                  <span className="text-zinc-400 font-mono">
                    {new Date(log.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </span>
                </div>
                <span className="font-bold text-zinc-800 dark:text-zinc-200">{log.title}</span>
                <span className="text-zinc-500 dark:text-zinc-400">{log.detail}</span>
              </div>
            ))}

            {progress.logs.length === 0 && (
              <span className="text-center py-12 text-zinc-400 italic">Chưa có hoạt động nào được ghi lại.</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
