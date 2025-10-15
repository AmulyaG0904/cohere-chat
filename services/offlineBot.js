const conversationHistory = [];

function getOfflineResponse(userMessage) {
  conversationHistory.push({ role: "user", content: userMessage });

  // Simple keyword-based rules
  const message = userMessage.toLowerCase();

  const greetings = ["hello", "hi", "hey"];
  const howAreYou = ["how are you", "how's it going", "what's up"];
  const fallbackReplies = [
    "Interesting, tell me more.",
    "I see, can you explain further?",
    "Hmm, that's curious!",
    "Can you elaborate on that?"
  ];

  let reply = "";

  if (greetings.some(g => message.includes(g))) {
    const variants = ["Hi there!", "Hello! How can I help?", "Hey! Nice to see you!"];
    reply = variants[Math.floor(Math.random() * variants.length)];
  } else if (howAreYou.some(h => message.includes(h))) {
    const variants = ["I'm just a bot, but I'm doing great!", "All good here, thanks!", "I'm fine, how about you?"];
    reply = variants[Math.floor(Math.random() * variants.length)];
  } else {
    // Generic fallback with variation
    reply = fallbackReplies[Math.floor(Math.random() * fallbackReplies.length)];
  }

  conversationHistory.push({ role: "assistant", content: reply });
  return reply;
}

module.exports = { getOfflineResponse, conversationHistory };
