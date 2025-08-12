module.exports = {
  name: 'discord',
  description: '',
  execute(client, channel, tags, args) {
    const settingsMessage = "https://discord.gg/c9fekb45EC";
    client.say(channel, settingsMessage);
  }
};