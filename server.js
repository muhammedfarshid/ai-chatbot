require('dotenv').config();
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

let conversationHistory = [];

app.post("/api/chat", async (req, res) => {
  const { message } = req.body;

  if (!message || message.trim() === "") {
    return res.status(400).json({ error: "Message cannot be empty." });
  }

  conversationHistory.push({ role: "user", content: message });

  try {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [
          { role: "system", content: "You are a helpful and friendly AI assistant. Keep your answers clear and concise." },
          ...conversationHistory,
        ],
      }),
    });

    const data = await response.json();
    console.log("Groq response:", JSON.stringify(data));
    const assistantMessage = data.choices[0].message.content;

    conversationHistory.push({ role: "assistant", content: assistantMessage });

    res.json({ reply: assistantMessage });
  } catch (error) {
    console.error("Error calling Groq API:", error.message);
    res.status(500).json({ error: "Something went wrong. Please try again." });
  }
});

app.post("/api/clear", (req, res) => {
  conversationHistory = [];
  res.json({ message: "Conversation cleared." });
});

app.listen(PORT, () => {
  console.log(`✅ Chatbot server running at http://localhost:${PORT}`);
});
