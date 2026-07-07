import { CommunicationScenario } from "../types";

export const communicationData: CommunicationScenario[] = [
  {
    id: "comm-parent-meeting",
    title: "Parent-Teacher Conference",
    category: "Giao tiếp Sư phạm",
    description: "Cuộc họp trao đổi tiến độ học tập giữa giáo viên tiếng Anh và phụ huynh của một học sinh đang chuẩn bị thi chuyển cấp.",
    dialogue: [
      {
        speaker: "Teacher (Ms. Mai)",
        text: "Good afternoon, Mr. Nam. Thank you for taking the time to attend our parent-teacher conference today.",
        translation: "Chào anh Nam. Cảm ơn anh đã dành thời gian tham dự buổi họp phụ huynh của chúng ta ngày hôm nay."
      },
      {
        speaker: "Parent (Mr. Nam)",
        text: "Good afternoon, Ms. Mai. I wanted to check in on Huy's progress. He seems to study very hard at home, but he's very worried about the upcoming English high school entrance exam.",
        translation: "Chào cô Mai. Tôi muốn hỏi về tiến bộ của cháu Huy. Ở nhà cháu học rất chăm chỉ, nhưng lại rất lo lắng về kỳ thi tuyển sinh vào THPT môn tiếng Anh sắp tới."
      },
      {
        speaker: "Teacher (Ms. Mai)",
        text: "Huy is a highly motivated student. His vocabulary is exceptional, but he struggles a bit with reading comprehension and time management during tests.",
        translation: "Huy là một học sinh có động lực học rất cao. Vốn từ vựng của cháu rất xuất sắc, nhưng cháu gặp chút khó khăn trong việc đọc hiểu và quản lý thời gian làm bài thi."
      },
      {
        speaker: "Parent (Mr. Nam)",
        text: "What do you recommend we do at home to help him overcome these challenges?",
        translation: "Cô khuyên gia đình nên làm gì ở nhà để giúp cháu vượt qua những thử thách này ạ?"
      },
      {
        speaker: "Teacher (Ms. Mai)",
        text: "I suggest he practice with timed reading exercises every evening. I will also provide him with some mock test papers to improve his pacing.",
        translation: "Tôi khuyên cháu nên thực hành các bài đọc có căn giờ mỗi tối. Tôi cũng sẽ cung cấp cho cháu một số đề thi thử để cải thiện tốc độ làm bài."
      },
      {
        speaker: "Parent (Mr. Nam)",
        text: "That sounds wonderful. Thank you for your dedicated guidance, Ms. Mai.",
        translation: "Nghe thật tuyệt vời. Cảm ơn sự hướng dẫn tận tình của cô, cô Mai."
      }
    ],
    keyPhrases: [
      {
        phrase: "take the time to [do something]",
        meaning: "dành thời gian làm việc gì",
        usage: "Thank you for taking the time to join the school committee meeting."
      },
      {
        phrase: "check in on [someone's] progress",
        meaning: "kiểm tra, hỏi han về tiến độ học tập của ai đó",
        usage: "The department head decided to check in on our curriculum progress."
      },
      {
        phrase: "struggle with [something]",
        meaning: "gặp khó khăn, vật lộn với việc gì",
        usage: "Many high school students struggle with the passive voice rules."
      },
      {
        phrase: "timed reading exercises",
        meaning: "bài tập đọc hiểu có tính/căn giờ",
        usage: "Doing timed reading exercises helps teachers pass the CEFR C1 examination easily."
      }
    ]
  },
  {
    id: "comm-lesson-planning",
    title: "Discussing Lesson Plans with Colleagues",
    category: "Chuyên môn Đồng nghiệp",
    description: "Thảo luận giữa hai giáo viên tiếng Anh cùng tổ chuyên môn về việc điều chỉnh phương pháp giảng dạy ngữ pháp cho học sinh.",
    dialogue: [
      {
        speaker: "Mr. Minh",
        text: "Hi Ms. Lan, do you have a minute? I'd like to bounce some ideas off you regarding our lesson plan for the perfect tenses.",
        translation: "Chào cô Lan, cô có rảnh một lát không? Tôi muốn tham khảo ý kiến của cô về giáo án giảng dạy các thì hoàn thành."
      },
      {
        speaker: "Ms. Lan",
        text: "Of course, Mr. Minh! I'm always happy to collaborate. What are you thinking of changing?",
        translation: "Tất nhiên rồi thầy Minh! Tôi luôn sẵn lòng hợp tác. Thầy đang nghĩ đến việc thay đổi điều gì thế?"
      },
      {
        speaker: "Mr. Minh",
        text: "Instead of having them write down the grammatical formula immediately, I want to try an inductive approach. I'll show them a short letter first, and let them discover the rules themselves.",
        translation: "Thay vì cho học sinh chép ngay công thức ngữ pháp, tôi muốn thử cách tiếp cận quy nạp. Tôi sẽ cho các em xem một bức thư ngắn trước, và để các em tự khám phá ra quy luật."
      },
      {
        speaker: "Ms. Lan",
        text: "That's an excellent idea. Discovery learning is much more memorable than rote learning. Have you prepared the text for the letter yet?",
        translation: "Đó là một ý tưởng tuyệt vời. Học tập qua khám phá sẽ nhớ lâu hơn nhiều so với học vẹt. Thầy đã chuẩn bị văn bản cho bức thư chưa?"
      },
      {
        speaker: "Mr. Minh",
        text: "Yes, I drafted one containing multiple examples of present perfect and past perfect. Could you take a look at it when you have some free time?",
        translation: "Vâng, tôi đã phác thảo một bài chứa nhiều ví dụ về hiện tại hoàn thành và quá khứ hoàn thành. Cô có thể xem qua giúp tôi khi rảnh không?"
      },
      {
        speaker: "Ms. Lan",
        text: "Send it right over! I can review it during my lunch break and add some ideas for communicative exercises.",
        translation: "Gửi qua ngay đi thầy! Tôi có thể xem nó trong giờ nghỉ trưa và bổ sung một số ý tưởng cho bài tập giao tiếp."
      }
    ],
    keyPhrases: [
      {
        phrase: "bounce ideas off [someone]",
        meaning: "trao đổi, thảo luận để xin ý kiến phản hồi về ý tưởng",
        usage: "Before the formal inspection, I need to bounce some teaching ideas off my mentor."
      },
      {
        phrase: "inductive approach",
        meaning: "cách tiếp cận quy nạp (đưa ví dụ rồi rút ra công thức)",
        usage: "An inductive approach to teaching relative clauses keeps the students active."
      },
      {
        phrase: "rote learning",
        meaning: "học vẹt, học thuộc lòng máy móc",
        usage: "We must discourage rote learning to promote critical thinking skills."
      }
    ]
  }
];
