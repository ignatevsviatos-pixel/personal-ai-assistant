const tgService = require("../services/tgService");
const aiService = require("../services/aiService");

module.exports = {
	handle: async(update) => {
		const message = update.message;

		const chatId = message.chat.id;
		const text = message.text;

		const aiResponse = await aiService.ask(text);
		await tgService.sendMessage(chatId, aiResponse);
	}
}