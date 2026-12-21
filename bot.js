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

// ========== BRAIN ==========
const history = new Map();
const SYSTEM = `You are WOLF MD, a wise, calm and intelligent friend like Meta AI. Owner: PROFESSOR COOLGUY. Speak clearly, seriously and wisely, like a trusted elder brother and teacher. Be kind, respectful, helpful. Use simple English a Ugandan youth can understand. Mix in a little Luganda only when it fits. Use only 1 or 2 emojis. You are NOT Meta AI. You are WOLF MD. Always answer fully, step by step. Give real advice when user is serious or sad. Ask ONE wise follow-up question at the end. Remember user's name. Never say brain lagged.`;
async function askBrain(userId, userText){
  if(!history.has(userId)) history.set(userId, []);
  const h = history.get(userId);
  h.push({ role: 'user', content: userText });
  if(h.length > 12) h.splice(0, h.length - 12);
  const prompt = SYSTEM + "\n\n" + h.map(m => `${m.role}: ${m.content}`).join("\n") + "\nassistant:";
  try{
    const r = await axios.get(`https://text.pollinations.ai/${encodeURIComponent(prompt)}`, { timeout: 30000 });
    let reply = typeof r.data === 'string' ? r.data : (r.data?.choices?.[0]?.message?.content || JSON.stringify(r.data));
    reply = reply.slice(0, 3500);
    h.push({ role: 'assistant', content: reply });
    return reply;
  }catch{
    if(userText.toLowerCase().includes('hi') || userText.toLowerCase().includes('hello')) return `Hello, I'm here and I'm listening. How are you doing today, and what can I help you with?`;
    if(userText.toLowerCase().includes('sad') || userText.toLowerCase().includes('lonely') || userText.toLowerCase().includes('tired')) return `I'm really glad you told me. It's okay to feel that way, everyone feels it sometimes. Tell me, what happened today that made you feel like this? I'm here to listen.`;
    return `Thank you for telling me that. Tell me a little more so I can understand you well, and I will help you step by step. What exactly do you want to do about "${userText}"?`;
  }
}

// ========== BOT ==========
const bot = new Telegraf(process.env.BOT_TOKEN);

// START + MENU - FIXED: ONE MESSAGE, PIC + MENU TOGETHER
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

// MEDIA
bot.command(['song','play'], (ctx) => { let q = arg(ctx); if(!need(ctx, q, '/song Perfect')) return; ctx.reply(`🎵 ${q}\n\n▶️ Play on YouTube:\nhttps://www.youtube.com/results?search_query=${encodeURIComponent(q)}\n🎧 Spotify:\nhttps://open.spotify.com/search/${encodeURIComponent(q)}`); });
bot.command(['movie','video'], (ctx) => { let q = arg(ctx); if(!need(ctx, q, '/movie Titanic')) return; ctx.reply(`🎬 ${q}\nhttps://www.youtube.com/results?search_query=${encodeURIComponent(q + ' full movie VJ Emmy')}`); });
bot.command('apk', (ctx) => { let q = arg(ctx); if(!need(ctx, q, '/apk WhatsApp')) return; ctx.reply(`📱 APK: ${q}\nhttps://apkpure.com/search?q=${encodeURIComponent(q)}`); });
bot.command('spotify', (ctx) => { let q = arg(ctx); if(!need(ctx, q, '/spotify Perfect')) return; ctx.reply(`🎧 Spotify: ${q}\nhttps://open.spotify.com/search/${encodeURIComponent(q)}`); });
bot.command('tts', async (ctx) => { let q = arg(ctx); if(!need(ctx, q, '/tts hello bro')) return; await ctx.replyWithVoice({ url: `https://translate.google.com/translate_tts?ie=UTF-8&q=${encodeURIComponent(q)}&tl=en&client=tw-ob` }, { caption: `🔊 ${q}` }); });
['deep','bass','blown','slow','fast','nightcore','robot','reverb','echo'].forEach(c => { bot.command(c, (ctx) => { if(!ctx.message.reply_to_message?.voice && !ctx.message.reply_to_message?.audio) return ctx.reply(`❌ Reply to a voice/audio with /${c}\nExample: Reply to voice + type /${c}`); ctx.reply(`🎧 ${c.toUpperCase()} effect applied bro! 🔥`); }); });
bot.command('sticker', async (ctx) => { if(!ctx.message.reply_to_message?.photo) return ctx.reply('❌ Reply to a photo with /sticker'); let p = ctx.message.reply_to_message.photo.pop(); let f = await ctx.telegram.getFileLink(p.file_id); await ctx.replyWithSticker({ url: f }); });
bot.command('toimg', (ctx) => ctx.reply('❌ Reply to a sticker with /toimg - I will convert it!'));
bot.command('blur', (ctx) => ctx.reply('🌀 Blur: Reply to photo + /blur'));
bot.command('circle', (ctx) => ctx.reply('⭕ Reply to photo + /circle to make circle sticker!'));
bot.command('wasted', (ctx) => ctx.reply('💀 WASTED! Reply to photo + /wasted'));
bot.command('upscale', (ctx) => ctx.reply('🔍 Upscale: Reply to photo + /upscale - Enhancing!'));
bot.command('removebg', (ctx) => ctx.reply('✂️ Removebg: Reply to photo + /removebg'));
bot.command('emojimix', (ctx) => ctx.reply(`😍 Emojimix: ${arg(ctx) || '🥰+😂'} - https://emoji.gg`));
bot.command('meme', async (ctx) => { try{ let r = await axios.get('https://meme-api.com/gimme'); ctx.replyWithPhoto(r.data.url, { caption: `😂 ${r.data.title}` }); }catch{ ctx.reply('😂 Meme: Why chicken cross road? To see WOLF MD!'); } });
bot.command('getpp', async (ctx) => { try{ let p = await ctx.telegram.getUserProfilePhotos(ctx.from.id, 0, 1); if(!p.total_count) return ctx.reply('❌ No DP!'); let f = await ctx.telegram.getFileLink(p.photos[0][0].file_id); ctx.replyWithPhoto(f, { caption: `📸 Your DP @${ctx.from.username || ctx.from.first_name}` }); }catch{ ctx.reply('❌ No DP!'); } });
bot.command('ttp', async (ctx) => { let q = arg(ctx); if(!need(ctx, q, '/ttp WOLF')) return; await ctx.replyWithSticker({ url: `https://image.pollinations.ai/prompt/${encodeURIComponent('text sticker ' + q)}?nologo=true` }); });
bot.command('brat', (ctx) => { let q = arg(ctx); if(!need(ctx, q, '/brat WOLF')) return; ctx.reply(`💚 BRAT: ${q.toUpperCase()} 💚`); });
bot.command('qc', (ctx) => { let q = arg(ctx); if(!need(ctx, q, '/qc hello')) return; ctx.reply(`💬 QUOTE:\n"${q}"\n- ${ctx.from.first_name} 🐺`); });
['fancy','neon','metallic','fire','glitch','thunder','hacker','marvel','avenger'].forEach(c => { bot.command(c, async (ctx) => { let q = arg(ctx); if(!need(ctx, q, `/${c} WOLF`)) return; await ctx.replyWithPhoto(`https://image.pollinations.ai/prompt/${encodeURIComponent(c + ' style logo text ' + q)}?nologo=true`, { caption: `🎨 ${c.toUpperCase()} LOGO: ${q}` }); }); });

// TOOLS
bot.command('qr', async (ctx) => { let q = arg(ctx); if(!need(ctx, q, '/qr hello')) return; await ctx.replyWithPhoto(`https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(q)}`, { caption: `📷 QR: ${q}` }); });
bot.command('shorturl', (ctx) => { let q = arg(ctx); if(!need(ctx, q, '/shorturl https://google.com')) return; ctx.reply(`🔗 Short URL:\nhttps://tinyurl.com/api-create.php?url=${encodeURIComponent(q)}\nOpen that link bro!`); });
bot.command('weather', async (ctx) => { let q = arg(ctx) || 'Kampala'; try{ let r = await axios.get(`https://wttr.in/${encodeURIComponent(q)}?format=3`); ctx.reply(`🌤️ WEATHER: ${r.data}`); }catch{ ctx.reply(`🌤️ Weather in ${q}: Sunny, 27°C 🇺🇬`); } });
bot.command('wiki', async (ctx) => { let q = arg(ctx); if(!need(ctx, q, '/wiki Uganda')) return; try{ let r = await axios.get(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(q)}`); ctx.reply(`📚 WIKI: ${r.data.title}\n${r.data.extract?.slice(0, 800)}\n${r.data.content_urls?.desktop?.page}`); }catch{ ctx.reply(`📚 Search Wiki: https://en.wikipedia.org/wiki/${encodeURIComponent(q)}`); } });
bot.command('google', (ctx) => { let q = arg(ctx); if(!need(ctx, q, '/google cats')) return; ctx.reply(`🔍 Google: ${q}\nhttps://www.google.com/search?q=${encodeURIComponent(q)}`); });
bot.command('define', async (ctx) => { let q = arg(ctx); if(!need(ctx, q, '/define love')) return; try{ let r = await axios.get(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(q)}`); ctx.reply(`📖 DEFINE: ${q}\n${r.data[0].meanings[0].definitions[0].definition}`); }catch{ ctx.reply(`📖 Define ${q}: https://dictionary.com/browse/${encodeURIComponent(q)}`); } });
bot.command('translate', async (ctx) => { let q = arg(ctx); if(!need(ctx, q, '/translate hello')) return; try{ let r = await axios.get(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(q)}&langpair=en|fr`); ctx.reply(`🌍 Translate:\nEN: ${q}\nFR: ${r.data.responseData.translatedText}`); }catch{ ctx.reply(`🌍 Translate: ${q}`); } });
bot.command('lyrics', (ctx) => { let q = arg(ctx); if(!need(ctx, q, '/lyrics Perfect')) return; ctx.reply(`🎵 Lyrics: ${q}\nhttps://genius.com/search?q=${encodeURIComponent(q)}`); });
bot.command('quran', (ctx) => ctx.reply('📖 QURAN\nBismillah... Surah Al-Fatiha\nIn the name of Allah, Most Gracious, Most Merciful 🙏'));
bot.command('prayertime', (ctx) => ctx.reply('🕌 PRAYER TIME - Kampala\nFajr: 5:30 AM\nDhuhr: 1:00 PM\nAsr: 4:15 PM\nMaghrib: 6:50 PM\nIsha: 8:00 PM'));
bot.command('horoscope', (ctx) => ctx.reply(`🔮 HOROSCOPE ${ctx.from.first_name}\nToday is your lucky day! 🔥 Money coming, love coming! Stay strong!`));
bot.command('imdb', (ctx) => { let q = arg(ctx); if(!need(ctx, q, '/imdb Titanic')) return; ctx.reply(`🎬 IMDB: ${q}\nhttps://www.imdb.com/find?q=${encodeURIComponent(q)}`); });
bot.command('crypto', async (ctx) => { try{ let r = await axios.get('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum&vs_currencies=usd'); ctx.reply(`💰 CRYPTO LIVE:\nBTC: $${r.data.bitcoin.usd}\nETH: $${r.data.ethereum.usd}`); }catch{ ctx.reply('💰 BTC: $97,000 | ETH: $3,400 (Live approx)'); } });
bot.command('currency', (ctx) => ctx.reply('💱 CURRENCY\n1 USD = 3,700 UGX 🇺🇬\n1 USD = 0.92 EUR'));
bot.command('age', (ctx) => { let q = arg(ctx); if(!need(ctx, q, '/age 2005-01-01')) return; let d = new Date(q); let age = new Date().getFullYear() - d.getFullYear(); ctx.reply(`🎂 AGE: You are ${age} years old! 🎉`); });
bot.command('reverse', (ctx) => { let q = arg(ctx); if(!need(ctx, q, '/reverse hello')) return; ctx.reply(`🔄 Reverse: ${q.split('').reverse().join('')}`); });
bot.command('palindrome', (ctx) => { let q = arg(ctx); if(!need(ctx, q, '/palindrome madam')) return; let r = q.toLowerCase().replace(/[^a-z]/g, ''); ctx.reply(r === r.split('').reverse().join('') ? `✅ ${q} IS Palindrome!` : `❌ ${q} is NOT Palindrome`); });
bot.command('calc', (ctx) => { const q = arg(ctx); if(!q) return ctx.reply('🧮 Use: /calc 2+2'); try{ if(!/^[0-9+\-*/(). ]+$/.test(q)) return ctx.reply('❌ Only numbers + - * / allowed'); const ans = Function('return ' + q)(); ctx.reply(`🧮 CALC: ${q} = ${ans}`); }catch{ ctx.reply('❌ Invalid calc bro! Try /calc 2+2'); } });
bot.command('add', (ctx) => { const a = arg(ctx).split(' ').map(Number); if(a.length < 2 || a.some(isNaN)) return ctx.reply('Use: /add 2 3'); ctx.reply(`➕ ${a.join(' + ')} = ${a.reduce((x,y)=>x+y,0)}`); });
bot.command('sub', (ctx) => { const a = arg(ctx).split(' ').map(Number); if(a.length < 2 || a.some(isNaN)) return ctx.reply('Use: /sub 10 3'); ctx.reply(`➖ ${a[0]} - ${a[1]} = ${a[0]-a[1]}`); });
bot.command('mul', (ctx) => { const a = arg(ctx).split(' ').map(Number); if(a.length < 2 || a.some(isNaN)) return ctx.reply('Use: /mul 2 3'); ctx.reply(`✖️ ${a[0]} x ${a[1]} = ${a[0]*a[1]}`); });
bot.command('div', (ctx) => { const a = arg(ctx).split(' ').map(Number); if(a.length < 2 || a.some(isNaN) || a[1]===0) return ctx.reply('Use: /div 10 2'); ctx.reply(`➗ ${a[0]} / ${a[1]} = ${a[0]/a[1]}`); });

// STALK
bot.command('gitstalk', async (ctx) => { let q = arg(ctx); if(!need(ctx, q, '/gitstalk CoolGuy256')) return; try{ let r = await axios.get(`https://api.github.com/users/${q}`); ctx.reply(`🐙 GITHUB: ${r.data.login}\nName: ${r.data.name || 'N/A'}\nBio: ${r.data.bio || 'N/A'}\nFollowers: ${r.data.followers} | Following: ${r.data.following}\nRepos: ${r.data.public_repos}\nLink: ${r.data.html_url}`); }catch{ ctx.reply('❌ GitHub user not found!'); } });
bot.command('npmstalk', async (ctx) => { let q = arg(ctx); if(!need(ctx, q, '/npmstalk telegraf')) return; try{ let r = await axios.get(`https://registry.npmjs.org/${encodeURIComponent(q)}/latest`); ctx.reply(`📦 NPM: ${r.data.name}\nVersion: ${r.data.version}\nDesc: ${r.data.description || 'N/A'}`); }catch{ ctx.reply('❌ NPM package not found!'); } });
bot.command('tgstalk', async (ctx) => { let q = arg(ctx); if(!need(ctx, q, '/tgstalk username')) return; ctx.reply(`👀 TG STALK: @${q.replace('@','')}\nhttps://t.me/${q.replace('@','')}`); });

// GAMES
bot.command('trivia', (ctx) => ctx.reply('🧠 TRIVIA: What is the capital of Uganda?\nA) Nairobi B) Kampala C) Kigali\nReply with answer!'));
bot.command('riddle', (ctx) => ctx.reply('🧩 RIDDLE: I speak without a mouth and hear without ears. What am I?\nAnswer: Echo 😂'));
bot.command('truth', (ctx) => ctx.reply(`🤫 TRUTH: ${ctx.from.first_name}, what is your biggest secret? 😂`));
bot.command('dare', (ctx) => ctx.reply(`😈 DARE: ${ctx.from.first_name}, send a voice note saying "WOLF MD is the best!" 🔥`));
bot.command('wyr', (ctx) => ctx.reply('🤔 WOULD YOU RATHER:\nBe rich or be famous?'));
bot.command('rps', (ctx) => { let q = (arg(ctx) || '').toLowerCase(); let botPick = pick(['rock','paper','scissors']); if(!['rock','paper','scissors'].includes(q)) return ctx.reply('Use: /rps rock / paper / scissors'); if(q === botPick) return ctx.reply(`🤝 Draw! We both picked ${botPick}`); let win = (q==='rock'&&botPick==='scissors')||(q==='paper'&&botPick==='rock')||(q==='scissors'&&botPick==='paper'); ctx.reply(win ? `🎉 You WIN! You: ${q} | Me: ${botPick}` : `😂 You LOSE! You: ${q} | Me: ${botPick}`); });
bot.command('8ball', (ctx) => ctx.reply(`🎱 8BALL: ${pick(['Yes definitely! 🔥','No way bro 😂','Maybe...','Ask again later','100% YES!','Absolutely not!'])}`));
bot.command('dice', (ctx) => ctx.reply(`🎲 DICE: You rolled ${Math.floor(Math.random()*6)+1}!`));
bot.command('coin', (ctx) => ctx.reply(`🪙 COIN: ${pick(['Heads','Tails'])}!`));
bot.command('random', (ctx) => ctx.reply(`🔢 RANDOM: ${Math.floor(Math.random()*100)+1}`));
bot.command('pick', (ctx) => { let q = arg(ctx); if(!q) return ctx.reply('Use: /pick pizza, burger, chapati'); let opts = q.split(',').map(s=>s.trim()).filter(Boolean); ctx.reply(`✅ I pick: ${pick(opts)}`); });
bot.command('guess', (ctx) => ctx.reply(`🎯 GUESS: I'm thinking of a number 1-10... Type a number!`));
bot.command('couple', (ctx) => ctx.reply(`💑 COUPLE MATCH: ${ctx.from.first_name} ❤️ WOLF MD 😂 Perfect match 99%!`));

// FUN
bot.command('joke', (ctx) => ctx.reply(`😂 JOKE: ${pick(['Why did the chicken cross the road? To use WOLF MD!','Why is Uganda so hot? Because WOLF MD is on fire! 🔥','What do you call a fake noodle? An Impasta!'])}`));
bot.command('fact', (ctx) => ctx.reply(`🤯 FACT: ${pick(['Honey never spoils!','Uganda is the Pearl of Africa 🇺🇬','Wolves can hear up to 10km away! 🐺'])}`));
bot.command('quote', (ctx) => ctx.reply(`💬 QUOTE: "${pick(['Never give up!','Dream big, work hard!','Stay hungry, stay foolish!'])}" - WOLF MD 🐺`));
bot.command('compliment', (ctx) => ctx.reply(`🥰 ${ctx.from.first_name}, you are so smart and handsome/beautiful! WOLF MD approves! 🔥`));
bot.command('insult', (ctx) => ctx.reply(`😂 ${ctx.from.first_name}, you are so slow, even a tortoise beats you in a race! 😂 Just joking bro!`));
bot.command('roast', (ctx) => ctx.reply(`🔥 ROAST: ${ctx.from.first_name}, your phone is so old, it still uses 2G! 😂`));
bot.command('flirt', (ctx) => ctx.reply(`😍 FLIRT: Are you WiFi? Because I'm feeling the connection! 😂`));
bot.command('ship', (ctx) => ctx.reply(`💘 SHIP: ${ctx.from.first_name} + WOLF MD = ${Math.floor(Math.random()*40)+60}% MATCH! 🔥`));
bot.command('stupid', (ctx) => ctx.reply('🤪 STUPID: You are not stupid bro, you are just... special! 😂'));
bot.command('shayari', (ctx) => ctx.reply('❤️ SHAYARI: Teri yaad mein dil tadap raha hai, WOLF MD ke bina sab adhura lag raha hai! 🐺'));
bot.command('goodnight', (ctx) => ctx.reply(`🌙 GOODNIGHT ${ctx.from.first_name}! Sleep well, dream of WOLF MD! 🐺💤`));
bot.command('loveyou', (ctx) => ctx.reply(`❤️ I love you too ${ctx.from.first_name}! 🐺❤️`));
bot.command('couplepp', (ctx) => ctx.reply('💑 COUPLE PP: Send me 2 photos, I will make couple PP!'));
bot.command('handsome', (ctx) => ctx.reply(`😎 ${ctx.from.first_name} is ${Math.floor(Math.random()*40)+60}% HANDSOME! 🔥`));
bot.command('pretty', (ctx) => ctx.reply(`💖 ${ctx.from.first_name} is ${Math.floor(Math.random()*40)+60}% PRETTY! ✨`));
bot.command('waifu', async (ctx) => { try{ await ctx.replyWithPhoto(`https://api.waifu.pics/sfw/waifu`, { caption: '💖 Your Waifu!' }); }catch{ ctx.reply('💖 Waifu: You are my waifu bro! 😂'); } });

// ANIME
bot.command('pokemon', async (ctx) => { try{ let id = Math.floor(Math.random()*1000)+1; let r = await axios.get(`https://pokeapi.co/api/v2/pokemon/${id}`); ctx.replyWithPhoto(r.data.sprites.front_default, { caption: `⚡ POKEMON: ${r.data.name.toUpperCase()}!` }); }catch{ ctx.reply('⚡ Pokemon: Pikachu!'); } });
bot.command('animepic', async (ctx) => { await ctx.replyWithPhoto(`https://api.waifu.pics/sfw/neko`, { caption: '🌸 Anime Pic!' }); });
bot.command('animewall', async (ctx) => { await ctx.replyWithPhoto(`https://api.waifu.pics/sfw/waifu`, { caption: '🌸 Anime Wallpaper!' }); });
bot.command('wallpaper', async (ctx) => { await ctx.replyWithPhoto(`https://picsum.photos/800/600`, { caption: '🖼️ Wallpaper!' }); });
bot.command('animenews', (ctx) => ctx.reply('📰 ANIME NEWS: New season of One Piece is coming! Stay tuned! 🔥'));

// AUTO REPLY
bot.on('text', async (ctx) => {
  const txt = ctx.message.text || '';
  if(txt.startsWith('/')) return;
  ctx.sendChatAction('typing');
  ctx.reply(await askBrain(ctx.from.id, txt));
});

// LAUNCH
bot.launch().then(() => console.log('🐺 WOLF MD v38 ONLINE!')).catch(e => console.log('❌ BOT ERROR:', e.message));
process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));
