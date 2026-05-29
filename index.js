const { Client, GatewayIntentBits } = require('discord.js');
const { joinVoiceChannel } = require('@discordjs/voice');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildVoiceStates
    ]
});

client.on('ready', () => {
    console.log(`${client.user.tag} ب سەرکەفتنی ئۆنلاین بوو!`);
    
    // ⚠️ ل ڤێرێ ل جهێ ژماران، ئایدییا چەنەل و سێرڤەرێ خۆ دابنە
    const channelId = '1509561570018070678'; 
    const guildId = '1462541594593853716'; 

    setInterval(() => {
        try {
            joinVoiceChannel({
                channelId: channelId,
                guildId: guildId,
                adapterCreator: client.guilds.cache.get(guildId).voiceAdapterCreator,
                selfDeaf: true, // بوتێ دکەتە موتێ گوهی (Deafen)
                selfMute: false // بوتێ نەکەتە موتێ دەنگی
            });
        } catch (error) {
            console.error("شاشەیەک هەیە د چوونەناڤا ڤۆیسی دا:", error);
        }
    }, 30000); // هەر ٣٠ چرکەیەکێ چاڤدێری دکەت دا ل ڤۆیسی دەرنەکەڤیت
});

// ⚠️ ل ڤێرێ ل جهێ پەیڤێ، کۆدێ نهێنی (Token) یێ بوتێ خۆ یێ نوو دابنە
client.login('MTUwOTUyMTQzMDU3OTExODEyMg.GfeYSt.fWwieTfc_fIrWQoR_a67AuPa8qBRHK0Eqb7FzM');
