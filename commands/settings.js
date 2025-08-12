module.exports = {
  name: 'settings',
  description: 'Displays the streamer’s game settings.',
  execute(client, channel, tags, args) {
    const settingsMessage = "To be updated";
    client.say(channel, settingsMessage);
  }
};
