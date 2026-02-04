import React, { useState } from 'react';
import { Bookmark, Heart, Clock, Sparkles, Loader } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../contexts/UserContext';
import { ollamaClient } from '../lib/ollama-client';

export const ArticleCard = ({ article }) => {
    const navigate = useNavigate();
    const { toggleBookmark, isBookmarked } = useUser();
    const [summary, setSummary] = useState(null);
    const [isSummarizing, setIsSummarizing] = useState(false);

    const {
        id,
        title,
        user,
        published_at,
        tag_list,
        reading_time_minutes,
        public_reactions_count,
        cover_image,
        description
    } = article;

    const dateStr = new Date(published_at).toLocaleDateString(undefined, {
        month: 'short', day: 'numeric'
    });

    const bookmarked = isBookmarked(id);

    const handleClick = (e) => {
        navigate(`/article/${id}`);
    };

    const handleSummarize = async (e) => {
        e.stopPropagation();
        if (summary) {
            setSummary(null); // Toggle off
            return;
        }

        setIsSummarizing(true);
        try {
            const textToSummarize = description || title; // Card only has description usually
            const result = await ollamaClient.generateSummary(textToSummarize);
            setSummary(result);
        } catch (err) {
            console.error("Summary failed", err);
            setSummary("Failed to generate summary. Ensure Ollama is running.");
        } finally {
            setIsSummarizing(false);
        }
    };

    return (
        <div className="article-card" onClick={handleClick} style={{ cursor: 'pointer' }}>
            {cover_image && (
                <img src={cover_image} alt={title} className="article-image" loading="lazy" />
            )}

            <div className="article-content">
                <div className="article-meta">
                    {user.profile_image_90 && (
                        <img src={user.profile_image_90} alt={user.name} className="user-avatar" />
                    )}
                    <span style={{ fontWeight: 500 }}>{user.name}</span>
                    <span>•</span>
                    <span>{dateStr}</span>
                </div>

                <h3 className="article-title">{title}</h3>

                {/* AI Summary Section */}
                {(summary || isSummarizing) && (
                    <div className="mb-4 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg text-sm border border-gray-200 dark:border-gray-700" onClick={e => e.stopPropagation()}>
                        <div className="font-bold mb-1 flex items-center gap-1">
                            <Sparkles size={12} /> AI Summary
                        </div>
                        {isSummarizing ? (
                            <div className="flex items-center gap-2 text-gray-500 py-2">
                                <Loader size={16} className="spinner" />
                                <span>Generating summary...</span>
                            </div>
                        ) : (
                            <p>{summary}</p>
                        )}
                    </div>
                )}

                <div className="tag-list">
                    {(tag_list || []).map(tag => (
                        <span key={tag} className="tag-chip">#{tag}</span>
                    ))}
                </div>

                <div className="article-actions">
                    <div className="flex items-center" style={{ gap: '16px' }}>
                        <button
                            className={`btn-ghost ${isSummarizing ? 'animate-pulse' : ''}`}
                            onClick={handleSummarize}
                            style={{ padding: '4px 8px', gap: '4px', color: summary ? 'var(--text-primary)' : 'var(--text-secondary)' }}
                        >
                            <Sparkles size={16} />
                            <span style={{ fontSize: '0.8rem' }}>{summary ? 'Hide' : 'Summarize'}</span>
                        </button>
                        <span className="flex items-center" style={{ gap: '4px' }}>
                            <Heart size={16} /> {public_reactions_count}
                        </span>
                    </div>
                    <button
                        className="btn-ghost"
                        onClick={(e) => {
                            e.stopPropagation();
                            toggleBookmark(article);
                        }}
                        style={{ color: bookmarked ? 'var(--color-primary)' : 'inherit' }}
                    >
                        <Bookmark size={20} fill={bookmarked ? "currentColor" : "none"} />
                    </button>
                </div>
            </div>
        </div>
    );
};
