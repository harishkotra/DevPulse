import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApi } from '../contexts/ApiContext';
import { useUser } from '../contexts/UserContext';
import { getCachedArticles } from '../lib/storage';
import { ollamaClient } from '../lib/ollama-client';
import { ArrowLeft, Share, Bookmark, ExternalLink, Sparkles, X, Loader } from 'lucide-react';

const Reader = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { client, isOnline } = useApi();
    const { toggleBookmark, isBookmarked } = useUser();

    const [article, setArticle] = useState(null);
    const [loading, setLoading] = useState(true);
    const [summary, setSummary] = useState(null);
    const [isSummarizing, setIsSummarizing] = useState(false);
    const [summaryError, setSummaryError] = useState(null);

    useEffect(() => {
        const loadArticle = async () => {
            setLoading(true);
            try {
                if (isOnline) {
                    try {
                        const result = await client.getArticle(id);
                        if (result) setArticle(result);
                    } catch (netErr) {
                        console.warn("API load failed, trying cache", netErr);
                        const cached = await getCachedArticles();
                        const found = cached.find(a => a.id === parseInt(id));
                        if (found) setArticle(found);
                    }
                } else {
                    const cached = await getCachedArticles();
                    const found = cached.find(a => a.id === parseInt(id));
                    if (found) setArticle(found);
                }
            } catch (e) {
                console.error("Failed to load article", e);
            } finally {
                setLoading(false);
            }
        };
        loadArticle();
    }, [id, isOnline]);

    const handleSummarize = async () => {
        if (!article) return;
        setIsSummarizing(true);
        setSummaryError(null);
        try {
            const text = article.body_markdown || article.description || '';
            const result = await ollamaClient.generateSummary(text);
            setSummary(result);
        } catch (e) {
            console.error("Ollama Error", e);
            setSummaryError(
                <span>
                    Connection failed. Ensure Ollama is running with CORS allowed: <br />
                    <code className="bg-gray-200 dark:bg-gray-700 px-1 rounded select-all">OLLAMA_ORIGINS="*" ollama serve</code>
                </span>
            );
        } finally {
            setIsSummarizing(false);
        }
    };

    if (loading) return <div className="p-4 text-center">Loading article...</div>;

    if (!article) return (
        <div className="p-4 text-center">
            <p className="mb-4">Article not found or you are offline.</p>
            <button onClick={() => navigate(-1)} className="btn">Go Back</button>
        </div>
    );

    const bookmarked = isBookmarked(article.id);

    return (
        <div className="pb-20 bg-[var(--bg-card)] min-h-screen">
            <div className="sticky top-0 bg-[var(--bg-card)] border-b border-[var(--border-light)] px-4 py-3 flex justify-between items-center z-10 glass-nav shadow-sm">
                <button onClick={() => navigate(-1)} className="btn-ghost" aria-label="Back">
                    <ArrowLeft size={24} />
                </button>
                <div className="flex gap-2">
                    <button
                        className="btn-ghost"
                        onClick={handleSummarize}
                        disabled={isSummarizing || summary}
                        title="Summarize with AI"
                        style={{ color: isSummarizing ? 'var(--color-primary)' : 'inherit' }}
                    >
                        <Sparkles size={22} className={isSummarizing ? 'animate-pulse' : ''} />
                    </button>
                    <button className="btn-ghost" onClick={() => toggleBookmark(article)} aria-label="Bookmark">
                        <Bookmark size={22} fill={bookmarked ? "currentColor" : "none"} />
                    </button>
                    <button className="btn-ghost" aria-label="Share">
                        <Share size={22} />
                    </button>
                </div>
            </div>

            <article className="max-w-2xl mx-auto p-4 md:p-6">
                {(summary || isSummarizing || summaryError) && (
                    <div className="mb-6 p-4 rounded-xl border border-[var(--border-light)] bg-[var(--bg-input)]">
                        <div className="flex justify-between items-start mb-2">
                            <h3 className="text-sm font-bold flex items-center gap-2">
                                <Sparkles size={14} /> AI Summary
                            </h3>
                            {summary && <button onClick={() => setSummary(null)} style={{ color: 'var(--text-secondary)' }}><X size={14} /></button>}
                        </div>

                        {isSummarizing && (
                            <div className="flex items-center gap-2 text-[var(--text-tertiary)] py-4 justify-center">
                                <Loader size={20} className="spinner" />
                                <span className="text-sm">Analyzing article content...</span>
                            </div>
                        )}

                        {summary && <p className="text-sm leading-relaxed">{summary}</p>}

                        {summaryError && (
                            <p className="text-sm text-red-500">{summaryError}</p>
                        )}
                    </div>
                )}

                {article.cover_image && (
                    <img src={article.cover_image} alt={article.title} className="w-full h-auto max-h-[400px] object-cover rounded-xl shadow-md mb-6" />
                )}

                <h1 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">{article.title}</h1>

                <div className="flex items-center gap-3 mb-8 pb-6 border-b border-[var(--border-light)]">
                    {article.user?.profile_image_90 && (
                        <img src={article.user.profile_image_90} alt="" className="user-avatar w-10 h-10" />
                    )}
                    <div className="flex flex-col">
                        <span className="font-semibold text-sm">{article.user?.name}</span>
                        <span className="text-xs text-[var(--text-secondary)]">{article.published_at ? new Date(article.published_at).toLocaleDateString(undefined, { dateStyle: 'long' }) : ''}</span>
                    </div>
                </div>

                <div
                    className="prose dark:prose-invert max-w-none"
                    dangerouslySetInnerHTML={{ __html: article.body_html || article.description || '<p>No content available.</p>' }}
                />

                <div className="mt-12 pt-8 border-t border-[var(--border-light)]">
                    <a href={article.url} target="_blank" rel="noopener noreferrer" className="btn w-full justify-center">
                        Read on Dev.to <ExternalLink size={18} />
                    </a>
                </div>
            </article>
        </div>
    );
};

export default Reader;
