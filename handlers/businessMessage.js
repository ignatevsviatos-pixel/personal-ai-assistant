const tgService = require("../services/tgService");
const aiService = require("../services/aiService");
const messageMemoryService = require("../services/messageMemoryService");
const memoryService = require("../services/memoryService");
const memoryAnalyzerService = require("../services/memoryAnylyzerService");

module.exports = {
	async handle(update){
		const message = update.business_message;

		const chatId = message.chat.id;
		const text = message.text;
		const businessId = message.business_connection_id;
		const replyContext = message.reply_to_message?.text || "";

		if(message.from.id === parseInt(process.env.MY_ID)){
			return;
		}
		if (!text || text.length < 2) return;

		const history = await messageMemoryService.getHistory(chatId);
		const userHistory = await messageMemoryService.getUserHistory(chatId);

		if(memoryService.isWorthAnalyzing(text)){
			const memories = await memoryService.getMemoryContext(chatId);
			let memoryAnalysis = { memories: [] };
			try {
				memoryAnalysis = await memoryAnalyzerService.analyze(text, userHistory, memories);
			} catch(err) {
				console.log("Memory skipped:", err.message)
			}
			for (const fact of memoryAnalysis.memories) {
			try{
			if (fact.importance < 3 || fact.confidence < 0.7) continue;

			await memoryService.addMemory(
				chatId,
				fact.type,
				fact.value,
				fact.importance,
				fact.confidence,
				fact.source
			);
		}	catch(err){
			console.error("Error adding memory:", err);
		}
	}
}

		const memoryText = await memoryService.getMemoryContext(chatId);
		console.log("Memories for chatId", chatId, ":", memoryText);

		const aiResponse = await aiService.ask(text, replyContext, history, memoryText);

		await Promise.all([
			messageMemoryService.addMessage(chatId, "user", text),
			messageMemoryService.addMessage(chatId, "assistant", aiResponse)
		]);


		await tgService.sendMessage(chatId, aiResponse, businessId);
	}
}