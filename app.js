const express = require("express");
const path = require("path");
const dotenv = require("dotenv");
dotenv.config();

const { getBotResponse } = require("./services/botService");

const app = express();

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Health check
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, 'frontend', 'index.html'));
});

// Chat endpoint
app.post("/message", async (req, res) => {
  const { prompt } = req.body;

  if (!prompt || prompt.trim() === "") {
    return res.status(400).json({ reply: "Prompt is required" });
  }

  try {
    const botReply = await getBotResponse(prompt);
    res.json({ reply: botReply });
  } catch (err) {
    console.error(err);
    res.status(500).json({ reply: "Sorry, something went wrong!" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});