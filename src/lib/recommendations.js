export const generateFeed = (articles, preferences) => {
    // Filter and sort articles based on preferences
    if (!articles || articles.length === 0) return [];

    const preferredTags = new Set(preferences.tags.map(t => t.toLowerCase()));

    // Score articles
    const scored = articles.map(article => {
        let score = 0;

        // Tag match boost
        if (article.tag_list) {
            const matches = article.tag_list.filter(tag => preferredTags.has(tag.toLowerCase()));
            score += matches.length * 5;
        }

        // Recency boost (simple decay)
        const date = new Date(article.published_at);
        const daysOld = (Date.now() - date.getTime()) / (1000 * 60 * 60 * 24);
        if (daysOld < 1) score += 10;
        else if (daysOld < 3) score += 5;

        // Engagement boost
        if (article.positive_reactions_count) {
            score += Math.log(article.positive_reactions_count + 1);
        }

        return { ...article, score };
    });

    // Sort by score desc
    scored.sort((a, b) => b.score - a.score);

    return scored;
};
