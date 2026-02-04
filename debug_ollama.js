
import fetch from 'node-fetch';

const BASE_URL = 'http://localhost:11434';
const MODEL = 'gemma3:4b';

async function checkOllama() {
    console.log(`Checking Ollama at ${BASE_URL}...`);

    try {
        // 1. Check if server is running (Tags endpoint)
        const tagsRes = await fetch(`${BASE_URL}/api/tags`);
        if (!tagsRes.ok) {
            console.error(`Ollama Server Error: ${tagsRes.status}`);
            return;
        }
        const tagsData = await tagsRes.json();
        console.log('Ollama is running. Available models:', tagsData.models.map(m => m.name));

        // 2. Check if model exists
        const hasModel = tagsData.models.some(m => m.name.includes('gemma3:4b'));
        if (!hasModel) {
            console.error(`Model '${MODEL}' NOT FOUND. Please run: ollama pull ${MODEL}`);
            return;
        }
        console.log(`Model '${MODEL}' found.`);

        // 3. Try generation
        console.log('Testing generation...');
        const prompt = 'Say "Hello System" if you can hear me.';
        const genRes = await fetch(`${BASE_URL}/api/generate`, {
            method: 'POST',
            body: JSON.stringify({
                model: MODEL,
                prompt: prompt,
                stream: false
            })
        });

        if (!genRes.ok) throw new Error(`Generation failed: ${genRes.status}`);
        const genData = await genRes.json();
        console.log('Generation Success! Response:', genData.response);

    } catch (e) {
        console.error('Connection Failed:', e.message);
        if (e.code === 'ECONNREFUSED') {
            console.error('Is Ollama running? Run: ollama serve');
        }
    }
}

checkOllama();
