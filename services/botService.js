const { callCohereChat } = require("./cohereService");

async function getBotResponse(prompt) {
  try {
    const botReply = await callCohereChat(prompt);
    return botReply;
  } catch (err) {
    console.error("Cohere Chat API call failed:", err.message);
    return "Sorry, I couldn't respond right now. Please try again later.";
  }
}

module.exports = { getBotResponse };
