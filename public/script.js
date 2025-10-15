const chatBody = document.getElementById('chat-body');
const userInput = document.getElementById('user-input');
const sendButton = document.getElementById('send-button');

let isChatbotTyping = false;
let typingIntervalId = null;

// Function to append user messages
function displayUserMessage(message) {
    const userMessage = document.createElement('div');
    userMessage.className = 'user-message';
    userMessage.innerText = message;
    chatBody.appendChild(userMessage);
    chatBody.scrollTop = chatBody.scrollHeight;
}

// Function to append chatbot messages
function displayChatbotMessage(message) {
    stopTypingIndicator();

    const chatbotMessage = document.createElement('div');
    chatbotMessage.className = 'chatbot-message';
    chatbotMessage.innerText = message;
    chatBody.appendChild(chatbotMessage);
    chatBody.scrollTop = chatBody.scrollHeight;
}

// Start typing indicator
function displayTypingIndicator() {
    if (isChatbotTyping) return;

    const typingIndicator = document.createElement('div');
    typingIndicator.className = 'chatbot-message typing-indicator';
    typingIndicator.innerText = 'Typing';
    chatBody.appendChild(typingIndicator);
    chatBody.scrollTop = chatBody.scrollHeight;
    isChatbotTyping = true;

    let dotCount = 0;
    typingIntervalId = setInterval(() => {
        dotCount = (dotCount + 1) % 4; // cycles 0-3 dots
        typingIndicator.innerText = 'Typing' + '.'.repeat(dotCount);
        chatBody.scrollTop = chatBody.scrollHeight;
    }, 400);
}

// Stop typing indicator
function stopTypingIndicator() {
    if (!isChatbotTyping) return;

    clearInterval(typingIntervalId);
    const typingIndicator = chatBody.querySelector('.typing-indicator');
    if (typingIndicator) chatBody.removeChild(typingIndicator);
    isChatbotTyping = false;
}

// Send message to backend
async function sendMessage() {
    const message = userInput.value.trim();
    if (!message) return;

    displayUserMessage(message);
    userInput.value = '';

    try {
        displayTypingIndicator();

        // IMPORTANT: Use relative URL (just '/message') - NO http://127.0.0.1:3000
        const response = await fetch('/message', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ prompt: message })
        });

        if (!response.ok) throw new Error(`Error: ${response.status}`);

        const data = await response.json();
        displayChatbotMessage(data.reply || "Sorry, I couldn't understand that.");
    } catch (error) {
        console.error('Error:', error);
        displayChatbotMessage("Oops! Something went wrong. Try again.");
    }
}

// Event listeners
sendButton.addEventListener('click', sendMessage);

userInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        event.preventDefault();
        sendMessage();
    }
});

// Initial bot message
displayChatbotMessage("Hi, I'm a Chat Bot. What can I help you with today?");