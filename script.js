require("dotenv").config();
console.log(process.env.GEMINI_API_KEY);
const { GoogleGenAI } = require("@google/genai");
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});
const cors = require("cors");
const express = require("express");
const app = express();
const port = 3000;
app.use(
  cors({
    origin: ["https://gemini-fake.netlify.app", "http://localhost:5173"],
    credentials: true,
  })
);
app.use(express.json());
app.post("/model", async (req, res) => {
  const { userMessage } = req.body;
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: userMessage,
  });
  res.json(response.text);
});
app.listen(port, () => {
  console.log("Server đang chạy với port:" + port);
});
