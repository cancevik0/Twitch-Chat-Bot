const axios = require('axios');

function formatFollowDuration(ms) {
    if (ms < 0) ms = -ms;
    const totalDays = Math.floor(ms / (1000 * 60 * 60 * 24));
    const years = Math.floor(totalDays / 365);
    const months = Math.floor((totalDays % 365) / 30);
    const days = totalDays % 30;

    const parts = [];
    if (years > 0) parts.push(`${years} years`);
    if (months > 0) parts.push(`${months} months`);
    if (days > 0 || parts.length === 0) parts.push(`${days} days`);

    return parts.join(', ');
}

module.exports = {
  name: 'follow',
  description: 'Shows how long you have been following the channel.',
  async execute(client, channel, tags, args) {
    const broadcasterId = tags['room-id'];
    const userId = tags['user-id'];
    const userName = tags['display-name'];

    const clientId = process.env.TWITCH_CLIENT_ID;
    const token = process.env.TWITCH_BROADCASTER_OAUTH_TOKEN;

    if (!token) {
        client.say(channel, "Follow duration information cannot be retrieved, bot configuration is incomplete.");
        return;
    }

    try {
      const followResponse = await axios.get(`https://api.twitch.tv/helix/channels/followers?broadcaster_id=${broadcasterId}&user_id=${userId}`, {
        headers: { 
          'Client-ID': clientId, 
          'Authorization': `Bearer ${token}` 
        }
      });

      if (followResponse.data.total === 0) {
        client.say(channel, `@${userName}, you are not following this channel yet.`);
        return;
      }
      
      const followedAt = new Date(followResponse.data.data[0].followed_at);
      const now = new Date();
      const durationText = formatFollowDuration(now - followedAt);

      client.say(channel, `@${userName}, you have been following this channel for about ${durationText}. Thank you for your support! ❤️`);

    } catch (error) {
      console.error('Follow duration error:', error.response ? error.response.data : error.message);
      client.say(channel, "An error occurred while calculating your follow duration. Required permissions may be missing.");
    }
  }
};
