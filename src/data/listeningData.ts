import { ListeningExercise } from "../types";

export const listeningData: ListeningExercise[] = [
  // ==========================================
  // LEVEL: BASIC (10 EXERCISES)
  // ==========================================
  {
    id: "listening-basic-1",
    title: "Classroom Instructions and Basic Lesson Plans",
    level: "Basic",
    audioText: "Good morning class. Today we are going to start our lesson on page forty-two. Please open your English books and look at the first picture. Under the picture, you will find five vocabulary words. I want you to read these words silently for two minutes, and then we will practice their pronunciation together. Remember to pay close attention to the ending sounds, especially the plural s sound. If you have any questions, raise your hand.",
    vietnameseTranslation: "Chào buổi sáng cả lớp. Hôm nay chúng ta sẽ bắt đầu bài học ở trang 42. Hãy mở sách tiếng Anh của các em và nhìn vào bức tranh đầu tiên. Dưới bức tranh, các em sẽ thấy 5 từ vựng. Thầy/cô muốn các em tự đọc nhẩm những từ này trong 2 phút, sau đó chúng ta sẽ cùng luyện phát âm. Hãy nhớ chú ý kỹ đến các âm đuôi, đặc biệt là âm 's' số nhiều. Nếu có câu hỏi nào, hãy giơ tay lên.",
    vocabulary: [
      { word: "pronunciation", meaning: "Sự phát âm", phonetic: "/prəˌnʌn.siˈeɪ.ʃən/" },
      { word: "plural", meaning: "Số nhiều", phonetic: "/ˈplʊə.rəl/" },
      { word: "silently", meaning: "Một cách lặng lẽ/âm thầm", phonetic: "/ˈsaɪ.lənt.li/" }
    ],
    questions: [
      {
        id: "b1-q1",
        question: "Which page are the students instructed to open their books to?",
        options: ["Page 24", "Page 42", "Page 14", "Page 52"],
        correctAnswer: 1,
        explanation: "The audio says: 'start our lesson on page forty-two'."
      },
      {
        id: "b1-q2",
        question: "How long should the students read the vocabulary words silently?",
        options: ["For five minutes", "For one minute", "For two minutes", "For ten minutes"],
        correctAnswer: 2,
        explanation: "The audio says: 'read these words silently for two minutes'."
      },
      {
        id: "b1-q3",
        question: "What specific phonetic feature does the teacher ask the students to pay attention to?",
        options: ["Vowel sounds", "Word stress", "The ending sounds, especially the plural s", "Intonation at the end of sentences"],
        correctAnswer: 2,
        explanation: "The audio mentions: 'pay close attention to the ending sounds, especially the plural s sound'."
      }
    ]
  },
  {
    id: "listening-basic-2",
    title: "Checking Attendance and Welcome Routine",
    level: "Basic",
    audioText: "Hello everyone, before we begin today's lesson, let me take attendance. Sarah? Yes, I see you. Minh? Yes. What about Jack? Oh, Jack is absent today. Does anyone know why? Okay, he has a cold. No problem. Today, we also welcome a new student, Anna, who just moved here from New York. Let's make her feel welcome! Anna, please sit next to Minh for today. He will help you find the current handouts.",
    vietnameseTranslation: "Chào mọi người, trước khi bắt đầu bài học hôm nay, để thầy/cô điểm danh nhé. Sarah? Có, thầy/cô thấy em rồi. Minh? Có. Còn Jack thì sao? Ồ, hôm nay Jack vắng mặt. Có ai biết lý do không? Được rồi, em ấy bị cảm lạnh. Không vấn đề gì. Hôm nay, chúng ta cũng chào đón một học sinh mới, Anna, vừa chuyển đến đây từ New York. Hãy giúp bạn cảm thấy được chào đón nhé! Anna, hôm nay em hãy ngồi cạnh Minh. Bạn ấy sẽ giúp em tìm các tài liệu phát tay hiện tại.",
    vocabulary: [
      { word: "attendance", meaning: "Sự điểm danh, sự tham gia", phonetic: "/əˈten.dəns/" },
      { word: "absent", meaning: "Vắng mặt", phonetic: "/ˈæb.sənt/" },
      { word: "handouts", meaning: "Tài liệu phát tay", phonetic: "/ˈhænd.aʊts/" }
    ],
    questions: [
      {
        id: "b2-q1",
        question: "Why is Jack absent from the class today?",
        options: ["He missed the school bus", "He has a cold", "He is visiting New York", "He went to the doctor"],
        correctAnswer: 1,
        explanation: "The teacher states: 'Oh, Jack is absent today. Does anyone know why? Okay, he has a cold.'"
      },
      {
        id: "b2-q2",
        question: "Where did the new student, Anna, move from?",
        options: ["London", "Boston", "New York", "Chicago"],
        correctAnswer: 2,
        explanation: "The teacher introduces: 'Anna, who just moved here from New York.'"
      },
      {
        id: "b2-q3",
        question: "Who is asked to sit next to the new student and help her?",
        options: ["Sarah", "Minh", "Jack", "The teacher"],
        correctAnswer: 1,
        explanation: "The teacher says: 'Anna, please sit next to Minh for today. He will help you find the current handouts.'"
      }
    ]
  },
  {
    id: "listening-basic-3",
    title: "Setting Up Group Activities in Class",
    level: "Basic",
    audioText: "Alright, class. We are going to do a speaking activity in groups. I want you to form groups of four people. You can work with your neighbors. In each group, please choose one leader. The leader will write down your team's answers on this yellow sheet. You have exactly ten minutes to discuss the three questions on the board. When you hear me clap my hands three times, it means time is up and everyone must stop talking. Let's start now.",
    vietnameseTranslation: "Được rồi, cả lớp. Chúng ta sẽ thực hiện một hoạt động nói theo nhóm. Thầy/cô muốn các em tạo nhóm 4 người. Các em có thể làm việc với bạn ngồi cạnh mình. Trong mỗi nhóm, vui lòng chọn một trưởng nhóm. Trưởng nhóm sẽ ghi lại câu trả lời của nhóm mình vào tờ giấy màu vàng này. Các em có chính xác mười phút để thảo luận về ba câu hỏi trên bảng. Khi các em nghe thấy thầy/cô vỗ tay ba lần, điều đó có nghĩa là hết giờ và tất cả mọi người phải dừng nói chuyện. Hãy bắt đầu ngay bây giờ.",
    vocabulary: [
      { word: "form", meaning: "Tạo thành, thiết lập", phonetic: "/fɔːm/" },
      { word: "sheet", meaning: "Tờ giấy, bảng", phonetic: "/ʃiːt/" },
      { word: "clap", meaning: "Vỗ tay", phonetic: "/klæp/" }
    ],
    questions: [
      {
        id: "b3-q1",
        question: "How many students should there be in each group?",
        options: ["Three students", "Four students", "Five students", "Two students"],
        correctAnswer: 1,
        explanation: "The teacher instructs: 'I want you to form groups of four people.'"
      },
      {
        id: "b3-q2",
        question: "What color is the paper where the leader writes the answers?",
        options: ["White", "Yellow", "Blue", "Green"],
        correctAnswer: 1,
        explanation: "The teacher says: 'The leader will write down your team's answers on this yellow sheet.'"
      },
      {
        id: "b3-q3",
        question: "What is the signal that indicates time is up?",
        options: ["A ringing bell", "Clapping hands three times", "Turning off the lights", "The teacher calling names"],
        correctAnswer: 1,
        explanation: "The teacher says: 'When you hear me clap my hands three times, it means time is up.'"
      }
    ]
  },
  {
    id: "listening-basic-4",
    title: "Homework Assignments and Due Dates",
    level: "Basic",
    audioText: "Before the bell rings, write down your homework. For tonight, please read the short story on page fifty-five of your workbook. After reading, answer the three comprehension questions at the bottom of the page in your notebooks. This homework is due this Friday morning before our first class. Please submit your notebooks to the monitor's desk. Late homework will not be accepted. Have a great afternoon, everyone!",
    vietnameseTranslation: "Trước khi chuông reo, các em hãy ghi lại bài tập về nhà. Tối nay, hãy đọc câu chuyện ngắn ở trang 55 trong sách bài tập của các em. Sau khi đọc, hãy trả lời 3 câu hỏi đọc hiểu ở cuối trang vào vở. Hạn nộp bài tập này là trước buổi học đầu tiên sáng thứ Sáu tuần này. Vui lòng nộp vở của các em lên bàn của lớp trưởng. Bài nộp muộn sẽ không được chấp nhận. Chúc mọi người một buổi chiều tốt lành!",
    vocabulary: [
      { word: "comprehension", meaning: "Sự hiểu, sự đọc hiểu", phonetic: "/ˌkɒm.prɪˈhen.ʃən/" },
      { word: "submit", meaning: "Nộp bài, đệ trình", phonetic: "/səbˈmɪt/" },
      { word: "due", meaning: "Đến hạn, kỳ hạn", phonetic: "/djuː/" }
    ],
    questions: [
      {
        id: "b4-q1",
        question: "What are the students asked to read for homework?",
        options: ["An English grammar rule", "A short story on page 55", "An online news article", "A poem on page 15"],
        correctAnswer: 1,
        explanation: "The teacher says: 'please read the short story on page fifty-five of your workbook.'"
      },
      {
        id: "b4-q2",
        question: "When is the homework due?",
        options: ["This Friday morning", "This Thursday afternoon", "Next Monday", "Tomorrow morning"],
        correctAnswer: 0,
        explanation: "The homework is due 'this Friday morning before our first class'."
      },
      {
        id: "b4-q3",
        question: "Who should the students hand in their notebooks to?",
        options: ["Directly to the teacher", "To the monitor's desk", "To the school library", "To their group leader"],
        correctAnswer: 1,
        explanation: "The text states: 'Please submit your notebooks to the monitor's desk.'"
      }
    ]
  },
  {
    id: "listening-basic-5",
    title: "Using English Classroom Vocabulary",
    level: "Basic",
    audioText: "Okay class, let's play a vocabulary matching game. On your tables, you have ten cards. Five cards have English terms like dictionary, sharpener, marker, essay, and folder. The other five cards have their Vietnamese meanings. Match the English words with the correct translations. When your group has completed all five matches, raise your hand and say 'Done!'. The first team to finish correctly will win a sticker.",
    vietnameseTranslation: "Được rồi cả lớp, chúng ta hãy chơi một trò chơi ghép từ vựng nhé. Trên bàn của các em có 10 tấm thẻ. 5 tấm thẻ có các thuật ngữ tiếng Anh như 'dictionary' (từ điển), 'sharpener' (gọt bút chì), 'marker' (bút lông), 'essay' (bài tiểu luận) và 'folder' (bìa đựng tài liệu). 5 tấm thẻ còn lại có nghĩa tiếng Việt của chúng. Hãy ghép các từ tiếng Anh với các bản dịch chính xác. Khi nhóm của các em hoàn thành cả 5 cặp ghép, hãy giơ tay lên và nói 'Xong rồi!'. Nhóm đầu tiên hoàn thành chính xác sẽ giành được một hình dán khen thưởng.",
    vocabulary: [
      { word: "sharpener", meaning: "Cái gọt bút chì", phonetic: "/ˈʃɑː.pən.ər/" },
      { word: "essay", meaning: "Bài văn, bài tiểu luận", phonetic: "/ˈes.eɪ/" },
      { word: "matching", meaning: "Sự nối ghép, làm cho phù hợp", phonetic: "/ˈmætʃ.ɪŋ/" }
    ],
    questions: [
      {
        id: "b5-q1",
        question: "What kind of game are the students playing?",
        options: ["A crossword puzzle", "A vocabulary matching game", "A spelling bee competition", "A listening fill-in-the-blank"],
        correctAnswer: 1,
        explanation: "The teacher announces: 'let's play a vocabulary matching game.'"
      },
      {
        id: "b5-q2",
        question: "How many total cards are on each table?",
        options: ["Five cards", "Ten cards", "Twelve cards", "Eight cards"],
        correctAnswer: 1,
        explanation: "The teacher says: 'On your tables, you have ten cards.'"
      },
      {
        id: "b5-q3",
        question: "What is the prize for the winning team?",
        options: ["An English textbook", "A set of colored markers", "A sticker", "No homework for a week"],
        correctAnswer: 2,
        explanation: "The teacher says: 'The first team to finish correctly will win a sticker.'"
      }
    ]
  },
  {
    id: "listening-basic-6",
    title: "Understanding Classroom Layout",
    level: "Basic",
    audioText: "Let me explain where things are in our new English classroom. The whiteboard is on the front wall. Above the whiteboard, we have our national flag. On the left wall, there is a large bookshelf with English novels and dictionaries. Feel free to borrow them during recess. On the right wall, we have a wooden notice board. This notice board is where I will post your high-score tests and homework schedule. The recycling bin is in the back corner.",
    vietnameseTranslation: "Để thầy/cô giải thích vị trí đồ đạc trong phòng học tiếng Anh mới của chúng ta nhé. Bảng trắng nằm ở bức tường phía trước. Phía trên bảng trắng, chúng ta có quốc kỳ. Ở bức tường bên trái, có một kệ sách lớn đựng tiểu thuyết và từ điển tiếng Anh. Các em cứ tự nhiên mượn chúng trong giờ giải lao. Ở bức tường bên phải, chúng ta có một bảng thông báo bằng gỗ. Bảng thông báo này là nơi thầy/cô sẽ đăng các bài kiểm tra đạt điểm cao và lịch làm bài tập về nhà của các em. Thùng rác tái chế ở góc phía sau.",
    vocabulary: [
      { word: "notice board", meaning: "Bảng thông báo", phonetic: "/ˈnəʊ.tɪs ˌbɔːd/" },
      { word: "recess", meaning: "Giờ giải lao, ra chơi", phonetic: "/rɪˈses/" },
      { word: "recycled", meaning: "Được tái chế", phonetic: "/ˌriːˈsaɪ.kəld/" }
    ],
    questions: [
      {
        id: "b6-q1",
        question: "What is located above the whiteboard?",
        options: ["A classroom clock", "The national flag", "A projector screen", "The teacher's picture"],
        correctAnswer: 1,
        explanation: "The teacher states: 'Above the whiteboard, we have our national flag.'"
      },
      {
        id: "b6-q2",
        question: "Where can students find English dictionaries and novels?",
        options: ["On the teacher's main desk", "On the notice board", "In the back corner", "On the bookshelf on the left wall"],
        correctAnswer: 3,
        explanation: "The teacher says: 'On the left wall, there is a large bookshelf with English novels and dictionaries.'"
      },
      {
        id: "b6-q3",
        question: "What is posted on the notice board on the right wall?",
        options: ["The school menu", "The principal's rules", "High-score tests and homework schedules", "Paintings of students"],
        correctAnswer: 2,
        explanation: "The speaker says: 'This notice board is where I will post your high-score tests and homework schedule.'"
      }
    ]
  },
  {
    id: "listening-basic-7",
    title: "Weekly School Library Visit Instructions",
    level: "Basic",
    audioText: "Attention everyone, tomorrow morning we are going to visit the school library during our third period. When we walk there, we must line up quietly in the hallway. Do not run or shout because other classes are studying. In the library, you can search for a book of your interest. You can borrow up to two books for two weeks. Make sure to return them on time, or you will have to pay a small fine of five thousand dong per day.",
    vietnameseTranslation: "Xin chú ý mọi người, sáng mai chúng ta sẽ đến thư viện trường vào tiết học thứ ba. Khi đi bộ đến đó, chúng ta phải xếp hàng lặng lẽ ở hành lang. Không chạy hoặc hét lớn vì các lớp khác đang học. Trong thư viện, các em có thể tìm kiếm một cuốn sách mà mình thích. Các em được mượn tối đa hai cuốn sách trong hai tuần. Hãy nhớ trả sách đúng hạn, nếu không em sẽ phải trả một khoản tiền phạt nhỏ là 5.000 đồng mỗi ngày.",
    vocabulary: [
      { word: "period", meaning: "Tiết học, giai đoạn", phonetic: "/ˈpɪə.ri.əd/" },
      { word: "hallway", meaning: "Hành lang", phonetic: "/ˈhɔːl.weɪ/" },
      { word: "fine", meaning: "Tiền phạt", phonetic: "/faɪn/" }
    ],
    questions: [
      {
        id: "b7-q1",
        question: "When are the students visiting the library tomorrow?",
        options: ["During recess", "During the first period", "During the third period", "After school"],
        correctAnswer: 2,
        explanation: "The text says: 'tomorrow morning we are going to visit the school library during our third period'."
      },
      {
        id: "b7-q2",
        question: "What is the maximum number of books a student can borrow?",
        options: ["One book", "Two books", "Three books", "Five books"],
        correctAnswer: 1,
        explanation: "The text mentions: 'You can borrow up to two books for two weeks.'"
      },
      {
        id: "b7-q3",
        question: "What is the fine for returning a library book late?",
        options: ["One thousand dong per day", "Two thousand dong per day", "Five thousand dong per day", "Ten thousand dong per day"],
        correctAnswer: 2,
        explanation: "The teacher outlines the fine: 'a small fine of five thousand dong per day'."
      }
    ]
  },
  {
    id: "listening-basic-8",
    title: "Preparing for a Mid-Term Exam",
    level: "Basic",
    audioText: "Listen carefully, please. Our mid-term English examination will take place next Tuesday at eight AM. The test is forty-five minutes long. It will cover vocabulary from chapters one to three and simple grammar structures like the present simple and past simple tenses. You must bring a black pen and an eraser. No cell phones or smartwatches are allowed on your desks during the exam. Please prepare well and sleep early the night before.",
    vietnameseTranslation: "Hãy nghe kỹ nhé. Kỳ thi tiếng Anh giữa kỳ của chúng ta sẽ diễn ra vào thứ Ba tới lúc 8 giờ sáng. Bài thi kéo dài 45 phút. Nội dung sẽ bao gồm từ vựng từ chương 1 đến chương 3 và các cấu trúc ngữ pháp đơn giản như thì hiện tại đơn và quá khứ đơn. Các em phải mang theo bút mực đen và tẩy. Không được để điện thoại di động hay đồng hồ thông minh trên bàn trong suốt giờ thi. Hãy chuẩn bị thật tốt và đi ngủ sớm vào tối hôm trước nhé.",
    vocabulary: [
      { word: "mid-term", meaning: "Giữa kỳ", phonetic: "/ˌmɪdˈtɜːm/" },
      { word: "examination", meaning: "Kỳ thi, sự kiểm tra", phonetic: "/ɪɡˌzæm.ɪˈneɪ.ʃən/" },
      { word: "eraser", meaning: "Cục tẩy, xóa", phonetic: "/ɪˈreɪ.zər/" }
    ],
    questions: [
      {
        id: "b8-q1",
        question: "When will the mid-term exam take place?",
        options: ["Next Monday morning", "Next Tuesday at eight AM", "This Friday at eight AM", "Next Wednesday morning"],
        correctAnswer: 1,
        explanation: "The text says: 'will take place next Tuesday at eight AM'."
      },
      {
        id: "b8-q2",
        question: "How long is the mid-term English examination?",
        options: ["Sixty minutes", "Thirty minutes", "Forty-five minutes", "Ninety minutes"],
        correctAnswer: 2,
        explanation: "The teacher states: 'The test is forty-five minutes long.'"
      },
      {
        id: "b8-q3",
        question: "Which of the following objects is strictly forbidden on the desks?",
        options: ["A black pen", "An eraser", "Cell phones and smartwatches", "A paper dictionary"],
        correctAnswer: 2,
        explanation: "The teacher warns: 'No cell phones or smartwatches are allowed on your desks'."
      }
    ]
  },
  {
    id: "listening-basic-9",
    title: "Explaining Classroom Weather Chart Activity",
    level: "Basic",
    audioText: "Good morning. Let's look out the window. Today it is very sunny and windy. Every morning, our class helper will update the weather chart on the wall. For this week, Minh is our weather helper. Minh, please find the sun and wind stickers and place them on today's column. This daily routine helps us practice weather adjectives like sunny, cloudy, rainy, windy, and snowy. Thank you for your help, Minh!",
    vietnameseTranslation: "Chào buổi sáng. Hãy nhìn ra ngoài cửa sổ nào. Hôm nay trời rất nhiều nắng và gió. Mỗi buổi sáng, bạn hỗ trợ lớp học của chúng ta sẽ cập nhật biểu đồ thời tiết trên tường. Trong tuần này, Minh là người giúp việc thời tiết của chúng ta. Minh, hãy tìm các nhãn dán hình mặt trời và gió rồi dán chúng vào cột của ngày hôm nay. Thói quen hàng ngày này giúp chúng ta thực hành các tính từ chỉ thời tiết như nắng, mây, mưa, gió và tuyết. Cảm ơn sự giúp đỡ của em, Minh!",
    vocabulary: [
      { word: "chart", meaning: "Biểu đồ", phonetic: "/tʃɑːt/" },
      { word: "helper", meaning: "Người trợ giúp, hỗ trợ", phonetic: "/ˈhel.pər/" },
      { word: "routine", meaning: "Thói quen, hoạt động hàng ngày", phonetic: "/ruːˈtiːn/" }
    ],
    questions: [
      {
        id: "b9-q1",
        question: "What is the weather like today according to the audio?",
        options: ["Rainy and cold", "Sunny and windy", "Cloudy and snowy", "Hot and humid"],
        correctAnswer: 1,
        explanation: "The audio explicitly says: 'Today it is very sunny and windy.'"
      },
      {
        id: "b9-q2",
        question: "Who is the weather helper for this week?",
        options: ["Sarah", "Anna", "Jack", "Minh"],
        correctAnswer: 3,
        explanation: "The teacher mentions: 'For this week, Minh is our weather helper.'"
      },
      {
        id: "b9-q3",
        question: "What is the educational goal of this weather chart routine?",
        options: ["To predict tomorrow's rain", "To practice weather adjectives", "To learn how to draw stickers", "To choose the class leader"],
        correctAnswer: 1,
        explanation: "The teacher explains: 'This daily routine helps us practice weather adjectives like sunny, cloudy...'"
      }
    ]
  },
  {
    id: "listening-basic-10",
    title: "Classroom Duties and Cleaning Routine",
    level: "Basic",
    audioText: "Can I have your attention, please? Today is Friday, so we need to do our weekly classroom clean-up before going home. Group one is responsible for sweeping the floor. Group two, please wipe the blackboard clean and organize the teacher's desk. Group three, make sure all the windows are closed and turn off the classroom fans and lights. Let's work together quickly so we can leave school on time at four PM.",
    vietnameseTranslation: "Thầy/cô xin sự chú ý của các em được không? Hôm nay là thứ Sáu, vì vậy chúng ta cần dọn dẹp lớp học hàng tuần trước khi về nhà. Nhóm một chịu trách nhiệm quét sàn nhà. Nhóm hai, vui lòng lau sạch bảng đen và sắp xếp lại bàn giáo viên. Nhóm ba, hãy chắc chắn rằng tất cả các cửa sổ đã được đóng và tắt quạt, đèn trong lớp học. Chúng ta hãy cùng nhau làm việc thật nhanh để có thể rời trường đúng giờ lúc 4 giờ chiều.",
    vocabulary: [
      { word: "responsible", meaning: "Chịu trách nhiệm", phonetic: "/rɪˈspɒn.sə.bəl/" },
      { word: "sweep", meaning: "Quét dọn", phonetic: "/swiːp/" },
      { word: "wipe", meaning: "Lau chùi, làm sạch", phonetic: "/waɪp/" }
    ],
    questions: [
      {
        id: "b10-q1",
        question: "Which weekday is it today in the audio?",
        options: ["Monday", "Wednesday", "Friday", "Sunday"],
        correctAnswer: 2,
        explanation: "The teacher says: 'Today is Friday, so we need to do our weekly classroom clean-up'."
      },
      {
        id: "b10-q2",
        question: "What is Group Two's responsibility today?",
        options: ["Sweeping the floor", "Wiping the blackboard and organizing the desk", "Closing the windows", "Turning off the fans and lights"],
        correctAnswer: 1,
        explanation: "The teacher states: 'Group two, please wipe the blackboard clean and organize the teacher's desk.'"
      },
      {
        id: "b10-q3",
        question: "What time can the students leave school if they clean up quickly?",
        options: ["At three PM", "At four-thirty PM", "At four PM", "At five PM"],
        correctAnswer: 2,
        explanation: "The teacher says: 'so we can leave school on time at four PM.'"
      }
    ]
  },

  // ==========================================
  // LEVEL: INTERMEDIATE (10 EXERCISES)
  // ==========================================
  {
    id: "listening-inter-1",
    title: "Active Learning Strategies in Modern Classrooms",
    level: "Intermediate",
    audioText: "To improve student engagement, modern English teachers should integrate cooperative learning techniques. Instead of traditional lecturing, we can implement the 'Think-Pair-Share' technique. First, the teacher poses a critical question about the reading text. Students think individually for one minute. Then, they turn to a partner to discuss their ideas for two minutes. Finally, pairs share their synthesized thoughts with the whole class. This method not only increases speaking practice time but also builds confidence for shy learners.",
    vietnameseTranslation: "Để nâng cao sự hứng thú của học sinh, giáo viên tiếng Anh hiện đại nên tích hợp các kỹ thuật học tập hợp tác. Thay vì giảng bài truyền thống, chúng ta có thể áp dụng kỹ thuật 'Nghĩ - Cặp - Chia sẻ'. Trước tiên, giáo viên đưa ra một câu hỏi phản biện về bài đọc. Học sinh suy nghĩ cá nhân trong một phút. Sau đó, các em quay sang thảo luận ý tưởng với bạn bên cạnh trong hai phút. Cuối cùng, các cặp chia sẻ suy nghĩ đã được tổng hợp với cả lớp. Phương pháp này không chỉ làm tăng thời gian thực hành nói mà còn xây dựng sự tự tin cho những học sinh rụt rè.",
    vocabulary: [
      { word: "engagement", meaning: "Sự tham gia, gắn kết", phonetic: "/ɪnˈɡeɪdʒ.mənt/" },
      { word: "synthesized", meaning: "Được tổng hợp", phonetic: "/ˈsɪn.θə.saɪzd/" },
      { word: "cooperative", meaning: "Hợp tác, cộng tác", phonetic: "/kəʊˈɒp.ər.ət.ɪv/" }
    ],
    questions: [
      {
        id: "i1-q1",
        question: "What is the primary topic of the talk?",
        options: ["Testing methods in high school", "Cooperative learning techniques like Think-Pair-Share", "Classroom discipline management", "Writing lesson plans for inspections"],
        correctAnswer: 1,
        explanation: "The talk focuses on integrating cooperative learning techniques, specifically explaining the Think-Pair-Share method."
      },
      {
        id: "i1-q2",
        question: "How long should students discuss with their partners during the 'Pair' phase?",
        options: ["One minute", "Five minutes", "Two minutes", "Three minutes"],
        correctAnswer: 2,
        explanation: "The text says: 'they turn to a partner to discuss their ideas for two minutes'."
      },
      {
        id: "i1-q3",
        question: "According to the speaker, who benefits particularly from this method?",
        options: ["Only advanced students", "Shy learners", "The teacher who wants to rest", "Students who are late"],
        correctAnswer: 1,
        explanation: "The speaker mentions: 'This method... also builds confidence for shy learners.'"
      }
    ]
  },
  {
    id: "listening-inter-2",
    title: "Effective Parent-Teacher Conferences",
    level: "Intermediate",
    audioText: "Conducting an effective parent-teacher conference is essential for student success. Teachers should always start with positive feedback. Highlight the student's strengths, such as their active participation or creative writing skills. When addressing academic or behavioral challenges, use objective language instead of sounding critical. For instance, rather than saying 'Minh is lazy', explain that 'Minh often struggles to complete his reading assignments on time'. Collaboratively create a concrete action plan with parents to support the child both at school and at home.",
    vietnameseTranslation: "Tiến hành một cuộc họp phụ huynh-giáo viên hiệu quả là điều cần thiết cho sự thành công của học sinh. Giáo viên nên luôn luôn bắt đầu bằng những phản hồi tích cực. Hãy nêu bật những điểm mạnh của học sinh, chẳng hạn như sự tham gia tích cực hoặc kỹ năng viết sáng tạo của các em. Khi giải quyết các thách thức về học tập hoặc hành vi, hãy sử dụng ngôn ngữ khách quan thay vì tỏ ra chỉ trích. Ví dụ, thay vì nói 'Minh lười biếng', hãy giải thích rằng 'Minh thường gặp khó khăn trong việc hoàn thành bài tập đọc đúng hạn'. Hãy cùng nhau xây dựng một kế hoạch hành động cụ thể với phụ huynh để hỗ trợ trẻ cả ở trường và ở nhà.",
    vocabulary: [
      { word: "conference", meaning: "Hội nghị, cuộc họp thảo luận", phonetic: "/ˈkɒn.fər.əns/" },
      { word: "objective", meaning: "Khách quan, mục tiêu", phonetic: "/əbˈdʒek.tɪv/" },
      { word: "collaboratively", meaning: "Một cách hợp tác, đồng lòng", phonetic: "/kəˈlæb.ər.ə.tɪv.li/" }
    ],
    questions: [
      {
        id: "i2-q1",
        question: "How should a teacher begin a parent-teacher conference?",
        options: ["By showing test papers immediately", "With positive feedback highlighting the student's strengths", "By explaining school punishment policies", "By asking parents for school funding"],
        correctAnswer: 1,
        explanation: "The audio says: 'Teachers should always start with positive feedback. Highlight the student's strengths...'"
      },
      {
        id: "i2-q2",
        question: "Which of the following phrasing is recommended as 'objective language'?",
        options: [
          "'Minh is lazy in class'",
          "'Minh often struggles to complete his reading assignments on time'",
          "'Minh never pays attention to anything'",
          "'Minh is failing because of his behavior'"
        ],
        correctAnswer: 1,
        explanation: "The speaker gives the exact example: 'rather than saying \"Minh is lazy\", explain that \"Minh often struggles to complete his reading assignments on time\"'."
      },
      {
        id: "i2-q3",
        question: "What should be the outcome of the conference?",
        options: [
          "A formal warning letter to the student",
          "A concrete, collaborative action plan between teacher and parents",
          "An immediate suspension from school",
          "A change of classroom seat for the student"
        ],
        correctAnswer: 1,
        explanation: "The audio mentions: 'Collaboratively create a concrete action plan with parents to support the child...'"
      }
    ]
  },
  {
    id: "listening-inter-3",
    title: "Handling Classroom Disruptions Professionally",
    level: "Intermediate",
    audioText: "Classroom management is a common challenge for both novice and experienced educators. When a student disrupts the class, reacting with anger often worsens the situation. Instead, teachers should use non-verbal cues first, like moving closer to the disruptive student while continuing to speak, or making direct eye contact. If the behavior persists, address the student privately after class. This keeps their dignity intact and avoids turning the disruption into a power struggle in front of the whole class.",
    vietnameseTranslation: "Quản lý lớp học là một thách thức phổ biến đối với cả giáo viên mới vào nghề và giáo viên giàu kinh nghiệm. Khi một học sinh gây rối trong lớp, phản ứng bằng sự tức giận thường làm tình huống trở nên tồi tệ hơn. Thay vào đó, giáo viên nên sử dụng các tín hiệu phi ngôn ngữ trước, chẳng hạn như di chuyển đến gần học sinh đang gây rối hơn trong khi vẫn tiếp tục giảng bài, hoặc giao tiếp bằng mắt trực tiếp. Nếu hành vi đó vẫn tiếp diễn, hãy nói chuyện riêng với học sinh sau giờ học. Điều này giữ nguyên vẹn lòng tự trọng của học sinh và tránh biến sự gián đoạn thành một cuộc tranh giành quyền lực trước cả lớp.",
    vocabulary: [
      { word: "novice", meaning: "Người mới, chưa có kinh nghiệm", phonetic: "/ˈnɒv.ɪs/" },
      { word: "cues", meaning: "Tín hiệu, gợi ý", phonetic: "/kjuːz/" },
      { word: "intact", meaning: "Nguyên vẹn, không bị tổn hại", phonetic: "/ɪnˈtækt/" }
    ],
    questions: [
      {
        id: "i3-q1",
        question: "According to the speaker, what is the negative effect of reacting with anger?",
        options: ["It makes the students laugh", "It often worsens the disruptive situation", "It helps students learn faster", "It saves the teacher's time"],
        correctAnswer: 1,
        explanation: "The speaker mentions: 'reacting with anger often worsens the situation.'"
      },
      {
        id: "i3-q2",
        question: "What is an example of a 'non-verbal cue' suggested in the audio?",
        options: ["Shouting loudly at the student", "Moving closer to the student or making direct eye contact", "Writing the student's name on the board", "Sending the student to the principal's office"],
        correctAnswer: 1,
        explanation: "The text recommends: 'use non-verbal cues first, like moving closer to the disruptive student... or making direct eye contact.'"
      },
      {
        id: "i3-q3",
        question: "Why should persistent problems be addressed privately after class?",
        options: ["To save paper on reporting to parents", "To keep student dignity intact and avoid public power struggles", "To give the student extra homework", "Because the teacher is too busy during class"],
        correctAnswer: 1,
        explanation: "The text explains: 'This keeps their dignity intact and avoids turning the disruption into a power struggle in front of the whole class.'"
      }
    ]
  },
  {
    id: "listening-inter-4",
    title: "Designing Formative Assessments",
    level: "Intermediate",
    audioText: "Formative assessments are designed to monitor student learning and provide ongoing feedback during a unit. Unlike summative exams, which evaluate learning at the end of a semester, formative tasks should be low-stakes. Effective examples include 'exit tickets', where students write one key takeaway and one question before leaving. Teachers can analyze these tickets within minutes to adjust the next day's instruction, making sure that learning gaps are addressed immediately rather than discovered too late.",
    vietnameseTranslation: "Đánh giá quá trình (đánh giá hình thành) được thiết kế để theo dõi việc học của học sinh và cung cấp phản hồi liên tục trong suốt một đơn vị bài học. Không giống như các bài kiểm tra tổng kết vốn dùng để đánh giá kết quả học tập vào cuối kỳ học, các nhiệm vụ đánh giá quá trình nên là các nhiệm vụ có áp lực thấp. Những ví dụ hiệu quả bao gồm 'exit tickets' (vé ra cổng), nơi học sinh viết một bài học chính và một câu hỏi trước khi rời lớp. Giáo viên có thể phân tích những chiếc vé này trong vài phút để điều chỉnh bài giảng ngày hôm sau, đảm bảo các lỗ hổng học tập được giải quyết ngay lập tức thay vì được phát hiện quá muộn.",
    vocabulary: [
      { word: "formative", meaning: "Quá trình, hình thành", phonetic: "/ˈfɔː.mə.tɪv/" },
      { word: "summative", meaning: "Tổng kết", phonetic: "/ˈsʌm.ə.tɪv/" },
      { word: "takeaway", meaning: "Bài học rút ra, điểm chính", phonetic: "/ˈteɪk.ə.weɪ/" }
    ],
    questions: [
      {
        id: "i4-q1",
        question: "What is the primary objective of formative assessments?",
        options: [
          "To assign final letter grades to students",
          "To monitor student learning and provide ongoing feedback",
          "To test students' memory of vocabulary in previous semesters",
          "To rank students based on their physical skills"
        ],
        correctAnswer: 1,
        explanation: "The text says: 'formative assessments are designed to monitor student learning and provide ongoing feedback'."
      },
      {
        id: "i4-q2",
        question: "What is an 'exit ticket'?",
        options: [
          "A movie ticket given to high-scoring students",
          "An activity where students write a key takeaway and a question before leaving",
          "A formal school permit to leave the school early",
          "A standardized test booklet"
        ],
        correctAnswer: 1,
        explanation: "The speaker defines 'exit tickets' as: 'where students write one key takeaway and one question before leaving'."
      },
      {
        id: "i4-q3",
        question: "How should teachers use the information gathered from formative tasks?",
        options: [
          "To publish student scores publicly",
          "To report lazy students to the principal",
          "To adjust the next day's instructions immediately",
          "To cancel the final examination"
        ],
        correctAnswer: 2,
        explanation: "The text mentions: 'Teachers can analyze these tickets... to adjust the next day's instruction'."
      }
    ]
  },
  {
    id: "listening-inter-5",
    title: "Integrating Technology in Language Learning",
    level: "Intermediate",
    audioText: "Technology has transformed modern English classrooms, providing educators with tools to increase interactivity. By using educational platforms, teachers can create live vocabulary games that encourage healthy competition. Additionally, digital audio recorders allow students to practice speaking outside of class time. This is particularly useful for teachers preparing students for high-stakes speaking tests, as they can listen to recorded files at their own convenience and provide personalized phonetic feedback.",
    vietnameseTranslation: "Công nghệ đã làm thay đổi các lớp học tiếng Anh hiện đại, cung cấp cho các nhà giáo dục các công cụ để tăng tính tương tác. Bằng cách sử dụng các nền tảng giáo dục, giáo viên có thể tạo ra các trò chơi từ vựng trực tiếp nhằm khuyến khích sự cạnh tranh lành mạnh. Ngoài ra, máy ghi âm kỹ thuật số cho phép học sinh luyện nói ngoài giờ học. Điều này đặc biệt hữu ích cho giáo viên chuẩn bị cho học sinh trước các kỳ thi nói áp lực cao, vì họ có thể nghe các tệp ghi âm vào lúc thuận tiện và đưa ra phản hồi ngữ âm được cá nhân hóa.",
    vocabulary: [
      { word: "interactivity", meaning: "Tính tương tác", phonetic: "/ˌɪn.tər.ækˈtɪv.ə.ti/" },
      { word: "transformed", meaning: "Biến đổi, thay đổi hoàn toàn", phonetic: "/trænsˈfɔːmd/" },
      { word: "personalized", meaning: "Cá nhân hóa", phonetic: "/ˈpɜː.sən.əl.aɪzd/" }
    ],
    questions: [
      {
        id: "i5-q1",
        question: "How can teachers use educational platforms according to the audio?",
        options: [
          "To play video games during recess",
          "To create live vocabulary games that encourage competition",
          "To design physical textbooks",
          "To replace school facilities entirely"
        ],
        correctAnswer: 1,
        explanation: "The talk says: 'By using educational platforms, teachers can create live vocabulary games...'"
      },
      {
        id: "i5-q2",
        question: "Why are digital audio recorders useful for speaking practice?",
        options: [
          "They translate English to Vietnamese automatically",
          "They allow students to practice speaking outside of class time",
          "They record classroom noise levels for punishment",
          "They correct grammar errors instantly"
        ],
        correctAnswer: 1,
        explanation: "The audio notes: 'digital audio recorders allow students to practice speaking outside of class time.'"
      },
      {
        id: "i5-q3",
        question: "What advantage do recorded speaking files offer to teachers?",
        options: [
          "They reduce the school's electricity bills",
          "They make students stay silent in class",
          "Teachers can listen at their own convenience and provide personalized feedback",
          "They prove students are cheating"
        ],
        correctAnswer: 2,
        explanation: "The speaker explains that teachers 'can listen to recorded files at their own convenience and provide personalized phonetic feedback'."
      }
    ]
  },
  {
    id: "listening-inter-6",
    title: "Scaffolding Strategies for Reading Comprehension",
    level: "Intermediate",
    audioText: "Reading authentic articles can overwhelm language learners if they are not provided with proper pedagogical scaffolding. Scaffolding means breaking the learning process into manageable chunks. Before asking students to read a long paragraph, teachers should activate their prior knowledge. This can be achieved by brainstorming vocabulary terms related to the title or analyzing key illustrations together. When students have a cognitive hook, they are much more likely to comprehend the text successfully.",
    vietnameseTranslation: "Đọc các bài báo thực tế có thể làm học sinh học ngôn ngữ quá tải nếu các em không được cung cấp giàn giáo sư phạm thích hợp. Giàn giáo (scaffolding) có nghĩa là chia nhỏ quá trình học tập thành các phần dễ quản lý. Trước khi yêu cầu học sinh đọc một đoạn văn dài, giáo viên nên kích hoạt kiến thức nền tảng của các em. Điều này có thể đạt được bằng cách động não viết các thuật ngữ từ vựng liên quan đến tiêu đề hoặc cùng nhau phân tích các hình ảnh minh họa chính. Khi học sinh có một điểm tựa nhận thức, các em sẽ có nhiều khả năng hiểu văn bản thành công hơn.",
    vocabulary: [
      { word: "scaffolding", meaning: "Sự bắc giàn giáo (phương pháp hỗ trợ sư phạm nâng đỡ)", phonetic: "/ˈskæf.əl.dɪŋ/" },
      { word: "overwhelm", meaning: "Gây tràn ngập, áp đảo, quá tải", phonetic: "/ˌəʊ.vəˈwelm/" },
      { word: "illustrations", meaning: "Hình ảnh minh họa", phonetic: "/ˌɪl.əˈstreɪ.ʃənz/" }
    ],
    questions: [
      {
        id: "i6-q1",
        question: "What is the definition of pedagogical 'scaffolding' in the context of reading?",
        options: [
          "Building wooden frames for school classrooms",
          "Breaking the learning process into manageable chunks",
          "Giving students difficult tasks without notice",
          "Testing vocabulary definitions under pressure"
        ],
        correctAnswer: 1,
        explanation: "The speaker directly states: 'Scaffolding means breaking the learning process into manageable chunks.'"
      },
      {
        id: "i6-q2",
        question: "How can teachers activate students' prior knowledge before reading?",
        options: [
          "By asking them to write a 500-word essay immediately",
          "By grading their grammar notebooks",
          "By brainstorming vocabulary related to the title or analyzing illustrations",
          "By translating the entire article into Vietnamese beforehand"
        ],
        correctAnswer: 2,
        explanation: "The text says: 'This can be achieved by brainstorming vocabulary terms related to the title or analyzing key illustrations together.'"
      },
      {
        id: "i6-q3",
        question: "What is the result when students have a 'cognitive hook'?",
        options: [
          "They feel bored and fall asleep",
          "They find spelling tests much more difficult",
          "They are much more likely to comprehend the text successfully",
          "They demand the teacher to skip the lesson"
        ],
        correctAnswer: 2,
        explanation: "The speaker states: 'When students have a cognitive hook, they are much more likely to comprehend the text successfully.'"
      }
    ]
  },
  {
    id: "listening-inter-7",
    title: "Encouraging Speaking Through Socratic Seminars",
    level: "Intermediate",
    audioText: "A common issue in secondary classrooms is that teachers talk too much, leaving students with very little practice time. Socratic Seminars can address this problem by creating student-led discussions. In a Socratic Seminar, students sit in a circle. They must discuss a controversial educational or social topic using open-ended questions. Instead of directing the conversation, the teacher acts as a silent observer. This encourages students to listen to each other, support their arguments with textual evidence, and take ownership of their learning.",
    vietnameseTranslation: "Một vấn đề phổ biến trong các lớp học trung học là giáo viên nói quá nhiều, khiến học sinh có rất ít thời gian thực hành. Các buổi Hội thảo Socratic có thể giải quyết vấn đề này bằng cách tạo ra các cuộc thảo luận do học sinh dẫn dắt. Trong một hội thảo Socratic, học sinh ngồi thành một vòng tròn. Các em phải thảo luận về một chủ đề xã hội hoặc giáo dục gây tranh cãi bằng cách sử dụng các câu hỏi mở. Thay vì định hướng cuộc trò chuyện, giáo viên đóng vai trò là người quan sát thầm lặng. Điều này khuyến khích học sinh lắng nghe lẫn nhau, hỗ trợ lập luận của mình bằng bằng chứng văn bản và tự chủ trong việc học của mình.",
    vocabulary: [
      { word: "observer", meaning: "Người quan sát", phonetic: "/əbˈzɜː.vər/" },
      { word: "ownership", meaning: "Quyền sở hữu, sự tự làm chủ", phonetic: "/ˈəʊ.nə.ʃɪp/" },
      { word: "open-ended", meaning: "Mở, không hạn chế câu trả lời", phonetic: "/ˌəʊ.pənˈen.dɪd/" }
    ],
    questions: [
      {
        id: "i7-q1",
        question: "What common issue in secondary classrooms does the talk mention?",
        options: [
          "Students do not bring textbooks to class",
          "Teachers talk too much, leaving students with little practice time",
          "The classroom temperature is too low",
          "Examinations are designed with bad spelling"
        ],
        correctAnswer: 1,
        explanation: "The speaker states: 'A common issue... is that teachers talk too much, leaving students with very little practice time.'"
      },
      {
        id: "i7-q2",
        question: "How do students sit during a Socratic Seminar?",
        options: ["In rows facing the whiteboard", "In separate group tables of four", "In a circle", "Standing at the back of the classroom"],
        correctAnswer: 2,
        explanation: "The text says: 'In a Socratic Seminar, students sit in a circle.'"
      },
      {
        id: "i7-q3",
        question: "What is the teacher's role during this activity?",
        options: [
          "To translate every English sentence",
          "To act as a silent observer",
          "To grade students' test papers loudly",
          "To lead the discussion from start to end"
        ],
        correctAnswer: 1,
        explanation: "The audio says: 'Instead of directing the conversation, the teacher acts as a silent observer.'"
      }
    ]
  },
  {
    id: "listening-inter-8",
    title: "Writing Assessment: Constructive Feedback Techniques",
    level: "Intermediate",
    audioText: "Correcting student writing is time-consuming and often discouraging for learners if their papers are covered in red ink. To improve writing skills, teachers should provide constructive feedback. Focus first on global issues, such as text organization and coherence. Then, address minor grammar mistakes selectively. Additionally, always write a balanced, positive note highlighting what the student did well before offering areas of improvement. This keeps students motivated to rewrite and improve their writing drafts.",
    vietnameseTranslation: "Sửa bài viết của học sinh rất tốn thời gian và thường gây nản lòng cho người học nếu bài của các em bị phủ kín bởi mực đỏ. Để cải thiện kỹ năng viết, giáo viên nên đưa ra những phản hồi mang tính xây dựng. Trước tiên, hãy tập trung vào các vấn đề chung toàn cầu, chẳng hạn như tổ chức văn bản và tính mạch lạc. Sau đó, giải quyết các lỗi ngữ pháp nhỏ một cách có chọn lọc. Ngoài ra, hãy luôn viết một lời nhận xét tích cực, cân bằng để làm nổi bật những gì học sinh đã làm tốt trước khi chỉ ra các điểm cần cải thiện. Điều này giúp học sinh có động lực để viết lại và cải thiện các bản nháp bài viết của mình.",
    vocabulary: [
      { word: "coherence", meaning: "Tính mạch lạc, sự liên kết", phonetic: "/kəʊˈhɪə.rəns/" },
      { word: "constructive", meaning: "Mang tính xây dựng", phonetic: "/kənˈstrʌk.tɪv/" },
      { word: "selectively", meaning: "Một cách có chọn lọc", phonetic: "/sɪˈlek.tɪv.li/" }
    ],
    questions: [
      {
        id: "i8-q1",
        question: "Why can traditional red-ink correction be discouraging for students?",
        options: [
          "It makes the papers look too colorful",
          "Because papers are covered in red ink, showing only mistakes",
          "It takes too long to get the grades back",
          "It does not help with grammar at all"
        ],
        correctAnswer: 1,
        explanation: "The audio says: 'Correcting student writing... is often discouraging for learners if their papers are covered in red ink.'"
      },
      {
        id: "i8-q2",
        question: "What should teachers focus on first when evaluating student writing?",
        options: [
          "Spelling mistakes and comma placement",
          "Global issues, such as text organization and coherence",
          "The beauty of the student's handwriting",
          "The brand of the paper used"
        ],
        correctAnswer: 1,
        explanation: "The text says: 'Focus first on global issues, such as text organization and coherence.'"
      },
      {
        id: "i8-q3",
        question: "What is recommended to keep students motivated to rewrite drafts?",
        options: [
          "A financial reward",
          "Giving them an automatic perfect score",
          "A balanced, positive note highlighting what they did well first",
          "Letting them check their own papers"
        ],
        correctAnswer: 2,
        explanation: "The audio advises: 'always write a balanced, positive note highlighting what the student did well before offering areas of improvement.'"
      }
    ]
  },
  {
    id: "listening-inter-9",
    title: "Creating an Inclusive Classroom Environment",
    level: "Intermediate",
    audioText: "An inclusive English classroom accommodates students with diverse learning styles and abilities. To support auditory, visual, and kinesthetic learners, teachers should employ multi-sensory strategies. For instance, when introducing new terms, show clear flashcards with pictures, read the words aloud with dramatic expressions, and invite students to perform physical actions representing the meaning. This comprehensive approach ensures that students who struggle with reading still find points of access to participate actively.",
    vietnameseTranslation: "Một lớp học tiếng Anh hòa nhập đáp ứng học sinh với các phong cách học tập và năng lực đa dạng. Để hỗ trợ người học bằng thính giác, thị giác và vận động, giáo viên nên sử dụng các chiến lược đa giác quan. Ví dụ, khi giới thiệu các thuật ngữ mới, hãy hiển thị các thẻ từ (flashcards) rõ ràng có hình ảnh, đọc to các từ với biểu cảm sinh động và mời học sinh thực hiện các hành động vật lý đại diện cho ý nghĩa của từ. Hướng tiếp cận toàn diện này đảm bảo rằng những học sinh gặp khó khăn trong việc đọc vẫn tìm thấy các điểm tiếp cận để tham gia một cách tích cực.",
    vocabulary: [
      { word: "inclusive", meaning: "Hòa nhập, toàn diện", phonetic: "/ɪnˈkluː.sɪv/" },
      { word: "kinesthetic", meaning: "Thuộc về vận động", phonetic: "/ˌkɪn.əsˈθet.ɪk/" },
      { word: "multi-sensory", meaning: "Đa giác quan", phonetic: "/ˌmʌl.tiˈsen.sər.i/" }
    ],
    questions: [
      {
        id: "i9-q1",
        question: "What kind of classroom accommodates students with diverse learning styles?",
        options: ["An inclusive classroom", "A standardized testing classroom", "An online self-study portal", "An elite academic lecture hall"],
        correctAnswer: 0,
        explanation: "The text states: 'An inclusive English classroom accommodates students with diverse learning styles and abilities.'"
      },
      {
        id: "i9-q2",
        question: "Which strategies are recommended to support all learner types?",
        options: [
          "Exclusively reading silently from the book",
          "Multi-sensory strategies involving pictures, sound, and physical actions",
          "Writing notes on the blackboard in tiny letters",
          "Punishing students who cannot sit still"
        ],
        correctAnswer: 1,
        explanation: "The audio says: 'teachers should employ multi-sensory strategies... pictures, read aloud, and physical actions'."
      },
      {
        id: "i9-q3",
        question: "Who benefits particularly from a multi-sensory, comprehensive approach?",
        options: [
          "Only students who get perfect test scores",
          "Students who struggle with traditional reading",
          "The school administration staff",
          "The English textbooks publishers"
        ],
        correctAnswer: 1,
        explanation: "The speaker explains: 'ensures that students who struggle with reading still find points of access to participate actively.'"
      }
    ]
  },
  {
    id: "listening-inter-10",
    title: "Classroom Layout: Traditional vs. Flexible Seating",
    level: "Intermediate",
    audioText: "For decades, traditional classrooms have arranged desks in straight rows facing the teacher. While this setup is useful for individual testing and direct lecturing, it is highly ineffective for communication. Modern English educators should consider flexible seating arrangements. Arranging desks in clusters of four or in a horseshoe layout allows students to make eye contact, discuss naturally, and collaborate on projects. This simple environmental change can lead to a dramatic rise in student talking time.",
    vietnameseTranslation: "Trong nhiều thập kỷ, các lớp học truyền thống đã sắp xếp bàn ghế thành các hàng thẳng hướng về phía giáo viên. Mặc dù cách sắp xếp này hữu ích cho việc kiểm tra cá nhân và giảng bài trực tiếp, nhưng nó lại rất không hiệu quả cho việc giao tiếp. Các nhà giáo dục tiếng Anh hiện đại nên cân nhắc việc sắp xếp chỗ ngồi linh hoạt. Việc sắp xếp bàn học thành các cụm bốn người hoặc theo sơ đồ hình chữ U (hình móng ngựa) cho phép học sinh giao tiếp bằng mắt, thảo luận tự nhiên và cộng tác trong các dự án. Sự thay đổi đơn giản về môi trường này có thể dẫn đến sự gia tăng đáng kể thời gian nói của học sinh.",
    vocabulary: [
      { word: "layout", meaning: "Bố cục, sơ đồ mặt bằng", phonetic: "/ˈleɪ.aʊt/" },
      { word: "collaborate", meaning: "Cộng tác, hợp tác", phonetic: "/kəˈlæb.ə.reɪt/" },
      { word: "horseshoe", meaning: "Hình chữ U, hình móng ngựa", phonetic: "/ˈhɔːs.ʃuː/" }
    ],
    questions: [
      {
        id: "i10-q1",
        question: "For what purpose is the traditional row-seating layout useful?",
        options: [
          "For natural pair speaking practice",
          "For individual testing and direct lecturing",
          "For running physical exercises",
          "For drama performances"
        ],
        correctAnswer: 1,
        explanation: "The speaker says: 'While this setup is useful for individual testing and direct lecturing...'"
      },
      {
        id: "i10-q2",
        question: "Which of the following is recommended as a flexible seating layout?",
        options: [
          "Arranging desks in clusters or in a horseshoe layout",
          "Placing all desks facing the left-side wall",
          "Removing all chairs and desks from the room",
          "Keeping students in separate individual booths"
        ],
        correctAnswer: 0,
        explanation: "The text suggests: 'Arranging desks in clusters of four or in a horseshoe layout...'"
      },
      {
        id: "i10-q3",
        question: "What is the positive outcome of adopting flexible seating?",
        options: [
          "It reduces school cleaning expenses",
          "It allows the teacher to leave the room early",
          "It leads to a dramatic rise in student talking time",
          "It prevents students from taking mid-term exams"
        ],
        correctAnswer: 2,
        explanation: "The text notes: 'This simple environmental change can lead to a dramatic rise in student talking time.'"
      }
    ]
  },

  // ==========================================
  // LEVEL: ADVANCED (10 EXERCISES)
  // ==========================================
  {
    id: "listening-advanced-1",
    title: "Differentiated Instruction in Language Education",
    level: "Advanced",
    audioText: "Differentiated instruction is an educational framework that requires teachers to adapt their pedagogical content, processes, and products to meet the diverse learning profiles of students. In a high-stakes English testing environment, secondary teachers often struggle to balance standardized test preparation with communicative language teaching. To resolve this dilemma, educators must design tiered assignments. For instance, while struggling students work on mastering core grammatical syntax, advanced students can analyze the rhetorical devices of authentic editorial texts, ensuring that every learner is appropriately challenged within their zone of proximal development.",
    vietnameseTranslation: "Giảng dạy phân hóa là một khuôn khổ giáo dục đòi hỏi giáo viên phải điều chỉnh nội dung, quy trình sư phạm và sản phẩm học tập của mình để đáp ứng hồ sơ học tập đa dạng của học sinh. Trong môi trường thi cử tiếng Anh áp lực cao, giáo viên trung học thường gặp khó khăn trong việc cân bằng giữa ôn luyện bài thi chuẩn hóa và giảng dạy ngôn ngữ giao tiếp. Để giải quyết tình huống tiến thoái lưỡng nan này, các nhà giáo dục phải thiết kế các nhiệm vụ phân tầng. Ví dụ, trong khi những học sinh gặp khó khăn tập trung vào việc nắm vững cú pháp ngữ pháp cốt lõi, học sinh khá giỏi có thể phân tích các biện pháp tu từ trong các văn bản nghị luận thực tế, đảm bảo mọi người học đều được thử thách phù hợp trong vùng phát triển gần của họ.",
    vocabulary: [
      { word: "pedagogical", meaning: "Thuộc về sư phạm", phonetic: "/ˌped.əˈɡɒdʒ.ɪ.kəl/" },
      { word: "dilemma", meaning: "Tình huống tiến thoái lưỡng nan", phonetic: "/daɪˈlem.ə/" },
      { word: "rhetorical devices", meaning: "Các biện pháp tu từ", phonetic: "/rɪˈtɒr.ɪ.kəl dɪˈvaɪ.sɪz/" },
      { word: "proximal development", meaning: "Phát triển gần (Zone of Proximal Development)", phonetic: "/ˈprɒk.sɪ.məl dɪˈvel.əp.mənt/" }
    ],
    questions: [
      {
        id: "a1-q1",
        question: "What does the educational framework 'differentiated instruction' require teachers to do?",
        options: [
          "Follow exactly one textbook layout without change",
          "Adapt pedagogical content, processes, and products for diverse learners",
          "Give the same exam to all classes regardless of their skills",
          "Focus exclusively on writing grammar formulas on the board"
        ],
        correctAnswer: 1,
        explanation: "The speaker notes: 'requires teachers to adapt their pedagogical content, processes, and products to meet the diverse learning profiles'."
      },
      {
        id: "a1-q2",
        question: "What dilemma do secondary English teachers face in high-stakes testing environments?",
        options: [
          "Choosing between teaching British English or American English",
          "Managing classroom noise versus student attendance",
          "Balancing standardized exam preparation with communicative language teaching",
          "Allocating budget for textbooks versus smart televisions"
        ],
        correctAnswer: 2,
        explanation: "The talk mentions: 'teachers often struggle to balance standardized test preparation with communicative language teaching'."
      },
      {
        id: "a1-q3",
        question: "What activity is suggested for advanced students under tiered assignments?",
        options: [
          "Copying the grammar formulas from the blackboard ten times",
          "Helping the teacher grade basic students' papers",
          "Analyzing the rhetorical devices of authentic editorial texts",
          "Listening to basic instructions about opening the book"
        ],
        correctAnswer: 2,
        explanation: "The speaker suggests: 'advanced students can analyze the rhetorical devices of authentic editorial texts'."
      }
    ]
  },
  {
    id: "listening-advanced-2",
    title: "The Pedagogy of the Flipped Classroom Model",
    level: "Advanced",
    audioText: "The flipped classroom is an innovative pedagogical model that reverses the traditional sequence of instruction. In this framework, students acquire foundational content knowledge independently before class, typically by watching video lectures or completing pre-assigned readings. Consequently, valuable face-to-face classroom time is liberated from passive passive listening and reallocated to high-order cognitive activities, such as collaborative problem-solving, debates, and peer reviews. However, successful implementation hinges on student self-regulation and the teacher's capability to design structured interactive tasks that consolidate pre-class learning.",
    vietnameseTranslation: "Lớp học đảo ngược là một mô hình sư phạm sáng tạo giúp đảo ngược trình tự giảng dạy truyền thống. Trong khuôn khổ này, học sinh tự tiếp thu kiến thức nội dung nền tảng trước khi lên lớp, thường là bằng cách xem các bài giảng video hoặc hoàn thành các bài đọc được giao trước. Do đó, thời gian gặp mặt trực tiếp quý giá trong lớp được giải phóng khỏi việc thụ động nghe giảng và được phân bổ lại cho các hoạt động nhận thức cấp độ cao, chẳng hạn như giải quyết vấn đề hợp tác, tranh luận và đánh giá đồng đẳng. Tuy nhiên, việc thực hiện thành công phụ thuộc vào khả năng tự điều chỉnh của học sinh và năng lực của giáo viên trong việc thiết kế các nhiệm vụ tương tác có cấu trúc nhằm củng cố việc học trước khi lên lớp.",
    vocabulary: [
      { word: "pedagogical model", meaning: "Mô hình sư phạm", phonetic: "/ˌped.əˈɡɒdʒ.ɪ.kəl ˈmɒd.əl/" },
      { word: "self-regulation", meaning: "Sự tự điều chỉnh, tự quản lý bản thân", phonetic: "/ˌself ˌreɡ.jəˈleɪ.ʃən/" },
      { word: "consolidate", meaning: "Củng cố, hợp nhất vững chắc", phonetic: "/kənˈsɒl.ɪ.deɪt/" }
    ],
    questions: [
      {
        id: "a2-q1",
        question: "How does the 'flipped classroom' model alter the traditional sequence of instruction?",
        options: [
          "It eliminates all homework entirely",
          "Students learn foundational knowledge before class, and use class time for active tasks",
          "The principal teaches the class instead of the subject teacher",
          "All exams are conducted online at night"
        ],
        correctAnswer: 1,
        explanation: "The text explains: 'students acquire foundational content knowledge independently before class... face-to-face classroom time is reallocated to high-order cognitive activities'."
      },
      {
        id: "a2-q2",
        question: "What kind of activities are reallocated to face-to-face classroom time?",
        options: [
          "Passive listening to teachers' lengthy lectures",
          "High-order cognitive activities like collaborative problem-solving and debates",
          "Sweeping the classroom floor and wiping the board",
          "Silent reading of textbook pages"
        ],
        correctAnswer: 1,
        explanation: "The text says class time is reallocated to 'high-order cognitive activities, such as collaborative problem-solving, debates, and peer reviews'."
      },
      {
        id: "a2-q3",
        question: "What critical student attribute does successful flipped instruction hinge on?",
        options: [
          "High speed of reading notes",
          "Student self-regulation",
          "Wealthy family background",
          "Perfect spelling accuracy"
        ],
        correctAnswer: 1,
        explanation: "The speaker notes: 'successful implementation hinges on student self-regulation'."
      }
    ]
  },
  {
    id: "listening-advanced-3",
    title: "Task-Based Language Teaching (TBLT)",
    level: "Advanced",
    audioText: "Task-Based Language Teaching, or TBLT, is an influential branch of communicative language teaching. In TBLT, the pivot of instructional design shifts from isolated grammatical structures to meaningful, communicative tasks. A task must have a primary focus on meaning, a clear real-world relationship, and a non-linguistic outcome. For instance, rather than practicing present perfect exercises, students collaborate to design a tourist itinerary for an international delegation. Grammatical syntax is addressed reactively during the post-task phase, ensuring that language is acquired as a tool for communication rather than an object of rote memorization.",
    vietnameseTranslation: "Giảng dạy ngôn ngữ dựa trên nhiệm vụ, hay TBLT, là một nhánh có ảnh hưởng lớn của phương pháp giảng dạy ngôn ngữ giao tiếp. Trong TBLT, trọng tâm của thiết kế giảng dạy chuyển từ các cấu trúc ngữ pháp riêng lẻ sang các nhiệm vụ giao tiếp có ý nghĩa. Một nhiệm vụ phải tập trung chủ yếu vào ý nghĩa, có mối quan hệ rõ ràng với thế giới thực và có kết quả phi ngôn ngữ. Ví dụ, thay vì thực hành các bài tập thì hiện tại hoàn thành, học sinh cộng tác để thiết kế một hành trình du lịch cho một phái đoàn quốc tế. Cú pháp ngữ pháp được giải quyết một cách phản ứng thụ động trong giai đoạn sau nhiệm vụ, đảm bảo rằng ngôn ngữ được tiếp thu như một công cụ giao tiếp hơn là một đối tượng để ghi nhớ vẹt.",
    vocabulary: [
      { word: "instructional design", meaning: "Thiết kế bài học/thiết kế giảng dạy", phonetic: "/ɪnˈstrʌk.ʃən.əl dɪˈzaɪn/" },
      { word: "itinerary", meaning: "Lộ trình, hành trình du lịch", phonetic: "/aɪˈtɪn.ər.ər.i/" },
      { word: "rote memorization", meaning: "Học vẹt, ghi nhớ máy móc", phonetic: "/rəʊt ˌmem.ər.aɪˈzeɪ.ʃən/" }
    ],
    questions: [
      {
        id: "a3-q1",
        question: "How does TBLT shift the focus of instructional design?",
        options: [
          "From communicative activities to strict grammar exercises",
          "From isolated grammatical structures to meaningful, communicative tasks",
          "From speaking practice to silent mechanical spelling drills",
          "From student participation to passive textbook listening"
        ],
        correctAnswer: 1,
        explanation: "The audio says: 'the pivot of instructional design shifts from isolated grammatical structures to meaningful, communicative tasks.'"
      },
      {
        id: "a3-q2",
        question: "What example of a communicative task is described in the talk?",
        options: [
          "Filling in the blanks of present perfect worksheets",
          "Designing a tourist itinerary for an international delegation",
          "Repeating vocabulary terms fifty times",
          "Drawing pictures of school objects"
        ],
        correctAnswer: 1,
        explanation: "The speaker suggests: 'collaborate to design a tourist itinerary for an international delegation'."
      },
      {
        id: "a3-q3",
        question: "Under TBLT, when is grammatical syntax addressed by the teacher?",
        options: [
          "At the very beginning of the class as a long lecture",
          "Reactively during the post-task phase",
          "Never, grammar is completely ignored",
          "During physical exams only"
        ],
        correctAnswer: 1,
        explanation: "The text states: 'Grammatical syntax is addressed reactively during the post-task phase...'"
      }
    ]
  },
  {
    id: "listening-advanced-4",
    title: "Formative vs. Summative Assessment and Washback",
    level: "Advanced",
    audioText: "In language assessment literacy, understanding the distinction between formative and summative metrics is paramount. Summative assessments are high-stakes evaluations administered post-instruction to certify proficiency, such as national school leaving examinations. However, these exams often create a negative washback effect, causing teachers to focus exclusively on test-taking mechanics rather than authentic communicative competence. To foster true communicative development, educational policies must incorporate continuous diagnostic formative assessments, ensuring that ongoing pedagogical interventions occur while learning is still in progress.",
    vietnameseTranslation: "Trong kiến thức đánh giá ngôn ngữ, việc hiểu rõ sự khác biệt giữa các phép đo lường quá trình và tổng kết là vô cùng quan trọng. Các đánh giá tổng kết là những đánh giá có áp lực cao được thực hiện sau quá trình giảng dạy để chứng nhận năng lực, chẳng hạn như kỳ thi tốt nghiệp THPT quốc gia. Tuy nhiên, các kỳ thi này thường tạo ra hiệu ứng tác động ngược (washback effect) tiêu cực, khiến giáo viên chỉ tập trung vào các mẹo làm bài thi thay vì năng lực giao tiếp thực tế. Để thúc đẩy sự phát triển giao tiếp thực sự, các chính sách giáo dục phải kết hợp các đánh giá quá trình chẩn đoán liên tục, đảm bảo các can thiệp sư phạm liên tục diễn ra trong khi quá trình học tập vẫn đang tiếp diễn.",
    vocabulary: [
      { word: "assessment literacy", meaning: "Kiến thức/năng lực đánh giá giáo dục", phonetic: "/əˈses.mənt ˈlɪt.ər.ə.si/" },
      { word: "washback effect", meaning: "Hiệu ứng tác động ngược của thi cử đối với dạy học", phonetic: "/ˈwɒʃ.bæk ɪˈfekt/" },
      { word: "paramount", meaning: "Tột bậc, tối quan trọng", phonetic: "/ˈpær.ə.maʊnt/" }
    ],
    questions: [
      {
        id: "a4-q1",
        question: "What is 'summative assessment' as characterized in the audio?",
        options: [
          "A daily low-stakes quiz to check spelling",
          "High-stakes evaluations administered post-instruction to certify proficiency",
          "An unofficial exit ticket analyzed in five minutes",
          "A group discussion about New York weather"
        ],
        correctAnswer: 1,
        explanation: "The text defines summatives as 'high-stakes evaluations administered post-instruction to certify proficiency'."
      },
      {
        id: "a4-q2",
        question: "What is the 'negative washback effect' mentioned in the talk?",
        options: [
          "Students cheating on mid-term vocabulary tests",
          "Teachers focusing exclusively on test-taking mechanics instead of real competence",
          "High printing costs of standardized test booklets",
          "Parents complaining about low exam scores"
        ],
        correctAnswer: 1,
        explanation: "The speaker explains: 'these exams often create a negative washback effect, causing teachers to focus exclusively on test-taking mechanics rather than authentic communicative competence.'"
      },
      {
        id: "a4-q3",
        question: "What is suggested to foster true communicative development?",
        options: [
          "Abolishing all types of school assessments",
          "Applying only mechanical grammar translation worksheets",
          "Incorporating continuous diagnostic formative assessments",
          "Increasing the length of final exams to three hours"
        ],
        correctAnswer: 2,
        explanation: "The text suggests: 'To foster true communicative development, educational policies must incorporate continuous diagnostic formative assessments...'"
      }
    ]
  },
  {
    id: "listening-advanced-5",
    title: "Cognitive Load Theory in Educational Design",
    level: "Advanced",
    audioText: "Cognitive Load Theory, formulated by John Sweller, posits that working memory has a highly restricted processing capacity. In contrast, long-term memory is virtually limitless. When designing digital presentations or learning materials for language classes, educators must avoid cognitive overload. This can be achieved by avoiding the split-attention effect, which occurs when teachers place textual labels far away from their corresponding illustrations. By integrating visual and textual elements adjacent to each other, teachers reduce extraneous cognitive load, freeing up essential mental resources for germane processing and schema construction.",
    vietnameseTranslation: "Thuyết Tải trọng Nhận thức, do John Sweller đưa ra, cho rằng bộ nhớ làm việc có khả năng xử lý vô cùng hạn chế. Ngược lại, trí nhớ dài hạn hầu như không có giới hạn. Khi thiết kế các bài thuyết trình kỹ thuật số hoặc tài liệu học tập cho các lớp học ngôn ngữ, các nhà giáo dục phải tránh hiện tượng quá tải nhận thức. Điều này có thể đạt được bằng cách tránh hiệu ứng phân tán sự chú ý (split-attention effect), xảy ra khi giáo viên đặt các nhãn văn bản cách xa các hình minh họa tương ứng của chúng. Bằng cách tích hợp các yếu tố hình ảnh và văn bản liền kề nhau, giáo viên giảm thiểu tải trọng nhận thức không liên quan, giải phóng các nguồn lực trí óc thiết yếu cho việc xử lý thích hợp và xây dựng lược đồ nhận thức.",
    vocabulary: [
      { word: "cognitive load", meaning: "Tải trọng nhận thức", phonetic: "/ˈkɒɡ.nə.tɪv ləʊd/" },
      { word: "split-attention", meaning: "Sự phân tán chú ý", phonetic: "/splɪt əˈten.ʃən/" },
      { word: "extraneous", meaning: "Không liên quan, dư thừa bên ngoài", phonetic: "/ɪkˈstreɪ.ni.əs/" }
    ],
    questions: [
      {
        id: "a5-q1",
        question: "According to Cognitive Load Theory, how do working memory and long-term memory differ?",
        options: [
          "Working memory is limitless while long-term memory is restricted",
          "Working memory has restricted processing capacity, while long-term memory is virtually limitless",
          "They have identical storage sizes and processing speeds",
          "Working memory processes grammar, while long-term memory processes spelling"
        ],
        correctAnswer: 1,
        explanation: "The text states: 'working memory has a highly restricted processing capacity. In contrast, long-term memory is virtually limitless.'"
      },
      {
        id: "a5-q2",
        question: "When does the 'split-attention effect' occur in learning materials?",
        options: [
          "When students read two different books simultaneously",
          "When teachers place textual labels far away from their corresponding illustrations",
          "When students study English and French in the same afternoon",
          "When a student is disrupted by classroom noises"
        ],
        correctAnswer: 1,
        explanation: "The speaker defines split-attention as occurring 'when teachers place textual labels far away from their corresponding illustrations'."
      },
      {
        id: "a5-q3",
        question: "What is the benefit of placing visual and textual elements adjacent to each other?",
        options: [
          "It makes the textbook look more expensive",
          "It reduces extraneous cognitive load, freeing up mental resources for learning",
          "It helps students memorize vocabulary without reading",
          "It allows teachers to skip direct lecturing completely"
        ],
        correctAnswer: 1,
        explanation: "The text explains: 'By integrating visual and textual elements adjacent... teachers reduce extraneous cognitive load, freeing up essential mental resources...'"
      }
    ]
  },
  {
    id: "listening-advanced-6",
    title: "Socio-Constructivist Theory in Language Acquisition",
    level: "Advanced",
    audioText: "Rooted in Lev Vygotsky's socio-constructivist theory, modern language acquisition models emphasize that learning is an inherently social process. Rather than an individual acquiring linguistic structures in a cognitive vacuum, proficiency develops through mediated social interactions. Within this framework, scaffolding is critical, specifically when teachers operate within a student's Zone of Proximal Development. By utilizing peer collaboration and teacher-guided dialogic interactions, learners co-construct meaning and internalize complex grammatical syntax, transitionally moving from external assistance to independent mastery.",
    vietnameseTranslation: "Bắt nguồn từ lý thuyết kiến tạo xã hội của Lev Vygotsky, các mô hình tiếp thu ngôn ngữ hiện đại nhấn mạnh rằng học tập vốn dĩ là một quá trình mang tính xã hội. Thay vì một cá nhân tiếp thu các cấu trúc ngôn ngữ trong một khoảng chân không nhận thức, năng lực ngôn ngữ phát triển thông qua các tương tác xã hội có tính chất bắc cầu làm trung gian. Trong khuôn khổ này, việc bắc giàn giáo là vô cùng quan trọng, đặc biệt khi giáo viên hoạt động trong Vùng phát triển gần của học sinh. Bằng cách sử dụng sự hợp tác của bạn bè và các tương tác đối thoại do giáo viên hướng dẫn, người học cùng xây dựng ý nghĩa và nội tâm hóa cú pháp ngữ pháp phức tạp, chuyển đổi dần dần từ sự hỗ trợ bên ngoài sang khả năng tự làm chủ độc lập.",
    vocabulary: [
      { word: "socio-constructivist", meaning: "Kiến tạo xã hội", phonetic: "/ˌsəʊ.si.əʊ kənˈstrʌk.tɪ.vɪst/" },
      { word: "mediated", meaning: "Được làm trung gian, điều phối", phonetic: "/ˈmiː.di.eɪ.tɪd/" },
      { word: "dialogic", meaning: "Thuộc về đối thoại", phonetic: "/ˌdaɪ.əˈlɒdʒ.ɪk/" }
    ],
    questions: [
      {
        id: "a6-q1",
        question: "What does Vygotsky's socio-constructivist theory emphasize about language learning?",
        options: [
          "It is an individual process occurring in a cognitive vacuum",
          "It is an inherently social process developing through mediated interactions",
          "It depends entirely on memorizing mechanical dictionaries",
          "It is biologically completed before the age of five"
        ],
        correctAnswer: 1,
        explanation: "The audio emphasizes that: 'learning is an inherently social process... proficiency develops through mediated social interactions.'"
      },
      {
        id: "a6-q2",
        question: "What pedagogical concept is associated with the 'Zone of Proximal Development'?",
        options: [
          "Standardized multi-tier testing",
          "Rote grammar drills",
          "Scaffolding via peer and teacher guidance",
          "Punishment for disruptive students"
        ],
        correctAnswer: 2,
        explanation: "The text says: 'Within this framework, scaffolding is critical, specifically when teachers operate within a student's Zone of Proximal Development.'"
      },
      {
        id: "a6-q3",
        question: "How do learners transition to 'independent mastery' in this framework?",
        options: [
          "By avoiding all social communication",
          "By studying grammar formulas exclusively on textbooks",
          "Through co-constructing meaning and moving from external assistance to independence",
          "By taking mid-term examinations weekly"
        ],
        correctAnswer: 2,
        explanation: "The text explains: 'learners co-construct meaning and internalize... transitionally moving from external assistance to independent mastery.'"
      }
    ]
  },
  {
    id: "listening-advanced-7",
    title: "Action Research for Teacher Professional Development",
    level: "Advanced",
    audioText: "Action research is a powerful methodology for teacher professional development and classroom reform. It is a cyclical process that requires teachers to identify a specific instructional problem in their daily practice, collect and analyze diagnostic qualitative or quantitative data, implement a pedagogical intervention, and critically reflect on the outcomes. For instance, an English teacher noticed low speaking participation, gathered survey data, implemented Socratic Seminars as an intervention, and measured the increase in student speech. This recursive inquiry empowers educators to act as active researchers of their own classrooms.",
    vietnameseTranslation: "Nghiên cứu hành động là một phương pháp mạnh mẽ để phát triển chuyên môn của giáo viên và cải cách lớp học. Đó là một quá trình có tính chu kỳ đòi hỏi giáo viên phải xác định một vấn đề giảng dạy cụ thể trong thực tế hàng ngày của họ, thu thập và phân tích dữ liệu chẩn đoán định tính hoặc định lượng, thực hiện can thiệp sư phạm và suy ngẫm phản biện về kết quả thu được. Ví dụ, một giáo viên tiếng Anh nhận thấy mức độ tham gia nói của học sinh thấp, thu thập dữ liệu khảo sát, áp dụng Hội thảo Socratic như một can thiệp và đo lường sự gia tăng trong lời nói của học sinh. Nghiên cứu đệ quy này trao quyền cho các nhà giáo dục đóng vai trò là nhà nghiên cứu tích cực ngay tại lớp học của chính họ.",
    vocabulary: [
      { word: "action research", meaning: "Nghiên cứu hành động (giáo viên tự nghiên cứu lớp học)", phonetic: "/ˈæk.ʃən rɪˈsɜːtʃ/" },
      { word: "cyclical", meaning: "Tuần hoàn, có tính chu kỳ", phonetic: "/ˈsɪk.lɪ.kəl/" },
      { word: "recursive", meaning: "Đệ quy, lặp đi lặp lại", phonetic: "/rɪˈkɜː.sɪv/" }
    ],
    questions: [
      {
        id: "a7-q1",
        question: "What is 'action research' as defined by the speaker?",
        options: [
          "A scientific experiment conducted in high-tech laboratories",
          "A cyclical methodology where teachers investigate their own daily pedagogical problems",
          "A standardized test designed by educational ministries",
          "A theoretical survey sent to parents annually"
        ],
        correctAnswer: 1,
        explanation: "The speaker defines action research as 'a powerful methodology... a cyclical process that requires teachers to identify a specific instructional problem in their daily practice...'"
      },
      {
        id: "a7-q2",
        question: "What is the sequence of steps in the cyclical action research process?",
        options: [
          "Identify problem, collect data, implement intervention, reflect on outcomes",
          "Assign grades, contact parents, suspend student, cancel lesson",
          "Write textbook, print sheets, distribute copies, test grammar",
          "Ask principal, get budget, renovate building, hire teachers"
        ],
        correctAnswer: 0,
        explanation: "The audio outlines: 'identify a specific instructional problem... collect and analyze diagnostic... data, implement a pedagogical intervention, and critically reflect on the outcomes.'"
      },
      {
        id: "a7-q3",
        question: "What example of intervention is mentioned in the talk?",
        options: [
          "Assigning extra homework on page 42",
          "Using red ink to grade essay drafts",
          "Implementing Socratic Seminars to improve speaking participation",
          "Rearranging desks into straight traditional rows"
        ],
        correctAnswer: 2,
        explanation: "The speaker gives the example: 'noticed low speaking participation, gathered survey data, implemented Socratic Seminars as an intervention...'"
      }
    ]
  },
  {
    id: "listening-advanced-8",
    title: "Integrating Critical Thinking in Language Curricula",
    level: "Advanced",
    audioText: "For decades, language curricula focused on linguistic competence, neglecting the cognitive development of learners. Modern pedagogy advocate for the systematic integration of critical thinking skills, using frameworks like Bloom's Taxonomy. Instead of asking students to recall facts or translate vocabulary mechanically, teachers should prompt them to analyze bias, evaluate arguments, and synthesize diverse perspectives. In an English class, this involves comparing authentic news articles covering the same historical event, allowing students to discern rhetorical positioning and construct their own evidence-based claims.",
    vietnameseTranslation: "Trong nhiều thập kỷ, chương trình giảng dạy ngôn ngữ tập trung vào năng lực ngôn ngữ mà bỏ qua sự phát triển nhận thức của người học. Sư phạm hiện đại ủng hộ việc tích hợp một cách hệ thống các kỹ năng tư duy phản biện, sử dụng các khuôn khổ như Thang đo nhận thức Bloom. Thay vì yêu cầu học sinh ghi nhớ lại các sự kiện hoặc dịch từ vựng một cách máy móc, giáo viên nên hướng dẫn các em phân tích thành kiến, đánh giá các lập luận và tổng hợp các góc nhìn đa dạng. Trong một lớp học tiếng Anh, điều này liên quan đến việc so sánh các bài báo thực tế đưa tin về cùng một sự kiện lịch sử, cho phép học sinh nhận ra định vị tu từ và xây dựng các lập luận dựa trên bằng chứng của riêng mình.",
    vocabulary: [
      { word: "Bloom's Taxonomy", meaning: "Thang phân loại nhận thức Bloom", phonetic: "/bluːmz tækˈsɒn.ə.mi/" },
      { word: "neglecting", meaning: "Thờ ơ, bỏ bê, bỏ qua", phonetic: "/nɪˈɡlek.tɪŋ/" },
      { word: "discern", meaning: "Nhận thức, phân biệt rõ", phonetic: "/dɪˈsɜːn/" }
    ],
    questions: [
      {
        id: "a8-q1",
        question: "What historic deficiency in language curricula does the speaker point out?",
        options: [
          "The expensive price of English dictionary books",
          "Focusing exclusively on linguistic competence while neglecting cognitive development",
          "A lack of standardized examination centers",
          "The failure to teach American pronunciation"
        ],
        correctAnswer: 1,
        explanation: "The talk notes: 'language curricula focused on linguistic competence, neglecting the cognitive development of learners.'"
      },
      {
        id: "a8-q2",
        question: "According to modern pedagogy, what cognitive activities should replace mechanical translation?",
        options: [
          "Copying text silently for 30 minutes daily",
          "Analyzing bias, evaluating arguments, and synthesizing diverse perspectives",
          "Listening to school attendance rules repeatedly",
          "Drawing illustration charts without text labels"
        ],
        correctAnswer: 1,
        explanation: "The audio suggests teachers should: 'prompt them to analyze bias, evaluate arguments, and synthesize diverse perspectives.'"
      },
      {
        id: "a8-q3",
        question: "How is critical thinking applied in an English class example in the talk?",
        options: [
          "By memorizing a 50-word list from chapter three",
          "By comparing authentic news articles covering the same historical event",
          "By asking the teacher to translate sentences aloud",
          "By wiping the blackboard clean during group work"
        ],
        correctAnswer: 1,
        explanation: "The speaker mentions: 'this involves comparing authentic news articles covering the same historical event...'"
      }
    ]
  },
  {
    id: "listening-advanced-9",
    title: "The Role of Metacognition in Self-Regulated Learning",
    level: "Advanced",
    audioText: "Metacognition, described as 'thinking about thinking', is the cornerstone of self-regulated language learning. It involves three essential phases: planning, monitoring, and evaluating. When students tackle a difficult English reading passage, metacognitive thinkers do not simply start reading. First, they plan their approach, perhaps by choosing to scan headings. During the task, they monitor their understanding, slowing down when they encounter complex syntax. Finally, they evaluate their progress, checking if their reading speed met their goal. Language teachers should explicitly teach metacognitive strategies to help students transition into autonomous lifelong learners.",
    vietnameseTranslation: "Nhận thức siêu nhận thức (metacognition), được mô tả là 'suy nghĩ về suy nghĩ', là đá tảng của việc học ngôn ngữ tự điều chỉnh. Nó bao gồm ba giai đoạn thiết yếu: lập kế hoạch, theo dõi và đánh giá. Khi học sinh giải quyết một đoạn đọc tiếng Anh khó, những người có tư duy siêu nhận thức không chỉ đơn giản là bắt đầu đọc. Trước tiên, họ lên kế hoạch cho cách tiếp cận của mình, có lẽ bằng cách chọn quét nhanh các tiêu đề. Trong quá trình thực hiện nhiệm vụ, họ theo dõi mức độ hiểu biết của mình, đọc chậm lại khi gặp cấu trúc câu phức tạp. Cuối cùng, họ đánh giá tiến trình của mình, kiểm tra xem tốc độ đọc của mình có đáp ứng mục tiêu hay không. Giáo viên ngôn ngữ nên giảng dạy rõ ràng các chiến lược siêu nhận thức để giúp học sinh chuyển đổi thành những người học trọn đời độc lập.",
    vocabulary: [
      { word: "metacognition", meaning: "Siêu nhận thức (suy nghĩ về quá trình tư duy của mình)", phonetic: "/ˌmet.ə.kɒɡˈnɪʃ.ən/" },
      { word: "cornerstone", meaning: "Đá tảng góc tường, nền tảng cơ bản", phonetic: "/ˈkɔː.nə.stəʊn/" },
      { word: "autonomous", meaning: "Tự chủ, độc lập tự trị", phonetic: "/ɔːˈtɒn.ə.məs/" }
    ],
    questions: [
      {
        id: "a9-q1",
        question: "What is the colloquial definition of 'metacognition'?",
        options: [
          "'Translating without thinking'",
          "'Thinking about thinking'",
          "'Remembering grammar rules quickly'",
          "'Speaking with native pronunciation'"
        ],
        correctAnswer: 1,
        explanation: "The text defines metacognition as: 'described as \"thinking about thinking\"'."
      },
      {
        id: "a9-q2",
        question: "What are the three essential phases of metacognition?",
        options: [
          "Reading, writing, and spelling",
          "Planning, monitoring, and evaluating",
          "Posing, pairing, and sharing",
          "Sweeping, wiping, and closing"
        ],
        correctAnswer: 1,
        explanation: "The audio notes: 'It involves three essential phases: planning, monitoring, and evaluating.'"
      },
      {
        id: "a9-q3",
        question: "What does a metacognitive student do when encountering complex syntax in a passage?",
        options: [
          "They close the book and give up immediately",
          "They slow down their reading to monitor understanding",
          "They ask their classmate to translate the whole page",
          "They ignore the sentence and proceed to the next chapter"
        ],
        correctAnswer: 1,
        explanation: "The text says: 'During the task, they monitor their understanding, slowing down when they encounter complex syntax.'"
      }
    ]
  },
  {
    id: "listening-advanced-10",
    title: "Standardized Testing and Curricular Washback",
    level: "Advanced",
    audioText: "Standardized language examinations possess immense institutional power, shaping national curricula and dictating teacher priorities. This phenomenon, known as 'washback', can be positive or negative. Positive washback occurs when an exam tests authentic communicative speaking skills, encouraging schools to invest in oral resources. Negative washback, conversely, manifests when a reading-and-grammar-only test forces teachers to abandon classroom discussions to focus on rote translation and multiple-choice tricks. To prevent systemic educational decay, standard test designers must align assessment tasks with authentic, real-world communicative demands.",
    vietnameseTranslation: "Các kỳ thi ngôn ngữ chuẩn hóa sở hữu quyền lực thể chế to lớn, định hình chương trình giảng dạy quốc gia và quyết định các ưu tiên của giáo viên. Hiện tượng này, được gọi là 'tác động ngược' (washback), có thể mang tính tích cực hoặc tiêu cực. Tác động ngược tích cực xảy ra khi một bài kiểm tra đánh giá các kỹ năng nói giao tiếp thực tế, khuyến khích các trường học đầu tư vào các tài nguyên thực hành nói. Ngược lại, tác động ngược tiêu cực biểu hiện khi một bài kiểm tra chỉ tập trung vào đọc hiểu và ngữ pháp buộc giáo viên phải từ bỏ thảo luận trên lớp để tập trung vào dịch thuật vẹt và các mẹo làm bài trắc nghiệm. Để ngăn chặn sự suy thoái giáo dục mang tính hệ thống, các nhà thiết kế đề thi chuẩn hóa phải điều chỉnh các nhiệm vụ đánh giá sao cho phù hợp với các yêu cầu giao tiếp thực tế trong thế giới thực.",
    vocabulary: [
      { word: "washback", meaning: "Tác động ngược của thi cử đối với việc dạy học", phonetic: "/ˈwɒʃ.bæk/" },
      { word: "manifests", meaning: "Biểu hiện, hiển lộ rõ ràng", phonetic: "/ˈmæn.ɪ.fests/" },
      { word: "systemic decay", meaning: "Sự suy thoái mang tính hệ thống", phonetic: "/sɪˈstem.ɪk dɪˈkeɪ/" }
    ],
    questions: [
      {
        id: "a1-q10",
        question: "What is educational 'washback' in testing theory?",
        options: [
          "The process of printing test sheets with watermarks",
          "The powerful phenomenon where examinations shape curricula and teacher priorities",
          "The refunding of test fees to low-income students",
          "The grading of tests using automated computer programs"
        ],
        correctAnswer: 1,
        explanation: "The speaker states: 'Standardized language examinations... shaping national curricula and dictating teacher priorities. This phenomenon, known as \"washback\"...'"
      },
      {
        id: "a2-q10",
        question: "When does 'negative washback' manifest in language education?",
        options: [
          "When tests evaluate authentic speaking and listening skills",
          "When reading-and-grammar-only exams force teachers to focus on rote translation and tricks",
          "When parents support teachers during cleaning routines",
          "When students read novels during school recess periods"
        ],
        correctAnswer: 1,
        explanation: "The speaker states: 'Negative washback, conversely, manifests when a reading-and-grammar-only test forces teachers to abandon classroom discussions to focus on rote translation and multiple-choice tricks.'"
      },
      {
        id: "a3-q10",
        question: "What is recommended for standardized test designers to prevent systemic educational decay?",
        options: [
          "To make the final multiple-choice exams much longer",
          "To align assessment tasks with authentic, real-world communicative demands",
          "To completely stop testing grammar structures",
          "To focus exclusively on dictionary spelling rules"
        ],
        correctAnswer: 1,
        explanation: "The audio recommends: 'To prevent systemic educational decay, standard test designers must align assessment tasks with authentic, real-world communicative demands.'"
      }
    ]
  }
];
