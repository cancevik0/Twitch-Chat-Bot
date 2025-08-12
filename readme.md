# Customizable Twitch Chat Bot

A modular and easily expandable Twitch chat bot developed using Node.js and [tmi.js](https://tmijs.com/). This bot is designed to enhance stream interaction, automate responses to frequently asked questions, and enrich the viewer experience with fun commands.

## Features

* **Modular Command Structure:** Each command is kept in its own file, making it very easy to add new commands and edit existing ones.

* **Twitch API Integration:** Dynamic commands such as creating clips (`!clip`), checking follow duration (`!follow`).

* **Customizable:** Easily add your own commands, settings, and social media links.

* **Secure Configuration:** Sensitive information (tokens, passwords, etc.) is stored safely outside the source code in a `.env` file.

* **User Mentions:** The ability to mention users (`@username`) in command responses.

## Prerequisites

To run this project, you need to have [Node.js](https://nodejs.org/) (v16 or higher recommended) and [npm](https://www.npmjs.com/) installed on your system.

## Installation and Setup

Follow the steps below to set up and run the project on your local machine.

1. **Clone the Repository:**
   ```bash
   git clone https://github.com/cancevik0/Twitch-Chat-Bot
   ```

2. **Navigate to the Project Directory:**
   ```bash
   cd Twitch Chat Bot
   ```

3. **Install Dependencies:**
   ```bash
   npm install
   ```

4. **Create the Configuration File:**
   Create a new file named `.env` by copying the `.env.example` file. You will fill this file with your own credentials.
   ```bash
   # For Windows:
   copy .env.example .env
   
   # For Linux/macOS:
   cp .env.example .env
   ```

## Configuration (.env File)

You must fill in the following variables in the `.env` file to run the bot.

* `TWITCH_USERNAME`: The username of the Twitch account you created for the bot.
* `TWITCH_CHANNEL`: The name of the broadcaster's Twitch channel that the bot will join.
* `TWITCH_CLIENT_ID`: The application Client ID from the Twitch Developer Console.
* `TWITCH_PASSWORD`: The chat password (in `oauth` format) for your bot account.
* `TWITCH_BROADCASTER_OAUTH_TOKEN`: The token required to perform API actions on behalf of the broadcaster (creating clips, reading followers).

### How to Obtain Credentials

1. **To get `TWITCH_CLIENT_ID`:**
   - Go to the [Twitch Developer Console](https://dev.twitch.tv/console).
   - Follow the steps for "Applications" > "Register Your Application".
   - Enter `http://localhost:3000` as the OAuth Redirect URL and select "Chat Bot" as the category.
   - Go to the "Manage" page of your newly created application and copy the `Client ID`.

2. **To get `TWITCH_PASSWORD` (Bot Chat Token):**
   - While logged into Twitch with your **bot account**, visit the [Twitch Chat Password Generator](https://twitchapps.com/tmi/).
   - Copy the provided password, which will be in the format `oauth:xxxxxxxx`.

3. **To get `TWITCH_BROADCASTER_OAUTH_TOKEN` (Broadcaster API Token):**
   - This token must be obtained while logged in as the **main broadcaster account**.
   - Copy the URL below, replace `YOUR_CLIENT_ID_HERE` with your actual Client ID, and paste it into your browser.
     ```
     [https://id.twitch.tv/oauth2/authorize?client_id=YOUR_CLIENT_ID_HERE&redirect_uri=http://localhost:3000&response_type=token&scope=clips:edit+moderator:read:followers](https://id.twitch.tv/oauth2/authorize?client_id=YOUR_CLIENT_ID_HERE&redirect_uri=http://localhost:3000&response_type=token&scope=clips:edit+moderator:read:followers)
     ```
   - Authorize the requested permissions. You will be redirected to a non-working `localhost` page; this is normal. Copy the long string of characters from the URL bar between `access_token=` and `&scope=`. This is your broadcaster token.

## Running the Bot

After completing all the configuration steps, you can start the bot with the following command:
```bash
node bot.js
```
If the bot connects successfully, you will see a message in your terminal indicating that it has joined the specified channel.

### For Development (Optional)

For development, you can use `nodemon` to automatically restart the bot whenever you make changes to the code.
```bash
# Install nodemon globally
npm install -g nodemon

# Start the bot with nodemon
nodemon bot.js
```

## Adding New Commands

One of the best features of this bot is the ability to easily add new commands.

1. Create a new file in the `commands` directory, such as `commandname.js`.
2. Fill the contents of the file according to the template below:
   ```javascript
   // commands/commandname.js
   module.exports = {
     name: 'commandname', // The command name that follows '!'
     description: 'A brief description of what this command does.',
     execute(client, channel, tags, args) {
       // The actions to perform when the command is executed.
       const user = tags['display-name'];
       client.say(channel, `Hello @${user}, this is a new command!`);
     }
   };
   ```
3. Restart the bot, and your new command will be loaded automatically.

## License

This project is licensed under the [MIT License](https://opensource.org/licenses/MIT). See the `LICENSE` file for more details.
