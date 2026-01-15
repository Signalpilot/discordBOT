const { Client, GatewayIntentBits } = require('discord.js');

// Create Discord client with required intents
const client = new Client({
    intents: [
          GatewayIntentBits.Guilds,
          GatewayIntentBits.GuildMessages,
          GatewayIntentBits.MessageContent,
        ],
});

// Channel ID to Webhook URL mapping
// Add your Make.com webhook URLs here
const channelWebhooks = {
    // Format: 'CHANNEL_ID': 'MAKE_WEBHOOK_URL'
    // Example: '1234567890': 'https://hook.eu1.make.com/abc123'
};

// When bot is ready
client.once('ready', () => {
    console.log(`Bot is online as ${client.user.tag}`);
});

// When a message is received
client.on('messageCreate', async (message) => {
    // Ignore bot messages
            if (message.author.bot) return;

            // Check if this channel has a webhook configured
            const webhookUrl = channelWebhooks[message.channel.id];

            if (webhookUrl) {
                  try {
                          // Send message data to Make.com webhook
                    const response = await fetch(webhookUrl, {
                              method: 'POST',
                              headers: { 'Content-Type': 'application/json' },
                              body: JSON.stringify({
                                          messageId: message.id,
                                          content: message.content,
                                          authorId: message.author.id,
                                          authorUsername: message.author.username,
                                          channelId: message.channel.id,
                                          channelName: message.channel.name,
                                          guildId: message.guild?.id,
                                          guildName: message.guild?.name,
                                          timestamp: message.createdTimestamp,
                              }),
                    });

                    console.log(`Sent to webhook for channel ${message.channel.name}: ${response.status}`);
                  } catch (error) {
                          console.error('Webhook error:', error);
                  }
            }
});

// Login to Discord
client.login(process.env.DISCORD_TOKEN);
