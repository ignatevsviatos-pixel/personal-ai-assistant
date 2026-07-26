const businessMessageHandler = require("../handlers/businessMessage");
const normalMessageHandler = require("../handlers/normalMessage");
const connectionMessageHandler = require("../handlers/connectionMessage");
	module.exports = {
		handleUpdate: async (req) => {
			console.log("Получил update!");
			console.log(JSON.stringify(req, null, 2));
			const update = req;
			try {
				if (update.business_message) {
					return await businessMessageHandler.handle(update);
				}
				if (update.message) {
					return await normalMessageHandler.handle(update);
				}
				if (update.business_connection) {
					return await connectionMessageHandler.handle(update);
				}
			}	catch (error) {
				console.error({ message: "Ошибка при обработке update", error: error.message, time: new Date()});
			}
		}
	}