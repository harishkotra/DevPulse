export class OllamaClient {
    constructor(baseUrl = 'http://localhost:11434') {
        this.baseUrl = baseUrl;
        this.model = 'gemma3:4b';
    }

    async generateSummary(text) {
        if (!text) return '';

        // Truncate text to avoid context window issues (approx 6000 chars)
        const truncated = text.slice(0, 6000);

        const prompt = `You are a helpful technical assistant. I will provide you with the text of an article (or its description).
    
Your task is to write a concise 2-3 sentence summary of it.
- Focus ONLY on the main topic and the key takeaway.
- Do NOT ask for more information.
- Do NOT say "Please provide the text".
- If the text is too short or unclear, just summarize what is there as best as you can.

<article_text>
${truncated}
</article_text>

Summary:`;

        try {
            const response = await fetch(`${this.baseUrl}/api/generate`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    model: this.model,
                    prompt: prompt,
                    stream: false,
                    options: {
                        temperature: 0.3 // Lower temperature for more deterministic/focused output
                    }
                })
            });

            if (!response.ok) {
                // Check if it's a CORS issue or model missing
                if (response.status === 404) throw new Error(`Model ${this.model} not found. Run 'ollama pull ${this.model}'`);
                throw new Error(`Ollama Error: ${response.status}`);
            }

            const data = await response.json();
            return data.response;
        } catch (e) {
            console.error('Ollama Summary Failed:', e);
            throw e;
        }
    }
}

export const ollamaClient = new OllamaClient();
