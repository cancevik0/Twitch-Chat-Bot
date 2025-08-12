require('dotenv').config();
const tmi = require('tmi.js');
const fs = require('fs');
const path = require('path');

const opts = {
  identity: {
    username: process.env.TWITCH_USERNAME,
    password: process.env.TWITCH_PASSWORD,
  },
  channels: [
    process.env.TWITCH_CHANNEL
  ]
};

const client = new tmi.client(opts);

client.commands = new Map();
const commandsPath = path.join(__dirname, 'commands');
const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));

for (const file of commandFiles) {
  const filePath = path.join(commandsPath, file);
  const command = require(filePath);
  client.commands.set(command.name, command);
  console.log(`[COMMAND LOADED] ${command.name}`);
}

client.on('connected', (addr, port) => {
  console.log(`* Connected to the server as ${opts.identity.username}: ${addr}:${port}`);
  console.log(`* Joined channel: ${opts.channels[0]}.`);
});

client.on('message', (channel, tags, message, self) => {
  if (self) return;

  if (message.charAt(0) !== '!') return;

  const args = message.slice(1).split(/ +/);
  const commandName = args.shift().toLowerCase();

  const command = client.commands.get(commandName);

  if (!command) return;

  try {
    command.execute(client, channel, tags, args);
  } catch (error) {
    console.error(error);
    client.say(channel, `An error occurred while executing the !${commandName} command.`);
  }
});

client.connect().catch(console.error);
