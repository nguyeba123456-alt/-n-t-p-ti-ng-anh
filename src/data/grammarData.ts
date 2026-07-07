import { GrammarTense } from "../types";

export const grammarTensesData: GrammarTense[] = [
  {
    id: "present-simple",
    name: "Thì Hiện tại Đơn",
    englishName: "Present Simple Tense",
    formula: {
      affirmative: "S + V(s/es) + O  |  S + am/is/are + O",
      negative: "S + do/does + not + V_inf  |  S + am/is/are + not + O",
      interrogative: "Do/Does + S + V_inf?  |  Am/Is/Are + S + O?",
    },
    usage: [
      "Diễn tả một chân lý, một sự thật hiển nhiên (Ví dụ: Trái Đất quay quanh Mặt Trời).",
      "Diễn tả một thói quen, một hành động xảy ra thường xuyên ở hiện tại (Ví dụ: Thức dậy lúc 6h).",
      "Diễn tả thời khóa biểu, lịch trình tàu xe, máy bay (Ví dụ: Chuyến bay khởi hành lúc 8h sáng).",
      "Diễn tả một trạng thái, cảm xúc ở hiện tại (thường dùng với các động từ trạng thái như love, think, believe)."
    ],
    examples: [
      {
        en: "The sun rises in the east and sets in the west.",
        vi: "Mặt trời mọc ở hướng đông và lặn ở hướng tây.",
        explanation: "Sự thật hiển nhiên."
      },
      {
        en: "Our school principal teaches English literature every Monday morning.",
        vi: "Hiệu trưởng trường chúng tôi dạy văn học Anh vào mỗi sáng Thứ Hai.",
        explanation: "Thói quen nghề nghiệp thường xuyên."
      },
      {
        en: "The national high school examination begins at 7:30 AM tomorrow.",
        vi: "Kỳ thi tốt nghiệp THPT quốc gia bắt đầu vào lúc 7:30 sáng mai.",
        explanation: "Lịch trình chính thức đã lên lịch sẵn."
      }
    ],
    keywords: ["always", "usually", "often", "sometimes", "rarely", "never", "every day/week/month", "once a week", "twice a year"]
  },
  {
    id: "present-continuous",
    name: "Thì Hiện tại Tiếp diễn",
    englishName: "Present Continuous Tense",
    formula: {
      affirmative: "S + am/is/are + V-ing + O",
      negative: "S + am/is/are + not + V-ing + O",
      interrogative: "Am/Is/Are + S + V-ing + O?",
    },
    usage: [
      "Diễn tả hành động đang xảy ra tại thời điểm nói.",
      "Diễn tả hành động đang xảy ra xung quanh thời điểm nói nhưng không nhất thiết phải ngay lúc nói (Ví dụ: Đang đọc một cuốn sách hay).",
      "Diễn tả một kế hoạch, lịch trình đã được sắp xếp chắc chắn trong tương lai gần.",
      "Diễn tả sự phàn nàn về một thói quen xấu lặp đi lặp lại (thường đi với 'always')."
    ],
    examples: [
      {
        en: "The teachers are currently attending a training workshop on digital teaching tools.",
        vi: "Các giáo viên hiện đang tham gia một hội thảo tập huấn về các công cụ giảng dạy kỹ thuật số.",
        explanation: "Hành động đang diễn ra ngay lúc nói."
      },
      {
        en: "He is always losing his lesson plans! It's so frustrating.",
        vi: "Anh ấy cứ làm mất giáo án suốt thôi! Thật là bực mình.",
        explanation: "Diễn tả sự phàn nàn về thói quen xấu đi với 'always'."
      },
      {
        en: "We are meeting the Department of Education representative tomorrow morning.",
        vi: "Chúng tôi sẽ gặp đại diện của Sở Giáo dục vào sáng mai.",
        explanation: "Kế hoạch đã định sẵn từ trước."
      }
    ],
    keywords: ["now", "right now", "at the moment", "at present", "currently", "Look!", "Listen!", "Be quiet!", "always (với nghĩa phàn nàn)"]
  },
  {
    id: "present-perfect",
    name: "Thì Hiện tại Hoàn thành",
    englishName: "Present Perfect Tense",
    formula: {
      affirmative: "S + have/has + V-ed/V3 + O",
      negative: "S + have/has + not + V-ed/V3 + O",
      interrogative: "Have/Has + S + V-ed/V3 + O?",
    },
    usage: [
      "Diễn tả hành động đã hoàn thành cho tới thời điểm hiện tại mà không đề cập tới thời điểm xảy ra.",
      "Diễn tả hành động bắt đầu ở quá khứ, kéo dài đến hiện tại và có thể tiếp tục trong tương lai.",
      "Diễn tả kinh nghiệm hoặc trải nghiệm tính đến thời điểm hiện tại (thường dùng ever, never).",
      "Diễn tả hành động vừa mới xảy ra (just) hoặc đã xảy ra rồi nhưng hậu quả vẫn ảnh hưởng đến hiện tại."
    ],
    examples: [
      {
        en: "Mrs. Lan has taught English for over fifteen years in this high school.",
        vi: "Cô Lan đã dạy tiếng Anh hơn mười lăm năm tại trường trung học này.",
        explanation: "Bắt đầu ở quá khứ, tiếp tục ở hiện tại."
      },
      {
        en: "I have already graded all the examination papers of class 12A1.",
        vi: "Tôi đã chấm xong tất cả các bài thi của lớp 12A1.",
        explanation: "Hành động vừa hoàn thành ở hiện tại, kết quả vẫn còn quan trọng."
      },
      {
        en: "Have you ever applied for the National Teacher of the Year award?",
        vi: "Bạn đã từng nộp hồ sơ xét giải Nhà giáo của năm cấp Quốc gia bao giờ chưa?",
        explanation: "Hỏi về kinh nghiệm cá nhân."
      }
    ],
    keywords: ["since", "for", "already", "yet", "just", "ever", "never", "so far", "recently", "lately", "up to now", "this is the first time"]
  },
  {
    id: "past-simple",
    name: "Thì Quá khứ Đơn",
    englishName: "Past Simple Tense",
    formula: {
      affirmative: "S + V-ed/V2 + O  |  S + was/were + O",
      negative: "S + did + not + V_inf  |  S + was/were + not + O",
      interrogative: "Did + S + V_inf?  |  Was/Were + S + O?",
    },
    usage: [
      "Diễn tả hành động đã xảy ra và kết thúc hoàn toàn trong quá khứ, biết rõ thời gian.",
      "Diễn tả một chuỗi các hành động xảy ra liên tiếp trong quá khứ.",
      "Diễn tả một thói quen hoặc tình trạng đã kết thúc trong quá khứ (thường dùng used to)."
    ],
    examples: [
      {
        en: "The school board implemented a new curriculum regulations in 2024.",
        vi: "Ban giám hiệu nhà trường đã áp dụng quy định chương trình giảng dạy mới vào năm 2024.",
        explanation: "Sự việc xảy ra tại thời điểm cụ thể trong quá khứ."
      },
      {
        en: "She walked into the classroom, put her bag on the desk, and opened the textbook.",
        vi: "Cô ấy bước vào lớp học, đặt chiếc túi lên bàn, và mở cuốn sách giáo khoa ra.",
        explanation: "Chuỗi các hành động liên tục trong quá khứ."
      }
    ],
    keywords: ["yesterday", "ago", "last night/week/month/year", "in + mốc thời gian quá khứ (e.g. in 2019)", "the other day"]
  },
  {
    id: "past-continuous",
    name: "Thì Quá khứ Tiếp diễn",
    englishName: "Past Continuous Tense",
    formula: {
      affirmative: "S + was/were + V-ing + O",
      negative: "S + was/were + not + V-ing + O",
      interrogative: "Was/Were + S + V-ing + O?",
    },
    usage: [
      "Diễn tả hành động đang xảy ra tại một thời điểm xác định trong quá khứ.",
      "Diễn tả một hành động đang xảy ra thì có một hành động khác xen vào (Hành động đang xảy ra dùng Quá khứ Tiếp diễn, hành động xen vào dùng Quá khứ Đơn).",
      "Diễn tả hai hành động diễn ra song song cùng một lúc trong quá khứ."
    ],
    examples: [
      {
        en: "At 8:00 PM yesterday, the teacher was preparing the lecture slides for the upcoming inspection.",
        vi: "Lúc 8 giờ tối qua, giáo viên đang soạn các trang trình chiếu bài giảng cho đợt thanh tra sắp tới.",
        explanation: "Thời điểm xác định trong quá khứ."
      },
      {
        en: "While the students were doing their speaking test, the electricity suddenly went out.",
        vi: "Trong khi học sinh đang làm bài kiểm tra nói, điện bỗng dưng bị mất.",
        explanation: "Hành động đang diễn ra (nghe nói) thì hành động khác xen vào (mất điện)."
      }
    ],
    keywords: ["at + giờ cụ thể + thời gian quá khứ", "while", "when", "as", "at that time"]
  },
  {
    id: "past-perfect",
    name: "Thì Quá khứ Hoàn thành",
    englishName: "Past Perfect Tense",
    formula: {
      affirmative: "S + had + V-ed/V3 + O",
      negative: "S + had + not + V-ed/V3 + O",
      interrogative: "Had + S + V-ed/V3 + O?",
    },
    usage: [
      "Diễn tả một hành động đã xảy ra và hoàn thành trước một hành động khác trong quá khứ (Hành động xảy ra trước dùng Quá khứ Hoàn thành, hành động xảy ra sau dùng Quá khứ Đơn).",
      "Diễn tả một hành động đã hoàn thành trước một thời điểm cụ thể trong quá khứ."
    ],
    examples: [
      {
        en: "By the time the headmaster arrived, all the staff members had gathered in the meeting hall.",
        vi: "Trước khi thầy hiệu trưởng đến, tất cả các thành viên ban giám hiệu đã tập trung đông đủ tại hội trường.",
        explanation: "Hành động xảy ra và hoàn thành trước một hành động quá khứ khác."
      },
      {
        en: "We had finished the lesson plan evaluation before the deadline last Friday.",
        vi: "Chúng tôi đã hoàn thành việc đánh giá giáo án trước thời hạn vào thứ Sáu tuần trước.",
        explanation: "Xảy ra trước một thời điểm quá khứ cụ thể."
      }
    ],
    keywords: ["by the time", "before", "after", "as soon as", "by then", "prior to"]
  },
  {
    id: "future-simple",
    name: "Thì Tương lai Đơn",
    englishName: "Future Simple Tense",
    formula: {
      affirmative: "S + will + V_inf + O",
      negative: "S + will + not + V_inf + O",
      interrogative: "Will + S + V_inf + O?",
    },
    usage: [
      "Diễn tả một quyết định, ý định nhất thời nảy ra ngay tại thời điểm nói.",
      "Diễn tả một dự đoán không có căn cứ cụ thể (thường đi với think, believe, hope).",
      "Diễn tả lời hứa, lời đe dọa, yêu cầu, đề nghị giúp đỡ."
    ],
    examples: [
      {
        en: "I think the school board will approve your proposal for the student English festival.",
        vi: "Tôi nghĩ ban giám hiệu nhà trường sẽ chấp thuận đề xuất của bạn cho ngày hội tiếng Anh học sinh.",
        explanation: "Dự đoán cá nhân không có bằng chứng cứng rắn."
      },
      {
        en: "Don't worry, I will help you grade these exam answer sheets.",
        vi: "Đừng lo lắng, tôi sẽ giúp bạn chấm đống phiếu trả lời bài thi này.",
        explanation: "Lời đề nghị giúp đỡ ngay tại thời điểm nói."
      }
    ],
    keywords: ["tomorrow", "next week/month/year", "in + khoảng thời gian tương lai (e.g., in 5 minutes)", "someday", "probably", "think/believe/hope/promise"]
  },
  {
    id: "future-perfect",
    name: "Thì Tương lai Hoàn thành",
    englishName: "Future Perfect Tense",
    formula: {
      affirmative: "S + will + have + V-ed/V3 + O",
      negative: "S + will + not + have + V-ed/V3 + O",
      interrogative: "Will + S + have + V-ed/V3 + O?",
    },
    usage: [
      "Diễn tả một hành động sẽ hoàn thành trước một thời điểm cụ thể trong tương lai.",
      "Diễn tả một hành động sẽ hoàn thành trước một hành động tương lai khác (Hành động hoàn thành trước dùng Tương lai Hoàn thành, hành động sau dùng Hiện tại Đơn)."
    ],
    examples: [
      {
        en: "By the end of this semester, we will have completed all the modules for the teacher certification.",
        vi: "Đến cuối học kỳ này, chúng tôi sẽ hoàn thành tất cả các học phần của chương trình cấp chứng chỉ giáo viên.",
        explanation: "Hoàn thành trước một thời điểm trong tương lai."
      },
      {
        en: "The students will have submitted their portfolios before the teacher checks them next week.",
        vi: "Học sinh sẽ nộp xong hồ sơ học tập trước khi giáo viên kiểm tra vào tuần tới.",
        explanation: "Hoàn thành trước một hành động tương lai khác (checks ở Hiện tại Đơn)."
      }
    ],
    keywords: ["by + mốc thời gian tương lai", "by the time + mệnh đề Hiện tại Đơn", "by the end of + khoảng thời gian"]
  }
];
