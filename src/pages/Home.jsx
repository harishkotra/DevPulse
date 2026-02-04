import React, { useEffect, useState } from 'react';
import { useApi } from '../contexts/ApiContext';
import { useUser } from '../contexts/UserContext';
import { ArticleCard } from '../components/ArticleCard';
import { generateFeed } from '../lib/recommendations';
import { cacheArticles, getCachedArticles } from '../lib/storage';
import { AlertCircle, RotateCcw } from 'lucide-react';

const Home = () => {
    const { client, isOnline } = useApi();
    const { username, preferences, isInitialized } = useUser();
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchFeed = async () => {
        if (!isInitialized) return; // Wait for user prefs to load

        setLoading(true);
        setError(null);
        try {
            let rawArticles = [];

            if (isOnline) {
                try {
                    // Optimized Fetch Logic
                    if (preferences?.tags?.length > 0) {
                        // Priority 1: Fetch by User Tags
                        const tags = preferences.tags.slice(0, 5); // Fetch top 5 tags
                        for (const tag of tags) {
                            try {
                                const tagged = await client.getArticles({ tag, per_page: 5 }); // Smaller batch per tag
                                if (Array.isArray(tagged)) rawArticles = [...rawArticles, ...tagged];
                            } catch (e) { console.warn(`Failed to fetch tag ${tag}`, e); }
                        }
                    } else {
                        // Priority 2: Generic Rising Feed (Fallback only if no tags)
                        const trending = await client.getArticles({ state: 'rising' });
                        if (Array.isArray(trending)) rawArticles = [...rawArticles, ...trending];
                    }

                    // Deduplicate by ID
                    const seen = new Set();
                    const unique = rawArticles.filter(a => {
                        if (seen.has(a.id)) return false;
                        seen.add(a.id);
                        return true;
                    });

                    // Generate personalized feed (ranking)
                    const fed = generateFeed(unique, preferences);
                    setArticles(fed);

                    // Cache
                    cacheArticles(fed).catch(console.error);
                } catch (netErr) {
                    console.error("Network Fetch Error", netErr);
                    throw netErr;
                }

            } else {
                // Offline fallback... (unchanged)
                console.log("Offline mode detected, using cache.");
                const cached = await getCachedArticles();
                if (cached && cached.length > 0) {
                    setArticles(generateFeed(cached, preferences));
                } else {
                    setError("You are offline and no cached articles found.");
                }
            }
        } catch (err) {
            console.error('Feed fetch error:', err);
            setError("Failed to load feed. Check your connection.");
            const cached = await getCachedArticles();
            if (cached && cached.length > 0) {
                setArticles(generateFeed(cached, preferences));
                setError(null);
            }
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (isInitialized) {
            fetchFeed();
        }
    }, [isInitialized, preferences.tags]);

    return (
        <div className="pb-4">
            <header className="flex justify-between items-center py-4 mb-2">
                <div>
                    <h1 className="text-xl font-bold" style={{ margin: 0, fontSize: '1.5rem' }}>DevPulse</h1>
                    <p className="text-sm text-gray-500" style={{ color: 'var(--text-secondary)' }}>
                        Hello, <span style={{ color: 'var(--color-primary)', fontWeight: 600 }}>@{username || 'Guest'}</span>
                    </p>
                </div>
                <button className="btn-ghost" onClick={fetchFeed} aria-label="Refresh">
                    <RotateCcw size={20} />
                </button>
            </header>

            {error && !articles.length && (
                <div className="card" style={{ borderColor: 'red', border: '1px solid #f8d7da', background: '#fdf2f2', color: '#721c24' }}>
                    <div className="flex items-center" style={{ gap: '8px' }}>
                        <AlertCircle size={20} />
                        <span>{error}</span>
                    </div>
                    <button className="btn" style={{ marginTop: '1rem', background: '#721c24' }} onClick={fetchFeed}>Retry Connection</button>
                </div>
            )}

            {loading && !articles.length ? (
                <div className="space-y-md">
                    {[1, 2, 3].map(i => (
                        <div key={i} className="article-card" style={{ height: 300, background: 'var(--bg-card)', opacity: 0.5 }}>
                            {/* Skeleton */}
                        </div>
                    ))}
                </div>
            ) : (
                <div>
                    {articles.map(article => (
                        <ArticleCard key={article.id} article={article} />
                    ))}

                    {!loading && articles.length === 0 && !error && (
                        <div className="text-center p-8 text-gray-500">
                            No articles found. Try updating your preferences!
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default Home;
