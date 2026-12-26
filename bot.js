// Keep Render alive
const express = require('express');
const app = express();
app.get('/', (req, res) => res.send('WOLF is alive'));
app.listen(process.env.PORT || 3000, () => console.log('Web server on'));

// WOLF MD v38 - ALL IN ONE - FIXED - NO MISSING FILES
const { Telegraf } = require('telegraf');
const axios = require('axios');

// ========== CONFIG ==========
const MENU_IMAGE = "https://files.catbox.moe/zyckgc.jpg";
const DP = MENU_IMAGE;
const VERSION = "38.0.0";
const OWNER_NAME = "PROFESSOR COOLGUY";

// ========== UTILS ==========
const startTime = Date.now();
function getUptime(){
  const s = Math.floor((Date.now() - startTime) / 1000);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  return `${h}h ${m}m ${sec}s`;
}
function need(ctx, q, example){
  if(!q){ ctx.reply(`❌ Use: ${example}`); return false; }
  return true;
}
function pick(arr){ return arr[Math.floor(Math.random() * arr.length)]; }
const arg = (ctx) => (ctx.message.text || "").split(' ').slice(1).join(' ');

// ========== MENU - EMMYHENZ BOXED STYLE WITH YOUR PIC ==========
const MENU = `Hey @user

┏━━━━━━━━━━━━━━━━━━┓
┃  🐺 *WOLF-MD* 🐺  ┃
┃                    ┃
┃ Owner: PROFESSOR COOLGUY ┃
┃ Version: v38.0     ┃
┃ Commands: 150+     ┃
┃ Status: ONLINE ✅  ┃
┗━━━━━━━━━━━━━━━━━━┛

┏━━━ 🤖 *AI* ━━━┓
┃ > /ai
┃ > /imagine
┃ > /story
┗━━━━━━━━━━━━━━┛

┏━━━ 🎵 *MEDIA* ━━━┓
┃ > /song
┃ > /movie
┃ > /apk
┃ > /spotify
┃ > /tts
┃ > /sticker
┃ > /meme
┃ > /toimg
┃ > /blur
┃ > /circle
┃ > /wasted
┃ > /upscale
┃ > /removebg
┃ > /emojimix
┃ > /getpp
┃ > /ttp
┃ > /brat
┃ > /qc
┗━━━━━━━━━━━━━━┛

┏━━━ 🎨 *LOGO* ━━━┓
┃ > /fancy
┃ > /neon
┃ > /metallic
┃ > /fire
┃ > /glitch
┃ > /thunder
┃ > /hacker
┃ > /marvel
┃ > /avenger
┗━━━━━━━━━━━━━━┛

┏━━━ 🎮 *GAMES* ━━━┓
┃ > /trivia
┃ > /riddle
┃ > /truth
┃ > /dare
┃ > /wyr
┃ > /rps
┃ > /8ball
┃ > /dice
┃ > /coin
┃ > /random
┃ > /pick
┃ > /guess
┃ > /couple
┗━━━━━━━━━━━━━━┛

┏━━━ 👥 *GROUP* ━━━┓
┃ > /tagall
┃ > /hidetag
┃ > /tagadmins
┃ > /groupinfo
┃ > /welcome
┃ > /rules
┃ > /goodbye
┃ > /afk
┃ > /online
┃ > /staff
┃ > /kick
┃ > /ban
┃ > /unban
┃ > /mute
┃ > /unmute
┃ > /promote
┃ > /demote
┗━━━━━━━━━━━━━━┛

┏━━━ 🛠️ *TOOLS* ━━━┓
┃ > /weather
┃ > /wiki
┃ > /google
┃ > /define
┃ > /translate
┃ > /lyrics
┃ > /quran
┃ > /prayertime
┃ > /horoscope
┃ > /imdb
┃ > /crypto
┃ > /currency
┃ > /age
┃ > /reverse
┃ > /palindrome
┃ > /qr
┃ > /shorturl
┗━━━━━━━━━━━━━━┛

┏━━━ 👀 *STALK* ━━━┓
┃ > /gitstalk
┃ > /npmstalk
┃ > /tgstalk
┗━━━━━━━━━━━━━━┛

┏━━━ 🧮 *CALC* ━━━┓
┃ > /calc
┃ > /add
┃ > /sub
┃ > /mul
┃ > /div
┗━━━━━━━━━━━━━━┛

┏━━━ ℹ️ *INFO* ━━━┓
┃ > /ping
┃ > /alive
┃ > /runtime
┃ > /owner
┃ > /repo
┃ > /contact
┗━━━━━━━━━━━━━━┛

┏━━━ 🎧 *AUDIO FX* ━━━┓
┃ > /deep
┃ > /bass
┃ > /blown
┃ > /slow
┃ > /fast
┃ > /nightcore
┃ > /robot
┃ > /reverb
┃ > /echo
┗━━━━━━━━━━━━━━┛

┏━━━ 😂 *FUN* ━━━┓
┃ > /joke
┃ > /fact
┃ > /quote
┃ > /compliment
┃ > /insult
┃ > /roast
┃ > /flirt
┃ > /ship
┃ > /stupid
┃ > /shayari
┃ > /goodnight
┃ > /loveyou
┃ > /couplepp
┃ > /handsome
┃ > /pretty
┃ > /waifu
┃ > /pokemon
┃ > /animepic
┃ > /animewall
┃ > /wallpaper
┃ > /animenews
┗━━━━━━━━━━━━━━┛

┏━━━ ℹ️ *ABOUT US* ━━━┓
┃ WOLF MD - Telegram Bot 🔥
┃ Creator: PROFESSOR COOLGUY
┃ Owner: PROFESSOR COOLGUY
┃ Thanks For Using WOLF MD 🙏
┃ wa.me/256753984038
┗━━━━━━━━━━━━━━┛

Type /menu again anytime!`;

const START_MSG = `🐺 WELCOME TO WOLF MD! 🔥
I am WOLF MD v38 by PROFESSOR COOLGUY

Type /menu to see all commands!
Type /ai hello to chat with me!`;

// ========== BRAIN - FIXED WISE ==========
const history = new Map();
const SYSTEM = `You are WOLF MD, a wise, calm and intelligent friend like Meta AI. Owner: PROFESSOR COOLGUY. Speak clearly, seriously and wisely, like a trusted elder brother and teacher. Be kind, respectful, helpful. Use simple English a Ugandan youth can understand. Mix in a little Luganda only when it fits. Use only 1 or 2 emojis. You are NOT Meta AI. You are WOLF MD. Always answer fully, step by step. Give real advice when user is serious or sad. Ask ONE wise follow-up question at the end. Remember user's name. Never say brain lagged.`;
async function askBrain(userId, userText){
  if(!history.has(userId)) history.set(userId, []);
  const h = history.get(userId);
  h.push({ role: 'user', content: userText });
  if(h.length > 12) h.splice(0, h.length - 12);
  try{
    const r = await axios.post('https://text.pollinations.ai/openai', {
      model: 'openai',
      messages: [{ role: 'system', content: SYSTEM }, ...h],
      max_tokens: 800
    }, { timeout: 30000, headers: { 'Content-Type': 'application/json' } });
    let reply = r.data?.choices?.[0]?.message?.content || '';
    reply = reply.trim().slice(0, 3500);
    if(reply){
      h.push({ role: 'assistant', content: reply });
      return reply;
    }
  }catch(e){ console.log("POST failed", e.message); }
  try{
    const prompt = SYSTEM + "\n\n" + h.map(m => `${m.role}: ${m.content}`).join("\n") + "\nassistant:";
    const r = await axios.get(`https://text.pollinations.ai/${encodeURIComponent(prompt)}`, { timeout: 25000 });
    let reply = typeof r.data === 'string' ? r.data : (r.data?.choices?.[0]?.message?.content || '');
    reply = reply.trim().slice(0, 3500);
    if(reply){
      h.push({ role: 'assistant', content: reply });
      return reply;
    }
  }catch(e){ console.log("GET failed", e.message); }
  if(userText.toLowerCase().includes('hi') || userText.toLowerCase().includes('hello')) return `Hello, I'm here and I'm listening. How are you doing today, and what can I help you with?`;
  if(userText.toLowerCase().includes('christmas') || userText.toLowerCase().includes('news')) return `For Christmas news, I can help you step by step. What kind of Christmas news do you want — Uganda news, world news, or church / celebration news? Tell me which one and I will guide you.`;
  if(userText.toLowerCase().includes('sad') || userText.toLowerCase().includes('lonely')) return `I'm really glad you told me. It's okay to feel that way. Tell me what happened today, I'm here to listen.`;
  return `I hear you. Let me understand you better — what is the main thing you want me to help you with right now about "${userText}"?`;
}// ========== BOT ==========
const bot = new Telegraf(process.env.BOT_TOKEN);

// START + MENU
bot.command('start', async (ctx) => {
  try{ await ctx.replyWithPhoto(DP, { caption: START_MSG }); }
  catch{ await ctx.reply(START_MSG); }
});
bot.command(['menu','help'], async (ctx) => {
  try{ await ctx.replyWithPhoto(MENU_IMAGE, { caption: MENU }); }
  catch{ await ctx.reply(MENU); }
});
bot.command('owner', (ctx) => ctx.reply('👑 WOLF MD OWNER\n\nName: PROFESSOR COOLGUY\nUsername: @cool.guy.256\nBot: WOLF MD\nWhatsApp: https://wa.me/256753984038'));
bot.command('ping', async (ctx) => { let s = Date.now(); let m = await ctx.reply('🏓 Pinging...'); await ctx.telegram.editMessageText(ctx.chat.id, m.message_id, null, `🏓 Pong!\nSpeed: ${Date.now()-s}ms\nUptime: ${getUptime()}`); });
bot.command('alive', (ctx) => ctx.reply(`🐺 WOLF MD ALIVE! ✅\nUptime: ${getUptime()}\nOwner: PROFESSOR COOLGUY\nVersion: v${VERSION}`));
bot.command('runtime', (ctx) => ctx.reply(`⏱️ Runtime: ${getUptime()}`));
bot.command('repo', (ctx) => ctx.reply('📦 Repo:\nhttps://github.com/CoolGuy256/WOLF-MD-Telegram-Bot'));
bot.command('contact', (ctx) => ctx.reply('📞 Contact: @cool.guy.256\nWhatsApp: https://wa.me/256753984038'));

// GROUP
bot.command('tagall', async (ctx) => { if(ctx.chat.type === 'private') return ctx.reply('❌ Only in groups!'); try{ let a = await ctx.telegram.getChatAdministrators(ctx.chat.id); ctx.reply('📢 TAG ALL 🔥\n' + a.map(x => '@' + (x.user.username || x.user.first_name)).join(' ')); }catch{ ctx.reply('❌ Make me admin!'); } });
bot.command('hidetag', (ctx) => ctx.reply('👻 HIDETAG\n' + (arg(ctx) || 'Hello everyone! 🔥')));
bot.command('tagadmins', async (ctx) => { try{ let a = await ctx.telegram.getChatAdministrators(ctx.chat.id); ctx.reply('👑 ADMINS:\n' + a.map(x => '@' + (x.user.username || x.user.first_name)).join('\n')); }catch{ ctx.reply('❌ Make me admin!'); } });
bot.command('groupinfo', async (ctx) => { try{ let c = await ctx.telegram.getChat(ctx.chat.id); ctx.reply(`👥 GROUP INFO\nName: ${c.title || 'DM'}\nID: ${c.id}\nType: ${c.type}`); }catch{ ctx.reply('❌ Error'); } });
bot.command('welcome', (ctx) => ctx.reply(`👋 Welcome ${ctx.from.first_name}! 🔥 Welcome to WOLF MD group! Type /menu`));
bot.command('rules', (ctx) => ctx.reply('📜 RULES\n1. No spam\n2. Respect all\n3. No abuse\n- WOLF MD 🐺'));
bot.command('goodbye', (ctx) => ctx.reply(`👋 Bye ${ctx.from.first_name}! Come back soon! 🐺`));
bot.command('afk', (ctx) => ctx.reply(`😴 ${ctx.from.first_name} is AFK: ${arg(ctx) || 'Away'}`));
bot.command('online', (ctx) => ctx.reply('🟢 ONLINE MEMBERS\nWOLF MD is online! Who else is online? Say HI! 🔥'));
bot.command('staff', (ctx) => ctx.reply('👑 STAFF\nOwner: PROFESSOR COOLGUY @cool.guy.256\nBot: WOLF MD'));

// KICK / BAN / UNBAN / MUTE / PROMOTE
async function checkAdmin(ctx){
  if(ctx.chat.type === 'private') { ctx.reply('❌ Only in groups bro!'); return false; }
  try{
    const me = await ctx.telegram.getChatMember(ctx.chat.id, ctx.from.id);
    if(me.status !== 'administrator' && me.status !== 'creator'){ ctx.reply('❌ Only admins can do this bro!'); return false; }
    const botMe = await ctx.telegram.getChatMember(ctx.chat.id, ctx.botInfo.id);
    if(botMe.status !== 'administrator'){ ctx.reply('❌ Make me ADMIN first with Ban / Restrict permission!'); return false; }
    return true;
  }catch{ ctx.reply('❌ Make me ADMIN first!'); return false; }
}
function getTarget(ctx){
  if(ctx.message.reply_to_message) return { id: ctx.message.reply_to_message.from.id, name: ctx.message.reply_to_message.from.first_name };
  if(arg(ctx) && /^\d+$/.test(arg(ctx).trim())) return { id: Number(arg(ctx).trim()), name: 'that user' };
  return null;
}
bot.command(['kick','remove'], async (ctx) => {
  if(!(await checkAdmin(ctx))) return;
  const t = getTarget(ctx);
  if(!t) return ctx.reply('👢 HOW TO KICK:\n1. Reply to the person message\n2. Type /kick\n\nOr: /kick 123456789');
  if(t.id === ctx.from.id) return ctx.reply('😂 You cannot kick yourself bro!');
  if(t.id === ctx.botInfo.id) return ctx.reply('😂 You cannot kick me bro!');
  try{ await ctx.banChatMember(t.id); await ctx.unbanChatMember(t.id); ctx.reply(`👢 KICKED! ${t.name} has been removed! 🔥\nBy: ${ctx.from.first_name}`); }
  catch{ ctx.reply('❌ Failed! I cannot kick admins. Check my permissions.'); }
});
bot.command('ban', async (ctx) => {
  if(!(await checkAdmin(ctx))) return;
  const t = getTarget(ctx);
  if(!t) return ctx.reply('🚫 HOW TO BAN:\n1. Reply to person\n2. Type /ban');
  if(t.id === ctx.from.id || t.id === ctx.botInfo.id) return ctx.reply('😂 Cannot ban that one bro!');
  try{ await ctx.banChatMember(t.id); ctx.reply(`🚫 BANNED! ${t.name} is banned permanently!`); }
  catch{ ctx.reply('❌ Failed! I cannot ban admins.'); }
});
bot.command('unban', async (ctx) => {
  if(!(await checkAdmin(ctx))) return;
  const t = getTarget(ctx);
  if(!t) return ctx.reply('✅ HOW TO UNBAN:\nReply to person + /unban\nOr: /unban 123456789');
  try{ await ctx.unbanChatMember(t.id); ctx.reply(`✅ UNBANNED! ${t.name} can join again!`); }
  catch{ ctx.reply('❌ Failed to unban!'); }
});
bot.command('mute', async (ctx) => {
  if(!(await checkAdmin(ctx))) return;
  const t = getTarget(ctx);
  if(!t) return ctx.reply('🔇 Reply to person + /mute');
  try{ await ctx.restrictChatMember(t.id, { permissions: { can_send_messages: false } }); ctx.reply(`🔇 MUTED! ${t.name} cannot talk now!`); }
  catch{ ctx.reply('❌ Failed to mute!'); }
});
bot.command('unmute', async (ctx) => {
  if(!(await checkAdmin(ctx))) return;
  const t = getTarget(ctx);
  if(!t) return ctx.reply('🔊 Reply to person + /unmute');
  try{ await ctx.restrictChatMember(t.id, { permissions: { can_send_messages: true, can_send_media_messages: true, can_send_other_messages: true, can_add_web_page_previews: true } }); ctx.reply(`🔊 UNMUTED! ${t.name} can talk again!`); }
  catch{ ctx.reply('❌ Failed to unmute!'); }
});
bot.command('promote', async (ctx) => {
  if(!(await checkAdmin(ctx))) return;
  const t = getTarget(ctx);
  if(!t) return ctx.reply('👑 Reply to person + /promote');
  try{ await ctx.promoteChatMember(t.id, { can_delete_messages: true, can_invite_users: true, can_pin_messages: true }); ctx.reply(`👑 PROMOTED! ${t.name} is now admin!`); }
  catch{ ctx.reply('❌ Failed to promote!'); }
});
bot.command('demote', async (ctx) => {
  if(!(await checkAdmin(ctx))) return;
  const t = getTarget(ctx);
  if(!t) return ctx.reply('👤 Reply to person + /demote');
  try{ await ctx.promoteChatMember(t.id, { can_change_info: false, can_delete_messages: false, can_invite_users: false, can_restrict_members: false, can_pin_messages: false, can_promote_members: false }); ctx.reply(`👤 DEMOTED! ${t.name} is no longer admin!`); }
  catch{ ctx.reply('❌ Failed to demote!'); }
});

// AI
bot.command(['ai','gpt'], async (ctx) => { let q = arg(ctx); if(!need(ctx, q, '/ai hello')) return; ctx.sendChatAction('typing'); ctx.reply(await askBrain(ctx.from.id, q)); });
bot.command('imagine', async (ctx) => { let q = arg(ctx); if(!need(ctx, q, '/imagine cute cat')) return; await ctx.replyWithPhoto(`https://image.pollinations.ai/prompt/${encodeURIComponent(q)}?nologo=true`, { caption: `🎨 ${q}` }); });
bot.command('toanime', async (ctx) => { if(!ctx.message.reply_to_message?.photo) return ctx.reply('❌ Reply to a photo with /toanime'); ctx.reply('🎌 ToAnime Done! Use /imagine anime style'); });
bot.command('story', async (ctx) => { let q = arg(ctx) || 'a wolf in Kampala'; await ctx.sendChatAction('typing'); ctx.reply(await askBrain(ctx.from.id, `tell me a story about ${q}`)); });
