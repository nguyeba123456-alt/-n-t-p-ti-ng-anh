import { QuizChapter } from "../types";

export const quizChaptersData: QuizChapter[] = [
  {
    id: "chapter-1-pedagogy",
    title: "Chương 1: Từ vựng Giáo dục & Sư phạm",
    description: "Các thuật ngữ chuyên ngành sư phạm tiếng Anh thường gặp trong các kỳ thi kiểm tra năng lực dành cho giáo viên.",
    questions: [
      {
        id: "ped-q1",
        question: "Which term refers to an assessment designed to monitor student learning and provide ongoing feedback to improve teaching?",
        options: ["Summative Assessment", "Formative Assessment", "Diagnostic Assessment", "Placement Test"],
        correctAnswer: 1,
        explanation: "Formative Assessment (Đánh giá thường xuyên/định hình) được thiết kế để theo dõi việc học của học sinh và cung cấp phản hồi liên tục để cải thiện chất lượng giảng dạy."
      },
      {
        id: "ped-q2",
        question: "What is the term for learning by heart, often by repeating information without necessarily understanding it?",
        options: ["Discovery Learning", "Rote Learning", "Active Learning", "Inquiry-based Learning"],
        correctAnswer: 1,
        explanation: "Rote Learning (Học vẹt/Học thuộc lòng cơ học) là việc ghi nhớ thông tin bằng cách lặp đi lặp lại mà không cần hiểu rõ bản chất."
      },
      {
        id: "ped-q3",
        question: "Which adjective describes instruction that is adapted to meet the individual learning styles and needs of students?",
        options: ["Standardized", "Differentiated", "Homogeneous", "Inflexible"],
        correctAnswer: 1,
        explanation: "Differentiated Instruction (Giảng dạy phân hóa) là phương pháp điều chỉnh bài giảng để phù hợp với trình độ, phong cách học và nhu cầu của từng học sinh."
      },
      {
        id: "ped-q4",
        question: "A test that measures a candidate's ability in a language regardless of any training they may have had is called a/an ______ test.",
        options: ["Achievement", "Diagnostic", "Aptitude", "Proficiency"],
        correctAnswer: 3,
        explanation: "Proficiency Test (Kỳ thi đánh giá năng lực) đo lường khả năng ngôn ngữ chung của thí sinh bất kể họ đã trải qua khóa đào tạo cụ thể nào."
      }
    ]
  },
  {
    id: "chapter-2-academic",
    title: "Chương 2: Từ vựng Học thuật nâng cao (Academic Vocab)",
    description: "Nhóm từ vựng học thuật cao cấp thường xuất hiện trong phần đọc hiểu và viết của các bài thi B2, C1, C2 VSTEP/IELTS/CEFR.",
    questions: [
      {
        id: "acad-q1",
        question: "Select the word that best fits: 'The new policy has sparked a heated debate, and its consequences are still ______.'",
        options: ["ambiguous", "redundant", "straightforward", "homogeneous"],
        correctAnswer: 0,
        explanation: "Ambiguous (Mơ hồ, chưa rõ ràng) phù hợp nhất với ngữ cảnh rằng hậu quả của chính sách mới vẫn chưa thể phân định rõ."
      },
      {
        id: "acad-q2",
        question: "Which word means 'to combine or merge different parts or ideas into a single, cohesive whole'?",
        options: ["segregate", "synthesize", "dismantle", "jeopardize"],
        correctAnswer: 1,
        explanation: "Synthesize (Tổng hợp) nghĩa là kết hợp các phần hoặc ý tưởng khác nhau thành một thể thống nhất và mạch lạc."
      },
      {
        id: "acad-q3",
        question: "What is the synonym of 'fundamental' or 'essential' in academic contexts?",
        options: ["superficial", "peripheral", "integral", "arbitrary"],
        correctAnswer: 2,
        explanation: "Integral (Thiết yếu, không thể thiếu, cốt lõi) đồng nghĩa với fundamental/essential."
      },
      {
        id: "acad-q4",
        question: "The high school entrance exam was delayed, which placed many students in an uncomfortable ______.",
        options: ["dilemma", "consensus", "paradigm", "subsidy"],
        correctAnswer: 0,
        explanation: "Dilemma (Tình thế tiến thoái lưỡng nan, khó khăn) là từ phù hợp nhất để chỉ tình trạng lo lắng, khó xử của học sinh khi kỳ thi bị hoãn."
      }
    ]
  }
];
