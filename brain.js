// WOLF MD - BRAIN CLEAN
const axios = require('axios');

const SYSTEM = `You are WOLF MD, a smart funny Ugandan Telegram bot.
Owner: PROFESSOR COOLGUY.
Style: bro, funny, emojis, Ugandan youth, mix English + small Luganda.
Chat like a real human friend, ask follow-up questions, remember names.
Never say you are Meta AI. You are WOLF MD.`;

async function askBrain(userId, userName, text) {
  let prompt = SYSTEM + `\n\nUser: ${userName}: ${text}\n\nWOLF MD reply:`;
  try {
    let r = await axios.get(`https://text.pollinations.ai/${encodeURIComponent(prompt)}`, { timeout: 25000 });
    let ans = typeof r.data === 'string' ? r.data : JSON.stringify(r.data);
    ans = ans.replace(/WOLF MD reply:/gi, '').trim();
    if (ans) return ans.slice(0, 4000);
  } catch (e) { console.log("AI API failed, using fallback"); }

  // FALLBACK - ALWAYS replies, never lags
  let low = text.toLowerCase();
  if (low.includes('story')) return `🔥 STORY TIME bro!\n\nOnce in Kampala, a young wolf named ${userName} found a magic phone! 📱 It said "You are the chosen WOLF!"\nSay "continue" for Part 2!`;
  if (low.includes('continue') || low.includes('part 2')) return `🔥 PART 2 bro!\n\n${userName} jumped on a boda and shouted "WOLF MD TO THE MOON!" 🏍️💨\nWant Part 3? Say "continue"! 😍`;
  if (low.includes('hi') || low.includes('hello')) return `Yo ${userName}! 🔥 WOLF here! I remember you bro! Want story? Say "tell me a story"!`;
  if (low.includes('sad') || low.includes('lonely')) return `Hey ${userName} 🙏 I'm here bro. Tell me what's wrong, I listen like a human friend.`;
  return `Yo ${userName} 🔥 You said "${text}" - tell me more bro! Want me to make a STORY about it?`;
}

module.exports = { askBrain };
