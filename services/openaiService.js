// services/cohereService.js
const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));
const dotenv = require("dotenv");
dotenv.config();

// Temporary check: confirm API keys are loaded
console.log("OpenAI API Key:", process.env.OPENAI_API_KEY ? "Loaded" : "Undefined");
console.log("Cohere API Key:", process.env.COHERE_API_KEY ? "Loaded" : "Undefined");


const COHERE_API_KEY = process.env.COHERE_API_KEY;

async function callCohere(prompt) {
  try {
    const res = await fetch("https://api.cohere.ai/generate", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${COHERE_API_KEY}`,
        "Content-Type": "application/json",
        "Cohere-Version": "2023-12-28",
      },
      body: JSON.stringify({
        model: "command-xlarge-nightly",
        prompt: prompt,
        max_tokens: 150,
        temperature: 0.7
      }),
    });

    const data = await res.json();
    return data.generations[0].text.trim();

  } catch (error) {
    console.error("Cohere API error:", error.message);
    return "Sorry, I can't respond right now. Please try later!";
  }
}

module.exports = { callCohere };
