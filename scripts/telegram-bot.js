const TelegramBot = require("node-telegram-bot-api")

// Replace with your bot token from @BotFather
const BOT_TOKEN = "YOUR_BOT_TOKEN_HERE"
const bot = new TelegramBot(BOT_TOKEN, { polling: true })

// Songs data structure (same as your React app)
const songsData = [
  // Menzuma Songs
  {
    id: 1,
    title: "Allahu Akbar",
    artist: "Islamic Chant",
    category: "Menzuma",
    audio: "/audio/Menzuma/musilim1.mp3",
    image: "/audio/covers/musilim1.jpeg",
    description: "Traditional Islamic spiritual chant",
  },
  {
    id: 2,
    title: "Subhan Allah",
    artist: "Islamic Chant",
    category: "Menzuma",
    audio: "/audio/Menzuma/musilim2.mp3",
    image: "/audio/covers/musilim2.jpeg",
    description: "Glory be to Allah - spiritual meditation",
  },
  {
    id: 3,
    title: "La Ilaha Illa Allah",
    artist: "Islamic Chant",
    category: "Menzuma",
    audio: "/audio/Menzuma/musilim3.mp3",
    image: "/audio/covers/musilim3.jpeg",
    description: "There is no god but Allah",
  },
  {
    id: 4,
    title: "Bismillah",
    artist: "Islamic Chant",
    category: "Menzuma",
    audio: "/audio/Menzuma/musilim4.mp3",
    image: "/audio/covers/musilim4.jpeg",
    description: "In the name of Allah",
  },
  {
    id: 5,
    title: "Alhamdulillah",
    artist: "Islamic Chant",
    category: "Menzuma",
    audio: "/audio/Menzuma/musilim5.mp3",
    image: "/audio/covers/musilim5.jpeg",
    description: "Praise be to Allah",
  },
  {
    id: 6,
    title: "Astaghfirullah",
    artist: "Islamic Chant",
    category: "Menzuma",
    audio: "/audio/Menzuma/musilim6.mp3",
    image: "/audio/covers/musilim6.jpeg",
    description: "I seek forgiveness from Allah",
  },
  {
    id: 7,
    title: "Mashallah",
    artist: "Islamic Chant",
    category: "Menzuma",
    audio: "/audio/Menzuma/musilim7.mp3",
    image: "/audio/covers/musilim7.jpeg",
    description: "What Allah has willed",
  },
  {
    id: 8,
    title: "Inshallah",
    artist: "Islamic Chant",
    category: "Menzuma",
    audio: "/audio/Menzuma/musilim8.mp3",
    image: "/audio/covers/musilim8.jpeg",
    description: "If Allah wills",
  },
  // Orthodox Songs
  {
    id: 9,
    title: "Holy Holy Holy",
    artist: "Orthodox Choir",
    category: "Orthodox",
    audio: "/audio/Orthodox/orthodox1.mp3",
    image: "/audio/covers/orthodox1.jpeg",
    description: "Traditional Orthodox hymn",
  },
  {
    id: 10,
    title: "Kyrie Eleison",
    artist: "Orthodox Choir",
    category: "Orthodox",
    audio: "/audio/Orthodox/orthodox2.mp3",
    image: "/audio/covers/orthodox2.jpeg",
    description: "Lord have mercy - Orthodox chant",
  },
  {
    id: 11,
    title: "Gloria in Excelsis",
    artist: "Orthodox Choir",
    category: "Orthodox",
    audio: "/audio/Orthodox/orthodox3.mp3",
    image: "/audio/covers/orthodox3.jpeg",
    description: "Glory to God in the highest",
  },
  {
    id: 12,
    title: "Sanctus",
    artist: "Orthodox Choir",
    category: "Orthodox",
    audio: "/audio/Orthodox/orthodox4.mp3",
    image: "/audio/covers/orthodox4.jpeg",
    description: "Holy, holy, holy Lord",
  },
  // Protestant Songs
  {
    id: 13,
    title: "Amazing Grace",
    artist: "Protestant Hymn",
    category: "Protestant",
    audio: "/audio/Protestant/protestant1.mp3",
    image: "/audio/covers/protestant1.jpeg",
    description: "Classic Protestant hymn of grace",
  },
  {
    id: 14,
    title: "How Great Thou Art",
    artist: "Protestant Hymn",
    category: "Protestant",
    audio: "/audio/Protestant/protestant2.mp3",
    image: "/audio/covers/protestant2.jpeg",
    description: "Hymn of praise and worship",
  },
  {
    id: 15,
    title: "Blessed Assurance",
    artist: "Protestant Hymn",
    category: "Protestant",
    audio: "/audio/Protestant/protestant3.mp3",
    image: "/audio/covers/protestant3.jpeg",
    description: "Hymn of faith and assurance",
  },
  {
    id: 16,
    title: "Great Is Thy Faithfulness",
    artist: "Protestant Hymn",
    category: "Protestant",
    audio: "/audio/Protestant/protestant4.mp3",
    image: "/audio/covers/protestant4.jpeg",
    description: "Hymn celebrating God's faithfulness",
  },
]

// User preferences storage (in production, use a database)
const userPreferences = new Map()

// Bot commands and responses
bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id
  const welcomeMessage = `
🎵 *Welcome to Spiritual Songs Bot!* 🎵

I can help you discover and enjoy spiritual music from different traditions:

🕌 *Menzuma* - Islamic spiritual chants
⛪ *Orthodox* - Traditional Orthodox hymns  
✝️ *Protestant* - Classic Protestant hymns

*Available Commands:*
/songs - Browse all songs
/categories - View song categories
/search [term] - Search for specific songs
/random - Get a random song
/menzuma - Browse Islamic songs
/orthodox - Browse Orthodox songs
/protestant - Browse Protestant songs
/help - Show this help message

Start exploring spiritual music! 🙏
  `

  bot.sendMessage(chatId, welcomeMessage, { parse_mode: "Markdown" })
})

bot.onText(/\/help/, (msg) => {
  const chatId = msg.chat.id
  const helpMessage = `
🎵 *Spiritual Songs Bot Commands* 🎵

*General Commands:*
/start - Welcome message
/songs - Browse all songs (paginated)
/categories - View all categories
/search [term] - Search songs by title or artist
/random - Get a random spiritual song

*Category Commands:*
/menzuma - Browse Islamic spiritual chants
/orthodox - Browse Orthodox hymns
/protestant - Browse Protestant hymns

*Song Interaction:*
- Click on any song to get details
- Use inline buttons to navigate
- Share songs with friends

*Tips:*
- Use /search followed by a song name
- Example: /search Amazing Grace
- Browse by category for organized viewing

Enjoy your spiritual music journey! 🙏
  `

  bot.sendMessage(chatId, helpMessage, { parse_mode: "Markdown" })
})

bot.onText(/\/categories/, (msg) => {
  const chatId = msg.chat.id

  const keyboard = {
    inline_keyboard: [
      [
        { text: "🕌 Menzuma (8 songs)", callback_data: "category_menzuma" },
        { text: "⛪ Orthodox (4 songs)", callback_data: "category_orthodox" },
      ],
      [
        { text: "✝️ Protestant (4 songs)", callback_data: "category_protestant" },
        { text: "🎵 All Songs", callback_data: "all_songs" },
      ],
    ],
  }

  bot.sendMessage(chatId, "🎵 *Choose a Category:*", {
    parse_mode: "Markdown",
    reply_markup: keyboard,
  })
})

bot.onText(/\/songs/, (msg) => {
  const chatId = msg.chat.id
  sendSongsList(chatId, songsData, 0)
})

bot.onText(/\/menzuma/, (msg) => {
  const chatId = msg.chat.id
  const menzumaSongs = songsData.filter((song) => song.category === "Menzuma")
  sendSongsList(chatId, menzumaSongs, 0, "🕌 Menzuma Songs")
})

bot.onText(/\/orthodox/, (msg) => {
  const chatId = msg.chat.id
  const orthodoxSongs = songsData.filter((song) => song.category === "Orthodox")
  sendSongsList(chatId, orthodoxSongs, 0, "⛪ Orthodox Songs")
})

bot.onText(/\/protestant/, (msg) => {
  const chatId = msg.chat.id
  const protestantSongs = songsData.filter((song) => song.category === "Protestant")
  sendSongsList(chatId, protestantSongs, 0, "✝️ Protestant Songs")
})

bot.onText(/\/search (.+)/, (msg, match) => {
  const chatId = msg.chat.id
  const searchTerm = match[1].toLowerCase()

  const results = songsData.filter(
    (song) =>
      song.title.toLowerCase().includes(searchTerm) ||
      song.artist.toLowerCase().includes(searchTerm) ||
      song.category.toLowerCase().includes(searchTerm),
  )

  if (results.length === 0) {
    bot.sendMessage(
      chatId,
      `❌ No songs found for "${searchTerm}"\n\nTry searching for:\n- Song titles (Amazing Grace, Allahu Akbar)\n- Categories (Menzuma, Orthodox, Protestant)\n- Artists`,
    )
    return
  }

  sendSongsList(chatId, results, 0, `🔍 Search Results for "${searchTerm}"`)
})

bot.onText(/\/random/, (msg) => {
  const chatId = msg.chat.id
  const randomSong = songsData[Math.floor(Math.random() * songsData.length)]
  sendSongDetails(chatId, randomSong, "🎲 Random Song")
})

// Function to send paginated songs list
function sendSongsList(chatId, songs, page = 0, title = "🎵 Spiritual Songs") {
  const songsPerPage = 5
  const startIndex = page * songsPerPage
  const endIndex = startIndex + songsPerPage
  const currentSongs = songs.slice(startIndex, endIndex)

  if (currentSongs.length === 0) {
    bot.sendMessage(chatId, "❌ No songs available in this category.")
    return
  }

  let message = `${title}\n\n`

  currentSongs.forEach((song, index) => {
    const emoji = getCategoryEmoji(song.category)
    message += `${emoji} *${song.title}*\n`
    message += `   👤 ${song.artist}\n`
    message += `   📂 ${song.category}\n\n`
  })

  // Pagination buttons
  const keyboard = []
  const buttonRow = []

  // Previous page button
  if (page > 0) {
    buttonRow.push({ text: "⬅️ Previous", callback_data: `page_${page - 1}_${songs.length}` })
  }

  // Page indicator
  const totalPages = Math.ceil(songs.length / songsPerPage)
  buttonRow.push({ text: `${page + 1}/${totalPages}`, callback_data: "page_info" })

  // Next page button
  if (endIndex < songs.length) {
    buttonRow.push({ text: "Next ➡️", callback_data: `page_${page + 1}_${songs.length}` })
  }

  if (buttonRow.length > 0) {
    keyboard.push(buttonRow)
  }

  // Song selection buttons
  currentSongs.forEach((song, index) => {
    keyboard.push([{ text: `🎵 ${song.title}`, callback_data: `song_${song.id}` }])
  })

  // Back to categories button
  keyboard.push([{ text: "🔙 Back to Categories", callback_data: "back_to_categories" }])

  bot.sendMessage(chatId, message, {
    parse_mode: "Markdown",
    reply_markup: { inline_keyboard: keyboard },
  })
}

// Function to send individual song details
function sendSongDetails(chatId, song, title = "🎵 Song Details") {
  const emoji = getCategoryEmoji(song.category)

  const message = `${title}\n\n${emoji} *${song.title}*\n\n👤 *Artist:* ${song.artist}\n📂 *Category:* ${song.category}\n📝 *Description:* ${song.description}\n\n🎵 Enjoy this spiritual song!`

  const keyboard = {
    inline_keyboard: [
      [
        { text: "🔄 Another Random", callback_data: "random_song" },
        { text: "📂 Browse Category", callback_data: `category_${song.category.toLowerCase()}` },
      ],
      [
        { text: "🔍 Search Songs", callback_data: "search_prompt" },
        { text: "🔙 All Categories", callback_data: "back_to_categories" },
      ],
    ],
  }

  // Try to send audio file (in production, you'd have actual file paths)
  bot.sendMessage(chatId, message, {
    parse_mode: "Markdown",
    reply_markup: keyboard,
  })

  // Note: In production, you would send actual audio files like this:
  // bot.sendAudio(chatId, song.audio, {
  //   title: song.title,
  //   performer: song.artist
  // });
}

// Helper function to get category emoji
function getCategoryEmoji(category) {
  switch (category.toLowerCase()) {
    case "menzuma":
      return "🕌"
    case "orthodox":
      return "⛪"
    case "protestant":
      return "✝️"
    default:
      return "🎵"
  }
}

// Handle callback queries (button presses)
bot.on("callback_query", (callbackQuery) => {
  const message = callbackQuery.message
  const chatId = message.chat.id
  const data = callbackQuery.data

  // Answer callback query to remove loading state
  bot.answerCallbackQuery(callbackQuery.id)

  if (data === "back_to_categories") {
    bot.editMessageText("🎵 *Choose a Category:*", {
      chat_id: chatId,
      message_id: message.message_id,
      parse_mode: "Markdown",
      reply_markup: {
        inline_keyboard: [
          [
            { text: "🕌 Menzuma (8 songs)", callback_data: "category_menzuma" },
            { text: "⛪ Orthodox (4 songs)", callback_data: "category_orthodox" },
          ],
          [
            { text: "✝️ Protestant (4 songs)", callback_data: "category_protestant" },
            { text: "🎵 All Songs", callback_data: "all_songs" },
          ],
        ],
      },
    })
  } else if (data.startsWith("category_")) {
    const category = data.replace("category_", "")
    let filteredSongs
    let title

    if (category === "menzuma") {
      filteredSongs = songsData.filter((song) => song.category === "Menzuma")
      title = "🕌 Menzuma Songs"
    } else if (category === "orthodox") {
      filteredSongs = songsData.filter((song) => song.category === "Orthodox")
      title = "⛪ Orthodox Songs"
    } else if (category === "protestant") {
      filteredSongs = songsData.filter((song) => song.category === "Protestant")
      title = "✝️ Protestant Songs"
    }

    // Delete the current message and send new one
    bot.deleteMessage(chatId, message.message_id)
    sendSongsList(chatId, filteredSongs, 0, title)
  } else if (data === "all_songs") {
    bot.deleteMessage(chatId, message.message_id)
    sendSongsList(chatId, songsData, 0)
  } else if (data.startsWith("song_")) {
    const songId = Number.parseInt(data.replace("song_", ""))
    const song = songsData.find((s) => s.id === songId)

    if (song) {
      bot.deleteMessage(chatId, message.message_id)
      sendSongDetails(chatId, song)
    }
  } else if (data === "random_song") {
    const randomSong = songsData[Math.floor(Math.random() * songsData.length)]
    bot.deleteMessage(chatId, message.message_id)
    sendSongDetails(chatId, randomSong, "🎲 Random Song")
  } else if (data === "search_prompt") {
    bot.deleteMessage(chatId, message.message_id)
    bot.sendMessage(
      chatId,
      "🔍 *Search for songs*\n\nType: `/search [song name]`\n\nExamples:\n• `/search Amazing Grace`\n• `/search Allahu Akbar`\n• `/search Orthodox`",
      {
        parse_mode: "Markdown",
      },
    )
  }
})

// Handle text messages (for search without command)
bot.on("message", (msg) => {
  const chatId = msg.chat.id
  const text = msg.text

  // Skip if it's a command
  if (text && text.startsWith("/")) return

  // If user sends regular text, treat it as search
  if (text && text.length > 2) {
    const results = songsData.filter(
      (song) =>
        song.title.toLowerCase().includes(text.toLowerCase()) ||
        song.artist.toLowerCase().includes(text.toLowerCase()) ||
        song.category.toLowerCase().includes(text.toLowerCase()),
    )

    if (results.length > 0) {
      sendSongsList(chatId, results, 0, `🔍 Search Results for "${text}"`)
    } else {
      bot.sendMessage(
        chatId,
        `❌ No songs found for "${text}"\n\nTry:\n• Song titles (Amazing Grace, Allahu Akbar)\n• Categories (Menzuma, Orthodox, Protestant)\n• Use /help for more options`,
      )
    }
  }
})

// Error handling
bot.on("error", (error) => {
  console.error("Telegram Bot Error:", error)
})

// Polling error handling
bot.on("polling_error", (error) => {
  console.error("Polling Error:", error)
})

console.log("🤖 Spiritual Songs Telegram Bot is running...")
console.log("📝 Make sure to:")
console.log("1. Replace BOT_TOKEN with your actual bot token")
console.log("2. Install dependencies: npm install node-telegram-bot-api")
console.log("3. Add your actual audio file paths for sending audio")
