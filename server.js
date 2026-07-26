
require("dotenv").config();
const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

const controller = require("./controllers/controller");
const bot = require("./config/bot");


bot.setWebHook("https://steerable-manatee-endanger.ngrok-free.dev/webhook");

app.use(express.json());

app.post("/webhook", async (req, res) => {
	try {
		await controller.handleUpdate(req.body);
		res.sendStatus(200);
	} catch (error) {
		console.error("Error handling webhook:", error);
		res.sendStatus(500);
	}
});




const server = app.listen(PORT, () => {
	console.log(`Server started on port ${PORT}`);
});






