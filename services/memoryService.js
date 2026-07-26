const db = require("./db");

const getMemories = async (chatId) => {
	const query = `SELECT * FROM memories WHERE chat_id = $1 ORDER BY created_at DESC`;
	const values = [chatId];
	const result = await db.query(query, values);
	return result.rows;
};

const addMemory = async (chatId, memory_type, value, importance, confidence, source) => {
	const query = `INSERT INTO memories (
    chat_id,
    memory_type,
    value,
    importance,
    confidence,
    source
)
VALUES ($1, $2, $3, $4, $5, $6)

ON CONFLICT (chat_id, memory_type)

DO UPDATE SET
    value = EXCLUDED.value,
    importance = EXCLUDED.importance,
    confidence = EXCLUDED.confidence,
    source = EXCLUDED.source,
    updated_at = NOW()

RETURNING *;`;
	const values = [chatId, memory_type, value, importance, confidence, source];
	const result = await db.query(query, values);
	return result.rows[0];
};

const updateMemory = async (id, value) => {
	const query = `UPDATE memories SET value = $1 WHERE id = $2 RETURNING *`;
	const values = [value, id];
	const result = await db.query(query, values);
	return result.rows[0];
};

const deleteMemory = async (id) => {
	const query = `DELETE FROM memories WHERE id = $1 RETURNING *`;
	const values = [id];
	const result = await db.query(query, values);
	return result.rows[0];
};

const getMemoryContext = async(chatId)=>{
	const memories = await getMemories(chatId);

	return memories
		.map(m=>`${m.memory_type}: ${m.value}`)
		.join("\n");
}

const isWorthAnalyzing = (text) => {

	if(text.trim().length < 5)
		return false;

	const greetings = [
		"ку",
		"привет",
		"здарова",
		"хай",
		"ахаха",
		"лол"
	];

	const cleanText = text.toLowerCase().trim();

	if(greetings.includes(cleanText))
		return false;

	return true;
}

module.exports = {
	getMemories,
	addMemory,
	updateMemory,
	deleteMemory,
	getMemoryContext,
	isWorthAnalyzing
};
