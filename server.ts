import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Sync Database configuration
const SYNC_FILE = path.join(process.cwd(), "sync_store.json");

function readSyncStore() {
  try {
    if (fs.existsSync(SYNC_FILE)) {
      const data = fs.readFileSync(SYNC_FILE, "utf-8");
      return JSON.parse(data);
    }
  } catch (error) {
    console.error("Error reading sync store:", error);
  }
  return {};
}

function writeSyncStore(store: any) {
  try {
    fs.writeFileSync(SYNC_FILE, JSON.stringify(store, null, 2), "utf-8");
  } catch (error) {
    console.error("Error writing sync store:", error);
  }
}

// Lazy Gemini client helper
let aiClient: any = null;
function getGeminiClient() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not configured. Please add it in Settings > Secrets.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// 1. API: Grammar Error Checker
app.post("/api/check-grammar", async (req, res) => {
  const { text } = req.body;
  if (!text || typeof text !== "string" || text.trim() === "") {
    res.status(400).json({ error: "Nội dung văn bản không được để trống." });
    return;
  }

  try {
    const ai = getGeminiClient();
    const prompt = `Bạn là một chuyên gia ngữ pháp tiếng Anh cao cấp và cố vấn cho giáo viên đang ôn thi chứng chỉ (VSTEP C1, IELTS, CEFR). 
Hãy kiểm tra và sửa lỗi ngữ pháp chi tiết cho đoạn văn sau đây:
"${text}"

Hãy trả về phản hồi dưới dạng JSON chính xác theo cấu trúc Schema được định nghĩa. Đảm bảo phần giải thích và phản hồi tổng quan bằng tiếng Việt súc tích, chuyên môn cao nhưng dễ hiểu.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "Bạn là một giám khảo chấm thi tiếng Anh C1/C2 giàu kinh nghiệm chuyên giúp giáo viên ôn tập kiến thức ngữ pháp.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            hasErrors: {
              type: Type.BOOLEAN,
              description: "True nếu văn bản có chứa ít nhất một lỗi ngữ pháp, chính tả hoặc dùng từ."
            },
            corrections: {
              type: Type.ARRAY,
              description: "Danh sách các lỗi cụ thể được phát hiện.",
              items: {
                type: Type.OBJECT,
                properties: {
                  original: {
                    type: Type.STRING,
                    description: "Đoạn chữ hoặc cụm từ bị lỗi gốc."
                  },
                  corrected: {
                    type: Type.STRING,
                    description: "Đoạn chữ hoặc cụm từ đã được sửa chính xác."
                  },
                  explanationVi: {
                    type: Type.STRING,
                    description: "Giải thích chi tiết nguyên nhân lỗi và quy tắc ngữ pháp liên quan bằng tiếng Việt."
                  }
                },
                required: ["original", "corrected", "explanationVi"]
              }
            },
            overallFeedbackVi: {
              type: Type.STRING,
              description: "Đánh giá tổng quan về lỗi ngữ pháp, mức độ tự nhiên của văn bản và lời khuyên ôn thi hữu ích bằng tiếng Việt."
            }
          },
          required: ["hasErrors", "corrections", "overallFeedbackVi"]
        }
      }
    });

    const resultText = response.text;
    res.json(JSON.parse(resultText));
  } catch (error: any) {
    console.error("Grammar Checker Error:", error);
    res.status(500).json({
      error: "Không thể kiểm tra lỗi ngữ pháp vào lúc này.",
      details: error.message || "Unknown error"
    });
  }
});

// 2. API: Dictionary Search
app.post("/api/dictionary", async (req, res) => {
  const { word } = req.body;
  if (!word || typeof word !== "string" || word.trim() === "") {
    res.status(400).json({ error: "Từ cần tra cứu không được để trống." });
    return;
  }

  try {
    const ai = getGeminiClient();
    const prompt = `Hãy tra cứu từ vựng tiếng Anh "${word}". 
Trả về phiên âm chuẩn IPA, từ loại, nghĩa tiếng Việt chính xác, các cụm từ đi kèm thường gặp (collocations) và các câu ví dụ cụ thể có kèm bản dịch tiếng Việt phù hợp cho giáo viên ôn tập thi cử.
Trả về dữ liệu dưới dạng JSON đúng theo Schema.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "Bạn là một cuốn từ điển Anh-Việt học thuật thông minh, cung cấp giải nghĩa sâu rộng và collocations hữu ích cho kỳ thi VSTEP, IELTS.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            word: { type: Type.STRING },
            phonetic: { type: Type.STRING, description: "Phiên âm IPA chuẩn, ví dụ: /ɪɡˈzæm.pəl/" },
            partOfSpeech: { type: Type.STRING, description: "Từ loại ví dụ: noun, verb, adjective, adverb" },
            vietnameseMeaning: { type: Type.STRING, description: "Định nghĩa và giải nghĩa tiếng Việt súc tích" },
            collocations: {
              type: Type.ARRAY,
              description: "Các collocations phổ biến đi kèm.",
              items: {
                type: Type.OBJECT,
                properties: {
                  phrase: { type: Type.STRING, description: "Cụm từ tiếng Anh, ví dụ: take an exam" },
                  meaningVi: { type: Type.STRING, description: "Ý nghĩa của cụm từ bằng tiếng Việt" }
                },
                required: ["phrase", "meaningVi"]
              }
            },
            examples: {
              type: Type.ARRAY,
              description: "Ví dụ minh họa cách đặt câu.",
              items: {
                type: Type.OBJECT,
                properties: {
                  en: { type: Type.STRING, description: "Câu tiếng Anh mẫu" },
                  vi: { type: Type.STRING, description: "Bản dịch nghĩa tiếng Việt tương ứng" }
                },
                required: ["en", "vi"]
              }
            }
          },
          required: ["word", "phonetic", "partOfSpeech", "vietnameseMeaning", "collocations", "examples"]
        }
      }
    });

    const resultText = response.text;
    res.json(JSON.parse(resultText));
  } catch (error: any) {
    console.error("Dictionary Error:", error);
    res.status(500).json({
      error: "Không thể tìm thấy từ này hoặc dịch vụ tra từ đang bận.",
      details: error.message || "Unknown error"
    });
  }
});

// 2b. API: AI-Powered Exercise Generator
app.post("/api/generate-exercise", async (req, res) => {
  const { category, topic, level } = req.body;
  
  if (!category || !topic) {
    res.status(400).json({ error: "Thiếu thông tin thể loại hoặc chủ đề." });
    return;
  }

  const normalizedLevel = level || "Intermediate";

  try {
    const ai = getGeminiClient();
    let prompt = "";
    let responseSchema: any = null;

    if (category === "quiz") {
      prompt = `Bạn là chuyên gia sư phạm tiếng Anh. Hãy thiết kế một bài tập trắc nghiệm 4 đáp án (Multiple Choice Quiz) với chủ đề: "${topic}" và cấp độ khó: "${normalizedLevel}".
Hãy tạo đúng 4 câu hỏi trắc nghiệm tiếng Anh. Đối với mỗi câu hỏi, cung cấp 4 lựa chọn tiếng Anh, 1 đáp án đúng và 1 lời giải thích chi tiết, sư phạm rõ ràng bằng tiếng Việt.`;
      
      responseSchema = {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING, description: "Tiêu đề của chương trắc nghiệm bằng tiếng Việt" },
          description: { type: Type.STRING, description: "Mô tả ngắn gọn mục tiêu ôn luyện bằng tiếng Việt" },
          questions: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                question: { type: Type.STRING, description: "Câu hỏi hoặc câu chưa hoàn thiện bằng tiếng Anh" },
                options: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: "Mảng chứa đúng 4 đáp án lựa chọn"
                },
                correctAnswer: { type: Type.INTEGER, description: "Chỉ số của đáp án chính xác (0, 1, 2, hoặc 3)" },
                explanation: { type: Type.STRING, description: "Giải thích sư phạm cặn kẽ bằng tiếng Việt" }
              },
              required: ["id", "question", "options", "correctAnswer", "explanation"]
            }
          }
        },
        required: ["title", "description", "questions"]
      };
    } else if (category === "fill-blank") {
      prompt = `Bạn là chuyên gia sư phạm tiếng Anh. Hãy tạo một bài tập "Điền từ vào chỗ trống" (Fill-in-the-blanks) về chủ đề: "${topic}" ở cấp độ: "${normalizedLevel}".
Tạo đúng 4 câu hỏi. Mỗi câu có một phần câu trước chỗ trống (sentenceBefore), một phần câu sau chỗ trống (sentenceAfter), một từ đúng (correctWord) để điền vào chỗ trống, và 3 từ gây nhiễu sai (distractors). Cung cấp giải thích chi tiết bằng tiếng Việt.`;
      
      responseSchema = {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING, description: "Tiêu đề bài tập bằng tiếng Việt" },
          description: { type: Type.STRING, description: "Mô tả mục tiêu bằng tiếng Việt" },
          questions: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                sentenceBefore: { type: Type.STRING, description: "Cụm từ tiếng Anh đứng trước chỗ trống" },
                sentenceAfter: { type: Type.STRING, description: "Cụm từ tiếng Anh đứng sau chỗ trống" },
                correctWord: { type: Type.STRING, description: "Từ chính xác để điền vào" },
                distractors: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: "Đúng 3 từ gây nhiễu sai"
                },
                explanation: { type: Type.STRING, description: "Giải thích nghĩa từ và ngữ cảnh chi tiết bằng tiếng Việt" }
              },
              required: ["id", "sentenceBefore", "sentenceAfter", "correctWord", "distractors", "explanation"]
            }
          }
        },
        required: ["title", "description", "questions"]
      };
    } else if (category === "true-false") {
      prompt = `Bạn là chuyên gia sư phạm tiếng Anh. Hãy thiết kế một bài tập "Trắc nghiệm Đúng / Sai" (True or False) về chủ đề: "${topic}" ở trình độ: "${normalizedLevel}".
Tạo đúng 4 câu hỏi. Mỗi câu là một phát biểu tiếng Anh (statement) liên quan đến chủ đề hoặc quy tắc ngữ pháp, chỉ định isTrue (true nếu đúng, false nếu sai), kèm theo lời giải thích cặn kẽ bằng tiếng Việt.`;
      
      responseSchema = {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING, description: "Tiêu đề bài tập Đúng Sai bằng tiếng Việt" },
          description: { type: Type.STRING, description: "Mô tả bằng tiếng Việt" },
          questions: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                statement: { type: Type.STRING, description: "Phát biểu tiếng Anh cần kiểm chứng" },
                isTrue: { type: Type.BOOLEAN, description: "Ý nghĩa phát biểu là Đúng hay Sai" },
                explanation: { type: Type.STRING, description: "Phân tích, giải thích chi tiết vì sao đúng/sai bằng tiếng Việt" }
              },
              required: ["id", "statement", "isTrue", "explanation"]
            }
          }
        },
        required: ["title", "description", "questions"]
      };
    } else {
      // tense-comparison
      prompt = `Bạn là chuyên gia sư phạm tiếng Anh. Hãy tạo một bài tập "Phân biệt Cấu trúc Thì" (Tense Comparison) cho chủ đề: "${topic}" và cấp độ: "${normalizedLevel}".
Tạo đúng 4 câu hỏi. Mỗi câu hỏi là một câu tiếng Anh hoàn chỉnh có chỗ trống là '_______'. Cung cấp 2 phương án chia động từ khác nhau (optionA cho tenseA, optionB cho tenseB), chỉ định đáp án đúng ('A' hoặc 'B'), và giải thích rõ ràng lý do, dấu hiệu nhận biết thì bằng tiếng Việt.`;
      
      responseSchema = {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING, description: "Tiêu đề bài tập phân biệt thì bằng tiếng Việt" },
          description: { type: Type.STRING, description: "Mô tả bằng tiếng Việt" },
          questions: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                sentence: { type: Type.STRING, description: "Câu tiếng Anh có chứa khoảng trống '_______'" },
                tenseA: { type: Type.STRING, description: "Tên Thì A, ví dụ: Hiện tại hoàn thành" },
                tenseB: { type: Type.STRING, description: "Tên Thì B, ví dụ: Quá khứ đơn" },
                optionA: { type: Type.STRING, description: "Từ chia ở Thì A" },
                optionB: { type: Type.STRING, description: "Từ chia ở Thì B" },
                correctOption: { type: Type.STRING, description: "Chữ cái 'A' hoặc 'B' chỉ đáp án đúng" },
                explanation: { type: Type.STRING, description: "Phân tích chi tiết ngữ cảnh, trạng từ thời gian và dấu hiệu bằng tiếng Việt" }
              },
              required: ["id", "sentence", "tenseA", "tenseB", "optionA", "optionB", "correctOption", "explanation"]
            }
          }
        },
        required: ["title", "description", "questions"]
      };
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "Bạn là giảng viên đại học chuyên ngành Ngôn ngữ Anh và Sư phạm Anh, chuyên tạo học liệu thi cử C1/C2 IELTS/VSTEP cực kỳ chính xác và bám sát thực tế.",
        responseMimeType: "application/json",
        responseSchema: responseSchema
      }
    });

    res.json(JSON.parse(response.text));
  } catch (error: any) {
    console.error("Exercise Generator Error:", error);
    res.status(500).json({
      error: "Không thể tự động tạo bài tập vào lúc này. Vui lòng kiểm tra lại kết nối AI.",
      details: error.message || "Unknown error"
    });
  }
});

// 2c. API: AI-Powered Listening Exercise Generator
app.post("/api/generate-listening-exercise", async (req, res) => {
  const { topic, level } = req.body;

  if (!topic) {
    res.status(400).json({ error: "Vui lòng cung cấp chủ đề cho bài nghe." });
    return;
  }

  const normalizedLevel = level || "Basic";

  try {
    const ai = getGeminiClient();
    const prompt = `Bạn là chuyên gia luyện nghe tiếng Anh học thuật. Hãy thiết kế một bài nghe phản xạ chất lượng cao với chủ đề: "${topic}" và độ khó: "${normalizedLevel}".
Hãy sinh một đối tượng JSON hoàn chỉnh gồm:
1. "title": Tiêu đề bài nghe (tiếng Việt).
2. "audioText": Một đoạn văn tiếng Anh trôi chảy từ 4-6 câu để đọc bằng công nghệ Text-to-Speech (TTS). Giọng văn tự nhiên, học thuật vừa phải.
3. "vietnameseTranslation": Bản dịch tiếng Việt chính xác và mượt mà của đoạn văn trên.
4. "vocabulary": Đúng 3 từ vựng cốt lõi xuất hiện trong bài nghe kèm theo phiên âm IPA chuẩn và nghĩa tiếng Việt rõ ràng.
5. "questions": Đúng 3 câu hỏi trắc nghiệm nghe hiểu tiếng Anh, mỗi câu có 4 đáp án tiếng Anh, chỉ định chỉ số đáp án đúng (0-3) và lời giải thích cặn kẽ bằng tiếng Việt dựa trực tiếp trên bài nghe.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "Bạn là giáo viên luyện thi IELTS Listening/VSTEP giàu kinh nghiệm, chuyên xây dựng kịch bản nghe và câu hỏi luyện phản xạ tiếng Anh bản xứ.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: "Tiêu đề của bài nghe bằng tiếng Việt" },
            audioText: { type: Type.STRING, description: "Đoạn văn tiếng Anh 4-6 câu để đọc luyện nghe" },
            vietnameseTranslation: { type: Type.STRING, description: "Bản dịch nghĩa tiếng Việt" },
            vocabulary: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  word: { type: Type.STRING },
                  meaning: { type: Type.STRING },
                  phonetic: { type: Type.STRING, description: "Phiên âm IPA chuẩn" }
                },
                required: ["word", "meaning", "phonetic"]
              }
            },
            questions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  question: { type: Type.STRING, description: "Câu hỏi nghe hiểu bằng tiếng Anh" },
                  options: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                    description: "Mảng chứa đúng 4 lựa chọn trả lời"
                  },
                  correctAnswer: { type: Type.INTEGER, description: "Chỉ số đáp án đúng (0, 1, 2, 3)" },
                  explanation: { type: Type.STRING, description: "Giải thích chi tiết bằng tiếng Việt" }
                },
                required: ["id", "question", "options", "correctAnswer", "explanation"]
              }
            }
          },
          required: ["title", "audioText", "vietnameseTranslation", "vocabulary", "questions"]
        }
      }
    });

    res.json(JSON.parse(response.text));
  } catch (error: any) {
    console.error("Listening Generator Error:", error);
    res.status(500).json({
      error: "Không thể sinh bài tập luyện nghe vào lúc này. Vui lòng thử lại sau.",
      details: error.message || "Unknown error"
    });
  }
});

// 3. API: Multi-device sync (Backup and Restore)
app.post("/api/sync", (req, res) => {
  const { syncCode, progressData } = req.body;
  if (!progressData) {
    res.status(400).json({ error: "Dữ liệu đồng bộ trống." });
    return;
  }

  const store = readSyncStore();
  let code = syncCode;

  // Generate new code if not provided
  if (!code) {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let isUnique = false;
    while (!isUnique) {
      code = "";
      for (let i = 0; i < 6; i++) {
        code += chars.charAt(Math.floor(Math.random() * chars.length));
      }
      if (!store[code]) {
        isUnique = true;
      }
    }
  }

  // Save progress
  store[code] = {
    updatedAt: new Date().toISOString(),
    data: progressData
  };

  writeSyncStore(store);

  res.json({
    success: true,
    syncCode: code,
    updatedAt: store[code].updatedAt
  });
});

app.get("/api/sync/:code", (req, res) => {
  const { code } = req.params;
  const store = readSyncStore();

  const formattedCode = code.toUpperCase().trim();
  const entry = store[formattedCode];

  if (!entry) {
    res.status(404).json({ error: "Không tìm thấy dữ liệu đồng bộ cho mã này." });
    return;
  }

  res.json({
    success: true,
    syncCode: formattedCode,
    updatedAt: entry.updatedAt,
    progressData: entry.data
  });
});

// Start server
async function startServer() {
  // Vite integration
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite development middleware integrated.");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
