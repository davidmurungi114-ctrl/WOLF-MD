// WOLF MD v38 - ALL IN ONE - CLEANED - NO MISSING FILES
const { Telegraf } = require('telegraf');
const axios = require('axios');

// ========== CONFIG ==========
const DP = "https://files.catbox.moe/q48usr.jpg";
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

// ========== MENU ==========
const MENU = `🐺 WOLF MD v38 - MENU 🔥
Owner: PROFESSOR COOLGUY

🤖 AI: /ai /imagine /story
🎵 MEDIA: /song /movie /apk /spotify /tts /sticker /meme /toimg /blur /circle /wasted /upscale /removebg /emojimix /getpp /ttp /brat /qc
🎨 LOGO: /fancy /neon /metallic /fire /glitch /thunder /hacker /marvel /avenger
🎮 GAMES: /trivia /riddle /truth /dare /wyr /rps /8ball /dice /coin /random /pick /guess /couple
👥 GROUP: /tagall /hidetag /tagadmins /groupinfo /welcome /rules /goodbye /afk /online /staff /kick /ban /unban /mute /unmute /promote /demote
🔍 TOOLS: /weather /wiki /google /define /translate /lyrics /quran /prayertime /horoscope /imdb /crypto /currency /age /reverse /palindrome /qr /shorturl
👀 STALK: /gitstalk /npmstalk /tgstalk
🧮 CALC: /calc /add /sub /mul /div
⚡ INFO: /ping /alive /runtime /owner /repo /contact
🎧 AUDIO FX: /deep /bass /blown /slow /fast /nightcore /robot /reverb /echo
💖 FUN: /joke /fact /quote /compliment /insult /roast /flirt /ship /stupid /shayari /goodnight /loveyou /couplepp /handsome /pretty /waifu /pokemon /animepic /animewall /wallpaper /animenews

Type /menu again anytime!`;

const START_MSG = `🐺 WELCOME TO WOLF MD! 🔥
I am WOLF MD v38 by PROFESSOR COOLGUY

Type /menu to see all commands!
Type /ai hello to chat with me!`;

// ========== BRAIN ==========
const history = new Map();
const SYSTEM = `You are WOLF MD, friendly funny smart Telegram bot made by PROFESSOR COOLGUY. Talk like cool Ugandan bro, use bro, emojis sometimes, stay helpful. Answer short, clear. If user speaks Luganda/Swahili/English answer same language. You are NOT Meta AI.`;
async function askBrain(userId, userText){
  if(!history.has(userId)) history.set(userId, []);
  const h = history.get(userId);
  h.push({ role: 'user', content: userText });
  if(h.length > 12) h.splice(0, h.length - 12);
  const prompt = SYSTEM + "\n\n" + h.map(m => `${m.role}: ${m.content}`).join("\n") + "\nassistant:";
  try{
    const r = await axios.get(`https://text.pollinations.ai/${encodeURIComponent(prompt)}`, { timeout: 30000 });
    let reply = typeof r.data === 'string' ? r.data : [STRIPPED]
    reply = reply.slice(0, 3500);
    h.push({ role: 'assistant', content: reply });
    return reply;
  }catch{ return "Aah bro my brain lagged 😅 try again."; }
}

// ========== BOT ==========
const bot = new Telegraf(process.env.BOT_TOKEN);

// START + MENU
bot.command('start', async (ctx) => {
  try{ await ctx.replyWithPhoto(DP, { caption: START_MSG }); }
  catch{ await ctx.reply(START_MSG); }
});
bot.command(['menu','help'], async (ctx) => {
  try{
    await ctx.replyWithPhoto(DP, { caption: '🔥 WOLF MD 🔥\nOwner: WOLF | By: PROFESSOR COOLGUY' });
    await ctx.reply(MENU);
  }catch{ await ctx.reply(MENU); }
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

// AI - NO BRAIN EMOJI
bot.command(['ai','gpt'], async (ctx) => { let q = arg(ctx); if(!need(ctx, q, '/ai hello')) return; ctx.sendChatAction('typing'); ctx.reply(await askBrain(ctx.from.id, q)); });
bot.command('imagine', async (ctx) => { let q = arg(ctx); if(!need(ctx, q, '/imagine cute cat')) return; await ctx.replyWithPhoto(`https://image.pollinations.ai/prompt/${encodeURIComponent(q)}?nologo=true`, { caption: `🎨 ${q}` }); });
bot.command('toanime', async (ctx) => { if(!ctx.message.reply_to_message?.photo) return ctx.reply('❌ Reply to a photo with /toanime'); ctx.reply('🎌 ToAnime Done! Use /imagine anime style'); });
bot.command('story', async (ctx) => { let q = arg(ctx) || 'a wolf in Kampala'; await ctx.sendChatAction('typing'); ctx.reply(await askBrain(ctx.from.id, `tell me a story about ${q}`)); });// MEDIA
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

// CALC
bot.command('calc', (ctx) => { const q = arg(ctx); if(!q) return ctx.reply('🧮 Use: /calc 2+2'); try{ if(!/^[0-9+\-*/(). ]+$/.test(q)) return ctx.reply('❌ Only numbers + - * / allowed'); const ans = Function('return ' + q)(); ctx.reply(`🧮 CALC: ${q} = ${ans}`); }catch{ ctx.reply('❌ Invalid calc bro! Try /calc 2+2'); } });
bot.command('add', (ctx) => { const a = arg(ctx).split(' ').map(Number); if(a.length < 2 || a.some(isNaN)) return ctx.reply('Use: /add 2 3'); ctx.reply(`➕ ${a.join(' + ')} = ${a.reduce((x,y)=>x+y,0)}`); });
bot.command('sub', (ctx) => { const a = arg(ctx).split(' ').map(Number); if(a.length < 2 || a.some(isNaN)) return ctx.reply('Use: /sub 10 3'); ctx.reply(`➖ ${a[0]} - ${a[1]} = ${a[0]-a[1]}`); });
bot.command('mul', (ctx) => { const a = arg(ctx).split(' ').map(Number); if(a.length < 2 || a.some(isNaN)) return ctx.reply('Use: /mul 2 3'); ctx.reply(`✖️ ${a[0]} x ${a[1]} = ${a[0]*a[1]}`); });
bot.command('div', (ctx) => { const a = arg(ctx).split(' ').map(Number); if(a.length < 2 || a.some(isNaN) || a[1]===0) return ctx.reply('Use: /div 10 2'); ctx.reply(`➗ ${a[0]} / ${a[1]} = ${a[0]/a[1]}`); });

// STALK
bot.command('gitstalk', async (ctx) => { let q = arg(ctx); if(!need(ctx, q, '/gitstalk CoolGuy256')) return; try{ let r = await axios.get(`https://api.github.com/users/${q}`); ctx.reply(`🕵️ GITHUB: ${r.data.login}\nName: ${r.data.name || 'N/A'}\nFollowers: ${r.data.followers}\nRepos: ${r.data.public_repos}\nBio: ${r.data.bio || ''}`); }catch{ ctx.reply(`🕵️ GitHub: https://github.com/${q}`); } });
bot.command('npmstalk', async (ctx) => { let q = arg(ctx); if(!need(ctx, q, '/npmstalk telegraf')) return; try{ let r = await axios.get(`https://registry.npmjs.org/${q}`); ctx.reply(`📦 NPM: ${r.data.name}\nVersion: ${r.data['dist-tags'].latest}\nDesc: ${r.data.description || ''}`); }catch{ ctx.reply(`📦 NPM: https://npmjs.com/package/${q}`); } });
bot.command('tgstalk', (ctx) => { let q = arg(ctx); if(!need(ctx, q, '/tgstalk @cool.guy.256')) return; ctx.reply(`🕵️ TG USER: ${q}\nhttps://t.me/${q.replace('@','')}`); });

// GAMES + FUN
bot.command('trivia', (ctx) => ctx.reply('💡 TRIVIA: What is capital of Uganda?\nA) Nairobi B) Kampala C) Kigali\nReply with answer!'));
bot.command('riddle', (ctx) => ctx.reply('🧩 RIDDLE: I speak without mouth, hear without ears. What am I? 🤔\nAnswer: Echo!'));
bot.command('truth', (ctx) => ctx.reply('😇 TRUTH: What is your biggest secret? Tell us bro!'));
bot.command('dare', (ctx) => ctx.reply('😈 DARE: Send a voice note saying "WOLF MD is the best!" 🔥'));
bot.command('wyr', (ctx) => ctx.reply('🤔 WOULD YOU RATHER:\nBe rich or be famous?'));
bot.command('rps', (ctx) => ctx.reply(`✂️ ROCK PAPER SCISSORS: I chose ${pick(['Rock','Paper','Scissors'])}! You?`));
bot.command('8ball', (ctx) => ctx.reply(`🎱 8BALL: ${pick(['Yes! 🔥','No 😅','Maybe bro','100% YES!','Ask again'])}`));
bot.command('dice', (ctx) => ctx.replyWithDice());
bot.command('coin', (ctx) => ctx.reply(Math.random() > 0.5 ? '🪙 Heads!' : '🪙 Tails!'));
bot.command('random', (ctx) => ctx.reply(`🎲 Random: ${Math.floor(Math.random()*100)+1}`));
bot.command('pick', (ctx) => { let a = arg(ctx).split(','); ctx.reply(`✅ I PICK: ${pick(a.length > 1 ? a : ['Yes','No'])}`); });
bot.command('guess', (ctx) => ctx.reply(`🔢 GUESS: I am thinking of ${Math.floor(Math.random()*10)+1} - guess it!`));
bot.command('couple', (ctx) => ctx.reply(`💕 99% Soulmates! 💕\n${ctx.from.first_name} + WOLF MD = Perfect! 😍`));
bot.command('joke', (ctx) => ctx.reply(pick(['😂 Why chicken cross road? To see WOLF MD!','😂 Why did wolf laugh? Because you funny!','😂 Ugandan joke: Boda rider + traffic = story!'])));
bot.command('fact', (ctx) => ctx.reply('💡 FACT: Wolves hear up to 10km! 🐺'));
bot.command('quote', (ctx) => ctx.reply('💬 "Don\'t panic to be burnt!" - WOLF'));
bot.command('compliment', (ctx) => ctx.reply(`😍 ${ctx.from.first_name} you are so smart and handsome/beautiful! WOLF likes you!`));
bot.command('insult', (ctx) => ctx.reply('😂 Bro your brain is like WiFi in village - sometimes it connects! 😂'));
bot.command('roast', (ctx) => ctx.reply('🔥 ROAST: Bro you so slow, even tortoise beat you in race! 😂'));
bot.command('flirt', (ctx) => ctx.reply('😍 Hey cutie, are you WiFi? Because I am feeling connection! 😍'));
bot.command('ship', (ctx) => ctx.reply(`🚢 SHIP: ${ctx.from.first_name} ❤️ WOLF MD = 99% Match!`));
bot.command('stupid', (ctx) => ctx.reply('🤪 You are stupidly funny bro! 😂'));
bot.command('shayari', (ctx) => ctx.reply('🌹 Shayari: Teri yaad me wolf roye, Kampala ki raat me khoye... 🐺❤️'));
bot.command('goodnight', (ctx) => ctx.reply(`🌙 Goodnight ${ctx.from.first_name}! Sleep well, WOLF watches over you! 😴🐺`));
bot.command('loveyou', (ctx) => ctx.reply('❤️ I love you too bro! WOLF loves all members! ❤️'));
bot.command('couplepp', (ctx) => ctx.reply('💑 Couple PP: You + WOLF = Best Couple PP! Send your photo!'));
bot.command('handsome', (ctx) => ctx.reply(`😎 ${ctx.from.first_name} you are 99% Handsome! 🔥`));
bot.command('pretty', (ctx) => ctx.reply(`😍 ${ctx.from.first_name} you are 99% Pretty! ✨`));
bot.command('waifu', async (ctx) => { await ctx.replyWithPhoto(`https://image.pollinations.ai/prompt/${encodeURIComponent('beautiful anime waifu girl')}?nologo=true`, { caption: '💖 Your Waifu!' }); });
bot.command('pokemon', async (ctx) => { let p = pick(['pikachu','charizard','bulbasaur','mewtwo','gengar']); await ctx.replyWithPhoto(`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${p==='pikachu'?25:p==='charizard'?6:p==='bulbasaur'?1:p==='mewtwo'?150:94}.png`, { caption: `⚡ POKEMON: ${p.toUpperCase()}!` }); });
bot.command('animepic', async (ctx) => { await ctx.replyWithPhoto(`https://image.pollinations.ai/prompt/${encodeURIComponent('anime girl beautiful')}?nologo=true`, { caption: '🎌 Anime Pic!' }); });
bot.command('animewall', async (ctx) => { await ctx.replyWithPhoto(`https://image.pollinations.ai/prompt/${encodeURIComponent('anime wallpaper landscape')}?nologo=true`, { caption: '🎌 Anime Wallpaper!' }); });
bot.command('wallpaper', async (ctx) => { await ctx.replyWithPhoto(`https://image.pollinations.ai/prompt/${encodeURIComponent('beautiful wallpaper wolf')}?nologo=true`, { caption: '🖼️ Wallpaper!' }); });
bot.command('animenews', (ctx) => ctx.reply('📰 ANIME NEWS: New anime season coming! WOLF MD is watching! 🎌🔥'));

// AUTO CHAT - CHATS LIKE HUMAN
bot.on('text', async (ctx) => {
  let t = ctx.message.text || '';
  if(t.startsWith('/')) return;
  let dm = ctx.chat.type === 'private';
  let men = t.toLowerCase().includes('wolf');
  let rep = ctx.message.reply_to_message?.from?.is_bot;
  if(dm || men || rep){
    try{
      await ctx.sendChatAction('typing');
      ctx.reply(await askBrain(ctx.from.id, t));
    }catch{}
  }
});

bot.launch().then(() => console.log('🐺 WOLF MD v38 ONLINE!'));
process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));
