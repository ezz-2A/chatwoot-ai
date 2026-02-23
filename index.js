import express from "express";
import axios from "axios";
import bodyParser from "body-parser";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(bodyParser.json());

app.post("/ai-reply", async (req, res) => {
  try {
    const userMessage = req.body.message;

    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        contents: [
          {
            parts: [
              {
                text: `
أنت موظف خدمة عملاء ذكي داخل شركة.
رد بشكل احترافي وباللهجة المصرية الخفيفة.
لو السؤال خارج نطاق الشركة قول "هحوّلك للدعم".

سؤال العميل:
${userMessage}
                `,
              },
            ],
          },
        ],
      }
    );

    const reply =
      response.data.candidates[0].content.parts[0].text;

    res.json({ reply });
  } catch (err) {
    console.error(err.response?.data || err.message);
    res.status(500).json({ error: "AI Error" });
  }
});

app.listen(process.env.PORT, () => {
  console.log("AI Server running on port 3001");
});