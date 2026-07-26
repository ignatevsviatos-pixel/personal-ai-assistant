const bot = require("../config/bot");

module.exports = {
	sendMessage: async (chatId, text, businessConnectionId) => {
		try{
			const reply = text || "Ошибка AI";
			await bot.sendMessage(chatId, reply, {
				business_connection_id: businessConnectionId
			});
	}	catch (error) {
		console.error("Ошибка при отправке сообщения:", error);
		throw error;
	}
}}