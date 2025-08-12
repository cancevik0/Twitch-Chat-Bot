module.exports = {
  name: 'sens',
  description: 'Displays the streamer’s game settings.',
  execute(client, channel, tags, args) {
    const settingsMessage = "Sens: 0.327 | DPI: 1600";
    client.say(channel, settingsMessage);
  }
};
