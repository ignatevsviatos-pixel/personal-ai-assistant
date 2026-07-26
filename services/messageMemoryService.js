
// const sessions = new Map();

// const getHistory = (chatId) => {
// 	return sessions.get(chatId) || [];
// };

// const addMessage = (chatId, role, content) => {
// 	if (!sessions.has(chatId)) {
// 		sessions.set(chatId, []);
// 	}

// 	const history = sessions.get(chatId) || [];
// 	history.push({ role, content });

// 	if(history.length > 20) {
// 		history.shift();
// 	}
// }

const db = require("./db");

const getHistory = async (chatId) => {
	const query = `SELECT *
FROM (
    SELECT role, content, created_at
    FROM messages
    WHERE chat_id = $1
    ORDER BY created_at DESC
    LIMIT 40
) AS last_messages
ORDER BY created_at ASC;`;
	const values = [chatId];

	const result = await db.query(query, values);
	return result.rows.map(row => ({
		role: row.role,
		content: row.content
	}));
};

const getUserHistory = async(chatId)=>{
	const query = `
	SELECT *
	FROM messages
	WHERE chat_id = $1
	AND role = 'user'
	ORDER BY created_at DESC
	LIMIT 20
	`;

	const result = await db.query(query,[chatId]);

	return result.rows.map(row => ({
		role: row.role,
		content: row.content
	}));
}

const addMessage = async (chatId, role, content) => {
	const query = "INSERT INTO messages (chat_id, role, content) VALUES ($1, $2, $3)";
	const values = [chatId, role, content];

	await db.query(query, values);
};

module.exports = {
	getHistory,
	getUserHistory,
	addMessage
};
