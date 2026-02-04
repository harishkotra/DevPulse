export class DevToClient {
    constructor() {
        this.baseUrl = 'https://dev.to/api';
    }

    async getArticles({ tag, username, state = 'rising', page = 1, per_page = 30 } = {}) {
        const params = new URLSearchParams();
        if (tag) params.append('tag', tag);
        if (username) params.append('username', username);
        if (state) params.append('state', state); // 'fresh', 'rising', 'all'
        params.append('page', page);
        params.append('per_page', per_page);

        // Dev.to API doesn't support 'state=rising' exactly like the MCP might have simulated.
        // It supports 'top' (for timeframe) or just fetching latest.
        // We'll map 'fresh' to standard latest.
        // We'll map 'rising' to top=week maybe? Or just let it be if the API supports it.
        // Checking dev.to docs: /articles supports 'tag', 'username', 'state', 'top'.
        // 'state': 'fresh', 'rising', 'all'. So yes, it is supported!

        const response = await fetch(`${this.baseUrl}/articles?${params.toString()}`);
        if (!response.ok) {
            throw new Error(`Failed to fetch articles: ${response.status}`);
        }
        return response.json();
    }

    async getArticle(id) {
        const response = await fetch(`${this.baseUrl}/articles/${id}`);
        if (!response.ok) {
            throw new Error(`Failed to fetch article ${id}: ${response.status}`);
        }
        return response.json();
    }
}

export const apiClient = new DevToClient();
