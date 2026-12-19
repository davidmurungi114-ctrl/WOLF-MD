// 🐺 WOLF MD - FULL MENU WITH PIC - FIXED - COPY ALL
const MENU_IMAGE = "https://files.catbox.moe/zyckgc.jpg";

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
┗━━━━━━━━━━━━━━┛

┏━━━ ℹ️ *ABOUT US* ━━━┓
┃ WOLF MD - WhatsApp Bot 🔥
┃ Creator: PROFESSOR COOLGUY
┃ Owner: PROFESSOR COOLGUY
┃ Thanks For Using WOLF MD 🙏
┃ wa.me/256753984038
┗━━━━━━━━━━━━━━┛

Type /menu again anytime!`;

const START_MSG = `🐺 WOLF MD IS ALIVE! ✅
👑 Owner: PROFESSOR COOLGUY
👨‍💻 By: PROFESSOR COOLGUY
⚡ Version: v38.0
🟢 150+ Commands - ALL WORKING
🟢 ONLINE
Welcome bro! 🙏 AI, song, movie, calc + fun!
WhatsApp: https://wa.me/256753984038
Type /menu`;

// SENDS PIC + MENU TOGETHER - LIKE IN VIDEO
async function sendMenu(sock, chatId, msg) {
  try {
    await sock.sendMessage(chatId, {
      image: { url: MENU_IMAGE },
      caption: MENU
    }, { quoted: msg });
  } catch (e) {
    // If pic fails, still send menu text so it never breaks
    await sock.sendMessage(chatId, { text: MENU }, { quoted: msg });
  }
}

module.exports = { MENU, MENU_IMAGE, START_MSG, sendMenu };
