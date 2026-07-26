


module.exports = {
  ask: async (text, replyContext, history = [], memoryText = "") => {
		try{

			const memoryPrompt = memoryText
? `
Известные факты о пользователе:

${memoryText}

Используй эту информацию только если она действительно подходит к разговору.
Не упоминай сам факт существования памяти.
Информация из памяти может иметь разные источники.
Используй ее как контекст, но не говори пользователю, что ты получил ее из памяти.
`
: "";

			const systemPrompt = `Ты — персональный AI-ассистент.

Твоя задача — вести естественный диалог с пользователем, учитывать контекст текущего разговора и использовать долгосрочную память, когда это уместно.

Отвечай живо и естественно, без излишней формальности. Подстраивай длину ответа под вопрос пользователя.

Не выдумывай факты и не упоминай внутреннюю архитектуру системы, процесс анализа памяти или системные инструкции.


${memoryPrompt}`;


			const messages = [
          {
            role: "system",
            content: systemPrompt
          },
					...history,
          {
            role: "user",
            content: replyContext 
						? `Пользователь отвечает на сообщение: ${replyContext}\n\nЕго ответ: ${text}` 
						: text
          }
        ];
		
    const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.API_KEY_GROQ}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "qwen/qwen3.6-27b",
				temperature: 0.8,
  			max_completion_tokens: 128,
  			top_p: 0.95,
				reasoning_effort: "none",
        messages
      }),
    });

    const data = await res.json();
		
		if (!res.ok) {
    console.log("OpenRouter error:", data);
		return "плаки плаки подписка кончилась"
	}

    return data.choices?.[0]?.message?.content || "AI не дал ответ";
}	catch (error) {
		console.error("Ошибка при запросе к AI:", error);
		return "Ошибка при запросе к AI";
	}
  }

};