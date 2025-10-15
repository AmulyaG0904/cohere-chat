// controllers/messageController.js
const { getBotResponse } = require("../services/botService");

async function handleMessage(req, res) {
  try {
    const userMessage = req.body.message;
    if (!userMessage) {
      return res.status(400).json({ error: "Message is required." });
    }

    // Get response from the bot (OpenAI -> Cohere -> Offline)
    const botReply = await getBotResponse(userMessage);

    return res.json({ reply: botReply });

  } catch (error) {
    console.error("Error handling message:", error.message);
    return res.status(500).json({ reply: "Something went wrong. Please try again later." });
  }
}

module.exports = { handleMessage };
