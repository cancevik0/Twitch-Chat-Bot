const axios = require('axios');

module.exports = {
  name: 'clip',
  description: 'Creates a clip from the last 90 seconds of the broadcaster\'s stream.',
  async execute(client, channel, tags, args) {
    const streamerLogin = process.env.TWITCH_CHANNEL;
    const clientId = process.env.TWITCH_CLIENT_ID;
    if (!process.env.TWITCH_BROADCASTER_OAUTH_TOKEN) {
        console.error("ERROR: TWITCH_BROADCASTER_OAUTH_TOKEN is not defined in the .env file. Required to create clips.");
        client.say(channel, "The bot owner has not completed the configuration for the clip feature.");
        return;
    }

    const broadcasterToken = process.env.TWITCH_BROADCASTER_OAUTH_TOKEN;

    try {
      const userResponse = await axios.get(`https://api.twitch.tv/helix/users?login=${streamerLogin}`, {
        headers: {
          'Client-ID': clientId,
          'Authorization': `Bearer ${broadcasterToken}`
        }
      });

      if (userResponse.data.data.length === 0) {
        client.say(channel, `Broadcaster "${streamerLogin}" not found.`);
        return;
      }

      const broadcasterId = userResponse.data.data[0].id;
      const clipResponse = await axios.post(`https://api.twitch.tv/helix/clips?broadcaster_id=${broadcasterId}`, null, {
        headers: {
          'Client-ID': clientId,
          'Authorization': `Bearer ${broadcasterToken}`
        }
      });

      const clipData = clipResponse.data.data[0];
      const clipUrl = `https://clips.twitch.tv/${clipData.id}`;

      setTimeout(() => {
        client.say(channel, `@${tags['display-name']}, your clip is ready! Here’s your link: ${clipUrl}`);
      }, 5000);

    } catch (error) {
      console.error('Clip creation error:', error.response ? error.response.data : error.message);
      client.say(channel, `@${tags['display-name']}, an error occurred while creating the clip. The stream may not be live or required permissions may be missing.`);
    }
  }
};
