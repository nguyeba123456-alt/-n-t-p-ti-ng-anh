import { FillBlankExercise, TrueFalseExercise, TenseComparisonExercise, QuizChapter } from "../types";

// ==========================================
// 1. CHỌN TỪ CÓ SẴN VÀO CHỖ TRỐNG (FILL-IN-THE-BLANKS)
// ==========================================
export const fillBlankExercises: FillBlankExercise[] = [
  {
    id: "fill-blank-1",
    title: "Bài tập 1: Từ vựng Quản lý Lớp học (Classroom Management)",
    description: "Chọn từ vựng chính xác nhất trong hộp từ để điền vào chỗ trống trong các tình huống sư phạm thực tế.",
    questions: [
      {
        id: "fb1-q1",
        sentenceBefore: "To maintain classroom order, a teacher should establish clear ",
        sentenceAfter: " on the very first day of school so students know what is expected of them.",
        correctWord: "expectations",
        distractors: ["punishments", "rewards", "complaints"],
        explanation: "Establishing clear 'expectations' (kỳ vọng/quy định rõ ràng) ngay từ ngày đầu tiên là nguyên lý cơ bản trong quản lý lớp học."
      },
      {
        id: "fb1-q2",
        sentenceBefore: "Instead of shouting at a noisy class, try using non-verbal ",
        sentenceAfter: " such as flickering the lights or holding up a hand to get attention.",
        correctWord: "cues",
        distractors: ["threats", "arguments", "lectures"],
        explanation: "Non-verbal cues (tín hiệu phi ngôn ngữ) giúp giáo viên thu hút sự chú ý của học sinh một cách nhẹ nhàng, tinh tế và chuyên nghiệp."
      },
      {
        id: "fb1-q3",
        sentenceBefore: "When a student is constantly talkative, a brief private ",
        sentenceAfter: " after class is more effective than embarrassing them in front of their peers.",
        correctWord: "conversation",
        distractors: ["investigation", "punishment", "suspension"],
        explanation: "A brief private conversation (cuộc đối thoại riêng tư ngắn) giúp duy trì sự tôn nghiêm (dignity) cho học sinh và tránh xung đột quyền lực."
      },
      {
        id: "fb1-q4",
        sentenceBefore: "Teachers can reward good behavior by giving students positive ",
        sentenceAfter: " like stickers, verbal praise, or extra recess minutes.",
        correctWord: "reinforcement",
        distractors: ["rejection", "homework", "criticism"],
        explanation: "Positive reinforcement (củng cố tích cực/khen thưởng động viên) khuyến khích hành vi tốt lặp lại."
      },
      {
        id: "fb1-q5",
        sentenceBefore: "A well-structured lesson plan prevents student boredom, which is often the root cause of classroom ",
        sentenceAfter: " in high school.",
        correctWord: "disruption",
        distractors: ["engagement", "attendance", "cooperation"],
        explanation: "Boredom (sự nhàm chán) là nguyên nhân chính dẫn đến classroom disruption (sự gây rối/mất trật tự trong lớp học)."
      }
    ]
  },
  {
    id: "fill-blank-2",
    title: "Bài tập 2: Phương pháp giảng dạy Ngôn ngữ (Language Pedagogy)",
    description: "Luyện tập các thuật ngữ chuyên môn về phương pháp giảng dạy tiếng Anh hiện đại.",
    questions: [
      {
        id: "fb2-q1",
        sentenceBefore: "In a student-centered classroom, the teacher acts as a ",
        sentenceAfter: " rather than an all-knowing lecturer.",
        correctWord: "facilitator",
        distractors: ["dictator", "examiner", "inspector"],
        explanation: "Facilitator (người điều phối/hỗ trợ) giúp học sinh tự chủ khám phá tri thức thay vì chỉ truyền thụ một chiều."
      },
      {
        id: "fb2-q2",
        sentenceBefore: "Educational scaffolding refers to breaking the learning process into manageable ",
        sentenceAfter: " and providing support to help students succeed.",
        correctWord: "chunks",
        distractors: ["theories", "exams", "lectures"],
        explanation: "Manageable chunks (các phần nhỏ vừa sức) giúp học sinh tiếp thu dễ dàng hơn mà không bị quá tải (overwhelm)."
      },
      {
        id: "fb2-q3",
        sentenceBefore: "When students learn grammar through examples before formulating the rule, they are using ",
        sentenceAfter: " learning.",
        correctWord: "inductive",
        distractors: ["deductive", "rote", "passive"],
        explanation: "Inductive learning (học quy nạp) đi từ ví dụ cụ thể đến việc tự đúc rút ra quy tắc chung."
      },
      {
        id: "fb2-q4",
        sentenceBefore: "The goal of formative assessment is to provide ongoing ",
        sentenceAfter: " that helps teachers improve their teaching and students improve their learning.",
        correctWord: "feedback",
        distractors: ["grades", "certificates", "punishment"],
        explanation: "Formative assessment hướng đến việc cung cấp feedback (phản hồi liên tục) để điều chỉnh quá trình dạy và học."
      },
      {
        id: "fb2-q5",
        sentenceBefore: "To build students' confidence in speaking, we should prioritize fluency over absolute ",
        sentenceAfter: " during communicative activities.",
        correctWord: "accuracy",
        distractors: ["speed", "volume", "pronunciation"],
        explanation: "Prioritizing fluency (độ trôi chảy) over accuracy (độ chính xác tuyệt đối) giúp học sinh vượt qua rào cản sợ sai khi giao tiếp."
      }
    ]
  },
  {
    id: "fill-blank-3",
    title: "Bài tập 3: Đánh giá & Đo lường trong Giáo dục (Assessment & Evaluation)",
    description: "Kiểm tra sự hiểu biết của bạn về các loại hình và phương thức kiểm tra, đánh giá năng lực ngoại ngữ.",
    questions: [
      {
        id: "fb3-q1",
        sentenceBefore: "The IELTS and TOEFL exams are classic examples of ",
        sentenceAfter: " tests, which measure general language competence rather than a specific course curriculum.",
        correctWord: "proficiency",
        distractors: ["achievement", "diagnostic", "placement"],
        explanation: "Proficiency tests (bài thi năng lực) đo lường khả năng sử dụng ngôn ngữ chung, không bám sát chương trình học cụ thể nào."
      },
      {
        id: "fb3-q2",
        sentenceBefore: "To ensure scoring is fair and consistent across different examiners, teachers utilize a detailed scoring ",
        sentenceAfter: " with clear criteria for each level of performance.",
        correctWord: "rubric",
        distractors: ["syllabus", "textbook", "attendance"],
        explanation: "Rubric (tiêu chí/thang chấm điểm chi tiết) giúp việc đánh giá khách quan và nhất quán hơn."
      },
      {
        id: "fb3-q3",
        sentenceBefore: "A test is considered to have high ",
        sentenceAfter: " if it consistently produces the same results under identical conditions.",
        correctWord: "reliability",
        distractors: ["validity", "practicality", "subjectivity"],
        explanation: "Reliability (độ tin cậy) là chỉ số thể hiện tính ổn định, nhất quán của kết quả thi qua nhiều lần đo."
      },
      {
        id: "fb3-q4",
        sentenceBefore: "Before designing a remedial course, the school gave students a ",
        sentenceAfter: " test to identify their specific weak points and strengths in grammar.",
        correctWord: "diagnostic",
        distractors: ["summative", "finalist", "aptitude"],
        explanation: "Diagnostic test (kiểm tra chẩn đoán) giúp xác định chính xác điểm mạnh/yếu của học sinh để có hướng điều chỉnh kịp thời."
      },
      {
        id: "fb3-q5",
        sentenceBefore: "If an exam measures exactly what it claims to measure, we can say that the test has strong ",
        sentenceAfter: ".",
        correctWord: "validity",
        distractors: ["feedback", "security", "complexity"],
        explanation: "Validity (độ hiệu lực/giá trị pháp lý) chỉ mức độ chính xác của bài thi trong việc đo lường năng lực thực tế cần đo."
      }
    ]
  },
  {
    id: "fill-blank-4",
    title: "Bài tập 4: Ứng dụng Công nghệ EdTech (Technology Integration)",
    description: "Nhận diện thuật ngữ và phương thức tích hợp kỹ thuật số vào lớp học tiếng Anh hiện đại.",
    questions: [
      {
        id: "fb4-q1",
        sentenceBefore: "In a ",
        sentenceAfter: " classroom model, students watch lecture videos at home and use class time for active learning and discussion.",
        correctWord: "flipped",
        distractors: ["traditional", "virtual", "isolated"],
        explanation: "Flipped classroom (lớp học đảo ngược) chuyển việc tiếp thu lý thuyết ra ngoài lớp học và tối ưu hóa thời gian trên lớp cho thực hành."
      },
      {
        id: "fb4-q2",
        sentenceBefore: "Using interactive platforms like Kahoot! or Quizizz is a great way to introduce ",
        sentenceAfter: " into the vocabulary learning process.",
        correctWord: "gamification",
        distractors: ["memorization", "standardization", "punishment"],
        explanation: "Gamification (trò chơi hóa) ứng dụng các yếu tố trò chơi vào học tập để tăng tính hứng thú và tương tác."
      },
      {
        id: "fb4-q3",
        sentenceBefore: "A Learning Management System (LMS) allows teachers to deliver materials, track progress, and submit grades ",
        sentenceAfter: ".",
        correctWord: "online",
        distractors: ["manually", "physically", "separately"],
        explanation: "Các hệ thống quản lý học tập (LMS) hỗ trợ đắc lực việc phân phối và lưu trữ bài học trực tuyến (online)."
      },
      {
        id: "fb4-q4",
        sentenceBefore: "When combining face-to-face instruction with online self-paced modules, schools are implementing ",
        sentenceAfter: " learning.",
        correctWord: "blended",
        distractors: ["isolated", "rigid", "passive"],
        explanation: "Blended learning (học tập tích hợp/hỗn hợp) là sự kết hợp giữa học trực tiếp truyền thống và học trực tuyến."
      },
      {
        id: "fb4-q5",
        sentenceBefore: "Teachers must teach students digital ",
        sentenceAfter: " so they can navigate online spaces safely and ethically.",
        correctWord: "citizenship",
        distractors: ["dependency", "isolation", "piracy"],
        explanation: "Digital citizenship (công dân số) là kiến thức giúp học sinh hành xử an toàn, văn minh và đúng luật pháp trên internet."
      }
    ]
  }
];

// ==========================================
// 2. TRẮC NGHIỆM ĐÚNG / SAI (TRUE OR FALSE)
// ==========================================
export const trueFalseExercises: TrueFalseExercise[] = [
  {
    id: "tf-1",
    title: "Bài tập 1: Phương pháp Sư phạm tiếng Anh",
    description: "Đánh giá các phát biểu dưới đây là Đúng (True) hay Sai (False) dựa trên các nguyên lý giảng dạy chuẩn hóa.",
    questions: [
      {
        id: "tf1-q1",
        statement: "Summative assessment is conducted during the learning process to provide immediate corrective feedback to students.",
        isTrue: false,
        explanation: "Sai. Đó là định nghĩa của Formative Assessment. Summative Assessment (đánh giá tổng kết) được thực hiện ở CUỐI kỳ học để chấm điểm, xếp loại."
      },
      {
        id: "tf1-q2",
        statement: "In the 'Think-Pair-Share' technique, students must discuss in pairs immediately without any individual thinking time.",
        isTrue: false,
        explanation: "Sai. Kỹ thuật này gồm 3 bước: 'Think' (suy nghĩ cá nhân trước), sau đó mới đến 'Pair' (thảo luận cặp) và 'Share' (chia sẻ trước lớp)."
      },
      {
        id: "tf1-q3",
        statement: "Differentiated instruction means adjusting content, process, or products of learning to fit different student profiles and readiness levels.",
        isTrue: true,
        explanation: "Đúng. Giảng dạy phân hóa (Differentiated Instruction) là việc điều chỉnh linh hoạt để đáp ứng sự khác biệt về năng lực, sở thích và cách học của học sinh."
      },
      {
        id: "tf1-q4",
        statement: "To correct a student's writing effectively, a teacher should mark every single minor error on the page with red ink.",
        isTrue: false,
        explanation: "Sai. Việc sửa tất cả các lỗi nhỏ (over-correction) có thể làm nản lòng người học. Thay vào đó, giáo viên nên tập trung vào các lỗi hệ thống hoặc sửa lỗi theo mục tiêu bài học (selective correction)."
      },
      {
        id: "tf1-q5",
        statement: "Socratic Seminars are student-led classroom discussions where the teacher acts primarily as a silent observer rather than a director.",
        isTrue: true,
        explanation: "Đúng. Hội thảo Socratic đề cao tính tự chủ của học sinh, giáo viên đóng vai trò là người quan sát thầm lặng và chấm điểm thảo luận."
      }
    ]
  },
  {
    id: "tf-2",
    title: "Bài tập 2: Quy tắc Sử dụng Thì & Ngữ pháp",
    description: "Đánh giá tính đúng đắn của các quy tắc ngữ pháp tiếng Anh thông dụng.",
    questions: [
      {
        id: "tf2-q1",
        statement: "We can use the Present Continuous tense with state verbs like 'know', 'believe', and 'understand' to express progress.",
        isTrue: false,
        explanation: "Sai. Các động từ trạng thái (state verbs) như know, believe, understand thường KHÔNG chia ở các thì tiếp diễn."
      },
      {
        id: "tf2-q2",
        statement: "The Past Perfect tense is used to describe an action that happened and finished before another action in the past.",
        isTrue: true,
        explanation: "Đúng. Thì quá khứ hoàn thành (Past Perfect) dùng để diễn tả một hành động xảy ra trước một mốc thời gian hoặc một hành động khác trong quá khứ."
      },
      {
        id: "tf2-q3",
        statement: "The word 'since' is followed by a duration of time (e.g., since five years), whereas 'for' is followed by a specific starting point (e.g., for 2010).",
        isTrue: false,
        explanation: "Sai. Ngược lại mới đúng: 'since' đi với mốc thời gian bắt đầu (since 2010) và 'for' đi với khoảng thời gian (for five years)."
      },
      {
        id: "tf2-q4",
        statement: "We use the Future Simple (will) for spontaneous decisions made at the moment of speaking, whereas 'be going to' is used for prior plans.",
        isTrue: true,
        explanation: "Đúng. 'Will' dùng cho quyết định tức thời nảy ra khi nói. 'Be going to' dùng cho kế hoạch, dự định đã được chuẩn bị từ trước."
      },
      {
        id: "tf2-q5",
        statement: "In time clauses starting with 'when' or 'by the time' referring to the future, we should use the Future Simple tense inside the clause.",
        isTrue: false,
        explanation: "Sai. Trong các mệnh đề chỉ thời gian tương lai, động từ trong mệnh đề phụ (sau when, by the time, as soon as,...) phải chia ở thì Hiện tại Đơn hoặc Hiện tại Hoàn thành, không dùng 'will'."
      }
    ]
  },
  {
    id: "tf-3",
    title: "Bài tập 3: Quản lý hành vi tích cực (Positive Behavior Management)",
    description: "Phân biệt các quan niệm đúng và sai trong việc duy trì kỷ luật lớp học tích cực và văn minh.",
    questions: [
      {
        id: "tf3-q1",
        statement: "Punishing the whole class for the misbehavior of one or two students is an effective and fair strategy.",
        isTrue: false,
        explanation: "Sai. Phạt tập thể (collective punishment) tạo ra cảm giác bất công, tổn thương lòng tin của học sinh ngoan và làm giảm động lực hợp tác."
      },
      {
        id: "tf3-q2",
        statement: "Proximity control is a silent behavioral strategy where the teacher simply moves closer to a disruptive student to signal them to refocus.",
        isTrue: true,
        explanation: "Đúng. Kiểm soát khoảng cách (Proximity control) giúp nhắc nhở học sinh tập trung lại mà không làm gián đoạn bài giảng chung."
      },
      {
        id: "tf3-q3",
        statement: "To establish a positive classroom climate, rules should be stated in terms of what students should do rather than what they shouldn't do.",
        isTrue: true,
        explanation: "Đúng. Diễn đạt quy định theo hướng khẳng định tích cực (ví dụ: 'Hãy tôn trọng ý kiến bạn khác' thay vì 'Không làm ồn') giúp định hướng hành vi tốt dễ dàng hơn."
      },
      {
        id: "tf3-q4",
        statement: "Ignoring a disruptive behavior is always the worst thing a teacher can do, regardless of its severity or function.",
        isTrue: false,
        explanation: "Sai. Trong một số trường hợp gây nhiễu nhỏ nhằm thu hút sự chú ý (attention-seeking), việc lờ đi có chủ đích (planned ignoring) kết hợp khen ngợi bạn khác cư xử tốt lại có hiệu quả cao."
      },
      {
        id: "tf3-q5",
        statement: "Praising a student's effort (e.g., 'You worked really hard on this') is better for building a growth mindset than praising their intelligence (e.g., 'You are so smart').",
        isTrue: true,
        explanation: "Đúng. Khen ngợi nỗ lực (process praise) khuyến khích tư duy phát triển (growth mindset), giúp học sinh sẵn sàng đối mặt thử thách hơn là chỉ khen trí thông minh thiên bẩm."
      }
    ]
  },
  {
    id: "tf-4",
    title: "Bài tập 4: Thuyết thụ đắc ngôn ngữ thứ hai (Second Language Acquisition - SLA)",
    description: "Kiểm tra các khái niệm nền tảng về cách con người tiếp thu ngôn ngữ mới theo khoa học sư phạm.",
    questions: [
      {
        id: "tf4-q1",
        statement: "Stephen Krashen's Input Hypothesis suggests that learners acquire language when they are exposed to comprehensible input that is slightly above their current level (i + 1).",
        isTrue: true,
        explanation: "Đúng. Thuyết Đầu vào (Input Hypothesis) khẳng định người học tiến bộ khi tiếp cận ngôn ngữ dễ hiểu nhưng cao hơn trình độ hiện tại một chút (i+1)."
      },
      {
        id: "tf4-q2",
        statement: "The Critical Period Hypothesis asserts that there is a biologically determined window of time in which human beings can acquire a first language natively.",
        isTrue: true,
        explanation: "Đúng. Thuyết Giai đoạn Nhạy cảm/Tối hạn (Critical Period Hypothesis) cho rằng sau tuổi dậy thì, khả năng tiếp thu ngôn ngữ tự nhiên như người bản xứ sẽ giảm đi đáng kể."
      },
      {
        id: "tf4-q3",
        statement: "Interlanguage refers to a static, erroneous language system that a learner creates and never changes throughout their life.",
        isTrue: false,
        explanation: "Sai. Ngôn ngữ trung gian (Interlanguage) là một hệ thống ngôn ngữ mang tính ĐỘNG, liên tục phát triển và thay đổi khi người học tích lũy thêm kiến thức ngoại ngữ."
      },
      {
        id: "tf4-q4",
        statement: "In SLA, 'fossilization' is the process where relatively incorrect linguistic forms become permanently established in a learner's speech despite further instruction.",
        isTrue: true,
        explanation: "Đúng. Sự hóa thạch (Fossilization) xảy ra khi các lỗi ngữ pháp hoặc phát âm bám rễ sâu và lặp đi lặp lại thành thói quen khó sửa của người học."
      },
      {
        id: "tf4-q5",
        statement: "According to the Affective Filter Hypothesis, high anxiety and low motivation act as a barrier that prevents input from reaching the language acquisition device.",
        isTrue: true,
        explanation: "Đúng. Bộ lọc cảm xúc (Affective Filter) càng cao (lo âu, thiếu tự tin, ít động lực) thì càng cản trở việc thu nạp ngôn ngữ mới."
      }
    ]
  }
];

// ==========================================
// 3. PHÂN BIỆT CẤU TRÚC THÌ (TENSE COMPARISON)
// ==========================================
export const tenseComparisonExercises: TenseComparisonExercise[] = [
  {
    id: "tense-comp-1",
    title: "Bài tập 1: Hiện tại Hoàn thành vs Quá khứ Đơn",
    description: "Nhận diện sự khác biệt giữa hai thì dễ nhầm lẫn nhất: một bên chỉ hành động có liên quan đến hiện tại, một bên chỉ hành động đã kết thúc hẳn trong quá khứ.",
    questions: [
      {
        id: "tc1-q1",
        sentence: "Lan _______ English in this high school since 2018, and she still loves her job.",
        tenseA: "Present Perfect (Hiện tại Hoàn thành)",
        tenseB: "Past Simple (Quá khứ Đơn)",
        optionA: "has taught",
        optionB: "taught",
        correctOption: "A",
        explanation: "Vì có trạng từ 'since 2018' (kéo dài tới nay) và mệnh đề 'she still loves her job' cho thấy hành động dạy vẫn đang tiếp tục ở hiện tại, nên phải dùng Hiện tại Hoàn thành."
      },
      {
        id: "tc1-q2",
        sentence: "Yesterday, the school principal _______ the classroom suddenly to inspect our lesson.",
        tenseA: "Present Perfect (Hiện tại Hoàn thành)",
        tenseB: "Past Simple (Quá khứ Đơn)",
        optionA: "has entered",
        optionB: "entered",
        correctOption: "B",
        explanation: "Có trạng từ chỉ thời gian quá khứ xác định và đã kết thúc hoàn toàn: 'Yesterday' (Hôm qua), do đó bắt buộc phải dùng Quá khứ Đơn."
      },
      {
        id: "tc1-q3",
        sentence: "I _______ three cups of coffee today, and it is only 10:00 AM!",
        tenseA: "Present Perfect (Hiện tại Hoàn thành)",
        tenseB: "Past Simple (Quá khứ Đơn)",
        optionA: "have drunk",
        optionB: "drank",
        correctOption: "A",
        explanation: "Thời gian 'today' vẫn chưa kết thúc, hành động uống cafe có khả năng tăng thêm trong ngày, thể hiện trải nghiệm/kết quả tính đến thời điểm hiện tại."
      },
      {
        id: "tc1-q4",
        sentence: "In 2022, our school _______ a modern computer laboratory for online testing.",
        tenseA: "Present Perfect (Hiện tại Hoàn thành)",
        tenseB: "Past Simple (Quá khứ Đơn)",
        optionA: "has built",
        optionB: "built",
        correctOption: "B",
        explanation: "Mốc thời gian 'In 2022' là một mốc cố định hoàn toàn trong quá khứ, không còn liên kết trực tiếp tới hiện tại nên chia Quá khứ Đơn."
      },
      {
        id: "tc1-q5",
        sentence: "Ms. Hoa _______ her lesson plans yet. She is still typing them on her computer.",
        tenseA: "Present Perfect (Hiện tại Hoàn thành)",
        tenseB: "Past Simple (Quá khứ Đơn)",
        optionA: "hasn't finished",
        optionB: "didn't finish",
        correctOption: "A",
        explanation: "Từ 'yet' là dấu hiệu nhận biết điển hình của thì Hiện tại Hoàn thành trong câu phủ định, thể hiện sự việc chưa hoàn thành tính đến nay."
      }
    ]
  },
  {
    id: "tense-comp-2",
    title: "Bài tập 2: Quá khứ Tiếp diễn vs Quá khứ Đơn vs Quá khứ Hoàn thành",
    description: "Rèn luyện khả năng phân biệt thứ tự thời gian, hành động song song, cắt ngang và hành động xảy ra trước/sau trong quá khứ.",
    questions: [
      {
        id: "tc2-q1",
        sentence: "While the students _______ their reading exam, the school bell suddenly rang.",
        tenseA: "Past Continuous (Hành động đang xảy ra)",
        tenseB: "Past Simple (Hành động xen vào)",
        optionA: "were doing",
        optionB: "did",
        correctOption: "A",
        explanation: "Hành động 'làm bài thi' đang diễn ra trong quá khứ (chia Quá khứ Tiếp diễn) thì hành động 'chuông reo' xen vào (chia Quá khứ Đơn)."
      },
      {
        id: "tc2-q2",
        sentence: "By the time the headmaster arrived at the meeting hall, all the teachers _______.",
        tenseA: "Past Perfect (Xảy ra trước)",
        tenseB: "Past Simple (Xảy ra sau)",
        optionA: "had gathered",
        optionB: "gathered",
        correctOption: "A",
        explanation: "Cấu trúc 'By the time + S + V2/ed, S + had V3/ed'. Hành động 'các giáo viên tập hợp' xảy ra và hoàn thành TRƯỚC khi 'hiệu trưởng đến'."
      },
      {
        id: "tc2-q3",
        sentence: "When she entered the staffroom, Mr. John _______ his tea and grading exam papers.",
        tenseA: "Past Continuous (Hành động đang diễn ra)",
        tenseB: "Past Perfect (Hành động đã xong trước)",
        optionA: "was drinking",
        optionB: "had drunk",
        correctOption: "A",
        explanation: "Mô tả trạng thái đang diễn ra khi cô ấy bước vào phòng: Thầy John 'đang uống trà và chấm bài thi'."
      },
      {
        id: "tc2-q4",
        sentence: "Yesterday at exactly 3:00 PM, we _______ a demo lesson for the inspector.",
        tenseA: "Past Continuous (Thời điểm xác định trong quá khứ)",
        tenseB: "Past Simple (Hành động trọn vẹn trong quá khứ)",
        optionA: "were teaching",
        optionB: "taught",
        correctOption: "A",
        explanation: "Có mốc thời gian cực kỳ cụ thể trong quá khứ 'Yesterday at exactly 3:00 PM' nên phải dùng Quá khứ Tiếp diễn để nhấn mạnh tính tiếp diễn tại thời điểm đó."
      },
      {
        id: "tc2-q5",
        sentence: "After the English teacher _______ the grammar rules, she gave the class ten exercises to practice.",
        tenseA: "Past Perfect (Hành động xảy ra trước)",
        tenseB: "Past Simple (Hành động xảy ra sau)",
        optionA: "had explained",
        optionB: "explained",
        correctOption: "A",
        explanation: "Từ chỉ thứ tự thời gian 'After' (sau khi). Hành động giải thích ngữ pháp diễn ra trước và hoàn thành rồi mới đến hành động phát bài tập ôn luyện."
      }
    ]
  },
  {
    id: "tense-comp-3",
    title: "Bài tập 3: Thì Hiện tại Đơn vs Hiện tại Tiếp diễn",
    description: "Phân biệt giữa thói quen, lịch trình cố định và các hoạt động tạm thời, đang diễn ra tại thời điểm nói.",
    questions: [
      {
        id: "tc3-q1",
        sentence: "Class _______ at 7:30 AM sharp every weekday, so please do not be late.",
        tenseA: "Present Simple (Hiện tại Đơn - Lịch trình)",
        tenseB: "Present Continuous (Hiện tại Tiếp diễn)",
        optionA: "starts",
        optionB: "is starting",
        correctOption: "A",
        explanation: "Dùng thì Hiện tại đơn để diễn tả lịch trình, thời khóa biểu cố định của các lớp học hoặc phương tiện công cộng."
      },
      {
        id: "tc3-q2",
        sentence: "Look! The students _______ hard in the library for their midterm test.",
        tenseA: "Present Simple (Thói quen)",
        tenseB: "Present Continuous (Hành động lúc nói)",
        optionA: "study",
        optionB: "are studying",
        correctOption: "B",
        explanation: "Từ chỉ thị cảm thán 'Look!' (Nhìn kìa!) là dấu hiệu cho biết hành động đang diễn ra ngay lúc nói."
      },
      {
        id: "tc3-q3",
        sentence: "Usually, our English club _______ once a week, but this month we are meeting twice.",
        tenseA: "Present Simple (Thói quen thông thường)",
        tenseB: "Present Continuous (Sự việc tạm thời)",
        optionA: "meets",
        optionB: "is meeting",
        correctOption: "A",
        explanation: "Từ trạng từ chỉ tần suất 'Usually' thể hiện thói quen, tần suất đều đặn nên mệnh đề đầu phải dùng Hiện tại Đơn."
      },
      {
        id: "tc3-q4",
        sentence: "At the moment, the school board _______ a new policy on electronic device usage.",
        tenseA: "Present Simple (Sự thật hiển nhiên)",
        tenseB: "Present Continuous (Hành động đang xảy ra)",
        optionA: "drafts",
        optionB: "is drafting",
        correctOption: "B",
        explanation: "Cụm từ 'At the moment' (Ngay bây giờ/Hiện tại) là dấu hiệu điển hình của thì Hiện tại Tiếp diễn."
      },
      {
        id: "tc3-q5",
        sentence: "Water _______ at 100 degrees Celsius under standard atmospheric pressure.",
        tenseA: "Present Simple (Chân lý/Sự thật khoa học)",
        tenseB: "Present Continuous (Đang diễn tiến)",
        optionA: "boils",
        optionB: "is boiling",
        correctOption: "A",
        explanation: "Diễn tả một chân lý khoa học, quy luật tự nhiên luôn đúng, bắt buộc dùng Hiện tại Đơn."
      }
    ]
  },
  {
    id: "tense-comp-4",
    title: "Bài tập 4: Các thì Tương lai (Future Simple vs Future Continuous vs Future Perfect)",
    description: "Nhận biết chính xác hành động sẽ xảy ra, đang diễn ra tại một mốc tương lai, hoặc đã hoàn thành trước một mốc tương lai.",
    questions: [
      {
        id: "tc4-q1",
        sentence: "By the end of this month, Ms. Trang _______ teaching English for exactly ten years.",
        tenseA: "Future Perfect (Hoàn thành trước mốc tương lai)",
        tenseB: "Future Simple (Sự việc xảy ra chung chung)",
        optionA: "will have completed",
        optionB: "will complete",
        correctOption: "A",
        explanation: "Cấu trúc 'By the end of... / By the time + mốc tương lai' là dấu hiệu đặc trưng của thì Tương lai Hoàn thành, diễn tả hành động đã hoàn tất tính trước mốc thời gian đó."
      },
      {
        id: "tc4-q2",
        sentence: "Tomorrow at 9:00 AM, we _______ a national high school graduation exam simulation.",
        tenseA: "Future Continuous (Đang xảy ra tại mốc cụ thể tương lai)",
        tenseB: "Future Simple (Quyết định tức thời)",
        optionA: "will be taking",
        optionB: "will take",
        correctOption: "A",
        explanation: "Có thời điểm vô cùng cụ thể trong tương lai 'Tomorrow at 9:00 AM' nên phải chia thì Tương lai Tiếp diễn."
      },
      {
        id: "tc4-q3",
        sentence: "Wait, I see you are carrying heavy exam papers. I _______ you with those boxes.",
        tenseA: "Future Simple (Lời đề nghị tức thời)",
        tenseB: "Future Perfect (Dự kiến đã hoàn tất)",
        optionA: "will help",
        optionB: "will have helped",
        correctOption: "A",
        explanation: "Đưa ra quyết định/lời trợ giúp nảy sinh ngay lập tức tại thời điểm nói dựa vào tình huống thực tế."
      },
      {
        id: "tc4-q4",
        sentence: "By the time the inspector arrives next Tuesday, all curriculum documents _______ ready.",
        tenseA: "Future Perfect (Xảy ra trước hành động tương lai khác)",
        tenseB: "Future Continuous (Đang diễn ra song song)",
        optionA: "will have been prepared",
        optionB: "will be preparing",
        correctOption: "A",
        explanation: "Mệnh đề trạng ngữ chỉ thời gian chia ở Hiện tại đơn (arrives) nhưng chỉ tương lai. Hành động chuẩn bị tài liệu xảy ra và xong TRƯỚC khi thanh tra tới nên dùng Tương lai Hoàn thành."
      },
      {
        id: "tc4-q5",
        sentence: "I promise that I _______ my lesson plans to you as soon as I finish them tonight.",
        tenseA: "Future Simple (Lời hứa)",
        tenseB: "Future Perfect (Hành động đã xong)",
        optionA: "will send",
        optionB: "will have sent",
        correctOption: "A",
        explanation: "Dùng 'will' để đưa ra một lời hứa (promise), đi kèm với mệnh đề thời gian 'as soon as' chia ở hiện tại."
      }
    ]
  }
];

// ==========================================
// 4. BỔ SUNG CÁC CHƯƠNG TRẮC NGHIỆM 4 ĐÁP ÁN (ADDITIONAL MULTIPLE CHOICE)
// ==========================================
export const extraQuizChapters: QuizChapter[] = [
  {
    id: "chapter-3-classroom-comms",
    title: "Chương 3: Tiếng Anh Giao tiếp trong Lớp học (Classroom Language)",
    description: "Bộ câu hỏi trắc nghiệm chuyên sâu về cách sử dụng khẩu lệnh, phản hồi tự nhiên và chuyên nghiệp của giáo viên trong lớp.",
    questions: [
      {
        id: "comm-q1",
        question: "Which phrase is the most polite and natural way for a teacher to ask students to open their books?",
        options: [
          "Open books now, everyone!",
          "I want you open your books page 10.",
          "Please turn to page ten in your textbooks.",
          "Let's look at page ten book."
        ],
        correctAnswer: 2,
        explanation: "'Please turn to page ten in your textbooks' là khẩu lệnh chuẩn mực, lịch sự và cực kỳ tự nhiên trong môi trường sư phạm."
      },
      {
        id: "comm-q2",
        question: "How should a teacher encourage a student who gave an incorrect answer but made a good effort?",
        options: [
          "No, that's wrong. Sit down please.",
          "Not quite, but thank you for trying! Anyone else?",
          "You must study harder. That is a bad answer.",
          "That is completely incorrect."
        ],
        correctAnswer: 1,
        explanation: "'Not quite, but thank you for trying!' là cách phản hồi khích lệ (constructive encouragement), giữ vững tinh thần tích cực của học sinh mà vẫn sửa được đáp án."
      },
      {
        id: "comm-q3",
        question: "What is the correct classroom command to tell students to stop writing when the exam is over?",
        options: [
          "Stop writing! Hands up!",
          "Time is up. Please put your pens down.",
          "Finish your papers and run out.",
          "Give me the pens right now!"
        ],
        correctAnswer: 1,
        explanation: "'Time is up. Please put your pens down' là khẩu lệnh phổ biến và lịch sự nhất dùng khi hết giờ làm bài thi."
      },
      {
        id: "comm-q4",
        question: "If a teacher wants to break the class into small groups of three, which instruction is best?",
        options: [
          "You, you, and you stand together.",
          "Make three people groups, please.",
          "Please form groups of three.",
          "Divide into three-person teams now."
        ],
        correctAnswer: 2,
        explanation: "'Form groups of [number]' là cấu trúc chuẩn mực nhất trong tiếng Anh sư phạm để chia nhóm."
      }
    ]
  },
  {
    id: "chapter-4-advanced-grammar",
    title: "Chương 4: Ngữ pháp Sư phạm nâng cao (Advanced Pedagogical Grammar)",
    description: "Các chủ điểm ngữ pháp nâng cao thường xuất hiện trong các bài thi điều kiện của giáo viên tiếng Anh như C1/C2 CEFR hoặc VSTEP bậc 5/6.",
    questions: [
      {
        id: "advg-q1",
        question: "Choose the correct inversion structure: 'Hardly ______ the classroom when the fire alarm went off.'",
        options: [
          "had the teacher entered",
          "the teacher had entered",
          "did the teacher entered",
          "has the teacher entered"
        ],
        correctAnswer: 0,
        explanation: "Cấu trúc đảo ngữ với Hardly... when: 'Hardly + had + S + V3/ed + when + S + V2/ed' (Vừa mới... thì...). Do đó, 'had the teacher entered' là đáp án đúng."
      },
      {
        id: "advg-q2",
        question: "Identify the correct subjunctive form: 'The headmaster insisted that every teacher ______ present at the academic council.'",
        options: [
          "is",
          "was",
          "be",
          "would be"
        ],
        correctAnswer: 2,
        explanation: "Sau các động từ cầu khiến như insist, recommend, suggest, demand + that-clause, động từ phải ở dạng giả định (subjunctive form): 'S + be' (nguyên mẫu không chia). Đáp án đúng là 'be'."
      },
      {
        id: "advg-q3",
        question: "Complete the sentence: 'The inspector suggested ______ the technology-based game at the beginning of the lesson.'",
        options: [
          "to play",
          "playing",
          "should play",
          "play"
        ],
        correctAnswer: 1,
        explanation: "Cấu trúc 'suggest + V-ing' dùng để đề xuất một hành động cụ thể chung chung. Đáp án đúng là 'playing'."
      },
      {
        id: "advg-q4",
        question: "Which of the following sentences contains a dangling participle error?",
        options: [
          "Walking into the classroom, the teacher noticed a clean blackboard.",
          "Having finished the grading, the notebooks were returned to the students.",
          "Satisfied with the quiz results, Ms. Lan gave her students a sticker.",
          "Disrupted by the noise, the students struggled to focus on the tape."
        ],
        correctAnswer: 1,
        explanation: "Câu 2 có lỗi phân từ lơ lửng (dangling participle). Chủ từ của 'Having finished the grading' phải là người chấm (the teacher), chứ không thể là đồ vật (the notebooks). Đúng ra phải là: 'Having finished the grading, the teacher returned the notebooks to the students.'"
      }
    ]
  },
  {
    id: "chapter-5-collocations",
    title: "Chương 5: Cụm từ cố định & Thành ngữ Học thuật (Pedagogical Collocations & Idioms)",
    description: "Nhóm collocations và thành ngữ học thuật tự nhiên để nâng cao band điểm nói và viết tiếng Anh sư phạm.",
    questions: [
      {
        id: "col-q1",
        question: "Which verb collocation means to design and coordinate educational activities in a logical flow?",
        options: [
          "make a lesson",
          "deliver a lecture",
          "conduct a curriculum",
          "map out a lesson plan"
        ],
        correctAnswer: 3,
        explanation: "'Map out a lesson plan' (lên kế hoạch chi tiết cho bài giảng) là collocation chuẩn xác nhất chỉ việc thiết kế cấu trúc bài giảng."
      },
      {
        id: "col-q2",
        question: "Select the most appropriate collocation: 'Active learning helps students ______ information much better than reading passively.'",
        options: [
          "retain",
          "keep in mind",
          "hold back",
          "sustain"
        ],
        correctAnswer: 0,
        explanation: "'Retain information' (ghi nhớ/đọng lại thông tin lâu dài) là thuật ngữ học thuật phổ biến trong lý thuyết giáo dục."
      },
      {
        id: "col-q3",
        question: "If a teacher manages to catch the interest of students and keep them highly focused, they have successfully ______.",
        options: [
          "aroused their curiosity",
          "constructed their attention",
          "created their focus",
          "sparked their minds"
        ],
        correctAnswer: 0,
        explanation: "Cụm từ 'arouse curiosity' (khơi dậy sự tò mò) hoặc 'capture/grab attention' là các collocations chuẩn học thuật."
      },
      {
        id: "col-q4",
        question: "What does the idiom 'hit the books' mean in an academic context?",
        options: [
          "To damage the school textbooks",
          "To begin studying hard and intensively",
          "To carry many books to the library",
          "To buy new educational materials"
        ],
        correctAnswer: 1,
        explanation: "Thành ngữ 'hit the books' có nghĩa là bắt đầu học tập một cách nghiêm túc và chăm chỉ."
      }
    ]
  },
  {
    id: "chapter-6-error-analysis",
    title: "Chương 6: Phân tích và Sửa lỗi Ngữ pháp (Grammar Error Correction)",
    description: "Nhận diện và phân tích chính xác lỗi ngữ pháp nâng cao, rèn luyện tư duy chấm bài và cố vấn của giáo viên.",
    questions: [
      {
        id: "err-q1",
        question: "What is the grammatical error in: 'Despite she studied hard, she did not pass the C1 English exam.'?",
        options: [
          "Using 'despite' with a subject-verb clause",
          "The tense of 'studied' is incorrect",
          "Using 'did not' instead of 'had not'",
          "Position of 'hard' after the verb"
        ],
        correctAnswer: 0,
        explanation: "'Despite' chỉ được đi kèm với danh từ, cụm danh từ hoặc V-ing. Để đi với mệnh đề, ta phải dùng 'Although / Even though' hoặc cụm 'Despite the fact that'."
      },
      {
        id: "err-q2",
        question: "Identify the mistake: 'Each of the teachers are required to submit their syllabus by Monday morning.'",
        options: [
          "Subject-verb agreement: 'Each of the teachers' takes a singular verb 'is'",
          "The preposition 'by' should be replaced with 'on'",
          "The word 'syllabus' should be pluralized as 'syllabi'",
          "Using 'their' is incorrect"
        ],
        correctAnswer: 0,
        explanation: "Chủ ngữ bắt đầu bằng 'Each of + N_plural' được coi là danh từ số ít, do đó động từ chính phải chia số ít: 'is required' chứ không phải 'are'."
      },
      {
        id: "err-q3",
        question: "Find the error: 'If I was you, I would register for the VSTEP C1 preparation course immediately.'",
        options: [
          "Using 'was' instead of the subjunctive 'were' in conditional type 2",
          "Using 'would' instead of 'will' in the main clause",
          "Using 'for' after 'register'",
          "The position of the adverb 'immediately'"
        ],
        correctAnswer: 0,
        explanation: "Trong câu điều kiện loại 2, khi đi với chủ ngữ 'I' ở mệnh đề giả thuyết 'If I...', dạng chuẩn mực và trang trọng nhất trong văn phong học thuật/sư phạm bắt buộc phải dùng 'were' (If I were you)."
      },
      {
        id: "err-q4",
        question: "What is incorrect in: 'I look forward to hear from you soon about the feedback on my teaching session.'?",
        options: [
          "Using 'hear' instead of the gerund 'hearing'",
          "The preposition 'about' is incorrect",
          "Using 'look forward' instead of 'am looking forward'",
          "The word 'feedback' should be pluralized as 'feedbacks'"
        ],
        correctAnswer: 0,
        explanation: "Cấu trúc 'look forward to + V-ing' (mong đợi làm gì), do đó từ 'hear' phải chuyển thành 'hearing'. Lưu ý 'feedback' cũng là danh từ không đếm được nên không thêm 's'."
      }
    ]
  }
];
