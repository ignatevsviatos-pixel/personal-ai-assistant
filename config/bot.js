const TelegramBot = require("node-telegram-bot-api").default;
const token = process.env.BOT_TOKEN; 
const bot = new TelegramBot(token);
module.exports = bot;