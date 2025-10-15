// cohereService.js
const fetch = (...args) => import('node-fetch').then(({ default: fetch }) => fetch(...args));
const dotenv = require("dotenv");
dotenv.config();

const COHERE_API_KEY = process.env.COHERE_API_KEY;
console.log("Loaded Cohere API Key:", COHERE_API_KEY ? "YES" : "NO");

async function callCohereChat(userMessage) {
  console.log("Sending prompt to Cohere Chat API:", userMessage);

  try {
    const requestBody = {
      model: "command-r-08-2024",  // Current available model (alternative: command-a-03-2025 for best performance)
      message: userMessage,
      max_tokens: 200,
      temperature: 0.7
    };
    
    console.log("Request body:", JSON.stringify(requestBody, null, 2));

    const response = await fetch("https://api.cohere.ai/v1/chat", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${COHERE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(requestBody),
    });

    console.log("Response status:", response.status);
    console.log("Response headers:", JSON.stringify([...response.headers.entries()]));

    const data = await response.json();
    console.log("Full Cohere Chat API response:", JSON.stringify(data, null, 2));

    // Check for API errors
    if (!response.ok) {
      console.error("API returned error status:", response.status);
      console.error("Error message:", data.message || JSON.stringify(data));
      return `API Error: ${data.message || 'Unknown error'}`;
    }

    // Check for error in response body
    if (data.message && typeof data.message === 'string' && data.message.includes("invalid")) {
      console.error("Cohere API Error:", data.message);
      return `Request Error: ${data.message}`;
    }

    // Cohere v1/chat returns the response in data.text
    if (data.text) {
      console.log("Successfully extracted response text");
      return data.text.trim();
    }

    // If no text field, log what we got
    console.error("Unexpected response structure. Available fields:", Object.keys(data));
    return "Sorry, I couldn't generate a response. Unexpected API response format.";

  } catch (error) {
    console.error("Error calling Cohere Chat API:");
    console.error("Error name:", error.name);
    console.error("Error message:", error.message);
    console.error("Error stack:", error.stack);
    return "Sorry, I couldn't respond right now. Please try again later.";
  }
}

module.exports = { callCohereChat };