# DevPulse 🚀

**A Privacy-First, AI-Enhanced Reader for Dev.to**

DevPulse is a modern Progressive Web App (PWA) designed to give you full control over your developer news feed. Unlike standard platforms that bombard you with algorithmic suggestions, DevPulse lets you curate your specific interests and uses **Local AI** to summarize articles on your own device—ensuring your reading habits remain private.

<img width="394" height="866" alt="Screenshot at Feb 04 16-47-13" src="https://github.com/user-attachments/assets/c5db6620-f8f5-42aa-8c60-9b4f7f4cf198" />
<img width="392" height="860" alt="Screenshot at Feb 04 16-47-26" src="https://github.com/user-attachments/assets/0d4fa624-d685-4a5e-8b90-61110b2a741b" />
<img width="394" height="864" alt="Screenshot at Feb 04 16-50-20" src="https://github.com/user-attachments/assets/6505d861-ab5b-417b-8da2-c55a3c35d00b" />
<img width="389" height="861" alt="Screenshot at Feb 04 16-52-51" src="https://github.com/user-attachments/assets/ef19705b-2aa8-449b-9c78-94ba4c833970" />

## ✨ Key Features

### 🔒 100% Privacy by Design
*   **No Backend**: The app runs entirely in your browser.
*   **Local Storage**: Your preferences, bookmarks, and reading history are stored in IndexedDB on your device.
*   **Direct API Access**: We fetch articles directly from the public [Dev.to API](https://developers.forem.com/api), removing any middleman tracking.

### 🧠 Local AI Summarization
*   **Powered by Ollama**: Connects to a locally running LLM (default: `gemma3:4b`) to generate instant summaries.
*   **Zero Data Leakage**: Article text is processed on your machine; nothing is sent to external AI servers.
*   **Inline Insights**: Get a 2-sentence summary directly on the article card before you click.

### 🎯 Curated, Noise-Free Feed
*   **Topic Control**: Select exactly which tags you want to follow (e.g., `#javascript`, `#rust`, `#system-design`).
*   **No Algorithms**: The feed shows you the latest/top posts *only* for your selected topics. No "For You" black box.

### 💎 Premium Experience
*   **Monochrome UI**: A clean, high-contrast aesthetic designed for long reading sessions.
*   **PWA Ready**: Installable on mobile and desktop, with offline caching for reading on the go.

---

## 🛠️ How It Works

DevPulse is built with **React** and **Vite**. It bypasses the need for a custom backend by leveraging the `Dev.to` Public API directly from the client.

### Architecture
1.  **Frontend**: React + Vite + Vanilla CSS (Variables).
2.  **State Management**: React Context (`UserContext` for prefs, `ApiContext` for networking).
3.  **AI Layer**: Custom `OllamaClient` connecting to `http://localhost:11434`.
4.  **Storage**: `idb` (IndexedDB wrapper) for persisting user data.

---

## 🚀 Getting Started

### Prerequisites
1.  **Node.js** (v18+)
2.  **Ollama**: Download from [ollama.com](https://ollama.com/)

### 1. Installation

```bash
git clone https://github.com/yourusername/devpulse.git
cd devpulse
npm install
```

### 2. Setup Local AI (Ollama)

To allow the browser to talk to your local Ollama instance, you must enable CORS.

**Mac/Linux:**
```bash
# Pull the model (efficient & fast)
ollama pull gemma3:4b

# Serve with CORS enabled
OLLAMA_ORIGINS="*" ollama serve
```

**Windows (PowerShell):**
```powershell
$env:OLLAMA_ORIGINS="*"; ollama serve
```

### 3. Run the App

```bash
npm run dev
```
Open `http://localhost:5173` in your browser.

---

## 🎨 Customization

### Changing the AI Model
Prefer a different model? Edit `src/lib/ollama-client.js`:

```javascript
export class OllamaClient {
    constructor(baseUrl = 'http://localhost:11434') {
        this.baseUrl = baseUrl;
        this.model = 'llama3'; // Change this to 'mistral', 'phi3', etc.
    }
    // ...
}
```

### Theming
The UI uses CSS variables for easy theming. Open `src/index.css` to tweak the monochrome palette:

```css
:root {
  --color-primary: #171717; /* Change brand color */
  --bg-page: #f9fafb;       /* Change background */
}
```

---

## 📦 Deployment

Since DevPulse is a static SPA, it can be deployed anywhere.

**Vercel / Netlify:**
1.  Import your repo.
2.  Build Command: `npm run build`
3.  Output Directory: `dist`

*Note: For the AI features to work on a deployed site, the user must still run a local Ollama instance with correct CORS settings, or you would need to proxy requests to a backend.*
