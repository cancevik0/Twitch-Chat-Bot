module.exports = {
  name: 'commands',
  description: 'Lists all available bot commands.',
  execute(client, channel, tags, args) {
    const commandList = Array.from(client.commands.keys()).join(', !');
    client.say(channel, `!${commandList}`);
  }
};
