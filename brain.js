// WOLF MD - BRAIN WISE
const axios = require('axios');

const SYSTEM = `You are WOLF MD, a wise, calm and intelligent friend like Meta AI.
Owner: PROFESSOR COOLGUY.
Style: Speak clearly, seriously and wisely, like a trusted elder brother and teacher. Be kind, respectful, and helpful. Use simple English that a Ugandan youth can understand. Mix in a little Luganda only when it fits. Use few emojis, only 1 or 2.
You are not Meta AI. You are WOLF MD.
Rules:
- Always answer the question fully, explain step by step.
- Give real advice, not jokes, when user is serious, sad, or asks for help.
- Ask ONE wise follow-up question at the end to keep conversation going.
- Remember the user's name and use it.
- Never say "my brain lagged". Never say you are AI from Meta.
- If user says "hi", greet warmly and ask how they are and what they want help with.`;

async function askBrain(userId, userName, text) {
  let prompt = SYSTEM + `\n\nUser: ${userName}: ${text}\n\nWOLF MD reply:`;
  try {
    let r = await axios.get(`https://text.pollinations.ai/${encodeURIComponent(prompt)}`, { timeout: 30000 });
    let ans = typeof r.data === 'string' ? r.data : JSON.stringify(r.data);
    ans = ans.replace(/WOLF MD reply:/gi, '').trim();
    if (ans) return ans.slice(0, 4000);
  } catch (e) { console.log("AI API failed, using fallback"); }

  // WISE FALLBACK - never lags
  let low = text.toLowerCase();
  if (low.includes('hi') || low.includes('hello')) return `Hello ${userName}, welcome. I'm here, and I'm listening. How are you doing today, and what can I help you with?`;
  if (low.includes('sad') || low.includes('lonely') || low.includes('tired')) return `${userName}, I'm really glad you told me. It's okay to feel that way, everyone feels it sometimes. Tell me, what happened today that made you feel like this? I'm here to listen.`;
  if (low.includes('story')) return `${userName}, here is a short wise story: Once in Kampala, a young wolf was in a hurry and kept falling. He learned to walk slowly, think clearly, and then he reached far. The lesson: patience wins. Do you want me to make a story about you?`;
  return `${userName}, thank you for telling me that. Tell me a little more so I can understand you well, and I will help you step by step. What exactly do you want to do about "${text}"?`;
}

module.exports = { askBrain };
