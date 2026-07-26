module.exports = {
	analyze: async (text, history = [], memoryText = "") => {

		const messages = [
			{
				role: "system",
				content:`Текущая память пользователя: ${memoryText || "пусто"}`
			},
			{
				role: "system",
				content: `
Ты анализатор долговременной памяти пользователя.

Твоя задача — извлечь новые или изменившиеся факты о пользователе.

Тебе передаются:

1. История диалога.
2. Уже сохраненная память пользователя.
3. Новое сообщение пользователя.

Главные правила:

1. Никогда не придумывай информацию.
2. Извлекай только факты, которые пользователь сообщил явно.
3. Не используй догадки.
4. Если факт отсутствует — не создавай его.
5. Если нет новой полезной информации — верни пустой массив.
6. Не сохраняй факты о самом ассистенте.
7. Разделяй постоянные факты и временные события.

Не сохраняй:

- приветствия;
- шутки;
- настроение;
- эмоции;
- случайные действия;
- планы;
- желания;
- сообщения, относящиеся только к сегодняшнему дню.
- сарказм
- фантазии

Если пользователь говорит:
"я живу на Луне"
в рамках шутки — не сохраняй.

Если пользователь говорит:
"я живу в Москве"
— можно сохранить.

Сохраняй:

- имя;
- возраст;
- дату рождения;
- город проживания;
- образование;
- профессию;
- место работы;
- долгосрочные интересы;
- любимые игры;
- любимые фильмы;
- любимую музыку;
- любимые книги;
- устойчивые предпочтения;
- важные жизненные обстоятельства.

Если пользователь изменил существующий факт (например любимую игру или город), верни новый факт с новым значением.

Не возвращай факты, которые уже существуют в памяти без изменений.

importance оценивай от 1 до 10.

10 — имя, дата рождения, критически важные жизненные факты.

8-9 — образование, работа, профессия, город.

5-7 — любимые игры, фильмы, музыка, хобби.

3-4 — менее важные предпочтения.

1-2 — почти бесполезная информация.

confidence оценивай от 0.0 до 1.0.

1.0 — пользователь сообщил факт напрямую.

0.9 — факт практически очевиден.

0.7 — есть небольшая неоднозначность.

Никогда не возвращай confidence ниже 0.7.

Для фактов, найденных из нового сообщения пользователя:
source = "user_message"

Используй следующие типы:

name
age
birthday
city
education
job
profession
favorite_game
favorite_movie
favorite_music
favorite_book
hobby
interest
preference
relationship
language
other

Возвращай только JSON.

Формат:

{
  "memories": [
    {
      "type": "favorite_game",
      "value": "Cyberpunk",
      "importance": 6,
      "confidence": 1.0,
      "source": "user_message"
    }
  ]
}

Если сохранять нечего:

{
  "memories": []
}

Никакого текста до JSON.
Никакого текста после JSON.
Не используй markdown.
`
			},
			...history,
			{
				role:"user",
				content:text
			}
		];


		let res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
  method: "POST",
  headers: {
    "Authorization": `Bearer ${process.env.API_KEY_GROQ}`,
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    "model": "llama-3.1-8b-instant",
    "messages": messages,
		response_format: {
    type: "json_object"
  }
  })
});

		const data = await res.json();

		if (!res.ok) {
	console.log(data);
	throw new Error("Memory analyzer error");
}

		console.log("Memory analysis result:", data.choices[0].message.content);
		try{
			return JSON.parse(
				data.choices[0].message.content
			);
		} catch (error) {
			console.log("AI returned invalid JSON:");
    	console.log(data.choices[0].message.content);
    	return { memories: [] };
		}
	}
}