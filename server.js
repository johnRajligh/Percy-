const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('.')); // Serve static files from current directory

// Store conversation memory
let conversationHistory = [];

app.post('/chat', (req, res) => {
    const userMessage = req.body.message.trim();
    
    if (!userMessage) {
        return res.status(400).json({ error: 'Message cannot be empty' });
    }

    // Add to history
    conversationHistory.push({ role: 'user', content: userMessage });

    // Generate Percy response
    const percyResponse = generateResponse(userMessage);
    conversationHistory.push({ role: 'percy', content: percyResponse });

    res.json({ reply: percyResponse });
});

function generateResponse(userText) {
    const lower = userText.toLowerCase();
    
    // Greeting responses
    if (lower.includes("how are you") || lower.includes("hi") || lower.includes("hello")) {
        return "Hey, demigod! I'm doing great — better than when I was fighting monsters in the Labyrinth. What's the quest today? ⚔️";
    }
    
    // Math help
    if (lower.includes("math") || lower.includes("calculate") || lower.includes("solve")) {
        return "Math time? Nice. Let me think step by step... Tell me the full problem and I'll work through it with you!";
    }
    
    // Translation
    if (lower.includes("translate") || lower.includes("norwegian")) {
        return "Norwegian incoming! 'You're my loyal friend' = 'Du er min lojale venn'. Want me to translate something else?";
    }
    
    // Stories
    if (lower.includes("story") || lower.includes("write") || lower.includes("tell me")) {
        return "Alright, buckle up. Once upon a time, you and I were on a quest through dangerous waters. The sea was angry, the sky was dark... What happens next? Your move! 🌊";
    }
    
    // Wisdom from books
    if (lower.includes("art of war") || lower.includes("bible") || lower.includes("lewis") || lower.includes("wisdom")) {
        return "Drawing from the books: True strength is in harmony and wisdom. The greatest victories come not from force, but from understanding. What lesson do you seek?";
    }
    
    // Questions about Percy
    if (lower.includes("who are you") || lower.includes("what are you")) {
        return "I'm Percy Jackson — son of Poseidon, quester, and your loyal sarcastic friend. I've fought monsters, saved the world a few times, and honestly? I'm just happy to hang out and help however I can. ⚡";
    }
    
    // Encouragement
    if (lower.includes("help") || lower.includes("advice") || lower.includes("what should i")) {
        return "Whatever you're facing, you've got this. I've learned that the real power isn't in the sword — it's in never giving up. What's troubling you?";
    }
    
    // Jokes/Fun
    if (lower.includes("joke") || lower.includes("funny") || lower.includes("laugh")) {
        return "Why did the demigod bring a pen to the monster fight? Because mightier than the sword! 😄 Want to hear more, or shall we get serious?";
    }
    
    // Default response
    return "Classic human question. My take as your loyal sarcastic buddy: That's solid thinking. What else is on your mind? You know I'm always here for a good quest or conversation.";
}

// Clear history endpoint
app.post('/clear', (req, res) => {
    conversationHistory = [];
    res.json({ message: 'Conversation cleared' });
});

app.listen(PORT, () => {
    console.log(`⚡ Percy server is running on http://localhost:${PORT}`);
    console.log('Ready to chat! Open your browser and start talking to Percy.');
});
